// ===== Fragen fürs Familien-Weihnachtsquiz =====
// type: "text" = eintippen (accept = weitere richtige Schreibweisen, groups = aus jeder Gruppe ein Begriff)
//       "estimate" = Schätzfrage (Zahl, nächster Tipp bekommt 1 Punkt), display = Anzeige der Lösung
// info = Moderationstipp zum Vorlesen (sieht nur der Quizmaster)
// time = eigene Zeit in Sekunden für diese Frage (optional, sonst gilt der Timer auf der Quizmaster-Seite)

window.QUIZ_VERSION = "Familie – Bibi, Star Wars, Pokémon";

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
        q: "Auf dem heutigen Sprengel-Gelände in der Nordstadt wurde früher etwas Süßes hergestellt. Was?",
        answer: "Schokolade",
        accept: ["schoki", "schokoladen", "kakao", "pralinen", "schokolade und pralinen"],
        info: "Hier stand die Schokoladenfabrik Sprengel („Die echte Sprengel“). Heute deutet nichts mehr darauf hin – die Familie Sprengel stiftete aber das weltberühmte Sprengel Museum."
      },
      {
        type: "text",
        q: "Wie hießen die berüchtigten Punk-Treffen, zu denen ab 1983 Punks aus ganz Deutschland nach Hannover kamen?",
        answer: "Chaostage",
        accept: ["chaos tage", "chaos-tage", "chaostag"],
        info: "Die Chaostage begannen als Protest gegen eine geplante Polizei-Kartei für Punks. 1995 kamen rund 2.000 Punks – in der Nordstadt kam es zu heftigen Straßenschlachten."
      },
      {
        type: "estimate",
        q: "Schätzfrage: Wie viele Punks kamen 1995 zu den heftigsten Chaostagen nach Hannover?",
        answer: 2000,
        display: "rund 2.000 Punks",
        info: "Rund 2.000 Punks aus ganz Deutschland – es waren die schwersten Krawalle der Chaostage, vor allem in der Nordstadt."
      },
      {
        type: "estimate",
        q: "Schätzfrage: Hannover gilt als grünste Großstadt Deutschlands. Wie viele Quadratmeter öffentlich zugängliches Grün hat jede Einwohnerin und jeder Einwohner rechnerisch?",
        answer: 107,
        display: "rund 107 m² pro Person",
        info: "Rund 107 m² pro Kopf – mit Parks, Wald, Kleingärten und Friedhöfen. Gemessen am Grün pro Einwohner ist Hannover seit Jahren die grünste der 50 größten Städte Deutschlands."
      },
      {
        type: "text",
        q: "Bei einer bestimmten Art von Gärten hat Hannover den höchsten Flächenanteil aller deutschen Großstädte. Welche?",
        answer: "Kleingärten",
        accept: ["kleingarten", "schrebergärten", "schrebergarten", "laubenkolonien", "parzellen", "kleingartenanlagen"],
        info: "Hannover hat den höchsten Anteil an Kleingartenflächen aller deutschen Großstädte – Schrebergarten-Hauptstadt sozusagen!"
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
        q: "Die drei bunten Nanas von Niki de Saint Phalle am Leibnizufer heißen Sophie, Charlotte und …?",
        answer: "Caroline",
        accept: ["karoline", "carolin", "karolin"],
        info: "Benannt nach Caroline Herschel (Astronomin), Charlotte Buff (Goethes Vorbild für „Lotte“) und Kurfürstin Sophie. Bei der Aufstellung 1974 gab es heftigen Protest – heute sind sie Hannovers liebstes Fotomotiv."
      }
    ]
  },
  {
    title: "Adel, Köpfe & Klassiker",
    questions: [
      {
        type: "text",
        q: "Das Welfenschloss (heute Uni) wurde ab 1857 für einen König gebaut – der aber nie eingezogen ist. Für welchen?",
        answer: "Georg V.",
        accept: ["georg v", "georg der fünfte", "georg 5", "könig georg v", "georg fünf", "george v"],
        info: "König Georg V. von Hannover ließ es 1857–1866 bauen. 1866 wurde Hannover von Preußen annektiert – der König musste gehen und zog nie ein. Seit 1879 ist dort die Universität."
      },
      {
        type: "estimate",
        q: "Schätzfrage: 1714 wurde Hannovers Kurfürst als Georg I. König von Großbritannien. Wie viele Jahre lang regierten Hannovers Herrscher danach beide Länder gleichzeitig?",
        answer: 123,
        display: "123 Jahre (1714–1837)",
        info: "Die Personalunion dauerte von 1714 bis 1837 – fünf Könige regierten zugleich Großbritannien und Hannover. Erst mit Queen Victoria war Schluss, weil in Hannover keine Frau den Thron erben durfte."
      },
      {
        type: "text",
        q: "Der in Hannover geborene Wilhelm Herschel entdeckte 1781 einen Planeten. Welchen?",
        answer: "Uranus",
        accept: ["den uranus"],
        info: "Herschel war eigentlich Musiker! Am 13. März 1781 entdeckte er mit einem selbst gebauten Teleskop den Uranus – den ersten neuen Planeten seit der Antike. Seine Schwester Caroline ist übrigens die Namensgeberin einer der Nanas."
      },
      {
        type: "text",
        q: "Der Hannoveraner Emil Berliner erfand das Grammophon – und den passenden Tonträger gleich dazu. Welchen?",
        answer: "Schallplatte",
        accept: ["platte", "vinyl", "vinylplatte", "schellackplatte", "plattenspieler"],
        info: "Emil Berliner erfand Grammophon und Schallplatte und gründete mit seinem Bruder 1898 in Hannover die Deutsche Grammophon. Kurios: Seine erste Platte hatte 12 cm Durchmesser – genau wie später die CD."
      },
      {
        type: "text",
        q: "Mit welchem Song gewann die Hannoveranerin Lena 2010 den Eurovision Song Contest?",
        answer: "Satellite",
        accept: ["satelite", "satellit", "sattelite"],
        info: "Lena war erst 19 und hatte kurz vorher an der IGS Roderbruch in Hannover Abitur gemacht. Es war der erste deutsche ESC-Sieg seit Nicole 1982."
      },
      {
        type: "estimate",
        q: "Schätzfrage: Das Neue Rathaus steht auf sumpfigem Boden – auf „Stelzen“ aus Buchenholz. Auf wie vielen Buchenpfählen?",
        answer: 6026,
        display: "6.026 Buchenpfähle",
        info: "Ein ganzer Wald im Untergrund: 6.026 Buchenpfähle tragen das Neue Rathaus."
      },
      {
        type: "text",
        q: "Der Aufzug in der Rathauskuppel fährt schräg (17 Grad). In welchem berühmten Bauwerk gibt es laut Stadt den einzigen vergleichbaren Aufzug?",
        answer: "Eiffelturm",
        accept: ["eiffel", "paris", "im eiffelturm", "eifelturm"],
        info: "Der Bogenaufzug folgt der Krümmung der Kuppel – so etwas gibt es sonst nur im Eiffelturm."
      },
      {
        type: "text",
        q: "Kaiser Wilhelm II. fragte nach den Kosten des Rathauses. Stadtdirektor Tramm soll geantwortet haben: „Zehn Millionen Mark, und alles ___ bezahlt, Majestät.“ Welches Wort fehlt?",
        answer: "bar",
        accept: ["in bar", "bar bezahlt", "alles bar"],
        info: "Hannoverscher Stolz in einem Satz – ob er wirklich so fiel, ist nicht belegt, erzählt wird er trotzdem gern."
      },
      {
        type: "estimate",
        q: "Schätzfrage: Wie lang ist der Rote Faden auf dem Pflaster der Innenstadt – in Kilometern?",
        answer: 4.2,
        display: "4,2 km (36 Sehenswürdigkeiten)",
        info: "4,2 Kilometer, 36 Sehenswürdigkeiten – und jedes Jahr im März streicht das Tiefbauamt ihn mit knapp 70 Litern Farbe neu."
      }
    ]
  },
  {
    title: "Kinderrunde 🎅",
    questions: [
      { type: "text", q: "Wie heißt das Rentier mit der roten, leuchtenden Nase?", answer: "Rudolph", accept: ["rudolf", "rudolph", "rudi", "rudolf das rentier"], info: "Rudolph darf vorne fliegen, weil seine Nase im Nebel den Weg leuchtet." },
      { type: "text", q: "Wie heißt der lustige Schneemann aus dem Film „Die Eiskönigin“?", answer: "Olaf", accept: ["olaf"], info: "Olaf liebt warme Umarmungen – obwohl er ein Schneemann ist!" },
      { type: "text", q: "Wie heißt der grüne, grummelige Kerl, der den Leuten Weihnachten stehlen wollte?", answer: "Grinch", accept: ["der grinch", "grinsch"], info: "Am Ende wird sein Herz drei Nummern größer." },
      { type: "text", q: "Was stellen Kinder am Abend vor dem Nikolaustag vor die Tür?", answer: "Stiefel (oder Schuhe)", accept: ["stiefel", "schuhe", "schuh", "nikolausstiefel", "stiefeln", "gummistiefel"], info: "Wer schön geputzte Stiefel hat, bekommt vielleicht mehr hinein …" },
      { type: "text", q: "Wo wohnt der Weihnachtsmann?", answer: "Am Nordpol", accept: ["nordpol", "lappland", "finnland", "rovaniemi", "arktis"], info: "Viele sagen Nordpol – in Finnland behauptet das Dorf Rovaniemi, er wohne bei ihnen. Beides zählt." },
      { type: "text", q: "Was steckt man einem Schneemann als Nase ins Gesicht?", answer: "Möhre / Karotte", accept: ["möhre", "moehre", "karotte", "karrote", "möhren", "karotten", "mohrrübe", "rübe", "wurzel"], info: "Kohlestücke für die Augen, Möhre für die Nase – und ein alter Topf als Hut." },
      { type: "text", q: "Im Wappen von Hannover ist eine kleine grüne Pflanze zu sehen. Welche? (Tipp: Sie soll Glück bringen.)", answer: "Kleeblatt", accept: ["klee", "kleeblatt", "glücksklee", "kleeblat", "kleblatt"], info: "Das Kleeblatt ist seit Jahrhunderten Hannovers Zeichen – man findet es auch auf Gullydeckeln und Pollern." },
      { type: "estimate", q: "Schätzfrage: Wie viele Rentiere ziehen den Schlitten des Weihnachtsmanns – Rudolph mitgezählt?", answer: 9, display: "9 Rentiere (8 + Rudolph)", info: "Rudolph, Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner und Blitzen." },
      { type: "estimate", q: "Schätzfrage: Wie viele Türchen hat ein ganz normaler Adventskalender?", answer: 24, display: "24 Türchen", info: "Vom 1. bis zum 24. Dezember – heute ist das letzte dran!" }
    ]
  },
  {
    title: "Bibi Blocksberg für Profis 🧹",
    questions: [
      { type: "text", q: "Wie heißt der Hexenbesen von Bibis Mama Barbara?", answer: "Baldrian", accept: ["baldrian", "baldrain", "baldian"], info: "Baldrian – wie das Beruhigungsmittel. Bibis Besen heißt Kartoffelbrei." },
      { type: "text", q: "Wie heißt Bibis Papa mit Vornamen?", answer: "Bernhard", accept: ["bernhard", "bernard", "bernd", "bernhardt"], info: "Alle drei Blocksbergs fangen mit B an: Bibi, Barbara, Bernhard. Papa kann als Einziger nicht hexen." },
      { type: "text", q: "In den allerersten Folgen hat Bibi noch einen kleinen Bruder, der dann einfach verschwindet. Wie heißt er?", answer: "Boris", accept: ["boris"], info: "Boris fährt wegen seines Asthmas zu Verwandten an die Nordsee – und wird danach nie wieder erwähnt." },
      { type: "text", q: "Wie heißt der Sekretär des Neustädter Bürgermeisters?", answer: "Pichler", accept: ["pichler", "paul pichler", "pichel", "pichla"], info: "„Pichler, schreiben Sie!“ – der arme Pichler muss alles für den Bürgermeister erledigen." },
      { type: "text", q: "Mit welchen zwei Worten fangen Bibis Hexsprüche an?", answer: "Eene meene", accept: ["eene meene", "ene mene", "ene meene", "eine meine", "eeene meene", "ene mene hex"], info: "„Eene meene …“ am Anfang, „Hex hex!“ am Schluss." },
      { type: "text", q: "Wie heißt Tinas großer Bruder auf dem Martinshof?", answer: "Holger", accept: ["holger", "holger martin"], info: "Holger ist Reitlehrer auf dem Martinshof und macht die schwere Hofarbeit." },
      { type: "text", q: "Wie heißt der Butler auf Schloss Falkenstein?", answer: "Dagobert", accept: ["dagobert", "butler dagobert"], info: "Dagobert dient Graf Falko von Falkenstein – und dessen Sohn Alexander." },
      { type: "text", q: "Wie heißt die Autorin, die sich Bibi Blocksberg ausgedacht hat?", answer: "Elfie Donnelly", accept: ["elfie donnelly", "donnelly", "elfi donnelly", "elfie donelly", "donelly"], info: "Elfie Donnelly hat Bibi 1980 erfunden – und auch Benjamin Blümchen." },
      { type: "estimate", q: "Schätzfrage: In welchem Jahr erschien die allererste Bibi-Blocksberg-Hörspielfolge?", answer: 1980, display: "1980", info: "Am 4. August 1980 erschien „Hexen gibt es doch“." },
      { type: "estimate", q: "Schätzfrage: In welchem Jahr kam der erste Bibi-Blocksberg-Kinofilm (mit echten Schauspielern) ins Kino?", answer: 2002, display: "2002", info: "„Bibi Blocksberg“ von Hermine Huntgeburth war 2002 der erfolgreichste deutschsprachige Film des Jahres." }
    ]
  },
  {
    title: "Star Wars – Möge die Macht mit euch sein ⚔️",
    questions: [
      { type: "text", q: "Auf welchem Wüstenplaneten wächst Luke Skywalker bei Onkel und Tante auf?", answer: "Tatooine", accept: ["tatooine", "tatoine", "tattooine", "tatuin", "tatooin"], info: "Der Planet mit den zwei Sonnen." },
      { type: "text", q: "Wie hieß Darth Vader, bevor er zur dunklen Seite wechselte (Vor- und Nachname)?", answer: "Anakin Skywalker", groups: [["anakin", "annakin", "anakim"]], accept: ["anakin skywalker"], info: "„Ich bin dein Vater.“ – Anakin ist Lukes und Leias Vater." },
      { type: "text", q: "Auf welchem Sumpfplaneten lebt Yoda im Exil, als Luke ihn findet?", answer: "Dagobah", accept: ["dagobah", "dagoba", "dagobha"], info: "In „Das Imperium schlägt zurück“ trainiert Luke dort bei Yoda." },
      { type: "text", q: "Welche Farbe hat das Lichtschwert von Mace Windu?", answer: "Lila", accept: ["lila", "violett", "lilla", "purpur", "lilafarben"], info: "Samuel L. Jackson wollte unbedingt ein lilafarbenes Lichtschwert – als einziger." },
      { type: "text", q: "Welcher Kopfgeldjäger bringt den in Karbonit eingefrorenen Han Solo zu Jabba?", answer: "Boba Fett", accept: ["boba fett", "boba", "bobafett", "boba fet"], info: "Boba Fett – der bekannteste Kopfgeldjäger der Galaxis." },
      { type: "text", q: "Wie heißt „Baby Yoda“ aus „The Mandalorian“ in Wirklichkeit?", answer: "Grogu", accept: ["grogu", "grogo", "grugu", "grogue"], info: "Lange hieß er nur „das Kind“ – erst in Staffel 2 erfährt man seinen Namen Grogu." },
      { type: "text", q: "Zu welcher Spezies gehört Chewbacca?", answer: "Wookiee", accept: ["wookiee", "wookie", "wooki", "wuki", "wookies", "wookiees"], info: "Wookiees kommen vom Planeten Kashyyyk – mit drei y." },
      { type: "estimate", q: "Schätzfrage: In welchem Jahr kam der allererste Star-Wars-Film in die Kinos (USA)?", answer: 1977, display: "1977", info: "„Krieg der Sterne“ startete im Mai 1977 in den USA, in Deutschland im Februar 1978." },
      { type: "estimate", q: "Schätzfrage: Wie alt wird Yoda?", answer: 900, display: "900 Jahre", info: "„Wenn 900 Jahre alt du wirst, so gut aussehen du nicht wirst.“" }
    ]
  },
  {
    title: "Pokémon – Schnapp sie dir alle! ⚡",
    questions: [
      { type: "text", q: "Welches Pokémon hat die Nummer 1 im Pokédex?", answer: "Bisasam", accept: ["bisasam", "bulbasaur", "bisasm", "bisaasam"], info: "Bisasam ist Nr. 1 – Pikachu erst Nr. 25." },
      { type: "text", q: "Mit welchem Stein entwickelt sich Pikachu zu Raichu?", answer: "Donnerstein", accept: ["donnerstein", "donner stein", "blitzstein", "thunderstone"], info: "Ash wollte das nie – sein Pikachu lehnt den Donnerstein ab." },
      { type: "text", q: "Wie heißt Ashs Heimatstadt?", answer: "Alabastia", accept: ["alabastia", "alabasta", "alabastien", "pallet town"], info: "In Alabastia wohnt auch Professor Eich." },
      { type: "text", q: "Wie heißt Ashs Mutter mit Vornamen?", answer: "Delia", accept: ["delia", "deliah", "delja"], info: "Delia Ketchum – im Haushalt hilft ihr ein Pantimos." },
      { type: "text", q: "Welches Pokémon gehört fest zu Team Rocket und kann als einziges sprechen?", answer: "Mauzi", accept: ["mauzi", "meowth", "mauzie", "mausi"], info: "Mauzi hat sich das Sprechen selbst beigebracht – aus Liebe zu einer Katze." },
      { type: "text", q: "Wie heißt die letzte Entwicklung von Glumanda?", answer: "Glurak", accept: ["glurak", "charizard", "gluurak"], info: "Glumanda → Glutexo → Glurak." },
      { type: "text", q: "Welches riesige Pokémon schläft fast immer und blockiert in den Spielen den Weg?", answer: "Relaxo", accept: ["relaxo", "snorlax", "relaxxo"], info: "Man braucht eine Pokéflöte, um Relaxo aufzuwecken." },
      { type: "estimate", q: "Schätzfrage: Wie viele verschiedene Pokémon gab es in der allerersten Spielgeneration?", answer: 151, display: "151 Pokémon", info: "151 – Mew ist die Nr. 151 und war ursprünglich ein geheimes Pokémon." },
      { type: "estimate", q: "Schätzfrage: In welchem Jahr erschienen die ersten Pokémon-Spiele in Japan?", answer: 1996, display: "1996", info: "Pokémon Rot und Grün kamen 1996 in Japan heraus, in Deutschland 1999." }
    ]
  }
];
