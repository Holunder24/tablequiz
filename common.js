// Gemeinsame Helfer für alle Seiten
const CFG = window.QUIZ_CONFIG;
const TOPIC = {
  state: CFG.room + "/state",
  answer: CFG.room + "/answer",
  join: CFG.room + "/join",
  hello: CFG.room + "/hello",
  draft: CFG.room + "/draft" // was gerade getippt wird (nur für den Quizmaster)
};

// Verbindet sich mit ALLEN Servern aus config.js gleichzeitig.
// Nachrichten gehen über jeden erreichbaren Server – blockiert ein Netz (z. B. Firmen-WLAN)
// einen Server, läuft es über die anderen weiter. Doppelte Nachrichten werden aussortiert.
function connectQuiz({ subscribe, onMessage, onStatus, onConnect }) {
  const list = (CFG.brokers && CFG.brokers.length ? CFG.brokers : [{ url: CFG.broker }]);
  const seen = new Set(), seenOrder = [];
  const states = list.map(() => "connecting");
  const report = () => {
    const on = states.filter((x) => x === "online").length;
    const agg = on ? "online" : states.includes("connecting") ? "connecting" : "offline";
    onStatus && onStatus(agg, on, list.length);
  };
  const clients = list.map((b, i) => {
    const opts = {
      clientId: "tq_" + Math.random().toString(16).slice(2, 12),
      reconnectPeriod: 3000, connectTimeout: 8000, keepalive: 30, clean: true
    };
    if (b.username) { opts.username = b.username; opts.password = b.password; }
    let c;
    try { c = mqtt.connect(b.url, opts); } catch (e) { states[i] = "offline"; return null; }
    c.on("connect", () => { states[i] = "online"; c.subscribe(subscribe, { qos: 1 }); report(); onConnect && onConnect(); });
    c.on("reconnect", () => { if (states[i] !== "online") states[i] = "connecting"; report(); });
    c.on("offline", () => { states[i] = "offline"; report(); });
    c.on("close", () => { states[i] = "offline"; report(); });
    c.on("error", (e) => console.warn("MQTT", b.url, e && e.message));
    c.on("message", (topic, payload) => {
      let data;
      try { data = JSON.parse(payload.toString()); } catch (e) { return; }
      if (data && data._id) {
        if (seen.has(data._id)) return;
        seen.add(data._id); seenOrder.push(data._id);
        if (seenOrder.length > 1000) seen.delete(seenOrder.shift());
      }
      onMessage(topic, data);
    });
    return c;
  });
  report();
  return {
    clients,
    publish(topic, obj, opts) {
      const msg = JSON.stringify(Object.assign({ _id: Math.random().toString(36).slice(2) + Date.now().toString(36) }, obj));
      const live = clients.filter((c, i) => c && states[i] === "online");
      (live.length ? live : clients.filter(Boolean)).forEach((c) => c.publish(topic, msg, Object.assign({ qos: 1 }, opts || {})));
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

function setStatusDot(el, s, on, total) {
  if (!el) return;
  el.dataset.status = s;
  el.title = s === "online" ? `Verbunden (${on} von ${total} Servern)` : s === "connecting" ? "Verbinde…" : "Keine Verbindung";
  el.textContent = (s === "online" ? "live" : s === "connecting" ? "verbinde…" : "offline") + (total > 1 && s === "online" ? ` ${on}/${total}` : "");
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
  // zusammengesetzte Wörter: "Altbier" enthält "Bier", "Kornschnaps" enthält "Korn"
  if (wanted.length >= 4 && given.length > wanted.length && (given.endsWith(wanted) || given.startsWith(wanted))) return true;
  const gs = stem(given), ws = stem(wanted);
  if (gs === ws) return true;
  const tol = typoTol(wanted);
  return tol > 0 && lev(given, wanted) <= tol;
}

// Keyword-Stuffing: viele Begriffe auf einmal ("Amsel Spatz Rebhuhn Fink") oder Alternativen ("Degen oder Florett")
// -> kein automatischer Punkt, der Quizmaster entscheidet selbst.
function isStuffed(q, given) {
  if (!q || q.type !== "text") return false;
  const raw = String(given || "").toLowerCase();
  const g = norm(given); if (!g) return false;
  const gWords = g.split(" ").filter((w) => !STOPWORDS.has(w));
  const variants = (q.accept && q.accept.length ? q.accept : [q.answer]).map(norm); // angezeigte Lösung kann lange Erklärungen enthalten
  let expected = Math.max(1, ...variants.map((a) => a.split(" ").filter((w) => w && !STOPWORDS.has(w)).length));
  if (q.groups) expected = Math.max(expected, q.groups.length);
  if (gWords.length > expected + 1) return true;
  if (raw.split(/\s(?:oder|bzw\.?|or)\s|\/|;/).filter((x) => norm(x)).length >= 2) return true;
  return false;
}
function isCorrect(q, given) {
  const g = norm(given);
  if (!g) return false;
  if (q.type === "choice") return given === q.answer;
  if (String(given).startsWith("🚫")) return false; // Challenge-Modus: Seite verlassen
  if (isStuffed(q, given)) return false;
  const gWords = g.split(" ").filter((w) => !STOPWORDS.has(w));
  // groups: aus jeder Gruppe muss mindestens ein Begriff vorkommen (z. B. ein Bier UND ein Schnaps)
  if (q.groups && q.groups.every((grp) => grp.map(norm).some((x) => gWords.some((y) => wordMatch(y, x))))) return true;
  const accepted = [q.answer].concat(q.accept || []).map(norm);
  return accepted.some((a) => {
    if (g === a) return true;
    // zusammen oder getrennt geschrieben ("Baller Kalle" = "Ballerkalle")
    const gj = g.replace(/ /g, ""), aj = a.replace(/ /g, "");
    // Tippfehler-Toleranz nur, wenn keine kurzen Teile wie "V" oder "II" entscheiden
    const hasShort = a.split(" ").some((w) => w.length <= 2);
    if (gj === aj || (!hasShort && lev(gj, aj) <= typoTol(aj))) return true;
    const aWords = a.split(" ").filter((w) => !STOPWORDS.has(w));
    if (!aWords.length) return false;
    return aWords.every((x) => gWords.some((y) => wordMatch(y, x)));
  });
}

// Zahl aus einer Eingabe lesen: "25.570" = 25570, "12,9" = 12,9, "ca. 1.300 Leute" = 1300
function parseNum(a) {
  let s = String(a == null ? "" : a).replace(/\s/g, "");
  const m = s.match(/-?\d[\d.,]*/);
  if (!m) return NaN;
  s = m[0].replace(/[.,]$/, "");
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, "").replace(",", ".");
  else if (/^-?\d{1,3}(,\d{3})+$/.test(s) && !/\./.test(s)) s = s.replace(/,/g, "");
  else s = s.replace(",", ".");
  return parseFloat(s);
}

// ===== Timer, Schätzungen, Top 3 (gemeinsam für Handys und Beamer) =====
// Countdown: localDeadline ist die Endzeit auf DIESEM Gerät (aus der Restzeit berechnet, damit falsch gehende Uhren egal sind)
function syncDeadline(prev, data, prevQid) {
  if (data.phase !== "question" || data.timerLeft == null || !data.question) return null;
  const nd = Date.now() + data.timerLeft;
  if (!prev || prevQid !== data.question.id || Math.abs(nd - prev) > 1500) return nd;
  return prev;
}
function timerBoxHtml() {
  return `<div class="timer" id="timerBox" hidden><div class="timer-bar"><span id="timerFill"></span></div><div class="timer-txt" id="timerTxt"></div></div>`;
}
function tickTimer(deadline, total) {
  const box = document.getElementById("timerBox");
  if (!box) return;
  if (!deadline) { box.hidden = true; return; }
  box.hidden = false;
  const left = Math.max(0, deadline - Date.now());
  const sec = Math.ceil(left / 1000);
  const fill = document.getElementById("timerFill");
  if (fill) fill.style.width = (total ? Math.min(100, (left / total) * 100) : 0) + "%";
  box.classList.toggle("urgent", sec <= 10);
  document.getElementById("timerTxt").textContent = sec > 0 ? (sec >= 60 ? `⏱️ noch ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")} Min.` : `⏱️ noch ${sec} Sek.`) : "⏰ Zeit ist um!";
}
const fmtNum = (n) => Number(n).toLocaleString("de-DE", { maximumFractionDigits: 2 });
function estimateListHtml(state, myTable, limit) {
  if (!state.question || state.question.type !== "estimate" || state.answerNum == null || !state.given) return "";
  const target = state.answerNum;
  const rows = Object.entries(state.given).map(([t, a]) => {
    const v = parseNum(a);
    return { t: Number(t), a, v, d: isNaN(v) ? Infinity : Math.abs(v - target) };
  }).sort((x, y) => x.d - y.d);
  if (!rows.length) return "";
  const res = state.results || {};
  const shown = limit ? rows.slice(0, limit) : rows;
  return `<div class="estlist"><div class="estlist-h">🎯 ${limit && rows.length > limit ? `Die ${limit} besten Schätzungen` : "Alle Schätzungen"}</div>` + shown.map((r, i) =>
    `<div class="estrow ${res[r.t] > 0 ? "win" : ""} ${r.t === myTable ? "me" : ""}"><span>${i + 1}.</span><span>${esc(tableLabel(r.t, state.names))}</span><span><b>${esc(r.a)}</b>${isFinite(r.d) ? ` <small>(${r.d === 0 ? "genau richtig!" : fmtNum(r.d) + " daneben"})</small>` : ""}</span></div>`).join("") + `</div>`;
}
// Bei der Auflösung: was alle Tische geantwortet haben (Textfragen), gleiche Antworten zusammengefasst
function textAnswersHtml(state, myTable, limit) {
  if (!state.question || state.question.type === "estimate" || !state.given) return "";
  const res = state.results || {};
  const groups = {};
  for (const [t, a] of Object.entries(state.given)) {
    const key = norm(a) || String(a);
    const g = (groups[key] = groups[key] || { a, tables: [], p: 0 });
    g.tables.push(Number(t)); g.p = Math.max(g.p, Number(res[t]) || 0);
  }
  const list = Object.values(groups).sort((x, y) => y.p - x.p || y.tables.length - x.tables.length);
  if (!list.length) return "";
  const shown = limit ? list.slice(0, limit) : list;
  const more = limit && list.length > limit ? `<div class="muted small" style="padding:4px 2px">… und ${list.length - limit} weitere</div>` : "";
  return `<div class="estlist"><div class="estlist-h">💬 Das haben die Tische geantwortet</div>` + shown.map((g) =>
    `<div class="ansrow ${g.p > 0 ? "win" : "wrong"} ${g.tables.includes(myTable) ? "me" : ""}"><span>${g.p >= 1 ? "✅" : g.p > 0 ? "½" : "❌"}</span><span><b>${esc(g.a)}</b></span><span class="small">${g.tables.map((t) => esc(tableLabel(t, state.names))).join(", ")}</span></div>`).join("") + more + `</div>`;
}
function top3Html(scores, names) {
  if (!scores || !scores.length) return "";
  return `<div class="top3"><div class="estlist-h">🏆 Top 3</div>${rankRows(scores.slice(0, 3), names)}</div>`;
}
