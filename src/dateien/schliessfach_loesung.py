# Schliessfaecher im Hallenbad
# Musterloesung

class Schliessfach:
    def __init__(self, nummer):
        self.nummer = nummer
        self.belegt = False
        self.code = None

    def verschliessen(self, code):
        if self.belegt:
            return False
        self.belegt = True
        self.code = code
        return True

    def oeffnen(self, code):
        if self.belegt and code == self.code:
            self.belegt = False
            self.code = None
            return True
        return False


def freies_fach(faecher):
    for fach in faecher:
        if not fach.belegt:
            return fach
    return None


faecher = [Schliessfach(1), Schliessfach(2), Schliessfach(3)]
faecher[0].verschliessen("1234")
faecher[2].verschliessen("9876")

print(faecher[0].oeffnen("0000"))
print(faecher[0].oeffnen("1234"))
print(freies_fach(faecher).nummer)
