// ===== Fragen fürs Familien-Weihnachtsquiz =====
// type: "text" = eintippen (accept = weitere richtige Schreibweisen, groups = aus jeder Gruppe ein Begriff)
//       "estimate" = Schätzfrage (Zahl, nächster Tipp bekommt 1 Punkt), display = Anzeige der Lösung
// info = Moderationstipp zum Vorlesen (sieht nur der Quizmaster)
// time = eigene Zeit in Sekunden für diese Frage (optional, sonst gilt der Timer auf der Quizmaster-Seite)

window.QUIZ_VERSION = "Familie – 23.12. 24 Uhr";

window.QUIZ_ROUNDS = [
  {
    title: "Unnützes Weihnachtswissen",
    questions: [
      {
        type: "text",
        q: "Welches Lied wurde 1965 als allererstes Lied im Weltraum gespielt?",
        answer: "Jingle Bells",
        accept: ["jinglebells", "jingle bell", "jingel bells"],
        info: "Die Gemini-6-Astronauten meldeten scherzhaft ein „UFO“ mit Schlitten – und spielten dann auf einer eingeschmuggelten Mundharmonika und Glöckchen „Jingle Bells“."
      },
      {
        type: "text",
        q: "Welche Fastfood-Kette steht in Japan an Weihnachten bei vielen Familien auf dem Tisch?",
        answer: "KFC",
        accept: ["kentucky", "kentucky fried chicken"],
        info: "Das geht auf eine Werbekampagne aus den 1970ern zurück. Viele Japaner bestellen ihr Weihnachts-Hähnchen schon Wochen vorher."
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
        accept: ["spinnennetz", "spinnweben", "spinnwebe", "spinnen", "spinne", "spinnenweben"],
        info: "Laut Legende konnte sich eine arme Witwe keinen Baumschmuck leisten. Über Nacht webten Spinnen Netze in den Baum – und die Morgensonne ließ sie golden und silbern glitzern. Daher soll auch das Lametta kommen."
      },
      {
        type: "text",
        q: "In einem Dorf in der Pfalz gibt es seit 2007 jedes Jahr im Januar eine Weltmeisterschaft – passend nach Weihnachten. In welcher Disziplin?",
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
        info: "Laut Statistischem Bundesamt rund 12,1 Kilo pro Kopf – knapp zweieinhalb Tafeln pro Woche. Ein großer Teil geht allerdings in den Export."
      }
    ]
  },
  {
    title: "Linden, Neustadt & Lindwedel",
    questions: [
      {
        type: "text",
        q: "Wie nennen sich echte Lindener selbst? (Tipp: Es gibt sogar eine Skulptur von einem spielenden Jungen mit diesem Namen.)",
        answer: "Butjer",
        accept: ["lindener butjer", "butjers", "butscher"],
        info: "Lindener nennen sich „Butjer“ – die Skulptur „Lindener Butjer“ von Ulrike Enders zeigt einen kleinen Jungen beim Spielen."
      },
      {
        type: "text",
        q: "Bevor Linden 1885 Stadt wurde, war es das „größte ___ Preußens“. Welches Wort fehlt?",
        answer: "Dorf",
        accept: ["dörfchen"],
        info: "Linden galt als „größtes Dorf Preußens“ – mitten in der Industrialisierung, direkt am Westrand Hannovers."
      },
      {
        type: "estimate",
        q: "Schätzfrage: Wie viele Einwohner hatte Linden 1885, als es endlich Stadt wurde?",
        answer: 25570,
        display: "25.570 Einwohner",
        info: "Ganze 25.570 Menschen – und trotzdem offiziell noch ein Dorf. 1920 wurden Linden und Hannover dann vereinigt."
      },
      {
        type: "text",
        q: "Welche weltberühmte Philosophin wurde 1906 in Linden geboren?",
        answer: "Hannah Arendt",
        accept: ["arendt", "hanna arendt"],
        info: "Hannah Arendt kam 1906 in Linden zur Welt – heute ist sie eine der bekanntesten politischen Denkerinnen des 20. Jahrhunderts."
      },
      {
        type: "text",
        q: "Die Hanomag aus Linden brachte 1924 einen kleinen, eckigen Wagen heraus. Welchen Spitznamen gab ihm der Volksmund – nach einem Brot?",
        answer: "Kommissbrot",
        accept: ["kommißbrot", "komissbrot", "kommisbrot", "kommiss brot"],
        info: "Wegen seiner kastenförmigen Form hieß der Hanomag-Kleinwagen im Volksmund „Kommissbrot“."
      },
      {
        type: "text",
        q: "Welcher berühmte Universalgelehrte liegt in der Neustädter Kirche in der Calenberger Neustadt begraben?",
        answer: "Gottfried Wilhelm Leibniz",
        accept: ["leibniz", "leibnitz", "g w leibniz"],
        info: "Leibniz wurde 1716 in der Neustädter Hof- und Stadtkirche beigesetzt. Sein Grab war danach jahrzehntelang unbeschriftet und geriet fast in Vergessenheit. Heute steht darauf: „OSSA LEIBNITII“ – die Gebeine von Leibniz."
      },
      {
        type: "text",
        q: "Die Calenberger Neustadt liegt zwischen Ihme und Leine. Hannover nennt sie deshalb seine „größte ___“. Welches Wort fehlt?",
        answer: "Insel",
        accept: ["flussinsel"],
        info: "Zwischen Ihme und Leine gelegen, ist die Calenberger Neustadt Hannovers „größte Insel“."
      },
      {
        type: "text",
        q: "In Lindwedel und Hope wurde ab 1907 ein Rohstoff aus der Erde geholt. Welcher?",
        answer: "Kali",
        accept: ["kalisalz", "kalisalze", "kalium", "pottasche", "salz", "kalibergbau"],
        info: "Ab 1907 wurde im Schacht Adolfsglück und ab 1909 in Hope Kali abgebaut. Ein altes Förderrad und Infotafeln erinnern noch heute daran."
      },
      {
        type: "estimate",
        q: "Schätzfrage: Wie viele Einwohner hat die Gemeinde Lindwedel (mit Hope) ungefähr?",
        answer: 2729,
        display: "rund 2.700 (2021: 2.729)",
        info: "Lindwedel und Hope zusammen haben rund 2.700 Einwohner. Erstmals erwähnt wurde Lindwedel übrigens schon im Jahr 1304."
      },
      {
        type: "text",
        q: "2013 wurde der goldene Leibniz-Keks von der Bahlsen-Fassade geklaut. Unter welchem Namen meldete sich der Dieb?",
        answer: "Krümelmonster",
        accept: ["kruemelmonster", "krumelmonster", "cookie monster", "cookiemonster"],
        info: "Das „Krümelmonster“ forderte Kekse für ein Kinderkrankenhaus. Bahlsen spendete – und der goldene Keks tauchte wieder auf."
      },
      {
        type: "estimate",
        q: "Schätzfrage: Wie viele Zähne hat ein Leibniz-Butterkeks?",
        answer: 52,
        info: "Genau 52 Zähne – nachzählen ausdrücklich erlaubt!"
      }
    ]
  },
  {
    title: "Hannover kreuz & quer: Nordstadt, Glocksee & Co.",
    questions: [
      {
        type: "estimate",
        q: "Schätzfrage: Hannover ist berühmt für seine vielen Kioske. Wie viele zählte eine Studie der Uni Hannover 2013 im Stadtgebiet?",
        answer: 341,
        display: "341 Kioske",
        info: "341 Kioske – umgerechnet auf die Fläche ein bundesweiter Spitzenwert. Besucher aus anderen Regionen wundern sich oft über die vielen „Kleinläden um die Ecke“."
      },
      {
        type: "text",
        q: "Wie nennen die Lindener das gesellige Treffen mit Kiosk-Getränk auf der Limmerstraße?",
        answer: "Limmern",
        accept: ["limmer", "limmern gehen", "zum limmern"],
        info: "Beim „Limmern“ trifft man sich bei schönem Wetter auf der Limmerstraße zum Klönen, Essen und Trinken – Hannovers Kiosk-Kultur in Reinform."
      },
      {
        type: "text",
        q: "In der Nordstadt sagt jeder „E-Damm“. Wie heißt die Straße richtig?",
        answer: "Engelbosteler Damm",
        accept: ["engelbosteler", "engelbostler damm", "engelbosteldamm"],
        info: "Der Engelbosteler Damm ist die Hauptschlagader der Nordstadt – mit Cafés, Läden und bunten Fassaden."
      },
      {
        type: "text",
        q: "Das Welfenschloss in der Nordstadt wurde nie als Schloss genutzt. Was ist seit 1879 darin untergebracht?",
        answer: "Universität",
        accept: ["uni", "leibniz universität", "leibniz uni", "hochschule", "technische hochschule", "uni hannover"],
        info: "König Georg V. ließ es 1857–1866 bauen, ist aber nie eingezogen. Seit 1879 sitzt dort die Universität – heute die Leibniz Universität."
      },
      {
        type: "text",
        q: "Die Glockseeschule in Hannover ist bekannt dafür, dass es dort etwas nicht gibt, was an anderen Schulen für viel Stress sorgt. Was?",
        answer: "Noten",
        accept: ["keine noten", "zensuren", "schulnoten", "zeugnisnoten", "zeugnisse"],
        info: "Die Glockseeschule ist eine staatliche Schule mit besonderem Profil: kleine, altersgemischte Gruppen – und keine Noten."
      },
      {
        type: "estimate",
        q: "Schätzfrage: In welchem Jahr wurde das Jugendzentrum Glocksee gegründet?",
        answer: 1972,
        info: "1972 – damit ist die Glocksee eines der ältesten selbstverwalteten Jugendzentren Deutschlands. Älter ist nur das UJZ Kornstraße – in der Nordstadt!"
      },
      {
        type: "estimate",
        q: "Schätzfrage: Wie viele Hektar ist Hannovers Stadtwald Eilenriede groß? (Tipp: Ein Fußballfeld ist etwa 1 Hektar.)",
        answer: 640,
        display: "rund 640 Hektar",
        info: "Rund 640 Hektar – fast doppelt so groß wie der Central Park in New York!"
      },
      {
        type: "text",
        q: "Welche weltberühmte Rockband aus Hannover landete 1990 mit „Wind of Change“ einen Welthit?",
        answer: "Scorpions",
        accept: ["die scorpions", "scorpion", "skorpions"],
        info: "Die Scorpions aus Hannover – „Wind of Change“ wurde zur Hymne der Wendezeit."
      }
    ]
  },
  {
    title: "Weihnachten in Film & Musik",
    questions: [
      {
        type: "text",
        q: "Welche Band sang 1984 „Last Christmas“?",
        answer: "Wham!",
        accept: ["wham", "george michael"],
        info: "Wham! mit George Michael und Andrew Ridgeley – seit 1984 jedes Jahr wieder im Radio."
      },
      {
        type: "estimate",
        q: "Schätzfrage: In welchem Jahr erschien Mariah Careys „All I Want for Christmas Is You“?",
        answer: 1994,
        info: "1994 – und seitdem klettert der Song jedes Jahr im Dezember wieder in die Charts."
      },
      {
        type: "text",
        q: "„Kevin – Allein zu Haus“: In welche Stadt fliegt die Familie – ohne Kevin?",
        answer: "Paris",
        info: "Die Familie fliegt nach Paris, Kevin bleibt allein in Chicago zurück – und verteidigt das Haus gegen zwei Einbrecher."
      },
      {
        type: "text",
        q: "Wie heißt der Hund des Grinch?",
        answer: "Max",
        info: "Max muss sich als Rentier verkleiden und den Schlitten ziehen – der eigentliche Held des Films."
      },
      {
        type: "text",
        q: "„Drei Haselnüsse für Aschenbrödel“: Was steckt in der dritten Haselnuss?",
        answer: "Brautkleid",
        accept: ["hochzeitskleid", "ein brautkleid", "kleid für die hochzeit"],
        info: "Erst ein Jagdgewand, dann ein Ballkleid – und in der dritten Nuss das Brautkleid."
      },
      {
        type: "text",
        q: "Wie heißt das Rentier mit der roten Nase?",
        answer: "Rudolph",
        accept: ["rudolf", "rudi"],
        info: "Rudolph mit der leuchtenden Nase führt bei Nebel den Schlitten des Weihnachtsmanns an."
      },
      {
        type: "text",
        q: "„Schöne Bescherung“ (1989): Wie heißt die chaotische Familie mit den 25.000 Lichtern am Haus?",
        answer: "Griswold",
        accept: ["griswolds", "familie griswold", "die griswolds"],
        info: "Clark Griswold will das perfekte Familien-Weihnachten – und legt mit seiner Lichterkette das halbe Stromnetz lahm."
      },
      {
        type: "estimate",
        q: "Schätzfrage: Aus welchem Jahr stammt die bekannte Verfilmung „Der kleine Lord“ mit Alec Guinness?",
        answer: 1980,
        info: "1980 – und in vielen Familien läuft er bis heute jedes Jahr an Weihnachten."
      }
    ]
  }
];
