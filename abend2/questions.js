// ===== Fragen fürs Familienquiz – 2. Abend =====
// type: "text" = eintippen (accept = weitere richtige Schreibweisen, groups = aus jeder Gruppe ein Begriff)
//       "estimate" = Schätzfrage (Zahl, nächster Tipp bekommt 1 Punkt), display = Anzeige der Lösung
// info = Moderationstipp zum Vorlesen (sieht nur der Quizmaster)

window.QUIZ_VERSION = "2. Abend – Garten, Hypnose, Fechten";

window.QUIZ_ROUNDS = [
  {
    title: "Garten, Vögel & Kleingarten 🐦",
    questions: [
      { type: "text", q: "Welcher Vogel ist der „Vogel des Jahres 2026“?", answer: "Rebhuhn", accept: ["rebhuhn", "rebhühner", "rephuhn", "rebuhn"], info: "Über 184.000 Menschen haben abgestimmt. Das Rebhuhn war schon 1991 Vogel des Jahres – seit Mitte der 1990er sind die Bestände um 87 % eingebrochen. 2027 folgt übrigens die Mehlschwalbe." },
      { type: "text", q: "1971 wurde in Deutschland zum ersten Mal ein „Vogel des Jahres“ gekürt. Welcher Vogel war das?", answer: "Wanderfalke", accept: ["wanderfalke", "wanderfalken", "wander falke"], info: "Der Wanderfalke war damals fast ausgestorben – heute brütet er wieder sogar an Kirchtürmen und Kraftwerken." },
      { type: "text", q: "Welcher Vogel landet bei der großen NABU-Zählung „Stunde der Gartenvögel“ seit Jahren auf Platz 1?", answer: "Haussperling (Spatz)", accept: ["haussperling", "spatz", "spatzen", "sperling", "hausspatz", "haussperlinge"], info: "Der Spatz liegt zwar immer noch vorn, hat 2026 aber 9 % gegenüber dem Vorjahr verloren." },
      { type: "text", q: "Welcher heimische Vogel kann als einziger kopfüber einen Baumstamm hinunterlaufen?", answer: "Kleiber", accept: ["kleiber", "kleiba", "spechtmeise"], info: "Der Kleiber – früher auch „Spechtmeise“ genannt. Er klebt außerdem sein Nestloch mit Lehm passend zu („kleben“ → Kleiber)." },
      { type: "text", q: "Wie heißt Deutschlands kleinster Vogel (nur etwa 5 Gramm schwer)?", answer: "Wintergoldhähnchen", accept: ["wintergoldhähnchen", "goldhähnchen", "sommergoldhähnchen", "wintergoldhaehnchen", "goldhaehnchen"], info: "Wintergoldhähnchen und sein Cousin, das Sommergoldhähnchen, wiegen so viel wie ein Teelöffel Zucker. Beide zählen." },
      { type: "text", q: "Der Schrebergarten ist nach Moritz Schreber aus Leipzig benannt. Welchen Beruf hatte er?", answer: "Arzt", accept: ["arzt", "mediziner", "doktor", "kinderarzt", "orthopäde"], info: "Ein Leipziger Arzt – er selbst hat aber nie einen Kleingarten angelegt. Das machten erst Anhänger nach seinem Tod und benannten den „Schreberplatz“ nach ihm." },
      { type: "text", q: "In welchem Bundesland liegt Gräfenroda, die „Wiege der Gartenzwerge“?", answer: "Thüringen", accept: ["thüringen", "thueringen", "türingen", "thuringen"], info: "Philipp Griebel gründete dort 1874 seine Firma – sie macht bis heute Zwerge aus gebranntem Ton." },
      { type: "estimate", q: "Schätzfrage: Wie viele Quadratmeter darf eine Gartenlaube im Kleingarten laut Gesetz höchstens groß sein?", answer: 24, display: "24 m² (inkl. überdachtem Freisitz)", info: "So steht es im Bundeskleingartengesetz: höchstens 24 m² einschließlich überdachtem Freisitz – und wohnen darf man darin nicht." },
      { type: "estimate", q: "Schätzfrage: Wie viele Kleingärten gibt es in Deutschland?", answer: 870000, display: "rund 870.000", info: "Laut Bundesverband rund 870.000 Kleingärten auf 44.000 Hektar. Hochburg ist Berlin mit 66.000 – Hannover liegt mit 20.000 auf Platz 5." },
      { type: "estimate", q: "Schätzfrage: Wie viele Vögel wurden 2026 bei der „Stunde der Gartenvögel“ im Schnitt pro Garten gezählt?", answer: 28.4, display: "rund 28,4 Vögel pro Garten", info: "2018 waren es noch knapp 34 – der Abwärtstrend setzt sich fort." }
    ]
  },
  {
    title: "Hypnose, Kopf & Körper 🧠",
    questions: [
      { type: "text", q: "Das Wort „Hypnose“ kommt vom griechischen Gott Hypnos. Wofür war er zuständig?", answer: "Schlaf", accept: ["schlaf", "schlafen", "den schlaf", "gott des schlafes", "schlummer"], info: "Hypnos ist der Gott des Schlafes – sein Zwillingsbruder ist Thanatos, der Tod. Dabei ist Hypnose gar kein Schlaf, sondern eine besonders fokussierte Aufmerksamkeit." },
      { type: "text", q: "Welcher Arzt aus Wien heilte im 18. Jahrhundert mit Magneten und dem „animalischen Magnetismus“ – und gilt als Vorläufer der Hypnose?", answer: "Franz Anton Mesmer", accept: ["mesmer", "franz mesmer", "franz anton mesmer", "messmer"], info: "Von ihm kommt das englische Wort „mesmerized“ – gebannt, fasziniert." },
      { type: "text", q: "Welcher schottische Chirurg prägte 1841 den Begriff „Hypnotismus“?", answer: "James Braid", accept: ["braid", "james braid", "brait", "breid"], info: "Braid war skeptisch, besuchte eine Magnetismus-Vorführung und erkannte: Es sind keine Magnete, sondern Entspannung und Suggestion." },
      { type: "text", q: "Welcher US-Psychiater gilt als Vater der modernen Hypnotherapie?", answer: "Milton Erickson", accept: ["erickson", "milton erickson", "milton h. erickson", "ericson", "eriksson", "erikson"], info: "Milton H. Erickson arbeitete mit Geschichten und indirekten Suggestionen statt mit Befehlen – heute heißt das „Erickson’sche Hypnose“." },
      { type: "text", q: "2006 hat der Wissenschaftliche Beirat Psychotherapie die Hypnotherapie anerkannt. Bei welcher Sucht gab es besonders gute Belege für die Wirkung?", answer: "Rauchen (Nikotin)", accept: ["rauchen", "nikotin", "nikotinsucht", "raucherentwöhnung", "zigaretten", "tabak", "rauchsucht"], info: "Anerkannt wurde sie zunächst für Abhängigkeitserkrankungen und psychosomatische Störungen – Rauchstopp ist das Paradebeispiel." },
      { type: "text", q: "Placebo heißt „Ich werde gefallen“. Wie heißt der Gegeneffekt, wenn allein die Erwartung krank macht?", answer: "Nocebo", accept: ["nocebo", "noceboeffekt", "nocebo-effekt", "nozebo"], info: "Nocebo – „Ich werde schaden“. Wer den Beipackzettel liest, bekommt manchmal genau die Nebenwirkungen." },
      { type: "text", q: "Welches Hormon wird oft „Kuschelhormon“ genannt?", answer: "Oxytocin", accept: ["oxytocin", "oxitocin", "oxytozin", "ocytocin"], info: "Wird bei Umarmungen, Stillen und Nähe ausgeschüttet – und senkt Stress." },
      { type: "text", q: "Wie heißt der längste Nerv im menschlichen Körper?", answer: "Ischiasnerv", accept: ["ischias", "ischiasnerv", "ischiadicus", "nervus ischiadicus", "ischiasnerven"], info: "Er reicht vom unteren Rücken bis in den Fuß und ist so dick wie ein kleiner Finger." },
      { type: "text", q: "Der kleinste Muskel des Menschen sitzt im Ohr. Wie heißt er?", answer: "Steigbügelmuskel", accept: ["steigbügelmuskel", "steigbügel", "stapedius", "musculus stapedius", "steigbuegelmuskel"], info: "Kaum einen Millimeter lang – er dämpft laute Geräusche, damit das Innenohr keinen Schaden nimmt." },
      { type: "estimate", q: "Schätzfrage: Forscher in Kanada haben 2020 gezählt, wie viele neue Gedanken ein Mensch pro Tag hat. Wie viele?", answer: 6200, display: "rund 6.200 Gedanken", info: "Die Uni Queen’s hat „Gedankenwürmer“ im Hirnscan gemessen. Die oft zitierten 60.000 Gedanken sind dagegen ein Mythos." },
      { type: "estimate", q: "Schätzfrage: Wie viel Prozent der Energie des Körpers verbraucht das Gehirn – obwohl es nur etwa 2 % des Gewichts ausmacht?", answer: 20, display: "rund 20 %", info: "Ein Fünftel der Energie – Denken ist Schwerstarbeit." }
    ]
  },
  {
    title: "Fechten – En garde! 🤺",
    questions: [
      { type: "text", q: "Mit welchen drei Waffen wird im olympischen Fechten gefochten? (Alle drei nennen!)", answer: "Florett, Degen, Säbel", groups: [["florett", "floret"], ["degen"], ["säbel", "saebel", "sabel"]], info: "Florett und Degen sind reine Stoßwaffen, mit dem Säbel darf man auch hauen." },
      { type: "text", q: "Bei welcher Waffe ist der ganze Körper – vom Kopf bis zum Fuß – Trefferfläche?", answer: "Degen", accept: ["degen"], info: "Beim Florett zählt nur der Rumpf, beim Säbel alles oberhalb der Hüfte mit Kopf und Armen." },
      { type: "text", q: "Bei welcher Waffe darf man nicht nur stechen, sondern auch mit der Klinge schlagen?", answer: "Säbel", accept: ["säbel", "saebel", "sabel", "der säbel"], info: "Treffer zählen mit der Spitze und mit Hieben von Schneide oder Rückschneide." },
      { type: "text", q: "Mit welchem französischen Wort gibt der Kampfrichter das Startsignal?", answer: "Allez!", accept: ["allez", "alle", "allé", "allez!", "ale"], info: "„En garde! – Êtes-vous prêts? – Allez!“ Fechten ist bis heute Französisch." },
      { type: "text", q: "Welche Kleinstadt in Baden-Württemberg gilt als das „Mekka des Fechtens“ in Deutschland?", answer: "Tauberbischofsheim", accept: ["tauberbischofsheim", "tauber bischofsheim", "tauberbischofheim"], info: "Ein Städtchen mit 12.000 Einwohnern holte 1976 und 1984 zwölf olympische Goldmedaillen für Deutschland." },
      { type: "text", q: "Wie hieß der legendäre Trainer aus Tauberbischofsheim, der vorher Friseur war?", answer: "Emil Beck", accept: ["emil beck", "beck"], info: "Emil Beck war weitgehend Autodidakt – und machte Tauberbischofsheim zur „Goldschmiede“." },
      { type: "text", q: "Welche deutsche Florettfechterin wurde 1988 in Seoul Olympiasiegerin im Einzel?", answer: "Anja Fichtel", accept: ["anja fichtel", "fichtel", "fichtel-mauritz", "anja fichtel-mauritz", "fichtl"], info: "Gold, Silber und Bronze gingen an drei Frauen aus Tauberbischofsheim: Fichtel, Bau und Funkenhauser." },
      { type: "text", q: "Beim Florett und Säbel zählt bei gleichzeitigen Treffern nur der, der zuerst angegriffen hat. Wie heißt diese Regel?", answer: "Angriffsrecht / Priorität", accept: ["priorität", "angriffsrecht", "treffervorrecht", "vorrecht", "prioritaet", "angriffsvorrecht", "vortritt"], info: "Beim Degen gibt es das nicht – da zählen gleichzeitige Treffer für beide." },
      { type: "estimate", q: "Schätzfrage: Wie viele Meter ist eine Fechtbahn lang?", answer: 14, display: "14 Meter (1,50 m breit)", info: "Seit 1989 einheitlich 14 Meter für alle drei Waffen." },
      { type: "estimate", q: "Schätzfrage: Seit welchem Jahr ist Fechten olympisch?", answer: 1896, display: "1896 – seit den ersten modernen Spielen", info: "Eine von nur fünf Sportarten, die bei allen modernen Olympischen Spielen dabei waren. Der Degen kam erst 1900 dazu." },
      { type: "estimate", q: "Schätzfrage: Bis wie viele Treffer geht ein K.-o.-Gefecht im Einzel?", answer: 15, display: "15 Treffer (oder 3 × 3 Minuten)", info: "Wer zuerst 15 Treffer hat, gewinnt – sonst entscheidet der Stand nach drei Dritteln à 3 Minuten." }
    ]
  }
];
