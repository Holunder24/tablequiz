// Gemeinsame Helfer für alle Seiten
const CFG = window.QUIZ_CONFIG;
const TOPIC = {
  state: CFG.room + "/state",
  answer: CFG.room + "/answer",
  join: CFG.room + "/join",
  hello: CFG.room + "/hello"
};

function connectQuiz({ subscribe, onMessage, onStatus }) {
  const client = mqtt.connect(CFG.broker, {
    clientId: "tq_" + Math.random().toString(16).slice(2, 12),
    reconnectPeriod: 2000,
    connectTimeout: 10000,
    keepalive: 30,
    clean: true
  });
  const status = (s) => onStatus && onStatus(s);
  status("connecting");
  client.on("connect", () => {
    status("online");
    client.subscribe(subscribe, { qos: 1 });
  });
  client.on("reconnect", () => status("connecting"));
  client.on("offline", () => status("offline"));
  client.on("close", () => status("offline"));
  client.on("error", (e) => console.warn("MQTT", e && e.message));
  client.on("message", (topic, payload) => {
    let data;
    try { data = JSON.parse(payload.toString()); } catch (e) { return; }
    onMessage(topic, data);
  });
  return {
    client,
    publish(topic, obj, opts) {
      client.publish(topic, JSON.stringify(obj), Object.assign({ qos: 1 }, opts || {}));
    }
  };
}

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function norm(s) {
  return String(s == null ? "" : s)
    .toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/ß/g, "ss")
    .replace(/[.,!?;:"'„“”‚‘’«»()\-–]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function load(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
}
function save(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
}

function tableLabel(t, names) {
  const n = names && names[t];
  return n ? `Tisch ${t} · ${n}` : `Tisch ${t}`;
}

function baseUrl() {
  return location.href.replace(/[^/]*([?#].*)?$/, "");
}

function setStatusDot(el, s) {
  if (!el) return;
  el.dataset.status = s;
  el.title = s === "online" ? "Verbunden" : s === "connecting" ? "Verbinde…" : "Keine Verbindung";
  el.textContent = s === "online" ? "live" : s === "connecting" ? "verbinde…" : "offline";
}

function rankRows(scores, names) {
  if (!scores || !scores.length) return '<p class="muted">Noch keine Punkte.</p>';
  let place = 0, last = null;
  return '<ol class="ranking">' + scores.map((s, i) => {
    if (s.total !== last) { place = i + 1; last = s.total; }
    const medal = s.total <= 0 ? place + "." : place === 1 ? "🥇" : place === 2 ? "🥈" : place === 3 ? "🥉" : place + ".";
    const per = (s.perRound || []).length > 1 ? s.perRound.map((p) => fmtPts(p)).join(" + ") : "";
    return `<li class="${place <= 3 && s.total > 0 ? "top top" + place : ""}"><span class="place">${medal}</span><span class="who">${esc(tableLabel(s.table, names))}</span><span class="per muted">${per}</span><span class="pts">${fmtPts(s.total)}</span></li>`;
  }).join("") + "</ol>";
}

function fmtPts(p) {
  return String(Math.round(p * 10) / 10).replace(".", ",");
}

// ===== Antwort-Prüfung für Eintippfragen =====
// Zählt als richtig, wenn alle wichtigen Wörter einer erlaubten Antwort vorkommen –
// egal in welcher Reihenfolge, mit Füllwörtern, kleinen Tippfehlern oder anderer Endung.
const STOPWORDS = new Set(["und", "mit", "der", "die", "das", "den", "dem", "des", "ein", "eine", "einer", "einen", "eines",
  "wegen", "gegen", "durch", "im", "in", "von", "vom", "zu", "zum", "zur", "als", "ihre", "ihr", "ihren", "sein", "seine",
  "auf", "an", "am", "oder", "bei", "beim", "so", "halt", "glaube", "glaub", "ich", "wir", "es", "ist", "sind"]);

function stem(w) {
  for (const suf of ["innen", "ern", "en", "er", "es", "e", "n", "s"]) {
    if (w.length - suf.length >= 4 && w.endsWith(suf)) return w.slice(0, -suf.length);
  }
  return w;
}

function lev(a, b) {
  if (Math.abs(a.length - b.length) > 3) return 99;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
  {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    // vertauschte Buchstaben zählen als ein Fehler ("Olso" = "Oslo")
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}

// erlaubte Tippfehler je Wortlänge: bis 3 Buchstaben keiner, 4–7 einer, ab 8 zwei
const typoTol = (w) => (w.length >= 8 ? 2 : w.length >= 4 ? 1 : 0);

function wordMatch(given, wanted) {
  if (given === wanted) return true;
  const gs = stem(given), ws = stem(wanted);
  if (gs === ws) return true;
  const tol = typoTol(wanted);
  return tol > 0 && lev(given, wanted) <= tol;
}

function isCorrect(q, given) {
  const g = norm(given);
  if (!g) return false;
  if (q.type === "choice") return given === q.answer;
  const gWords = g.split(" ").filter((w) => !STOPWORDS.has(w));
  const accepted = [q.answer].concat(q.accept || []).map(norm);
  return accepted.some((a) => {
    if (g === a) return true;
    // zusammen oder getrennt geschrieben ("Baller Kalle" = "Ballerkalle")
    const gj = g.replace(/ /g, ""), aj = a.replace(/ /g, "");
    if (gj === aj || lev(gj, aj) <= typoTol(aj)) return true;
    const aWords = a.split(" ").filter((w) => !STOPWORDS.has(w));
    if (!aWords.length) return false;
    return aWords.every((x) => gWords.some((y) => wordMatch(y, x)));
  });
}
