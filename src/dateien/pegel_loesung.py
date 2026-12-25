# Musterloesung zu pegel.py
messwerte = [42, 45, 51, 58, 66, 63, 55]
kellerstand = [-12, -7, -9]     # Grundwasser unter dem Kellerboden


def hoechster(werte):
    """gibt den hoechsten Wert der Liste zurueck"""
    maximum = werte[0]                # nicht mit 0 beginnen
    for wert in werte:
        if wert > maximum:
            maximum = wert
    return maximum


def erste_warnung(werte, grenze):
    """gibt die Stelle (ab 0) des ersten Wertes zurueck,
    der die Grenze erreicht, sonst -1"""
    for i in range(len(werte)):
        if werte[i] >= grenze:
            return i
    return -1                         # erst nach der Schleife


def anstieg(werte):
    """gibt den groessten Anstieg zwischen zwei Messungen
    hintereinander zurueck, ohne Anstieg 0"""
    groesster = 0
    for i in range(1, len(werte)):
        unterschied = werte[i] - werte[i - 1]
        if unterschied > groesster:
            groesster = unterschied
    return groesster


if __name__ == "__main__":
    print(hoechster(messwerte))
    print(erste_warnung(messwerte, 42))
    print(anstieg(messwerte))
