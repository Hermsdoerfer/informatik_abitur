# Kontrolle zu pegel.py
# Beide Dateien in denselben Ordner legen und diese Datei ausfuehren.

import pegel as p


def pruefe(text, erwartet, erhalten):
    if erwartet == erhalten:
        print("in Ordnung: ", text)
    else:
        print("FEHLER:     ", text, "| erwartet:", erwartet, "| erhalten:", erhalten)


print()
print("Kontrolle")
pruefe("hoechster bei den Messwerten", 66, p.hoechster([42, 45, 51, 58, 66, 63, 55]))
pruefe("hoechster bei negativen Werten", -7, p.hoechster([-12, -7, -9]))
pruefe("Warnung gleich zu Beginn", 0, p.erste_warnung([42, 45, 51], 42))
pruefe("Warnung in der Mitte", 3, p.erste_warnung([42, 45, 51, 58, 66], 55))
pruefe("keine Warnung", -1, p.erste_warnung([42, 45, 51], 90))

if hasattr(p, "anstieg"):
    pruefe("anstieg bei den Messwerten", 8, p.anstieg([42, 45, 51, 58, 66, 63, 55]))
    pruefe("anstieg, wenn das Wasser faellt", 0, p.anstieg([50, 44, 41]))
else:
    print("fehlt noch:  anstieg")
