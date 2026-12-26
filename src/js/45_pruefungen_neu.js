/* Kompetenzen zu den Teilaufgaben (ka) und Gesprächsfragen (kg) der ersten vier Prüfungen */
Object.entries({
p1:[['al2','al1','al5','al6','al6'],['is2','is4','is5','ki1','wi1']],
p2:[['dm4','dm1','dm3','dm3','dm4'],['ti1','ti2','ti3','ki3','wi2']],
p3:[['rn1','rn1','rn4','rn4','rn1'],['sa4','sa3','sa3','ki4','wi3']],
p4:[['ki1','ki2','ki3','ki3','ki4'],['wi1','wi2','wi2','wi3','wi3']]}).forEach(([id,[ka,kg]])=>Object.assign(SIMS.find(s=>s.id===id),{ka,kg}));
const KAJAK=`class Kajak:
    def __init__(self, nummer, plaetze):
        self.nummer = nummer
        self.plaetze = plaetze
        self.verliehen = False
        self.stunden = 0

    def ausleihen(self):
        if self.verliehen:
            return False
        self.verliehen = True
        return True

    def zurueckgeben(self, dauer):
        self.verliehen = False
        self.stunden = dauer
`,KAJAK_START=KAJAK+`
k1 = Kajak(1, 2)
k1.ausleihen()
k1.zurueckgeben(3)
k1.ausleihen()
k1.zurueckgeben(2)
print(k1.stunden)
`;
SIMS.push(
{id:'p5',archiv:true,t:'Kajakverleih am See',th:['al','rn'],tool:{t:'py'},ka:['al3','al3','al3','al3','al4'],kg:['rn1','rn2','rn2','rn4','rn3'],
kon:'Ein Verleih an einem See verwaltet seine Kajaks mit einem Python-Programm. Zu jedem Kajak gehören die Nummer, die Anzahl der Plätze, die Angabe, ob es gerade verliehen ist, und die Betriebsstunden seit dem Kauf.',
mat:[['M1 Klasse Kajak mit Hauptprogramm',`<pre>${KAJAK_START}</pre>`],['M2 Zweites Hauptprogramm',`<pre>a = Kajak(4, 1)
b = Kajak(7, 2)
a.ausleihen()
b.ausleihen()
b.zurueckgeben(4)
print(a.ausleihen())
b.ausleihen()
b.zurueckgeben(1)</pre>`]],start:KAJAK_START,
auf:[['Beschreibe den Aufbau der Klasse Kajak. Verwende die Begriffe Klasse, Objekt, Attribut, Methode und Konstruktor.','I',['Klasse als Bauplan, k1 als Objekt','vier Attribute genannt: nummer, plaetze, verliehen, stunden','Konstruktor __init__ setzt die Anfangswerte, verliehen ist zuerst False','Methoden ausleihen und zurueckgeben verändern den Zustand']],
['Das Hauptprogramm in M1 soll 5 Betriebsstunden ausgeben, zeigt aber 2 an. Korrigiere den Fehler in der Klasse.','II',['Fehler in der Methode zurueckgeben gefunden','stunden wird überschrieben statt erhöht','richtig: self.stunden = self.stunden + dauer','Kontrolle durch erneutes Ausführen, Ausgabe 5'],`    def zurueckgeben(self, dauer):
        self.verliehen = False
        self.stunden = self.stunden + dauer`],
['Implementiere eine Methode wartung_faellig. Sie gibt True zurück, sobald ein Kajak mindestens 50 Betriebsstunden hat, sonst False.','II',['Methode steht eingerückt in der Klasse und hat den Parameter self','Bedingung self.stunden >= 50','Rückgabe eines Wahrheitswertes mit return statt print','Test unterhalb der Grenze und genau bei 50'],`    def wartung_faellig(self):
        return self.stunden >= 50

k2 = Kajak(2, 1)
k2.zurueckgeben(49)
print(k2.wartung_faellig())
k2.zurueckgeben(1)
print(k2.wartung_faellig())`],
['Bestimme für M2 die Attributwerte beider Objekte nach dem letzten Befehl. Gehe von der korrigierten Klasse aus.','II',['a: nummer 4, plaetze 1, verliehen True, stunden 0','b: nummer 7, plaetze 2, verliehen False, stunden 5','Ausgabe False, weil a schon verliehen ist','jedes Objekt hat eigene Attributwerte']],
['Ein Teammitglied schreibt im Hauptprogramm k1.verliehen = False, statt die Methode zurueckgeben zu benutzen. „Das ist kürzer und bewirkt dasselbe.“ Beurteile diese Aussage.','III',['kürzer stimmt, das Kajak ist danach wieder frei','Betriebsstunden werden nicht erhöht, die Wartung wird zu spät erkannt','Kapselung: Attribute nur über Methoden ändern','begründetes Urteil']]],
ges:[['Am Steg gibt es Strom, aber kein Netzwerkkabel. Das Haus mit dem Internetanschluss ist 40 m entfernt. Begründe, wie du das Tablet am Steg ins Netz bringst.',['WLAN, weil das Tablet bewegt wird','Access Point in Richtung Steg, per Kabel mit dem Switch oder Router verbunden','möglicher Nachteil: Störungen, Wetter, Reichweite']],
['Das Tablet am Steg hat die Adresse 192.168.5.30 mit der Maske 255.255.255.0. Als Gateway ist 192.168.6.1 eingetragen. Erläutere, was funktioniert und was nicht.',['Geräte im Netz 192.168.5.0 sind erreichbar, zum Beispiel der Drucker','das Gateway liegt in einem anderen Netz und ist nicht erreichbar','keine Verbindung ins Internet, richtig wäre eine Adresse 192.168.5.x']],
['Eine Kundin öffnet am Smartphone die Seite des Verleihs. Beschreibe die Aufgabe des DNS-Servers dabei.',['Name der Seite wird in eine IP-Adresse übersetzt','Anfrage an den DNS-Server erfolgt vor dem Laden der Seite','danach wird die Seite vom Webserver mit dieser Adresse geladen']],
['Beim Senden einer Buchung geht ein Paket verloren. Erkläre, warum die Buchung trotzdem vollständig ankommt.',['TCP nummeriert die Teile','fehlendes Paket wird erneut gesendet','IP leitet nur weiter und garantiert die Ankunft nicht']],
['Alle Aushilfen melden sich mit demselben Passwort am Buchungssystem an. Die Chefin überlegt, eine Zwei-Faktor-Authentifizierung einzuführen. Nimm Stellung.',['gemeinsames Passwort: niemand weiß, wer was geändert hat','zweiter Faktor schützt, wenn das Passwort bekannt wird','braucht eigene Zugänge, ein gemeinsames Handy als Faktor ist unpraktisch','Urteil mit Vorschlag']]]},
{id:'p6',archiv:true,t:'Schrittfolgen in der Tanz-App',th:['sa','dm'],tool:{t:'dea',alph:['v','s','d']},ka:['sa1','sa2','sa2','sa2','sa3'],kg:['dm1','dm2','dm3','dm4','dm4'],
kon:'Eine App zeigt Schrittfolgen zum Nachtanzen. v steht für einen Schritt vorwärts, s für einen Seitschritt und d für eine Drehung. Eine gültige Folge beginnt mit v. Danach kommen beliebig viele Schritte v und s. Am Ende steht genau eine Drehung.',
mat:[['M1 Grammatik','<p>N = {S, A}, T = {v, s, d}, Startsymbol S</p><pre>S → vA\nA → vA | sA | d</pre>'],['M2 Beispiele','<table><tr><th>gültig</th><td>vd, vsd, vssd, vvsvd</td></tr><tr><th>ungültig</th><td>d, sd, vs, vdd, vdsd</td></tr></table>']],
auf:[['Gib mit der Grammatik aus M1 eine vollständige Ableitung der Schrittfolge vssd an.','I',['Beginn mit dem Startsymbol S','S ⇒ vA ⇒ vsA ⇒ vssA ⇒ vssd','in jedem Schritt wird genau ein Nichtterminal ersetzt','Ende erreicht, weil nur noch Terminale vorhanden sind']],
['Entwirf am Rechner einen DEA, der genau die gültigen Schrittfolgen akzeptiert.','II',['Startzustand, mit v in einen zweiten Zustand','dort Schleife mit v und s','mit d in den Endzustand','kein Übergang aus dem Endzustand, damit nach der Drehung nichts mehr folgt'],`q0 (Start): v nach q1
q1: v nach q1, s nach q1, d nach q2
q2 (Endzustand): keine Übergänge`],
['Untersuche deinen Automaten mit mindestens fünf Testwörtern.','II',['gültige Wörter getestet, darunter das kürzeste vd','ungültige Wörter getestet, zum Beispiel mit falschem Anfang (sd)','Wort ohne Drehung (vs) und mit zwei Drehungen (vdd) getestet','Weg durch die Zustände bei mindestens einem Wort beschrieben']],
['Neue Regel: Direkt vor der Drehung muss ein Seitschritt stehen. Passe den Automaten an.','II',['zusätzlicher Zustand für „zuletzt s“','von dort mit v zurück, mit s bleiben, mit d in den Endzustand','vom Zustand „zuletzt v“ gibt es keinen Übergang mit d','Test: vsd wird akzeptiert, vd und vsvd nicht'],`q0 (Start): v nach q1
q1 (zuletzt v): v nach q1, s nach q2
q2 (zuletzt s): s nach q2, v nach q1, d nach q3
q3 (Endzustand): keine Übergänge`],
['„Mit einem endlichen Automaten kann die App auch prüfen, ob eine Folge genauso viele Vorwärtsschritte wie Seitschritte enthält.“ Beurteile diese Aussage.','III',['der Automat müsste den Unterschied zwischen v und s mitzählen','Folgen sind beliebig lang, die Anzahl der Zustände ist endlich','bei einer festen Höchstlänge ist es möglich, braucht aber viele Zustände','begründetes Urteil mit beiden Fällen']]],
ges:[['Die App speichert Tänze und die Personen, die sie geübt haben. Entwickle dazu mündlich ein ER-Modell mit Kardinalität.',['Entitäten Person und Tanz mit Attributen','Beziehung „übt“ mit der Kardinalität n:m','beide Richtungen im Sachzusammenhang gelesen','Datum oder Punktzahl gehört zur Beziehung']],
['Überführe dein Modell in Relationen und begründe die Anzahl der Relationen.',['drei Relationen','Relation für die Beziehung mit zwei Fremdschlüsseln','Primärschlüssel genannt','n:m lässt sich nicht mit nur einem Fremdschlüssel darstellen']],
['Die Leitung möchte wissen, wie oft jeder Tanz geübt wurde. Beschreibe den Aufbau einer passenden SQL-Abfrage.',['COUNT zählt die Übungen','GROUP BY nach dem Tanz','JOIN, damit der Name des Tanzes erscheint','ein nie geübter Tanz fehlt im Ergebnis']],
['Personen, die viel üben, haben in der App mehr Freundschaften. Die Leitung folgert: „Üben macht beliebt.“ Analysiere diese Folgerung.',['Korrelation, aber keine nachgewiesene Kausalität','Ursache könnte umgekehrt sein oder eine dritte Größe, zum Beispiel lange Mitgliedschaft','Vorschlag zur Prüfung, etwa Gruppen mit gleicher Mitgliedsdauer vergleichen']],
['Eine Person löscht ihr Konto. Erläutere am Data Life Cycle, was mit ihren Übungsdaten geschehen sollte.',['Phasen Erfassen, Speichern, Auswerten und Löschen genannt','personenbezogene Daten löschen, auch in Sicherungen nach einer Frist','zusammengefasste Zahlen ohne Personenbezug können bleiben']]]},
{id:'p7',archiv:true,t:'Warnsignal am Riesenrad',th:['ti','is'],tool:{t:'logik',n:3,out:'W'},ka:['ti2','ti2','ti2','ti2','ti3'],kg:['is1','is4','is3','is2','is5'],
kon:'Am Bedienpult eines Riesenrads leuchtet eine Warnlampe W. Sie wertet drei Sensoren aus. A = 1: Das Rad bewegt sich. B = 1: Alle Türen sind geschlossen. C = 1: Der Wind ist zu stark. Gewarnt wird nur, wenn sich das Rad bewegt. Dann muss mindestens eines gelten: Nicht alle Türen sind geschlossen, oder der Wind ist zu stark.',
mat:[['M1 Vorschlag einer anderen Firma','<p>V = (A ∧ ¬B) ∨ C</p>']],
auf:[['Stelle die vollständige Wahrheitstabelle für W auf.','I',['acht Zeilen von 000 bis 111','Ausgang W: 0, 0, 0, 0, 1, 1, 0, 1','bei A = 0 ist W immer 0','nur bei A = 1, B = 1, C = 0 bleibt W trotz Bewegung aus']],
['Entwickle aus der Beschreibung die Schaltfunktion für W.','II',['W = A ∧ (¬B ∨ C)','„nicht alle Türen geschlossen“ wird zu ¬B','„mindestens eines“ wird zu ∨','Klammer ist nötig und mit einer Zeile der Tabelle geprüft']],
['Implementiere die Schaltung am Rechner.','II',['ein NOT-, ein OR- und ein AND-Gatter','B wird vor dem OR-Gatter negiert','A führt zum AND-Gatter','alle acht Belegungen mit der Tabelle verglichen'],`Lösung am Rechner:
B an NOT
Ausgang von NOT und C an OR
A und Ausgang von OR an AND
Ausgang von AND an W`],
['Vergleiche V aus M1 mit deiner Schaltfunktion W.','II',['Unterschied bei ABC = 001 und 011','dort ist V = 1 und W = 0','V warnt bei starkem Wind auch, wenn das Rad steht','in den anderen sechs Zeilen gleich']],
['„Statt der Schaltung nehmen wir ein Programm auf dem Bürorechner, das können wir jederzeit ändern.“ Beurteile den Vorschlag.','III',['universeller Rechner: Programm liegt im Speicher und lässt sich leicht ändern','Rechner arbeitet Befehle nacheinander ab, andere Programme oder ein Absturz können die Warnung verzögern','Schaltung reagiert sofort und kann nur diese eine Aufgabe','Urteil mit Bezug auf die Sicherheit der Fahrgäste']]],
ges:[['An der Kasse fällt am Samstag das System für Onlinetickets aus. Danach sind einige Buchungen doppelt vorhanden. Begründe für beide Vorfälle, welches Schutzziel verletzt ist.',['Ausfall verletzt die Verfügbarkeit','doppelte Buchungen verletzen die Integrität','Begründung am Fall']],
['Der Hersteller verschickt ein neues Programm für das Bedienpult mit digitaler Signatur. Beschreibe, was vor dem Einspielen geprüft wird.',['Hashwert der Datei selbst berechnen','Signatur mit dem öffentlichen Schlüssel des Herstellers prüfen','unverändert und vom Hersteller, also Integrität und Authentizität','passt es nicht zusammen, wird nicht installiert']],
['Der Betreiber will dem Hersteller vertrauliche Prüfberichte senden. Erläutere, welcher Schlüssel beim asymmetrischen Verfahren wofür verwendet wird.',['verschlüsselt wird mit dem öffentlichen Schlüssel des Herstellers','entschlüsselt wird mit dessen privatem Schlüssel','der private Schlüssel bleibt beim Hersteller','bei großen Dateien hybrides Verfahren']],
['Das Kennwort für die Gondel lautet OTTO. Erkläre einen Vorteil von Vigenère gegenüber Caesar, indem du das Kennwort mit dem Schlüssel RAD verschlüsselst.',['Schlüssel wiederholt: R, A, D, R','Geheimtext FTWF','die beiden T werden zu T und W, gleiche Buchstaben also verschieden','A im Schlüssel verändert den Buchstaben nicht']],
['Die Namen aller Fahrgäste sollen ein Jahr gespeichert werden, „zur Datensicherung“. Beurteile diese Begründung.',['Datensicherung bedeutet Kopien gegen Verlust, nicht langes Aufbewahren','personenbezogene Daten brauchen einen festgelegten Zweck','so wenig wie möglich speichern und rechtzeitig löschen','begründetes Urteil']]]}
);
