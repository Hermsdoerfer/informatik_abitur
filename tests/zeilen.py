# Prüft die Angaben unter „Zeilen erklären“ mit dem Text, der auf der Seite steht
import json, sys, sqlite3
d = json.load(open(sys.argv[1])); Z = d['z']
def zeile(anfang):
    t = [z for z in Z if z.startswith(anfang)]
    assert len(t) == 1, anfang
    return t[0]
def bau(code): g = {}; exec(code, g); return g
n = 0
def eq(a, b):
    global n
    n += 1; assert a == b, (a, b)
# Schaltfunktion
w = zeile('W =')[4:].replace('∨', 'or').replace('∧', 'and').replace('¬', 'not ')
for A in (0, 1):
    for B in (0, 1):
        for C in (0, 1):
            eq(bool(eval(w)), (A == 1 or B == 1) and C == 0)
A, B, C = 1, 0, 1
eq(bool(eval(w.replace('(', '').replace(')', ''))), True)
h = zeile('0x2F').replace('·', '*').split(' = ')
eq([eval(x) for x in h], [47] * 3); eq(0xFF, 255)
# Schleife und lineare Suche
such = bau('def suche(liste, gesucht):\n    ' + zeile('for i') + '\n' + '\n'.join('        ' + x for x in zeile('if liste').split('\n')) + '\n    return -1')['suche']
eq(such([4, 7, 7], 7), 1); eq(such([4], 9), -1)
# Klassen
ini = '\n'.join('    ' + x for x in zeile('def __init__').split('\n'))
g = bau('class Fahrrad:\n' + ini + '\n' + zeile('class Elektrorad') + '\n    def laden(self):\n        return True')
e = g['Elektrorad']('rot'); eq((e.farbe, e.licht, e.laden()), ('rot', False, True)); eq(hasattr(g['Fahrrad']('rot'), 'laden'), False)
eq(hasattr(bau('class Fahrrad:\n' + ini.replace('self.licht', 'licht'))['Fahrrad']('rot'), 'licht'), False)
# Rekursion
s = bau(zeile('def summe'))['summe']; eq(s(3), 6)
try: s(-1); eq(1, 0)
except RecursionError: n += 1
# Caesar
c = zeile('c =')[4:]
for p in range(26):
    q = eval(c); eq((q - 3) % 26, p)
p = 25; eq(eval(c), 2)
# SQL
db = sqlite3.connect(':memory:'); db.executescript(d['db']); f = lambda q: db.execute(q).fetchall()
o = zeile('WHERE ort'); eq(len(f('SELECT * FROM Halter ' + o)), 4); eq(f('SELECT * FROM Halter ' + o.replace(' OR ', ' AND ')), [])
eq(sorted(f(zeile('SELECT art'))), [('Hund', 2), ('Kaninchen', 2), ('Katze', 4)]); eq(f('SELECT COUNT(*) FROM Tier'), [(8,)])
j = zeile('FROM Tier JOIN'); eq(len(f('SELECT * ' + j)), 8); eq(len(f('SELECT * ' + j.split('\n')[0])), 48)
# Grammatik: alle Wörter bis Länge 5
r = zeile('S →')[4:].split(' | '); offen, fertig = ['S'], set()
while offen:
    x = offen.pop()
    for y in r:
        v = x.replace('S', y)
        if len(v) <= 6: (offen if 'S' in v else [] ).append(v); 'S' in v or fertig.add(v)
eq(sorted(x for x in fertig if len(x) <= 3), ['aab', 'ab', 'b'])
# Beispiele auf den Themenseiten
b = d['bsp']; eq(sorted(b), sorted(['ti', 'al', 'rn', 'is', 'dm', 'sa', 'ki', 'wi'])); eq(all(w <= 215 for w in d['woerter']), True)
eq(format(-6 & 255, '08b') in b['ti'][1], True); eq(-128 + 64 + 32 + 16 + 8 + 2, -6)
eq(bau(b['al'][2])['f'].inhalt, 500)
eq(''.join(chr((ord(x) + ord('BADB'[i]) - 130) % 26 + 65) for i, x in enumerate('MAUS')), 'NAXT'); eq('NAXT' in b['is'][1], True)
eq(f(b['dm'][2]), [('Dresden', 3), ('Meißen', 1), ('Radebeul', 2)])
eq('aab' in fertig, True)
eq((30000 / 1000 + .5, round(30000 / 100000 + .5, 2)), (30.5, .8))
print('Wörter je Zusammenfassung:', d['woerter'])
print(f'Zeilen erklären: {n} Angaben geprüft')
