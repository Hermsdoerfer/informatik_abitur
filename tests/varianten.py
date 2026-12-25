# Rechnet die Varianten der Wiederholung unabhängig nach
import json, sys, io, re, contextlib
from fractions import Fraction
d = json.load(open(sys.argv[1])); n = 0
def eq(a, b, v):
    global n
    n += 1
    assert a == b, (a, b, v)
for v in d['py']:
    o = io.StringIO(); g = {}
    with contextlib.redirect_stdout(o): exec(v['c'], g)
    if v['id'] == 'al-8': eq([str(g['a'].punkte), str(g['b'].punkte)], v['a'], v)
    else: eq(o.getvalue().strip(), v['a'][0], v)
    if v['id'] == 'al-13':
        k = [0]; f = g['raetsel']
        def z(x): k[0] += 1; return f(x)
        g['raetsel'] = z; z(int(re.search(r'print\(raetsel\((\d+)', v['c'])[1])); eq(str(k[0]), v['a'][1], v)
zahl = lambda s: int(s.replace('−', '-'))
for v in d['rest']:
    i, q = v['id'], v['q']; a = [x[1][0] for x in v['ans']] if v.get('ans') else None; L = [x[0] for x in v['ans']] if v.get('ans') else None
    if i == 'ti-1': x = int(re.search(r'Zahl (\d+)', q)[1]); eq([format(x, 'b'), format(x, 'X')], a, v)
    elif i == 'ti-2': x = zahl(re.search(r'Zahl (−\d+)', q)[1]); eq(format(x & 255, '08b'), a[0], v)
    elif i == 'ti-4':
        f = re.search(r'P = (.*?)\. Gib', q)[1].replace('∧', ' and ').replace('∨', ' or ').replace('¬', ' not ')
        eq(''.join(str(int(bool(eval(f, {'A': x >> 2 & 1, 'B': x >> 1 & 1, 'C': x & 1})))) for x in range(8)), a[0], v)
    elif i == 'al-4':
        l = json.loads(re.search(r'\[.*?\]', q)[0])
        for s, w in zip(L, a): g = int(s.split()[-1]); eq(str(l.index(g) + 1 if g in l else len(l)), w, v)
        assert int(L[1].split()[-1]) not in l
    elif i == 'al-16': k = ['', '', '', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun'].index(re.search(r'Liste (\w+)mal so', q)[1]); eq([str(k), str(k * k)], a, v)
    elif i == 'rn-4':
        ip = re.search(r'Adresse ([\d.]+) mit', q)[1].split('.'); b = re.search(r'Liegt ([\d.]+) im', L[2])[1].split('.')
        eq(['.'.join(ip[:3]) + '.0', '254', 'ja' if ip[:3] == b[:3] else 'nein'], a, v)
    elif i == 'is-2':
        k = int(re.search(r'Schlüssel (\d+)', q)[1]); c = lambda t, k: ''.join(chr((ord(x) - 65 + k) % 26 + 65) for x in t)
        eq([c(L[0].split()[-1], k), c(L[1].split()[-1], -k)], a, v)
    elif i == 'is-3':
        t = re.sub('[^A-Z]', '', v['cae']); h = sorted(((t.count(c), c) for c in set(t)), reverse=True); assert h[0][0] > h[1][0], h
        eq(str((ord(h[0][1]) - 69) % 26), a[0], v)
    elif i == 'sa-1':
        for w, e in v['paare']: eq('ja' if re.fullmatch('a*bb+', w) else 'nein', e, v)
        assert len({w for w, _ in v['paare']}) == 5
    elif i == 'sa-3':
        for w, e in v['paare']: eq('akzeptiert' if '11' in w else 'abgelehnt', e, v)
    elif i == 'ki-3':
        for s, w in zip(L, a): eq('ja' if s.startswith('kein') and int(re.search(r'\d+', s)[0]) <= 40 else 'nein', w, v)
    elif i == 'ki-5':
        g = [zahl(x) for x in re.search(r'Gewichten (\S+), (\S+) und (\S+)\.', q).groups()]
        for s, w in zip(L, a): eq(str(int(sum(int(x) * y for x, y in zip(re.findall(r'[01]', s), g)) >= 2)), w, v)
    elif i == 'wi-2':
        m = re.search(r'kostet ([\d ]+) € .* und ([\d,]+) €', q); F = int(m[1].replace(' ', '')); g = Fraction(m[2].replace(',', '.'))
        eq([Fraction(F, 1000) + g, Fraction(F, 100000) + g], [Fraction(x.replace(',', '.')) for x in a], v)
    elif i == 'rn-10': 
        N = dict((b, a) for a, b in re.findall(r'<td>([\d.]+)</td><td>255.255.255.0</td><td>(\w)</td>', v['mat']))
        for z, e in v['paare']: eq(next((k for k in 'AB' if N[k][:-1] == z[5:].rsplit('.', 1)[0] + '.'), 'C'), e, v)
        eq(sorted(e for _, e in v['paare']), list('ABC'), v)
    else: raise Exception(i)
print('Varianten nachgerechnet:', n)
