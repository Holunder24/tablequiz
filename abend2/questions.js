// ===== Fragen fürs Familienquiz – 2. Abend =====
// type: "text" = eintippen (accept = weitere richtige Schreibweisen, groups = aus jeder Gruppe ein Begriff)
//       "estimate" = Schätzfrage (Zahl, nächster Tipp bekommt 1 Punkt), display = Anzeige der Lösung
// info = Moderationstipp zum Vorlesen (sieht nur der Quizmaster)

window.QUIZ_VERSION = "2. Abend – 4 Runden";

window.QUIZ_ROUNDS = [
  {
    title: "Garten, Kräuter & Vögel 🌿🐦",
    questions: [
      { type: "text", q: "Welcher Vogel ist der „Vogel des Jahres 2026“?", answer: "Rebhuhn", accept: ["rebhuhn", "rebhühner", "rephuhn", "rebuhn"], info: "Über 184.000 Menschen haben abgestimmt. Das Rebhuhn war schon 1991 Vogel des Jahres – seit Mitte der 1990er sind die Bestände um 87 % eingebrochen. 2027 folgt übrigens die Mehlschwalbe." },
      { type: "text", q: "1971 wurde in Deutschland zum ersten Mal ein „Vogel des Jahres“ gekürt. Welcher Vogel war das?", answer: "Wanderfalke", accept: ["wanderfalke", "wanderfalken", "wander falke"], info: "Der Wanderfalke war damals fast ausgestorben – heute brütet er wieder sogar an Kirchtürmen und Kraftwerken." },
      { type: "text", q: "Welcher Vogel landet bei der großen NABU-Zählung „Stunde der Gartenvögel“ seit Jahren auf Platz 1?", answer: "Haussperling (Spatz)", accept: ["haussperling", "spatz", "spatzen", "sperling", "hausspatz", "haussperlinge"], info: "Der Spatz liegt zwar immer noch vorn, hat 2026 aber 9 % gegenüber dem Vorjahr verloren." },
      { type: "text", q: "Welcher heimische Vogel kann als einziger kopfüber einen Baumstamm hinunterlaufen?", answer: "Kleiber", accept: ["kleiber", "kleiba", "spechtmeise"], info: "Der Kleiber – früher auch „Spechtmeise“ genannt. Er klebt außerdem sein Nestloch mit Lehm passend zu („kleben“ → Kleiber)." },
      { type: "text", q: "Wie heißt Deutschlands kleinster Vogel (nur etwa 5 Gramm schwer)?", answer: "Wintergoldhähnchen", accept: ["wintergoldhähnchen", "goldhähnchen", "sommergoldhähnchen", "wintergoldhaehnchen", "goldhaehnchen"], info: "Wintergoldhähnchen und sein Cousin, das Sommergoldhähnchen, wiegen so viel wie ein Teelöffel Zucker. Beide zählen." },
      { type: "text", q: "In welchem Bundesland liegt Gräfenroda, die „Wiege der Gartenzwerge“?", answer: "Thüringen", accept: ["thüringen", "thueringen", "türingen", "thuringen"], info: "Philipp Griebel gründete dort 1874 seine Firma – sie macht bis heute Zwerge aus gebranntem Ton." },
      { type: "text", q: "Welches Gartenkraut wird wegen seines Geschmacks auch „Maggikraut“ genannt?", answer: "Liebstöckel", accept: ["liebstöckel", "liebstoeckel", "liebstöckl", "lieberstöckel", "levisticum"], info: "Liebstöckel schmeckt tatsächlich wie Maggi-Würze – obwohl gar kein Liebstöckel in der Flasche ist." },
      { type: "text", q: "Mit welcher giftigen Pflanze wird Bärlauch im Wald am häufigsten verwechselt?", answer: "Maiglöckchen (auch Herbstzeitlose)", accept: ["maiglöckchen", "maigloeckchen", "maiglöckchn", "herbstzeitlose", "herbstzeitlos", "aronstab"], info: "Maiglöckchen wachsen oft am gleichen Standort. Tipp: Bärlauch riecht beim Zerreiben nach Knoblauch. Herbstzeitlose und Aronstab zählen auch." },
      { type: "text", q: "Aus der Rinde welches Baumes gewann man früher den Wirkstoff, aus dem später Aspirin wurde?", answer: "Weide", accept: ["weide", "weiden", "weidenrinde", "silberweide", "salweide", "trauerweide"], info: "Weidenrinde enthält Salicin – lateinisch Salix = Weide. Daraus wurde Salicylsäure und schließlich Aspirin." },
      { type: "estimate", q: "Schätzfrage: Aus wie vielen Kräutern besteht die echte „Frankfurter Grüne Soße“?", answer: 7, display: "7 Kräuter", info: "Borretsch, Kerbel, Kresse, Petersilie, Pimpinelle, Sauerampfer, Schnittlauch – der Name ist seit 2016 geschützt." },
      { type: "estimate", q: "Schätzfrage: Wie viele Quadratmeter darf eine Gartenlaube im Kleingarten laut Gesetz höchstens groß sein?", answer: 24, display: "24 m² (inkl. überdachtem Freisitz)", info: "So steht es im Bundeskleingartengesetz: höchstens 24 m² einschließlich überdachtem Freisitz – und wohnen darf man darin nicht." },
      { type: "estimate", q: "Schätzfrage: Wie viele Kleingärten gibt es in Deutschland?", answer: 870000, display: "rund 870.000", info: "Laut Bundesverband rund 870.000 Kleingärten auf 44.000 Hektar. Hochburg ist Berlin mit 66.000 – Hannover liegt mit 20.000 auf Platz 5." }
    ]
  },
  {
    title: "Hypnose, Kopf & Sinne 🧠",
    questions: [
      { type: "text", q: "Das Wort „Hypnose“ kommt vom griechischen Gott Hypnos. Wofür war er zuständig?", answer: "Schlaf", accept: ["schlaf", "schlafen", "den schlaf", "gott des schlafes", "schlummer"], info: "Hypnos ist der Gott des Schlafes – sein Zwillingsbruder ist Thanatos, der Tod. Dabei ist Hypnose gar kein Schlaf, sondern eine besonders fokussierte Aufmerksamkeit." },
      { type: "text", q: "Welcher Arzt aus Wien heilte im 18. Jahrhundert mit Magneten und dem „animalischen Magnetismus“ – und gilt als Vorläufer der Hypnose?", answer: "Franz Anton Mesmer", accept: ["mesmer", "franz mesmer", "franz anton mesmer", "messmer"], info: "Von ihm kommt das englische Wort „mesmerized“ – gebannt, fasziniert." },
      { type: "text", q: "Welcher US-Psychiater gilt als Vater der modernen Hypnotherapie?", answer: "Milton Erickson", accept: ["erickson", "milton erickson", "milton h. erickson", "ericson", "eriksson", "erikson"], info: "Milton H. Erickson arbeitete mit Geschichten und indirekten Suggestionen statt mit Befehlen – heute heißt das „Erickson’sche Hypnose“." },
      { type: "text", q: "2006 hat der Wissenschaftliche Beirat Psychotherapie die Hypnotherapie anerkannt. Bei welcher Sucht gab es besonders gute Belege für die Wirkung?", answer: "Rauchen (Nikotin)", accept: ["rauchen", "nikotin", "nikotinsucht", "raucherentwöhnung", "zigaretten", "tabak", "rauchsucht"], info: "Anerkannt wurde sie zunächst für Abhängigkeitserkrankungen und psychosomatische Störungen – Rauchstopp ist das Paradebeispiel." },
      { type: "text", q: "Placebo heißt „Ich werde gefallen“. Wie heißt der Gegeneffekt, wenn allein die Erwartung krank macht?", answer: "Nocebo", accept: ["nocebo", "noceboeffekt", "nocebo-effekt", "nozebo"], info: "Nocebo – „Ich werde schaden“. Wer den Beipackzettel liest, bekommt manchmal genau die Nebenwirkungen." },
      { type: "text", q: "Welches Hormon wird oft „Kuschelhormon“ genannt?", answer: "Oxytocin", accept: ["oxytocin", "oxitocin", "oxytozin", "ocytocin"], info: "Wird bei Umarmungen, Stillen und Nähe ausgeschüttet – und senkt Stress." },
      { type: "text", q: "Wie heißt der längste Nerv im menschlichen Körper?", answer: "Ischiasnerv", accept: ["ischias", "ischiasnerv", "ischiadicus", "nervus ischiadicus", "ischiasnerven"], info: "Er reicht vom unteren Rücken bis in den Fuß und ist so dick wie ein kleiner Finger." },
      { type: "text", q: "Der kleinste Muskel des Menschen sitzt im Ohr. Wie heißt er?", answer: "Steigbügelmuskel", accept: ["steigbügelmuskel", "steigbügel", "stapedius", "musculus stapedius", "steigbuegelmuskel"], info: "Kaum einen Millimeter lang – er dämpft laute Geräusche, damit das Innenohr keinen Schaden nimmt." },
      { type: "text", q: "Welcher unserer Sinne ist am direktesten mit Gefühlen und Erinnerungen verknüpft – ein Duft und man ist sofort wieder bei Oma?", answer: "Geruchssinn (Riechen)", accept: ["geruch", "geruchssinn", "riechen", "nase", "olfaktorisch", "geruchsinn", "riechsinn"], info: "Riechsignale laufen als einzige direkt ins Gefühls- und Gedächtniszentrum (limbisches System) – ohne Umweg." },
      { type: "estimate", q: "Schätzfrage: Wie viele Grundgeschmacksrichtungen kann unsere Zunge unterscheiden?", answer: 5, display: "5: süß, sauer, salzig, bitter, umami", info: "Umami („herzhaft“) wurde 1908 in Japan entdeckt – und die „Zungenkarte“ mit Zonen ist ein Mythos." },
      { type: "estimate", q: "Schätzfrage: Forscher in Kanada haben 2020 gezählt, wie viele neue Gedanken ein Mensch pro Tag hat. Wie viele?", answer: 6200, display: "rund 6.200 Gedanken", info: "Die Uni Queen’s hat „Gedankenwürmer“ im Hirnscan gemessen. Die oft zitierten 60.000 Gedanken sind dagegen ein Mythos." }
    ]
  },
  {
    title: "Fechten & Bogenschießen 🤺🏹",
    questions: [
      { type: "text", q: "Mit welchen drei Waffen wird im olympischen Fechten gefochten? (Alle drei nennen!)", answer: "Florett, Degen, Säbel", groups: [["florett", "floret"], ["degen"], ["säbel", "saebel", "sabel"]], info: "Florett und Degen sind reine Stoßwaffen, mit dem Säbel darf man auch hauen." },
      { type: "text", q: "Bei welcher Waffe ist der ganze Körper – vom Kopf bis zum Fuß – Trefferfläche?", answer: "Degen", accept: ["degen"], info: "Beim Florett zählt nur der Rumpf, beim Säbel alles oberhalb der Hüfte mit Kopf und Armen." },
      { type: "text", q: "Mit welchem französischen Wort gibt der Kampfrichter das Startsignal?", answer: "Allez!", accept: ["allez", "alle", "allé", "allez!", "ale"], info: "„En garde! – Êtes-vous prêts? – Allez!“ Fechten ist bis heute Französisch." },
      { type: "text", q: "Welche Kleinstadt in Baden-Württemberg gilt als das „Mekka des Fechtens“ in Deutschland?", answer: "Tauberbischofsheim", accept: ["tauberbischofsheim", "tauber bischofsheim", "tauberbischofheim"], info: "Ein Städtchen mit 12.000 Einwohnern holte 1976 und 1984 zwölf olympische Goldmedaillen für Deutschland." },
      { type: "text", q: "Welche deutsche Florettfechterin wurde 1988 in Seoul Olympiasiegerin im Einzel?", answer: "Anja Fichtel", accept: ["anja fichtel", "fichtel", "fichtel-mauritz", "anja fichtel-mauritz", "fichtl"], info: "Gold, Silber und Bronze gingen an drei Frauen aus Tauberbischofsheim: Fichtel, Bau und Funkenhauser." },
      { type: "text", q: "Wie heißt der moderne Sportbogen mit Rollen an den Enden, der das Halten der Sehne leichter macht?", answer: "Compoundbogen", accept: ["compound", "compoundbogen", "compound-bogen", "kompoundbogen", "kompound", "rollenbogen"], info: "Bei Olympia wird mit dem Recurvebogen geschossen, der Compoundbogen ist erst ab 2028 in Los Angeles dabei." },
      { type: "text", q: "Aus welchem Holz war der Bogen von Ötzi – das klassische Bogenholz der Steinzeit?", answer: "Eibe", accept: ["eibe", "eiben", "eibenholz", "taxus"], info: "Ötzis Bogen war 1,82 m lang und noch nicht ganz fertig. Eibe blieb bis ins Mittelalter das wichtigste Bogenholz – auch für Armbrüste." },
      { type: "text", q: "Was musste Wilhelm Tell seinem Sohn vom Kopf schießen?", answer: "Einen Apfel", accept: ["apfel", "einen apfel", "äpfel", "apfl"], info: "Tell schoss übrigens mit einer Armbrust, nicht mit einem Bogen." },
      { type: "text", q: "Welche Berlinerin holte 2016 in Rio die erste olympische Einzelmedaille im Bogenschießen für Deutschland?", answer: "Lisa Unruh", accept: ["lisa unruh", "unruh", "lisa unru"], info: "Silber in Rio, 2021 in Tokio dann Bronze mit der Mannschaft." },
      { type: "estimate", q: "Schätzfrage: Aus wie vielen Metern schießen die Bogenschützen bei Olympia auf die Scheibe?", answer: 70, display: "70 Meter", info: "Die Scheibe ist 122 cm groß – die Zehn in der Mitte nur 12,2 cm. Aus 70 m wirkt das wie ein Kronkorken." },
      { type: "estimate", q: "Schätzfrage: Wie viele Zentimeter Durchmesser hat die olympische Zielscheibe?", answer: 122, display: "122 cm", info: "Zehn Ringe, jeder bringt 1 bis 10 Punkte." },
      { type: "estimate", q: "Schätzfrage: Wie viele Meter ist eine Fechtbahn lang?", answer: 14, display: "14 Meter (1,50 m breit)", info: "Seit 1989 einheitlich 14 Meter für alle drei Waffen." }
    ]
  },
  {
    title: "Draußen in der Natur 🌲",
    questions: [
      { type: "text", q: "Wetterregel: „Morgenrot – Schlechtwetter droht. Abendrot – …?“", answer: "Gutwetterbot’", accept: ["gutwetterbot", "gut wetter bot", "gutwetterbote", "schönwetterbot", "gutes wetter", "gut wetter", "schönes wetter"], info: "Stimmt oft sogar: Bei uns kommt das Wetter meist von Westen – Abendrot heißt, im Westen ist der Himmel klar." },
      { type: "text", q: "In welchem Sternbild steht der Polarstern?", answer: "Kleiner Bär (Kleiner Wagen)", accept: ["kleiner bär", "kleiner wagen", "kleinen bären", "kleinen wagen", "ursa minor", "kleiner baer"], info: "Er ist die Deichselspitze des Kleinen Wagens. Man findet ihn, indem man die Hinterkante des Großen Wagens fünfmal verlängert." },
      { type: "text", q: "Wie heißen die Sternschnuppen, die jedes Jahr im August besonders zahlreich fallen?", answer: "Perseiden", accept: ["perseiden", "perseiden-schwarm", "perseiden schwarm", "perseide", "laurentiustränen", "laurentiustraenen"], info: "Auch „Tränen des Laurentius“ genannt – Höhepunkt um den 12. August." },
      { type: "text", q: "Welcher teure Edelpilz wächst unter der Erde und wird mit Hunden oder Schweinen gesucht?", answer: "Trüffel", accept: ["trüffel", "trueffel", "trüffeln", "trüfel", "weißer trüffel", "schwarzer trüffel"], info: "Weiße Alba-Trüffel kosten mehrere Tausend Euro pro Kilo." },
      { type: "text", q: "Zu welcher Tiergruppe gehören Zecken?", answer: "Spinnentiere (Milben)", accept: ["spinnentiere", "spinnentier", "spinnen", "milben", "milbe", "arachniden"], info: "Zecken haben – wie Spinnen – acht Beine. Insekten haben sechs." },
      { type: "text", q: "In der Jägersprache: Wie nennt man den Schwanz des Hasen?", answer: "Blume", accept: ["blume", "die blume"], info: "Und die Ohren heißen „Löffel“ – daher „jemandem die Löffel langziehen“." },
      { type: "text", q: "Welches heimische Tier fällt Bäume, baut Dämme und war in Deutschland fast ausgerottet?", answer: "Biber", accept: ["biber", "bieber", "europäischer biber"], info: "Heute leben wieder über 40.000 Biber in Deutschland – auch an Leine und Aller." },
      { type: "estimate", q: "Schätzfrage: Wie viele Sekunden zwischen Blitz und Donner bedeuten ungefähr 1 Kilometer Entfernung?", answer: 3, display: "3 Sekunden", info: "Schall schafft etwa 343 m pro Sekunde. Faustregel: Sekunden durch 3 = Kilometer." },
      { type: "estimate", q: "Schätzfrage: Wie viel Prozent der Fläche Deutschlands sind Wald?", answer: 32, display: "rund 32 % (ein Drittel)", info: "11,5 Millionen Hektar – häufigster Baum ist inzwischen die Kiefer, knapp vor der Fichte." },
      { type: "estimate", q: "Schätzfrage: Wie viele Augen hat eine Kreuzspinne?", answer: 8, display: "8 Augen", info: "Trotzdem sieht sie schlecht – sie „liest“ ihr Netz über Erschütterungen." }
    ]
  }
];
