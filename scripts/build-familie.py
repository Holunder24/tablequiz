# Erzeugt die Seiten im Ordner familie/ aus den Hauptseiten.
# Gemeinsame Dateien (Technik, Design) kommen aus dem Hauptordner, config.js und questions.js aus familie/.
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
for name in ["index.html", "host.html", "screen.html", "qr.html"]:
    s = (root / name).read_text(encoding="utf-8")
    s = re.sub(r'(src|href)="(vendor/|common\.js|style\.css)', lambda m: f'{m.group(1)}="../{m.group(2)}', s)
    s = s.replace("<title>Weihnachts-Tablequiz</title>", "<title>Familien-Weihnachtsquiz</title>")
    (root / "familie" / name).write_text(s, encoding="utf-8")
print("familie/ aktualisiert")
