/* Probeprüfungen */
const SIMS=[
{id:'p1',emp:true,t:'Sternkatalog im Planetarium',th:['al','is'],tool:{t:'py'},
kon:'Ein Planetarium verwaltet seine Sterne in einem Python-Programm. Zu jedem Stern sind der Name und die scheinbare Helligkeit gespeichert. Je kleiner dieser Wert ist, desto heller erscheint der Stern.',
mat:[['M1 Suche im Katalog',`<pre>katalog = [("Wega", 0.0), ("Deneb", 1.3), ("Atair", 0.8),
           ("Sirius", -1.5), ("Polaris", 2.0), ("Mizar", 2.2)]

def suche(liste, name):
    vergleiche = 0
    for stern in liste:
        vergleiche = vergleiche + 1
        if stern[0] == name:
            return vergleiche
    return -1

print(suche(katalog, "Atair"))
print(suche(katalog, "Rigel"))</pre>`],['M2 Zwei Programme für den Countdown vor der Vorführung',`<pre>def a(n):                 def b(n):
    while n > 0:              if n == 0:
        print(n)                  print("Start")
        n = n - 1             else:
    print("Start")                print(n)
                                  b(n - 1)</pre>`]],
start:`katalog = [("Wega", 0.0), ("Deneb", 1.3), ("Atair", 0.8),
           ("Sirius", -1.5), ("Polaris", 2.0), ("Mizar", 2.2)]

def suche(liste, name):
    vergleiche = 0
    for stern in liste:
        vergleiche = vergleiche + 1
        if stern[0] == name:
            return vergleiche
    return -1

print(suche(katalog, "Atair"))
print(suche(katalog, "Rigel"))
`,
auf:[['Beschreibe, wie das Unterprogramm suche arbeitet, und gib beide Ausgaben an. Nenne auch die Anzahl der Vergleiche bei „Rigel“.','I',['lineare Suche: Elemente nacheinander mit dem Namen vergleichen','erste Ausgabe 3','zweite Ausgabe −1 als Zeichen für „nicht gefunden“','bei „Rigel“ werden alle 6 Elemente verglichen']],
['Entwickle am Rechner ein Unterprogramm hellster(liste), das den Namen des hellsten Sterns zurückgibt. Teste es mit einer zweiten Liste und begründe deren Auswahl.','II',['bisher bester Stern wird gemerkt, zu Beginn der erste','Vergleich mit < wegen kleiner Wert gleich hell','Rückgabe des Namens nach der Schleife, hier Sirius','Testliste mit dem hellsten Stern an erster oder letzter Stelle'],`def hellster(liste):
    beste = liste[0]
    for stern in liste:
        if stern[1] < beste[1]:
            beste = stern
    return beste[0]

print(hellster(katalog))
print(hellster([("Mizar", 2.2), ("Wega", 0.0)]))`],
['Vergleiche die beiden Programme in M2 für n = 3. Erläutere, was beim Aufruf mit −1 geschieht.','II',['gleiche Ausgabe: 3, 2, 1, Start','a wiederholt mit einer Schleife, b ruft sich selbst mit n − 1 auf','n == 0 ist die Abbruchbedingung von b','a(−1) gibt nur Start aus, b(−1) erreicht 0 nie und bricht mit einem Fehler ab']],
['Der Katalog wächst von 6 000 auf 120 000 Sterne. Bestimme für beide Fälle, auf das Wievielfache der Aufwand steigt, und begründe das Ergebnis: (1) Es wird ein Stern gesucht, der nicht vorhanden ist. (2) Jeder Stern wird mit jedem anderen verglichen.','II',['Katalog wird 20-mal so groß','Suche: 20-facher Aufwand, wächst linear','jeder mit jedem: etwa 400-facher Aufwand, wächst quadratisch','Schluss: Die Art des Wachstums ist entscheidend']],
['„Wenn das Programm zu langsam wird, kaufen wir einfach einen schnelleren Rechner.“ Beurteile die Aussage für die beiden Fälle aus Aufgabe 4.','III',['bei der Suche kann schnellere Hardware ausreichen','beim Vergleich aller Paare holt das Wachstum den Vorsprung schnell ein','anderes Verfahren oder kleinere Datenmenge als Alternative','begründetes Urteil, das beide Fälle unterscheidet']]],
ges:[['„Wir verschlüsseln die Zugangscodes mit Caesar. Welche Verschiebung wir nehmen, weiß ja niemand.“ Nimm Stellung zu dieser Aussage.',['nur 25 sinnvolle Verschiebungen, alle schnell ausprobiert','Häufigkeitsanalyse bei längeren Texten','Schlüssel allein geheim zu halten hilft nicht, wenn es zu wenige gibt']],
['Neben einem Download steht ein Hashwert. Erläutere, was man damit prüfen kann und was nicht.',['Hashwert der Datei selbst berechnen und vergleichen','zeigt, ob die Datei verändert wurde','sagt nichts über den Absender, wer die Seite fälscht, fälscht auch den Hashwert','Signatur als Ergänzung']],
['Ein USB-Stick mit den Adressen der Fördermitglieder geht verloren. Es gibt eine Kopie. Beurteile die Folgen aus Sicht von Datensicherung und Datenschutz.',['Datensicherung: Daten sind weiter verfügbar','Datenschutz: Unbefugte können personenbezogene Daten lesen','Verschlüsselung des Sticks hätte die Vertraulichkeit geschützt']],
['Eine Software erkennt Sternschnuppen auf Fotos des Nachthimmels. Gelernt hat sie aus 2 000 Bildern, die Fachleute vorher beschriftet haben. Erkläre, warum es sich um überwachtes Lernen und schwache KI handelt.',['überwacht, weil zu jedem Trainingsbild die richtige Antwort bekannt ist','schwache KI, weil sie nur diese eine Aufgabe löst','Regeln wurden aus Daten gelernt und nicht von Hand programmiert']],
['Das Planetarium verkauft eine Sternen-App. Die Entwicklung kostet 30 000 €, jede verkaufte Lizenz verursacht 0,50 € Kosten. Deute die Kosten je Lizenz bei 100 und bei 10 000 verkauften Lizenzen.',['bei 100: 300,50 €, bei 10 000: 3,50 €','Fixkosten verteilen sich auf mehr Lizenzen, Grenzkosten bleiben klein','Skaleneffekt, typisch für digitale Güter']]]},
{id:'p2',emp:true,t:'Auswertung im Escape-Room',th:['dm','ti'],tool:{t:'sql',db:'escape'},
kon:'Ein Escape-Room speichert zu jedem Spiel, welches Team in welchem Raum gespielt hat, wie viele Minuten es gebraucht hat und ob es den Raum geschafft hat. Nach 60 Minuten wird das Spiel beendet.',
mat:[['M1 Relationen','<p>'+'Raum(<u>r_id</u>, titel, schwierigkeit)<br>Team(<u>t_id</u>, name, personen)<br>Spiel(<u>s_id</u>, r_id↑, t_id↑, datum, minuten, geschafft)</p>'],['M2 Abfrage der Leitung: Welche Teams waren schon in Raum 1?',`<pre>SELECT Team.name, Spiel.datum
FROM Team JOIN Spiel ON Team.t_id = Spiel.s_id
WHERE Spiel.r_id = 1;</pre>`]],
start:`SELECT Team.name, Spiel.datum
FROM Team JOIN Spiel ON Team.t_id = Spiel.s_id
WHERE Spiel.r_id = 1;`,
auf:[['Beschreibe den Data Life Cycle eines Spielergebnisses mit mindestens fünf Phasen.','I',['Erfassung am Ende des Spiels, Speicherung in der Datenbank','Verarbeitung und Analyse, zum Beispiel Durchschnittszeiten','Visualisierung, zum Beispiel Bestenliste','Archivierung oder Löschung nach einer festgelegten Frist']],
['Überführe die Relationen aus M1 in ein ER-Modell und erläutere die Aufgabe der Relation Spiel.','II',['Entitäten Raum und Team','n:m-Beziehung: Ein Team spielt mehrere Räume, ein Raum wird von mehreren Teams gespielt','Spiel löst die n:m-Beziehung mit zwei Fremdschlüsseln auf','Datum, Minuten und geschafft gehören zur Beziehung']],
['Führe die Abfrage aus M2 aus. Erkläre, warum das Ergebnis falsch ist, und korrigiere die Abfrage.','II',['Team-Nummer wird mit der Spielnummer statt mit dem Fremdschlüssel verknüpft','Team Nullpointer fehlt','richtig: Team.t_id = Spiel.t_id','drei Teams: Bitbande, Die Kekse, Nullpointer'],`SELECT Team.name, Spiel.datum
FROM Team JOIN Spiel ON Team.t_id = Spiel.t_id
WHERE Spiel.r_id = 1;`],
['Entwickle eine Abfrage, die für jeden Raum den Titel und die durchschnittliche Zeit der geschafften Spiele ausgibt.','II',['JOIN von Raum und Spiel über r_id','Bedingung geschafft = \'ja\'','AVG(minuten) mit Gruppierung nach Raum','Ergebnis: Labor 13 mit 48, Der Zeitzug mit rund 46,7 Minuten'],`SELECT Raum.titel, AVG(Spiel.minuten)
FROM Raum JOIN Spiel ON Raum.r_id = Spiel.r_id
WHERE Spiel.geschafft = 'ja'
GROUP BY Raum.r_id;`],
['Die Leitung folgert aus Aufgabe 4: „Labor 13 und Der Zeitzug sind gleich schwer.“ Beurteile die Folgerung.','III',['Durchschnittszeiten liegen tatsächlich nah beieinander','nicht geschaffte Spiele fehlen, dadurch verzerrtes Bild','sehr wenige Spiele, Größe der Teams bleibt unberücksichtigt','Verbesserung: Anteil geschaffter Spiele mit auswerten, mehr Daten sammeln']]],
ges:[['Auf der Bestenliste steht „BÃ¤renbande“ statt „Bärenbande“. Erkläre, wie es dazu kommen kann.',['Zeichen werden als Zahlen gespeichert','Schreiben und Lesen mit verschiedenen Zeichencodierungen','ASCII kennt keine Umlaute, Unicode schon','gleiche Codierung auf beiden Seiten löst das Problem']],
['Für eine Tür gilt T = (A ∧ B) ∨ N. A und B sind zwei Schlüsselschalter, N ist die Notöffnung. Beschreibe das Verhalten der Tür und bestimme, in wie vielen der acht Fälle sie öffnet.',['öffnet, wenn beide Schalter betätigt sind oder die Notöffnung ausgelöst ist','vier Fälle mit N = 1','dazu A = B = 1 mit N = 0','insgesamt fünf Fälle']],
['Der Kassenrechner soll abends als Spielstation dienen. Begründe mit dem Von-Neumann-Prinzip, dass dafür kein Umbau nötig ist.',['Programme liegen wie Daten im Speicher und sind austauschbar','Steuerwerk holt die Befehle nacheinander','universeller Rechner nach dem Von-Neumann-Prinzip']],
['Ein Programm sagt voraus, ob ein Team einen Raum schafft. Gelernt hat es nur aus Spielen von Firmengruppen. Erläutere, welche Fehler bei Schulklassen zu erwarten sind.',['Trainingsdaten bilden Schulklassen nicht ab, Verzerrung (Bias)','Vorhersagen für Schulklassen sind unzuverlässig, auch wenn die Güte bei Firmengruppen hoch ist','Daten von Schulklassen ergänzen und mit unbekannten Testdaten prüfen']],
['Fast alle Escape-Rooms der Region nutzen dasselbe Buchungsportal. Erkläre, warum es ein neues Portal schwer hat.',['Netzwerkeffekt: Gäste suchen dort, wo viele Anbieter sind, und umgekehrt','Wechselkosten für die Anbieter, zum Beispiel Daten übertragen und Personal einarbeiten','Vorteil des ersten Portals auch ohne bessere Technik']]]},
{id:'p3',emp:true,t:'Netz im Sommerlager',th:['rn','sa'],
kon:'Ein Jugendverband richtet für sein Sommerlager ein Netz ein. Im Haus gibt es einen Internetanschluss. Das Küchenzelt steht 60 m und die Bühne 350 m vom Haus entfernt, zwischen Küchenzelt und Bühne liegen 300 m. Auf der Wiese vor dem Haus sollen Smartphones ins Netz kommen.',
mat:[['M1 Drei Router','<p>R1 steht im Haus, R2 im Küchenzelt, R3 an der Bühne. Je zwei Router sind direkt miteinander verbunden. Überall gilt die Maske 255.255.255.0.</p><table><tr><th>Zielnetz</th><th>Tabelle R1</th><th>Tabelle R2</th><th>Tabelle R3</th></tr><tr><td>10.5.1.0 (Haus)</td><td>direkt</td><td>an R1</td><td>an R1</td></tr><tr><td>10.5.2.0 (Küchenzelt)</td><td>an R2</td><td>direkt</td><td>an R2</td></tr><tr><td>10.5.3.0 (Bühne)</td><td>an R3</td><td>an R3</td><td>direkt</td></tr><tr><td>alle anderen</td><td>ins Internet</td><td>an R1</td><td>an R1</td></tr></table>']],
auf:[['Skizziere das Netz. Beschreibe die Aufgaben von Router, Switch und Access Point.','I',['Skizze mit R1, R2, R3 im Dreieck und Internetanschluss am Haus','Router verbindet verschiedene Netze','Switch verbindet Geräte innerhalb eines Netzes per Kabel','Access Point verbindet Geräte per Funk']],
['Gib für die Strecken Haus zum Küchenzelt, Haus zur Bühne und für die Wiese je ein geeignetes Übertragungsmedium an und begründe die Wahl.','II',['Haus zum Küchenzelt: Kupferkabel, 60 m liegen unter der Grenze von etwa 100 m','Haus zur Bühne: Glasfaser wegen der Entfernung, auch eine Richtfunkstrecke ist begründbar','Wiese: WLAN wegen beweglicher Geräte','Vor- oder Nachteil genannt, zum Beispiel Störungen oder Preis']],
['Beschreibe mithilfe von M1 den Weg eines Pakets von 10.5.2.14 (1) an 10.5.3.20 und (2) an 203.0.113.9. Danach fällt die Verbindung zwischen R2 und R3 aus. Gib an, welche Einträge geändert werden müssen.','II',['(1) R2 leitet an R3, dort direkt zugestellt','(2) R2 leitet an R1, R1 ins Internet','neuer Eintrag in R2: 10.5.3.0 an R1','neuer Eintrag in R3: 10.5.2.0 an R1, damit auch Antworten ankommen']],
['Eine Musikdatei wird in fünf Pakete zerlegt. An der Bühne kommen nacheinander die Pakete 1, 4, 2 und 5 an. Erläutere die Aufgaben von IP und TCP auf dem Weg zur vollständigen Datei.','II',['IP leitet jedes Paket einzeln weiter, Reihenfolge und Ankunft sind nicht garantiert','TCP ordnet nach Nummern','fehlendes Paket 3 wird erneut gesendet','erst danach ist die Datei vollständig']],
['„Die Leitung zwischen Küchenzelt und Bühne sparen wir uns. Beide sind doch mit dem Haus verbunden.“ Beurteile den Vorschlag.','III',['weniger Kosten und Aufwand, alles funktioniert zunächst','Topologie wird zum Stern, das Haus ist zentral','bei Ausfall einer Leitung gibt es keinen Umweg mehr','Urteil mit Bezug auf die Dauer des Lagers und die Bedeutung der Bühne']]],
ges:[['Vergleiche natürliche und formale Sprachen und begründe, warum man nicht auf Deutsch programmiert.',['natürliche Sprache ist mehrdeutig und verändert sich','formale Sprache ist durch eine Grammatik eindeutig festgelegt','Programm kann Regeln prüfen und Fehler melden']],
['Pfeifsignale werden mit dieser Grammatik beschrieben: S → hS | hE, E → p. Beschreibe die erzeugte Sprache und skizziere einen passenden Automaten.',['mindestens ein h, danach genau ein p, zum Beispiel hp und hhp','Startzustand, mit h in einen zweiten Zustand, dort Schleife mit h','mit p in den Endzustand, weitere Zeichen führen in einen Fehlerzustand']],
['Am Tor wird für jede Person „rein“ oder „raus“ notiert. „Ein endlicher Automat kann prüfen, ob am Ende alle wieder draußen sind.“ Beurteile diese Aussage.',['bei beliebig vielen Personen nicht, dafür müsste er unbegrenzt zählen','endlich viele Zustände','bei einer festen Höchstzahl ist es möglich, ein Zustand je Anzahl']],
['Anrufe von Eltern soll künftig ein Sprachprogramm beantworten. Beurteile dieses Vorhaben.',['Chancen: immer erreichbar, mehrere Sprachen, Entlastung','Risiken: Missverständnisse, besonders bei Notfällen','personenbezogene Daten von Kindern','Verantwortung bleibt beim Verband, zum Beispiel durch Weiterleitung an einen Menschen']],
['Der Verband plant das Lager mit einer App. Bis 50 Personen ist sie kostenlos, für größere Gruppen kostet sie Geld. Nimm Stellung zu diesem Finanzierungsmodell.',['Freemium: kostenlose Grundversion, wenige Zahlende finanzieren das Angebot','niedrige Hürde zum Ausprobieren','wächst das Lager, entstehen Kosten, ein Wechsel ist dann aufwendig','Urteil mit Vergleich, zum Beispiel Open Source oder Einmalkauf']]]},
/* p4 wird nicht mehr angeboten, bleibt aber für gespeicherte Ergebnisse und unterbrochene Durchgänge erhalten */
{id:'p4',archiv:true,t:'Wildkameras im Nationalpark',th:['ki','wi'],
kon:'In einem Nationalpark lösen Kameras aus, sobald sich etwas bewegt. Ein Programm ordnet jedes Bild einer Tierart zu. Es wurde mit 800 Bildern trainiert, die Fachleute vorher beschriftet hatten. Alle Bilder stammen aus den Monaten Mai bis August. Alle Zahlen sind Beispielwerte.',
mat:[['M1 Gelernter Entscheidungsbaum','<pre>Geweih sichtbar?\n├─ ja:   Hirsch\n└─ nein: Haarpinsel an den Ohren sichtbar?\n         ├─ ja:   Luchs\n         └─ nein: Schulterhöhe über 80 cm?\n                  ├─ ja:   Hirsch\n                  └─ nein: Fuchs</pre>'],['M2 Prüfung mit 200 neuen Bildern','<table><tr><th>Tier auf dem Bild</th><th>Bilder</th><th>richtig erkannt</th></tr><tr><td>Fuchs</td><td>120</td><td>114</td></tr><tr><td>Hirsch</td><td>70</td><td>66</td></tr><tr><td>Luchs</td><td>10</td><td>4</td></tr></table>']],
auf:[['Nenne die Lernart und gib an, ob es sich um schwache oder starke KI handelt. Begründe beides.','I',['überwachtes Lernen, weil die Trainingsbilder beschriftet sind','schwache KI, weil sie nur diese eine Aufgabe löst','Entscheidungsbaum wurde aus Daten gelernt']],
['Bild 1 zeigt ein Tier ohne Geweih und ohne Haarpinsel mit 110 cm Schulterhöhe. Bild 2 zeigt einen Luchs von hinten, die Ohren sind verdeckt, die Schulterhöhe beträgt 60 cm. Bestimme mit M1 für beide Bilder die Zuordnung und erkläre das Ergebnis bei Bild 2.','II',['Bild 1: Hirsch','Bild 2: Fuchs, also falsch','Merkmal ist nicht sichtbar, der Baum wertet das wie „nicht vorhanden“','der Baum kennt kein „unsicher“']],
['Berechne mit M2 den Anteil richtig erkannter Bilder insgesamt und für den Luchs. Deute beide Werte.','II',['insgesamt 184 von 200, also 92 %','Luchs 4 von 10, also 40 %','hoher Gesamtwert, weil häufige Tiere überwiegen','seltene Art wird schlecht erkannt, 10 Bilder sind außerdem sehr wenige']],
['Erläutere, welche Probleme im Winter zu erwarten sind, und beschreibe eine geeignete Verbesserung.','II',['Trainingsdaten nur aus dem Sommer, Verzerrung (Bias)','Winterfell, Schnee, abgeworfenes Geweih, wenig Licht','Bilder aus allen Jahreszeiten und mehr Luchsbilder ergänzen','erneut mit unbekannten Testdaten prüfen']],
['„Der Park soll allein nach den Zahlen des Programms entscheiden, ob der Luchs weiter geschützt werden muss.“ Beurteile den Vorschlag.','III',['schnelle Auswertung sehr vieler Bilder als Vorteil','viele Luchse werden übersehen, Bestand wird unterschätzt','Folgen einer falschen Entscheidung, Verantwortung bei Menschen','Urteil: Programm sortiert vor, Fachleute prüfen Zweifelsfälle']]],
ges:[['Die Entwicklung der Software kostet 90 000 €, jede weitere Lizenz verursacht 5 € Kosten. Berechne die Kosten je Lizenz bei 10 und bei 1 000 verkauften Lizenzen und deute das Ergebnis.',['bei 10: 9 005 €, bei 1 000: 95 €','Fixkosten verteilen sich, Grenzkosten bleiben klein','Skaleneffekt, typisch für digitale Güter']],
['Die Firma bietet eine Plattform an, auf der Parks ihre Bilder austauschen. Erkläre, warum es eine zweite Plattform schwer hat.',['Netzwerkeffekt: Nutzen steigt mit der Zahl der teilnehmenden Parks','neue Parks gehen dorthin, wo schon viele sind','Vorteil des ersten Anbieters auch ohne bessere Technik']],
['Nach fünf Jahren will ein Park den Anbieter wechseln. Erläutere, was ihn davon abhalten könnte.',['Wechselkosten: Daten übertragen, Kameras tauschen, Personal schulen','Lock-in-Effekt','vorher auf Export der Daten achten']],
['Die Grundversion soll kostenlos sein, die Erkennung seltener Arten kostet Geld. Nenne dieses Finanzierungsmodell und nimm Stellung zu seinem Einsatz im Naturschutz.',['Freemium','niedrige Hürde für neue Kunden, wenige Zahlende finanzieren das Angebot','gerade die für den Naturschutz wichtige Funktion ist kostenpflichtig']],
['Das Programm könnte auch als Open Source angeboten werden. Erläutere, was sich dadurch für die Parks ändert.',['Quelltext einsehbar, Fehler und Verzerrungen können geprüft werden','Parks können gemeinsam weiterentwickeln, weniger Abhängigkeit','jemand muss Wartung und Betrieb trotzdem übernehmen und bezahlen']]]}
];
const RASTER=[
['Fachliche Richtigkeit',['kaum richtige Aussagen','Grundlagen richtig, deutliche Lücken','überwiegend richtig, kleine Fehler','durchgehend richtig'],'Wiederhole die Zusammenfassung und die Fehlvorstellungen der beteiligten Themen, bevor du weitere Prüfungen übst.'],
['Tiefe und Begründung',['nur Aufzählung','einzelne Begründungen','meist begründet','begründet, verknüpft und abgewogen'],'Füge nach jeder Aussage einen Satz mit „weil“ oder „das zeigt sich daran, dass“ an.'],
['Fachsprache',['Alltagssprache','einige Fachbegriffe, teils ungenau','Fachbegriffe meist genau','durchgehend genau'],'Übe im Bereich „Mündlich üben“ die Sätze in Fachsprache und das Erklären ohne Tabuwörter.'],
['Aufbau und Zeit',['ohne erkennbare Ordnung','Ordnung nur teilweise erkennbar','klarer Aufbau, Zeit fast eingehalten','klarer Aufbau, Zeit gut genutzt'],'Notiere in der Vorbereitung zu jeder Aufgabe nur drei Stichpunkte und den ersten Satz.'],
['Freies Sprechen',['abgelesen','überwiegend abgelesen','überwiegend frei','frei und zugewandt'],'Halte denselben Vortrag noch einmal und nutze nur die Hälfte der Notizen.'],
['Reaktion auf Fragen',['keine passende Antwort','Antwort nur mit langem Zögern oder am Thema vorbei','passende Antworten, wenig Eigenes','passend, laut mitgedacht, eigene Beispiele'],'Sprich bei Unsicherheit laut weiter: Was weißt du sicher? Was würdest du prüfen?']];
