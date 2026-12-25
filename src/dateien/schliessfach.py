# Schliessfaecher im Hallenbad
# Auftrag: siehe Lernwebsite, Bereich "Praxis"

class Schliessfach:
    def __init__(self, nummer):
        self.nummer = nummer
        self.belegt = False
        self.code = None

    def verschliessen(self, code):
        self.belegt = True
        self.code = code

    def oeffnen(self, code):
        if code == self.code:
            self.belegt = False
        return self.belegt


faecher = [Schliessfach(1), Schliessfach(2), Schliessfach(3)]
faecher[0].verschliessen("1234")
faecher[2].verschliessen("9876")

print(faecher[0].oeffnen("0000"))
print(faecher[0].oeffnen("1234"))
