# Pegelstaende am Bach in Zentimetern, eine Messung je Stunde
messwerte = [42, 45, 51, 58, 66, 63, 55]
kellerstand = [-12, -7, -9]     # Grundwasser unter dem Kellerboden


def hoechster(werte):
    """gibt den hoechsten Wert der Liste zurueck"""
    maximum = 0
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
        return -1


print(hoechster(messwerte))
print(erste_warnung(messwerte, 42))
