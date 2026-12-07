// ===== Fragen =====
// type: "choice"   = Auswahl (options + answer)
//       "text"     = freie Antwort (answer, optional accept = weitere richtige Schreibweisen).
//                    Kleine Tippfehler werden automatisch toleriert.
//       "estimate" = Schätzfrage (Zahl). Beim Schließen bekommt der Tisch, der am nächsten dran ist, 1 Punkt.
//                    display = wie die Lösung angezeigt wird (optional)
// info = Moderationstipp zum Vorlesen bei der Auflösung (sieht nur der Quizmaster)
// Welche Runde wann gespielt wird, wählst du am Abend auf der Quizmaster-Seite.
// Punkte kannst du als Quizmaster für jede Antwort noch per Klick anpassen (0 / ½ / 1).

window.QUIZ_ROUNDS = [
  {
    title: "Unnützes Weihnachtswissen",
    questions: [
      {
        type: "estimate",
        q: "Schätzfrage: In welchem Jahr wurde „Jingle Bells“ als allererstes Lied im Weltraum gespielt?",
        answer: 1965,
        info: "Im Dezember 1965 meldeten die Gemini-6-Astronauten scherzhaft ein „UFO“ mit Schlitten – und spielten dann auf einer eingeschmuggelten Mundharmonika und Glöckchen „Jingle Bells“."
      },
      {
        type: "text",
        q: "Welche Fastfood-Kette steht in Japan an Weihnachten bei vielen Familien auf dem Tisch?",
        answer: "KFC",
        accept: ["kentucky", "kentucky fried chicken"],
        info: "Das geht auf eine Werbekampagne aus den 1970ern zurück. Heute bestellen viele Japaner ihr Weihnachts-Hähnchen schon Wochen vorher."
      },
      {
        type: "text",
        q: "Was verstecken Norweger an Heiligabend, damit Hexen es nicht klauen und darauf davonfliegen?",
        answer: "Besen",
        accept: ["den besen", "ihre besen", "besenstiel"],
        info: "Nach altem Volksglauben sind an Heiligabend Hexen und böse Geister unterwegs – also kommen alle Besen weg."
      },
      {
        type: "choice",
        q: "In Katalonien schlagen Kinder an Weihnachten mit Stöcken auf einen Holzstamm, bis er Süßigkeiten „kackt“. Wie heißt er?",
        options: ["Tronco Loco", "Caga Tió", "Pupsi Navidad", "El Kackalog"],
        answer: "Caga Tió",
        info: "Der Caga Tió bekommt ein Gesicht und eine Decke, wird im Dezember „gefüttert“ – und an Weihnachten mit Liedern und Stockschlägen zum Geschenke-Machen gebracht."
      },
      {
        type: "estimate",
        q: "Schätzfrage: Wie viele Weihnachtsmänner (die „Jólasveinar“) gibt es in Island?",
        answer: 13,
        info: "Die 13 Weihnachtsgesellen kommen einer nach dem anderen – mit Namen wie Türenknaller, Wurstdieb und Fenstergucker."
      },
      {
        type: "text",
        q: "Welche Stadt schenkt London seit 1947 jedes Jahr den großen Weihnachtsbaum am Trafalgar Square?",
        answer: "Oslo",
        info: "Ein Dankeschön Norwegens für die britische Unterstützung im Zweiten Weltkrieg."
      },
      {
        type: "text",
        q: "Was ist laut Umfragen das beliebteste Heiligabend-Essen der Deutschen?",
        answer: "Kartoffelsalat mit Würstchen",
        accept: ["kartoffelsalat", "würstchen", "wuerstchen", "wurst mit kartoffelsalat"],
        info: "Kein Braten, keine Gans: Der Klassiker an Heiligabend ist schlicht Kartoffelsalat mit Würstchen."
      },
      {
        type: "estimate",
        q: "Schätzfrage: Wie viele Geschenke bekommt man im Lied „The Twelve Days of Christmas“ insgesamt?",
        answer: 364,
        info: "Jeden Tag kommen alle bisherigen Geschenke noch einmal dazu – macht 364. Fast eins für jeden Tag des Jahres."
      }
    ]
  },
  {
    title: "VHV, Versicherungen & Hannover",
    questions: [
      {
        type: "choice",
        q: "Wofür stand die Abkürzung „VHV“ ursprünglich?",
        options: ["Verband Hannoverscher Versicherer", "Vereinigte Haftpflichtversicherung", "Versicherung für Haus & Verkehr", "Viel hilft viel"],
        answer: "Vereinigte Haftpflichtversicherung",
        info: "Heute steht VHV für „Vereinigte Hannoversche Versicherung“ – angefangen hat alles mit Haftpflicht."
      },
      {
        type: "estimate",
        q: "Schätzfrage: In welchem Jahr wurde die VHV gegründet?",
        answer: 1919,
        info: "1919 – direkt nach dem Ersten Weltkrieg, als Selbsthilfe-Einrichtung."
      },
      {
        type: "text",
        q: "Für welche Branche wurde die VHV damals als Selbsthilfe-Einrichtung gegründet?",
        answer: "Bauwirtschaft",
        accept: ["bau", "baugewerbe", "bauunternehmer", "bauindustrie", "baubranche", "bauunternehmen"],
        info: "Gegründet für die Bauwirtschaft – deshalb ist Bau bis heute ein Kerngeschäft der VHV."
      },
      {
        type: "choice",
        q: "Als was startete die Hannoversche Lebensversicherung ursprünglich?",
        options: ["Als Verein preußischer Beamter", "Als Sterbekasse für Pferde", "Als Feuerkasse der Bäcker", "Als Kegelclub mit Rentenkasse"],
        answer: "Als Verein preußischer Beamter",
        info: "Als „Preußischer Beamten-Verein“ sollte sie Beamte und ihre Familien absichern."
      },
      {
        type: "estimate",
        q: "Schätzfrage: Welchen runden Geburtstag (in Jahren) feierte die Hannoversche Lebensversicherung 2025?",
        answer: 150,
        display: "150 Jahre (gegründet 1875)",
        info: "Gegründet 1875 – damit ist die Hannoversche 44 Jahre älter als die VHV selbst."
      },
      {
        type: "text",
        q: "Welche Sparte ist seit 1968 die größte der VHV?",
        answer: "Kfz-Versicherung",
        accept: ["kfz", "auto", "autoversicherung", "kraftfahrt", "kraftfahrzeug", "kfz versicherung", "autos"],
        info: "Seit 1968 ist Kfz die größte Sparte der VHV."
      },
      {
        type: "estimate",
        q: "Schätzfrage: Für wie viele Millionen Dollar wurden Heidi Klums Beine versichert?",
        answer: 2,
        display: "2 Millionen Dollar",
        info: "Und das Kuriose: Ein Bein ist weniger wert – wegen einer Narbe, weil sie als junges Mädchen in Glasscherben gefallen ist."
      },
      {
        type: "text",
        q: "Eine Agentur in Florida verkauft seit 1987 eine Versicherung – und hat sogar schon Schäden bezahlt. Wogegen?",
        answer: "Entführung durch Außerirdische",
        accept: ["außerirdische", "ausserirdische", "aliens", "alien", "ufo", "ufos", "entführung", "alien entführung"],
        info: "Knapp 6.000 Policen wurden verkauft. Für die Schadensmeldung braucht man eigentlich die Unterschrift eines „autorisierten Aliens an Bord“."
      },
      {
        type: "estimate",
        q: "Schätzfrage: Wie viele Versicherungsverträge hatte die VHV Gruppe 2025 – in Millionen?",
        answer: 12.9,
        display: "12,9 Millionen Verträge",
        info: "Rund 12,9 Millionen Verträge im Jahr 2025."
      }
    ]
  },
  {
    title: "Unnützes Hannover-Wissen",
    questions: [
      {
        type: "estimate",
        q: "Schätzfrage: Wie viele Zähne hat ein Leibniz-Butterkeks?",
        answer: 52,
        info: "Genau 52 Zähne – nachzählen ausdrücklich erlaubt."
      },
      {
        type: "text",
        q: "2013 wurde der goldene Leibniz-Keks von der Bahlsen-Fassade geklaut. Unter welchem Namen meldete sich der Dieb?",
        answer: "Krümelmonster",
        accept: ["kruemelmonster", "krumelmonster", "cookie monster", "cookiemonster"],
        info: "Das „Krümelmonster“ forderte Kekse für ein Kinderkrankenhaus. Bahlsen spendete – und der goldene Keks tauchte wieder auf."
      },
      {
        type: "text",
        q: "Der Aufzug in der Rathauskuppel fährt schräg (17 Grad). In welchem berühmten Bauwerk gibt es laut Stadt den einzigen vergleichbaren Aufzug?",
        answer: "Eiffelturm",
        accept: ["eiffel", "paris", "im eiffelturm", "eifelturm"],
        info: "Der Bogenaufzug folgt der Krümmung der Kuppel – so etwas gibt es sonst nur im Eiffelturm."
      },
      {
        type: "estimate",
        q: "Schätzfrage: Auf wie vielen Buchenpfählen steht das Neue Rathaus?",
        answer: 6026,
        display: "6.026 Buchenpfähle",
        info: "Das Rathaus steht auf sumpfigem Boden – deshalb trägt es ein Wald aus 6.026 Buchenpfählen."
      },
      {
        type: "choice",
        q: "Was soll Stadtdirektor Tramm laut Legende geantwortet haben, als Kaiser Wilhelm II. nach den Kosten des Rathauses fragte?",
        options: ["„Fragen Sie lieber nicht, Majestät.“", "„Zehn Millionen Mark, und alles bar bezahlt, Majestät.“", "„Das zahlt die Versicherung, Majestät.“", "„Einen Butterkeks pro Ziegel, Majestät.“"],
        answer: "„Zehn Millionen Mark, und alles bar bezahlt, Majestät.“",
        info: "Hannoverscher Stolz in einem Satz – ob er wirklich so fiel, ist nicht belegt, erzählt wird er trotzdem gern."
      },
      {
        type: "choice",
        q: "Was ist eine „Lüttje Lage“?",
        options: ["Ein Mittagsschlaf auf dem Schützenfest", "Bier und Korn gleichzeitig aus zwei Gläsern trinken", "Ein kleiner Schützenhut", "Eine Bratwurst ohne Brötchen"],
        answer: "Bier und Korn gleichzeitig aus zwei Gläsern trinken",
        info: "Beide Gläser in einer Hand, der Korn läuft ins Bier – wer kleckert, hat verloren. Bitte nicht heute Abend üben!"
      },
      {
        type: "text",
        q: "Wie heißt das Maskottchen des Schützenfests Hannover – eine Zielscheibe mit Beinen?",
        answer: "Ballerkalle",
        accept: ["baller kalle", "baller-kalle"],
        info: "Ballerkalle – mehr muss man dazu nicht sagen."
      },
      {
        type: "estimate",
        q: "Schätzfrage: Wie lang ist der Rote Faden auf dem Pflaster der Innenstadt – in Kilometern?",
        answer: 4.2,
        display: "4,2 km (vorbei an 36 Sehenswürdigkeiten)",
        info: "4,2 Kilometer, 36 Sehenswürdigkeiten – einfach der roten Linie folgen."
      }
    ]
  }
];
