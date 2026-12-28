// ===== Fragen fürs Freunde-Quiz =====
// type: "text" = eintippen (accept = weitere richtige Schreibweisen, groups = aus jeder Gruppe ein Begriff)
//       "estimate" = Schätzfrage (Zahl, nächster Tipp bekommt 1 Punkt), display = Anzeige der Lösung
// info = Moderationstipp zum Vorlesen (sieht nur der Quizmaster)

window.QUIZ_VERSION = "Freunde – 5 Runden";

window.QUIZ_ROUNDS = [
  {
    title: "Trash-TV Germany 📺🔥",
    questions: [
      { type: "text", q: "Welcher Bewohner der allerersten „Big Brother“-Staffel wusste nicht, wer Shakespeare war – und wurde trotzdem zum Kultstar?", answer: "Zlatko (Trpkovski)", accept: ["zlatko", "sladko", "slatko", "zladko", "zlatko trpkovski", "sladdi", "zladdi"], info: "Zlatko flog schon an Tag 41 raus und war trotzdem der größte Star der Staffel. Gewonnen hat John Milz." },
      { type: "text", q: "„Temptation Island“: Wie heißt der Ort, an dem die Paare die Videos ihrer Partner gezeigt bekommen – Tränen garantiert?", answer: "Lagerfeuer", accept: ["lagerfeuer", "am lagerfeuer", "das lagerfeuer", "feuerstelle"], info: "Der Moment, in dem jede Beziehung auf dem Prüfstand steht: „Ich habe Bilder für dich.“" },
      { type: "text", q: "„Are You the One?“: Wie heißt der Ort, an dem ein Paar erfährt, ob es ein Perfect Match ist?", answer: "Matchbox", accept: ["matchbox", "match box", "die matchbox"], info: "Zehn Perfect Matches gilt es zu finden. Mit jedem Fehler schrumpft die Gewinnsumme, die sich alle teilen." },
      { type: "text", q: "Mit welchen zwei Worten wurde Andreas 2011 bei „Frauentausch“ zum Meme?", answer: "„Halt, Stop!“", accept: ["halt stop", "halt stopp", "stop halt", "stopp halt"], info: "Bitte in Originallautstärke vorlesen. Die Szene ist bis heute eines der bekanntesten deutschen Memes." },
      { type: "text", q: "Mit welcher Klamottenmarke wurde Robert Geiss reich – lange vor „Die Geissens“?", answer: "Uncle Sam", accept: ["uncle sam", "unclesam", "onkel sam", "ankel sam"], info: "Fitness- und Sportmode aus den 80ern. 1995 verkaufte er seinen Anteil – für rund 70 Millionen D-Mark. „Roberto Geissini“ kam erst später." },
      { type: "text", q: "Wer wurde 2004 der allererste Dschungelkönig?", answer: "Costa Cordalis", accept: ["costa cordalis", "cordalis", "kosta kordalis", "costa kordalis", "costa"], info: "Der „Anita“-Sänger gewann die Premiere im Januar 2004. Noch im selben Jahr folgte Désirée Nick als erste Königin." },
      { type: "text", q: "Wer moderiert „Bauer sucht Frau“ in Deutschland seit der ersten Staffel?", answer: "Inka Bause", accept: ["inka bause", "bause", "inka", "inka bauser", "inka pause"], info: "Seit 2005 verkuppelt sie Landwirte mit Alliterationen wie „der schüchterne Schweinebauer“." },
      { type: "text", q: "Wer gewann 2006 die erste Staffel von „Germany’s Next Topmodel“?", answer: "Lena Gercke", accept: ["lena gercke", "gercke", "lena gerke", "gerke", "lena gehrke"], info: "„Ich habe heute leider kein Foto für dich“ galt für alle anderen. Danach wurde sie selbst Moderatorin, unter anderem bei „The Voice of Germany“." },
      { type: "estimate", q: "Schätzfrage: Wie viel Euro Siegprämie bekommt der Dschungelkönig?", answer: 100000, display: "100.000 €", info: "Zusätzlich zur Gage. 2026 ging die Krone an Gil Ofarim." },
      { type: "estimate", q: "Schätzfrage: Wie viele Tage dauerte die erste deutsche „Big Brother“-Staffel im Jahr 2000?", answer: 102, display: "102 Tage", info: "Vom 28. Februar bis zum 9. Juni 2000 – rund um die Uhr gefilmt." }
    ]
  },
  {
    title: "Kinderkrankheiten 🤒",
    questions: [
      { type: "text", q: "Wer Windpocken hatte, trägt das Virus ein Leben lang in sich. Welche schmerzhafte Krankheit kann es später auslösen?", answer: "Gürtelrose (Herpes Zoster)", accept: ["gürtelrose", "guertelrose", "herpes zoster", "zoster"], info: "Das Varizella-Zoster-Virus versteckt sich in den Nervenzellen und kann Jahrzehnte später wieder aufwachen." },
      { type: "text", q: "Bei welcher Krankheit bekommt man die berühmte „Himbeerzunge“?", answer: "Scharlach", accept: ["scharlach", "scharlachfieber"], info: "Ausgelöst durch Streptokokken, also Bakterien. Man kann Scharlach deshalb mehrmals bekommen." },
      { type: "text", q: "Wie heißt die Krankheit mit den dicken Hamsterbacken, die der Volksmund „Ziegenpeter“ nennt?", answer: "Mumps", accept: ["mumps", "parotitis"], info: "Die Ohrspeicheldrüsen schwellen an, oft erst auf einer Seite und dann auf beiden." },
      { type: "text", q: "Welche Krankheit kündigt sich durch kleine weiße „Koplik-Flecken“ im Mund an?", answer: "Masern", accept: ["masern", "die masern"], info: "Masern gehören zu den ansteckendsten Krankheiten überhaupt: Ein Kranker steckt im Schnitt 12 bis 18 Ungeschützte an." },
      { type: "text", q: "Bei welcher Krankheit sehen die roten Wangen aus, als hätte das Kind eine Ohrfeige bekommen?", answer: "Ringelröteln", accept: ["ringelröteln", "ringelroeteln", "ringel röteln", "fünfte krankheit"], info: "Heißt auch „fünfte Krankheit“, weil sie auf der alten Liste der Kinderkrankheiten mit Ausschlag Nummer fünf war. Mit Röteln hat sie nichts zu tun." },
      { type: "text", q: "Welche Kita-Krankheit ist nach drei Körperteilen benannt, an denen sie Bläschen macht?", answer: "Hand-Fuß-Mund-Krankheit", accept: ["hand fuß mund", "hand fuß mund krankheit", "hand mund fuß", "hand fuss mund", "handfußmund"], info: "Meist harmlos, aber extrem ansteckend. Nicht verwechseln mit der Maul- und Klauenseuche – die trifft Tiere." },
      { type: "text", q: "Baby hat plötzlich hohes Fieber, und erst wenn es weg ist, kommt der Ausschlag. Wie heißt die Krankheit?", answer: "Drei-Tage-Fieber", accept: ["dreitagefieber", "drei tage fieber", "3 tage fieber", "3tagefieber", "dreitagesfieber", "exanthema subitum", "roseola"], info: "Der Name ist Programm: rund drei Tage Fieber, dann ein kurzer Ausschlag und fertig. Auslöser sind Herpesviren." },
      { type: "text", q: "Wofür steht die Abkürzung „MMR“ bei der Impfung? (Alle drei nennen!)", answer: "Masern, Mumps, Röteln", groups: [["masern"], ["mumps"], ["röteln", "roeteln"]], info: "Ein Piks gegen drei Krankheiten. Kommen Windpocken (Varizellen) dazu, heißt er MMRV." },
      { type: "estimate", q: "Schätzfrage: In welchem Jahr trat in Deutschland die Masern-Impfpflicht für Kita- und Schulkinder in Kraft?", answer: 2020, display: "2020 (am 1. März)", info: "Das Masernschutzgesetz gilt seit dem 1. März 2020 – nur Tage bevor Corona alles andere verdrängte." },
      { type: "estimate", q: "Schätzfrage: Keuchhusten hat in China einen Spitznamen, der verrät, wie lange er dauert. Wie viele Tage stecken in dem Namen?", answer: 100, display: "100 – der „100-Tage-Husten“", info: "Übertrieben ist das kaum: Die Hustenanfälle können sich tatsächlich über viele Wochen ziehen." }
    ]
  },
  {
    title: "Anime 🍥",
    questions: [
      { type: "text", q: "Welches Tier steckt als Dämon mit neun Schwänzen in Naruto?", answer: "Fuchs (Kurama)", accept: ["fuchs", "neunschwänziger fuchs", "kurama", "kyubi", "kyuubi", "fuchsgeist"], info: "Kurama, der Neunschwänzige. Deshalb hat Naruto auch die Schnurrhaar-Striche im Gesicht." },
      { type: "text", q: "„Death Note“: Nach welchem Obst ist der Todesgott Ryuk süchtig?", answer: "Äpfel", accept: ["apfel", "äpfel", "aepfel"], info: "Ohne Äpfel bekommt Ryuk richtige Entzugserscheinungen und verrenkt sich." },
      { type: "text", q: "„Attack on Titan“: Wie heißt die äußerste der drei Mauern, die der Kolossale Titan durchbricht?", answer: "Mauer Maria", accept: ["maria", "mauer maria", "wall maria"], info: "Von außen nach innen: Maria, Rose und Sina." },
      { type: "text", q: "Wie heißt Sailor Moon im echten Leben? (Der Vorname reicht)", answer: "Bunny Tsukino", accept: ["bunny", "bunny tsukino", "usagi", "usagi tsukino"], info: "Im Original heißt sie Usagi, also „Hase“. Daraus wurde im Deutschen Bunny." },
      { type: "text", q: "Wie heißt Detektiv Conan wirklich, bevor er zum Grundschüler schrumpft?", answer: "Shinichi Kudo", accept: ["shinichi kudo", "shinichi", "kudo", "shinishi kudo", "schinitschi kudo", "shin'ichi kudo", "kudo shinichi"], info: "Das Gift der Schwarzen Organisation ließ ihn schrumpfen. „Conan Edogawa“ hat er sich von zwei Krimiautoren geliehen: Conan Doyle und Edogawa Ranpo." },
      { type: "text", q: "„Demon Slayer“: Was trägt Nezuko im Mund, damit sie niemanden beißt?", answer: "Ein Bambusrohr", accept: ["bambus", "bambusrohr", "bambusstück", "bambusstock"], info: "Giyu hat es ihr gleich am Anfang verpasst." },
      { type: "text", q: "„Chihiros Reise ins Zauberland“: In welche Tiere verwandeln sich Chihiros Eltern?", answer: "Schweine", accept: ["schweine", "schwein", "in schweine", "säue"], info: "Weil sie sich ungefragt am Essen der Götter bedienen. Der Film von Studio Ghibli gewann 2003 den Oscar." },
      { type: "text", q: "„Jujutsu Kaisen“: Welches verfluchte Körperteil verschluckt Yuji Itadori?", answer: "Einen Finger (von Sukuna)", accept: ["finger", "einen finger", "sukunas finger", "finger von sukuna"], info: "Insgesamt gibt es 20 Finger von Ryomen Sukuna. Er hatte nämlich vier Arme." },
      { type: "estimate", q: "Schätzfrage: „Dragon Ball Z“ – Vegeta zerquetscht seinen Scouter, weil Son-Gokus Kampfkraft über … liegt. Welche Zahl nennt er im japanischen Original?", answer: 8000, display: "über 8.000", info: "Das Meme „It’s over 9000!“ kommt aus der englischen Fassung. Im Original und in der deutschen Fassung sind es 8.000." },
      { type: "estimate", q: "Schätzfrage: „One Piece“ – Wie viele Millionen Berry betrug Ruffys allererstes Kopfgeld? (Zahl in Millionen)", answer: 30, display: "30 Millionen Berry", info: "Das gab es nach dem Sieg über Arlong. Inzwischen steht er bei 3 Milliarden." }
    ]
  },
  {
    title: "Games 🎮",
    questions: [
      { type: "text", q: "„The Witcher“: Wie heißt das Pferd von Geralt?", answer: "Plötze (engl. Roach)", accept: ["plötze", "ploetze", "roach", "plotka", "plötzchen"], info: "Geralt nennt einfach jedes seiner Pferde Plötze. Eine Plötze ist eigentlich ein Fisch, und gern steht sie im Spiel auf Dächern." },
      { type: "text", q: "Wie heißt das Kartenspiel in „The Witcher 3“, für das man gern mal die Weltrettung vergisst?", answer: "Gwint (engl. Gwent)", accept: ["gwint", "gwent", "gwynt"], info: "„Wie wär’s mit einer Runde Gwint?“ Das Spiel war so beliebt, dass es später ein eigenes bekam." },
      { type: "text", q: "„Zelda: Ocarina of Time“: Wie heißt die Fee, die Link mit „Hey! Listen!“ nervt?", answer: "Navi", accept: ["navi", "nawi"], info: "Der Name kommt von „Navigation“ – sie ist also quasi das erste nervige Navi." },
      { type: "text", q: "In welcher Währung zahlt man bei „Animal Crossing“ die Schulden bei Tom Nook ab?", answer: "Sternis (engl. Bells)", accept: ["sternis", "sterni", "bells", "sternies"], info: "Nook verlangt immerhin keine Zinsen und setzt keine Frist. Fairer als jede echte Bank." },
      { type: "text", q: "Wie heißt der Held von „GTA: San Andreas“?", answer: "Carl Johnson (CJ)", accept: ["cj", "c j", "carl johnson", "carl", "karl johnson"], info: "„Ah shit, here we go again.“ Das Meme kommt ganz vom Anfang des Spiels." },
      { type: "text", q: "In welchem fiktiven US-Bundesstaat spielt „GTA VI“?", answer: "Leonida", accept: ["leonida", "leonidas"], info: "Die Rockstar-Version von Florida, samt Vice City. Das Spiel kam am 19. November 2026 heraus." },
      { type: "text", q: "Welches grüne Minecraft-Monster schleicht sich lautlos an und explodiert?", answer: "Creeper", accept: ["creeper", "kreeper", "kriper", "creper"], info: "Der Creeper entstand aus Versehen: Beim Schweine-Modell waren Höhe und Länge vertauscht." },
      { type: "text", q: "Wie hieß Super Mario ursprünglich, als er 1981 in „Donkey Kong“ zum ersten Mal auftauchte?", answer: "Jumpman", accept: ["jumpman", "jump man", "jumpmän"], info: "Und er war Zimmermann, nicht Klempner. „Mario“ soll er nach dem Vermieter des Nintendo-Lagers in den USA heißen." },
      { type: "estimate", q: "Schätzfrage: Wie viele Krog-Samen sind in „Zelda: Breath of the Wild“ versteckt?", answer: 900, display: "900 Krog-Samen", info: "Wer alle findet, bekommt als Belohnung – einen goldenen Haufen Kacke. Kein Witz." },
      { type: "estimate", q: "Schätzfrage: In welchem Jahr kam „GTA V“ heraus?", answer: 2013, display: "2013 (am 17. September)", info: "Damals noch für PS3 und Xbox 360. Bis zum Nachfolger vergingen über 13 Jahre." }
    ]
  },
  {
    title: "Pokémon ⚡",
    questions: [
      { type: "text", q: "Wie heißen die drei Starter-Pokémon aus Rot und Blau? (Alle drei nennen!)", answer: "Bisasam, Glumanda, Schiggy", groups: [["bisasam", "bisasamm"], ["glumanda", "glumander"], ["schiggy", "schiggi", "shiggy"]], info: "Nummer 1, 4 und 7 im Pokédex. Jetzt darf der Tisch fünf Minuten streiten, wer der beste ist." },
      { type: "text", q: "Wo will das Pikachu von Ash auf keinen Fall rein?", answer: "In seinen Pokéball", accept: ["pokeball", "pokéball", "in den pokeball", "poke ball"], info: "Deshalb sitzt es seit Folge 1 auf seiner Schulter oder läuft nebenher." },
      { type: "text", q: "Welches sprechende Pokémon gehört zu Jessie und James von Team Rocket?", answer: "Mauzi", accept: ["mauzi", "mautzi", "meowth", "mauzie"], info: "„Miauz, genau!“ Sprechen hat es sich selbst beigebracht, um eine Katzendame zu beeindrucken." },
      { type: "text", q: "Welches Pokémon singt alle in den Schlaf und malt ihnen danach beleidigt das Gesicht voll?", answer: "Pummeluff", accept: ["pummeluff", "pumeluff", "pummeluf", "jigglypuff"], info: "Mit einem Mikrofon, das eigentlich ein Filzstift ist." },
      { type: "text", q: "Wozu entwickelt sich das nutzlose Karpador?", answer: "Garados", accept: ["garados", "gyarados", "garrados"], info: "Vom schwächsten Pokémon zum Monster – auf Level 20. Vorbild ist eine chinesische Legende: Ein Karpfen, der den Wasserfall hochschwimmt, wird zum Drachen." },
      { type: "text", q: "Welches legendäre Pokémon wurde aus dem Erbgut von Mew geklont?", answer: "Mewtu", accept: ["mewtu", "mewtwo", "mewto", "mew tu"], info: "Nummer 150 im Pokédex und der Star des ersten Kinofilms." },
      { type: "text", q: "Aus welcher Stadt kommt Ash?", answer: "Alabastia", accept: ["alabastia", "alabasta", "pallet town"], info: "Dort hat auch Professor Eich sein Labor." },
      { type: "text", q: "Welches Pokémon schläft in den ersten Spielen mitten auf der Straße und lässt niemanden vorbei?", answer: "Relaxo", accept: ["relaxo", "snorlax", "relaxxo"], info: "Wecken kann man es nur mit der Pokéflöte." },
      { type: "estimate", q: "Schätzfrage: Wie viele Kilo wiegt Relaxo laut Pokédex?", answer: 460, display: "460 kg", info: "Bei 2,10 Metern Größe. Satt ist es angeblich erst nach 400 Kilo Futter am Tag." },
      { type: "estimate", q: "Schätzfrage: In wie viele verschiedene Pokémon kann sich Evoli entwickeln?", answer: 8, display: "8 Entwicklungen", info: "Aquana, Blitza, Flamara, Psiana, Nachtara, Folipurba, Glaziola und Feelinara." }
    ]
  }
];
