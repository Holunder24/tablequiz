// ===== Fragen =====
// type: "choice"   = Auswahl (options + answer)
//       "text"     = freie Antwort (answer, optional accept = weitere richtige Schreibweisen).
//                    Kleine Tippfehler werden automatisch toleriert.
//       "estimate" = Schätzfrage (Zahl). Beim Schließen bekommt der Tisch, der am nächsten dran ist, 1 Punkt.
//                    display = wie die Lösung angezeigt wird (optional)
// info = Moderationstipp zum Vorlesen bei der Auflösung (sieht nur der Quizmaster)
// Welche Runde wann gespielt wird, wählst du am Abend auf der Quizmaster-Seite.
// Punkte kannst du als Quizmaster für jede Antwort noch per Klick anpassen (0 / ½ / 1).

// Stand der Fragen (wird auf der Quizmaster-Seite angezeigt)
window.QUIZ_VERSION = "23.12. – Timer window.QUIZ_VERSION = "8.12. – 20:30 Uhr"; Top 3";

window.QUIZ_ROUNDS = [
  {
    title: "Unnützes Weihnachtswissen",
    questions: [
      {
        type: "text",
        q: "Welches Lied wurde 1965 als allererstes Lied im Weltraum gespielt?",
        answer: "Jingle Bells",
        accept: ["jinglebells", "jingle bell", "jingel bells"],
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
        type: "text",
        q: "In der Ukraine hängt man traditionell etwas in den Weihnachtsbaum, das bei uns eher weggeputzt wird. Was?",
        answer: "Spinnennetze",
        accept: ["spinnennetz", "spinnweben", "spinnwebe", "spinnen", "spinne", "spinnenweben", "netze"],
        info: "Laut Legende konnte sich eine arme Witwe keinen Baumschmuck leisten. Über Nacht webten Spinnen ihre Netze in den Baum – und die Morgensonne ließ sie golden und silbern glitzern. Daher soll auch das Lametta kommen."
      },
      {
        type: "text",
        q: "In einem Dorf in der Pfalz wird seit 2007 jedes Jahr im Januar eine Weltmeisterschaft ausgetragen – passend nach Weihnachten. In welcher Disziplin?",
        answer: "Weihnachtsbaumwerfen",
        accept: ["weihnachtsbaum werfen", "weihnachtsbäume werfen", "tannenbaumwerfen", "tannenbaum werfen", "tannenbäume werfen", "christbaumwerfen", "christbaum werfen", "baumwerfen", "bäume werfen", "weihnachtsbaum weitwurf", "tannenbaum weitwurf"],
        info: "Die WM im Weihnachtsbaumwerfen findet in Weidenthal statt, einem Dorf mit rund 2.500 Einwohnern. Endlich eine sinnvolle Verwendung für den alten Baum!"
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
        q: "Schätzfrage: Wie viele Kilo Schokolade wurden 2025 in Deutschland hergestellt – umgerechnet pro Einwohner?",
        answer: 12.1,
        display: "12,1 kg pro Kopf",
        info: "Laut Statistischem Bundesamt rund 12,1 Kilo pro Kopf – knapp zweieinhalb Tafeln pro Woche. Ein großer Teil davon geht allerdings in den Export."
      }
    ]
  },
  {
    title: "VHV, Versicherungen & Hannover",
    questions: [
      {
        type: "text",
        q: "Wofür stand die Abkürzung „VHV“ ursprünglich? (Tipp: Es hat nichts mit Hannover zu tun.)",
        answer: "Vereinigte Haftpflichtversicherung",
        accept: ["vereinigte haftpflicht", "vereinigte haftpflichtversicherer", "vereinte haftpflichtversicherung"],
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
        type: "text",
        q: "Für welche Berufsgruppe wurde die Hannoversche Lebensversicherung ursprünglich als Verein gegründet?",
        answer: "Preußische Beamte",
        accept: ["beamte", "beamter", "beamten", "staatsbeamte", "preussische beamte"],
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
        type: "estimate",
        q: "Schätzfrage: Kfz ist heute die größte Sparte der VHV. Seit welchem Jahr?",
        answer: 1968,
        info: "Seit 1968 – also schon seit fast 60 Jahren ist Kfz die Nummer eins bei der VHV."
      },
      {
        type: "text",
        q: "Heidi Klums Beine wurden für rund 2 Millionen Dollar versichert – aber ein Bein ist weniger wert. Warum?",
        answer: "Wegen einer Narbe",
        accept: ["narbe", "glasscherben", "scherben", "in scherben gefallen", "vernarbt"],
        info: "Als junges Mädchen ist sie in Glasscherben gefallen – die Narbe macht das eine Bein laut Versicherer weniger wert."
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
        type: "text",
        q: "Kaiser Wilhelm II. fragte nach den Kosten des Neuen Rathauses. Stadtdirektor Tramm soll geantwortet haben: „Zehn Millionen Mark, und alles ___ bezahlt, Majestät.“ Welches Wort fehlt?",
        answer: "bar",
        accept: ["in bar", "bar bezahlt", "alles bar"],
        info: "Hannoverscher Stolz in einem Satz – ob er wirklich so fiel, ist nicht belegt, erzählt wird er trotzdem gern."
      },
      {
        type: "text",
        q: "Bei einer „Lüttjen Lage“ trinkt man zwei Getränke gleichzeitig aus zwei Gläsern. Welche?",
        answer: "Bier und Korn",
        accept: ["bier und schnaps", "bier und kurzer", "bier und klarer", "bier und weizenkorn"],
        groups: [
          ["bier", "pils", "pilsener", "pilsner", "helles", "weizen", "export", "lager", "herrenhäuser", "gilde", "lindener"],
          ["korn", "schnaps", "kurzer", "klarer", "wacholder", "weizenkorn", "doppelkorn", "kümmel", "köm", "aquavit"]
        ],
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
