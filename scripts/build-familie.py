# Erzeugt die Seiten der Unter-Quizze (familie/, abend2/ …) aus den Hauptseiten.
# Gemeinsame Dateien (Technik, Design) kommen aus dem Hauptordner, config.js und questions.js aus dem jeweiligen Ordner.
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
FOLDERS = {"familie": "Familien-Weihnachtsquiz", "abend2": "Familienquiz – 2. Abend"}
for folder, title in FOLDERS.items():
    for name in ["index.html", "host.html", "screen.html", "qr.html"]:
        s = (root / name).read_text(encoding="utf-8")
        s = re.sub(r'(src|href)="(vendor/|common\.js|style\.css)', lambda m: f'{m.group(1)}="../{m.group(2)}', s)
        s = s.replace("<title>Weihnachts-Tablequiz</title>", f"<title>{title}</title>")
        (root / folder / name).write_text(s, encoding="utf-8")
    print(folder + "/ aktualisiert")
