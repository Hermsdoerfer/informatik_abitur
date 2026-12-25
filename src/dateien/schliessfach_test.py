# Kontrolle zu schliessfach.py
# Beide Dateien in denselben Ordner legen und diese Datei ausfuehren.

import schliessfach as s


def pruefe(text, erwartet, erhalten):
    if erwartet == erhalten:
        print("in Ordnung: ", text)
    else:
        print("FEHLER:     ", text, "| erwartet:", erwartet, "| erhalten:", erhalten)


print()
print("Kontrolle")
fach = s.Schliessfach(7)
fach.verschliessen("1111")
fach.verschliessen("2222")
pruefe("belegtes Fach behaelt seinen Code", "1111", fach.code)
pruefe("oeffnen mit falschem Code", False, fach.oeffnen("0000"))
pruefe("oeffnen mit richtigem Code", True, fach.oeffnen("1111"))
pruefe("Fach ist danach frei", False, fach.belegt)

if hasattr(s, "freies_fach"):
    a, b, c = s.Schliessfach(1), s.Schliessfach(2), s.Schliessfach(3)
    a.verschliessen("1")
    c.verschliessen("3")
    treffer = s.freies_fach([a, b, c])
    pruefe("freies_fach liefert Fach 2", 2, treffer.nummer if treffer else None)
    b.verschliessen("2")
    pruefe("alle belegt: None", None, s.freies_fach([a, b, c]))
else:
    print("fehlt noch:  freies_fach")
