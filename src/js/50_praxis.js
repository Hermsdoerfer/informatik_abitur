/* Arbeitsaufträge für die Originalsoftware */
/* Datenbanken */
const DBS={
tier:`CREATE TABLE Halter(h_id INTEGER PRIMARY KEY,name TEXT,ort TEXT);
CREATE TABLE Tier(t_id INTEGER PRIMARY KEY,name TEXT,art TEXT,geburtsjahr INTEGER,h_id INTEGER REFERENCES Halter(h_id));
CREATE TABLE Aerztin(a_id INTEGER PRIMARY KEY,name TEXT);
CREATE TABLE Behandlung(b_id INTEGER PRIMARY KEY,t_id INTEGER REFERENCES Tier(t_id),a_id INTEGER REFERENCES Aerztin(a_id),datum TEXT,grund TEXT,kosten INTEGER);
INSERT INTO Halter VALUES(1,'Anders','Radebeul'),(2,'Böhme','Dresden'),(3,'Celik','Dresden'),(4,'Dietrich','Meißen'),(5,'Ebert','Radebeul'),(6,'Franke','Dresden');
INSERT INTO Tier VALUES(1,'Balu','Hund',2018,2),(2,'Minka','Katze',2020,1),(3,'Karlo','Kaninchen',2022,3),(4,'Luna','Katze',2019,2),(5,'Rocky','Hund',2021,4),(6,'Simba','Katze',2023,5),(7,'Flocke','Kaninchen',2021,1),(8,'Tiger','Katze',2021,6);
INSERT INTO Aerztin VALUES(1,'Dr. Hofmann'),(2,'Dr. Yilmaz'),(3,'Dr. Krüger');
INSERT INTO Behandlung VALUES(1,1,1,'2026-03-02','Impfung',45),(2,2,2,'2026-03-05','Zahnkontrolle',60),(3,1,2,'2026-04-11','Pfote verletzt',120),(4,5,1,'2026-04-20','Impfung',45),(5,3,3,'2026-05-06','Krallen schneiden',20),(6,4,1,'2026-05-18','Impfung',40),(7,1,1,'2026-06-09','Kontrolle',30),(8,6,2,'2026-06-15','Impfung',40),(9,8,3,'2026-07-01','Zahnkontrolle',60),(10,2,2,'2026-07-08','Zahn gezogen',150);`,
escape:`CREATE TABLE Raum(r_id INTEGER PRIMARY KEY,titel TEXT,schwierigkeit INTEGER);
CREATE TABLE Team(t_id INTEGER PRIMARY KEY,name TEXT,personen INTEGER);
CREATE TABLE Spiel(s_id INTEGER PRIMARY KEY,r_id INTEGER REFERENCES Raum(r_id),t_id INTEGER REFERENCES Team(t_id),datum TEXT,minuten INTEGER,geschafft TEXT);
INSERT INTO Raum VALUES(1,'Labor 13',4),(2,'Der Zeitzug',2),(3,'Tiefsee',5);
INSERT INTO Team VALUES(1,'Bitbande',4),(2,'Die Kekse',3),(3,'Nullpointer',6),(4,'Team Tee',2);
INSERT INTO Spiel VALUES(1,1,1,'2026-09-04',52,'ja'),(2,1,2,'2026-09-11',60,'nein'),(3,2,1,'2026-09-12',38,'ja'),(4,2,4,'2026-09-19',55,'ja'),(5,1,3,'2026-10-02',44,'ja'),(6,3,3,'2026-10-09',60,'nein'),(7,2,2,'2026-10-10',47,'ja');`,
kostuem:`CREATE TABLE Kostuem(k_id INTEGER PRIMARY KEY,name TEXT,groesse TEXT,gebuehr INTEGER);
CREATE TABLE Gruppe(g_id INTEGER PRIMARY KEY,name TEXT,ort TEXT);
CREATE TABLE Ausleihe(l_id INTEGER PRIMARY KEY,k_id INTEGER REFERENCES Kostuem(k_id),g_id INTEGER REFERENCES Gruppe(g_id),datum TEXT,tage INTEGER);
INSERT INTO Kostuem VALUES(1,'Pirat','M',6),(2,'Fuchs','S',5),(3,'Königin','L',9),(4,'Astronaut','M',8),(5,'Gespenst','S',4),(6,'Ritter','L',9);
INSERT INTO Gruppe VALUES(1,'Bühne 7','Pirna'),(2,'Die Souffleusen','Freital'),(3,'Theater AG','Dresden'),(4,'Rampenlicht','Pirna');
INSERT INTO Ausleihe VALUES(1,1,3,'2026-01-16',7),(2,3,1,'2026-01-23',3),(3,2,3,'2026-02-06',7),(4,1,2,'2026-02-13',4),(5,6,1,'2026-02-20',3),(6,4,4,'2026-03-06',10),(7,3,3,'2026-03-13',5),(8,1,1,'2026-04-17',2),(9,2,2,'2026-05-08',4);`};
/* Zweite Datenbank nur für die Prüfung: gleicher Aufbau, andere Werte, absichtlich unsortiert, ein Name doppelt */
const DBS2={
tier:DBS.tier.split('INSERT')[0]+`INSERT INTO Halter VALUES(1,'Vogel','Dresden'),(2,'Arnold','Radebeul'),(3,'Seidel','Radebeul'),(4,'Brandt','Pirna'),(5,'Jahn','Meißen');
INSERT INTO Tier VALUES(1,'Tapsi','Katze',2022,4),(2,'Ziska','Katze',2021,1),(3,'Balu','Hund',2020,3),(4,'Emil','Katze',2024,2),(5,'Rudi','Hund',2017,5),(6,'Nala','Katze',2020,3),(7,'Bruno','Katze',2018,1),(8,'Pünktchen','Kaninchen',2023,2),(9,'Rudi','Meerschweinchen',2022,4),(10,'Mona','Katze',2019,5);
INSERT INTO Aerztin VALUES(1,'Dr. Sommer'),(2,'Dr. Adam'),(3,'Dr. Novak'),(4,'Dr. Lang');
INSERT INTO Behandlung VALUES(1,5,1,'2025-02-11','Impfung',42),(2,3,3,'2025-02-20','Kontrolle',35),(3,9,2,'2025-03-03','Krallen schneiden',18),(4,3,3,'2025-03-28','Impfung',42),(5,1,1,'2025-04-02','Impfung',44),(6,3,4,'2025-05-15','Pfote verletzt',95),(7,8,2,'2025-06-01','Kontrolle',30),(8,5,2,'2025-06-12','Kontrolle',30);`};
const DBINFO={tier:'Halter(<u>h_id</u>, name, ort)<br>Tier(<u>t_id</u>, name, art, geburtsjahr, h_id↑)<br>Aerztin(<u>a_id</u>, name)<br>Behandlung(<u>b_id</u>, t_id↑, a_id↑, datum, grund, kosten)',escape:'Raum(<u>r_id</u>, titel, schwierigkeit)<br>Team(<u>t_id</u>, name, personen)<br>Spiel(<u>s_id</u>, r_id↑, t_id↑, datum, minuten, geschafft)',kostuem:'Kostuem(<u>k_id</u>, name, groesse, gebuehr)<br>Gruppe(<u>g_id</u>, name, ort)<br>Ausleihe(<u>l_id</u>, k_id↑, g_id↑, datum, tage)<br><span class="klein">gebuehr: Euro je Tag</span>'};

const WERK=[
{id:'filius',t:'Filius',was:'Rechnernetze aufbauen und simulieren',bezug:'Programm: lernsoftware-filius.de (Windows, macOS, Linux). Läuft nicht auf dem iPad.',
tut:[
['Datei öffnen','Klicke auf den gelben Ordner und wähle die Datei mit der Endung .fls. Filius startet im Entwurfsmodus, zu erkennen am markierten Hammer. Links stehen die Bauteile, die du mit gedrückter Maustaste auf die Fläche ziehst.','fil1','Entwurfsmodus mit dem Netz der Kletterhalle'],
['Verbinden','Klicke auf „Verbindung“ und danach nacheinander auf die beiden Geräte. Mit der rechten Maustaste löschst du Bauteile und Verbindungen.'],
['Adressen einstellen','Ein Doppelklick auf ein Gerät öffnet unten die Einstellungen. Dort trägst du IP-Adresse, Netzmaske, Gateway und DNS-Server ein. Beim Vermittlungsrechner (Router) gibt es für jede Netzwerkkarte eine eigene Registerkarte.','fil2','Einstellungen des Rechners „Büro 1“'],
['Simulation starten','Klicke auf den grünen Pfeil. Jetzt bist du im Aktionsmodus: Einstellungen lassen sich nicht mehr ändern, dafür arbeiten die Rechner. Mit dem Schieberegler änderst du die Geschwindigkeit. Der Hammer führt zurück in den Entwurf.'],
['Programme installieren','Klicke im Aktionsmodus auf einen Rechner und dann auf „Software-Installation“. Wähle rechts zum Beispiel die Befehlszeile, klicke auf den Pfeil nach links und bestätige mit „Änderungen annehmen“.','fil4','Software-Installation'],
['Verbindung testen','Öffne die Befehlszeile. ipconfig zeigt die eigene Einstellung, ping mit einer IP-Adresse prüft die Verbindung, host mit einem Namen fragt den DNS-Server. Eine Antwort bedeutet: Hinweg und Rückweg funktionieren.','fil5','Erfolgreicher ping mit vier Antworten'],
['Datenaustausch ansehen','Klicke im Aktionsmodus mit der rechten Maustaste auf einen Rechner und wähle „Datenaustausch anzeigen“. Jede Zeile ist eine Nachricht mit Quelle, Ziel, Protokoll und Schicht.','fil6','Datenaustausch des Webservers bei einem ping'],
['Server bedienen','DNS-Server und Webserver öffnest du im Aktionsmodus durch Klick auf den Rechner und das Programmsymbol. Dort stehen die Einträge und die Schaltfläche zum Starten. Der Browser braucht die vollständige Adresse, zum Beispiel http://www.beispiel.de.'],
['Sichern','Das Diskettensymbol speichert das Netz mit allen Einstellungen. Wechsle vorher mit dem Hammer in den Entwurfsmodus.']],
stolper:['Einstellungen lassen sich nicht ändern: Du bist im Aktionsmodus. Klicke auf den Hammer.','Der Name wird nicht gefunden, ping auf die IP-Adresse klappt: Prüfe den DNS-Server im Gerät und den Eintrag auf dem DNS-Server.','ping in ein anderes Netz scheitert: Prüfe zuerst das Gateway.']},
{id:'flaci',t:'FLACI',was:'Grammatiken und Automaten',bezug:'Im Browser: flaci.com. Für die Automaten „Abstrakte Automaten“, für Grammatiken „Kontextfreie Grammatiken“ öffnen. Braucht Internet, eine Anmeldung ist nicht nötig.',
tut:[
['Datei öffnen','Wähle den passenden Bereich und klicke rechts oben auf das Ordnersymbol. Wähle die Datei mit der Endung .json. Wird sie im Auswahlfenster nicht angezeigt, stellst du dort „Alle Dateien“ ein.'],
['Automaten bearbeiten','Das Pluszeichen fügt einen Zustand hinzu. Mit dem Pfeil verbindest du zwei Zustände: Pfeil anklicken, dann Anfang und Ziel. Ein Klick auf die Beschriftung ändert die Zeichen, ein Klick auf einen Zustand öffnet Name, Startzustand und Endzustand.','fla1','Automat mit geöffneter Simulation'],
['Automaten prüfen','„Überprüfen“ meldet zum Beispiel fehlende oder doppelte Übergänge. Fehlende Übergänge sind erlaubt, wenn unter „Definition“ der Schalter „δ als partielle Funktion erlauben“ eingeschaltet ist.'],
['Wörter testen','Klicke auf „Simulation“. In den Übungsdateien stehen die Testwörter schon unter „Letzte Eingabewörter“. Ein Klick auf das graue Fragezeichen vor einem Wort zeigt Haken oder Kreuz, ein Klick auf das Wort übernimmt es. „Simulation starten“ zeigt den Weg Schritt für Schritt.'],
['Grammatik eingeben','Schreibe jede Regel in eine Zeile, zum Beispiel S -> P Z. Alternativen trennt der senkrechte Strich. Zwischen Symbolen steht ein Leerzeichen. Die erste Regel legt das Startsymbol fest.','fla2','Grammatik mit Ableitungsbaum für P11A'],
['Wort ableiten','Trage das Wort im Feld „Ableiten“ ein und starte mit dem Pfeil daneben. FLACI zeichnet den Ableitungsbaum. Ohne Baum gehört das Wort nicht zur Sprache.'],
['Sichern','Das Symbol mit dem Pfeil nach unten speichert dein Ergebnis als Datei. Ohne Anmeldung bleibt die Arbeit sonst nur in diesem Browser.']],
stolper:['Zustände sind rot umrandet: Es fehlen Übergänge oder der Startzustand.','Ein Zeichen lässt sich nicht auswählen: Ergänze es zuerst unter „Alphabet“.']},
{id:'python',t:'Python',was:'Programme lesen, testen und ändern',bezug:'Programm: Thonny, thonny.org (Windows, macOS, Linux). Python ist darin schon enthalten. Ohne Installation arbeitest du mit dem Python-Werkzeug unter „Im Browser“.',
tut:[
['Datei öffnen','Wähle Datei, Öffnen. Oben steht dein Programm, unten in der „Kommandozeile“ erscheint die Ausgabe. Lege Programm und Kontrolldatei in denselben Ordner.'],
['Programm starten','Klicke auf den grünen Pfeil oder drücke F5. Thonny speichert dabei die geöffnete Datei. Fehlt rechts das Feld „Variablen“, schaltest du es über Ansicht, Variablen ein.','py1','Oben das Programm, unten die Ausgabe, rechts die Variablen'],
['In der Kommandozeile ausprobieren','Nach dem Start kennt die Kommandozeile alle Variablen. Schreibe hinter >>> zum Beispiel saal.frei und drücke die Eingabetaste. So prüfst du einzelne Objekte, ohne das Programm zu ändern.','py2','Der Saal hat nach den Buchungen noch zwei freie Plätze'],
['Schritt für Schritt ausführen','Ein Doppelklick auf eine Zeilennummer setzt einen Haltepunkt (roter Punkt). Starte mit dem Käfer neben dem grünen Pfeil. Das Programm hält vor der gelben Zeile an, rechts liest du die Werte ab. F8 läuft bis zum nächsten Halt, F6 führt einen Schritt aus. Das Stoppschild beendet den Lauf.','py4','Zweiter Halt in der Schleife: summe ist 4, wert ist 7'],
['Fehlermeldung lesen','Lies die Meldung von unten: Die letzte Zeile nennt die Art des Fehlers, darüber steht die Zeilennummer (line). IndentationError bedeutet falsche Einrückung, NameError einen unbekannten Namen, AttributeError eine unbekannte Methode oder ein unbekanntes Attribut.','py3','NameError in Zeile 15: sal statt saal'],
['Gezielt testen','Ergänze am Ende des Programms eigene Aufrufe mit print. Überlege vor dem Start, welche Ausgabe du erwartest. Prüfe auch Grenzfälle, zum Beispiel genau so viele Plätze, wie noch frei sind.']],
stolper:['Einrückungen immer mit vier Leerzeichen, nicht mit der Tabulatortaste mischen.','Die Kontrolldatei findet dein Programm nur, wenn du die Datei nicht umbenennst.','Die Kontrolldatei zeigt noch den alten Fehler: Speichere zuerst dein Programm mit Strg und S.','Das Programm endet nicht: Klicke auf das Stoppschild. Meist wird die Bedingung einer while-Schleife nie falsch.','Es erscheint keine Ausgabe: Ein Unterprogramm läuft erst, wenn du es aufrufst. Ein Rückgabewert wird nur mit print angezeigt.']},
{id:'dbbrowser',t:'DB Browser',was:'SQLite-Datenbanken ansehen und abfragen',bezug:'Programm: sqlitebrowser.org (Windows, macOS, Linux). Ohne Installation arbeitest du mit dem SQL-Werkzeug unter „Im Browser“, es enthält dieselben Datenbanken.',
tut:[
['Datenbank öffnen','Klicke auf „Datenbank öffnen“ und wähle die Datei mit der Endung .db. Eine .sql-Datei mit Abfragen öffnest du später im Reiter „SQL ausführen“.'],
['Aufbau ansehen','Im Reiter „Datenbankstruktur“ stehen alle Tabellen. Klapp eine Tabelle auf, um die Attribute zu sehen. In der Spalte „Schema“ erkennst du Primärschlüssel (PRIMARY KEY) und Fremdschlüssel (REFERENCES).','db1','Datenbankstruktur der Tierpraxis, zwei Tabellen aufgeklappt'],
['Daten ansehen','Im Reiter „Daten durchsuchen“ wählst du oben eine Tabelle. Hier liest du nur. Änderungen in Zellen verändern die Datenbank. Im Feld „Filtern“ unter einem Attribut suchst du nach einem Wert.','db2','Daten der Tabelle Tier'],
['Abfrage ausführen','Wechsle zum Reiter „SQL ausführen“, schreibe die Abfrage und starte sie mit dem Pfeil oder der Taste F5. Markiere bei mehreren Abfragen die gewünschte, dann wird nur diese ausgeführt.','db3','Abfrage, Ergebnis und Meldung untereinander'],
['Abfragen aus einer Datei öffnen','Klicke im Reiter „SQL ausführen“ auf das zweite Symbol, „SQL-Datei(en) öffnen“, und wähle die Datei mit der Endung .sql. Dafür muss die Datenbank schon geöffnet sein.'],
['Meldung lesen','Unter dem Ergebnis steht, wie viele Zeilen gefunden wurden, oder eine Fehlermeldung. „no such column“ heißt: Der Attributname ist falsch geschrieben oder das Attribut gehört zu einer anderen Tabelle. „ambiguous column name“ heißt: Das Attribut gibt es in mehreren Tabellen, schreibe den Tabellennamen davor.','db4','Fehlermeldung: Das Attribut stadt gibt es nicht, es heißt ort'],
['Speichern','Eine Abfrage mit SELECT ändert nichts. Nach INSERT, UPDATE oder DELETE übernimmt erst „Änderungen schreiben“ die Änderung in die Datei.']],
stolper:['Text steht in einfachen Anführungszeichen: ort = \'Dresden\'.','Kommt jede Zeile mehrfach vor, fehlt meist die Verknüpfungsbedingung beim JOIN.','„no such table“: Es ist die falsche oder noch keine Datenbank geöffnet.']},
{id:'logicsim',t:'LogicSim',was:'Schaltnetze zeichnen und simulieren',bezug:'Programm: Ordner LogicSim vom Schulrechner, Start mit LogicSim.jar (Java nötig). Ohne Installation arbeitest du mit dem Schaltungseditor unter „Im Browser“.',
tut:[
['Datei öffnen','Wähle Datei, Öffnen. Die Übungsdateien haben keine Endung. Benenne sie nach dem Herunterladen nicht um.'],
['Deutsch und Raster einstellen','Unter Einstellungen (Settings) wählst du die Sprache de und „Gitter zeichnen“. Nach dem Wechsel der Sprache startest du das Programm neu.'],
['Bauteile setzen','Klicke links auf ein Bauteil und danach auf die Zeichenfläche. Die Anzahl der Eingänge stellst du unten links ein, bevor du das Gatter setzt.','log2','Links die Bauteile, darunter die Anzahl der Eingänge'],
['Verbinden','Klicke zuerst auf den Ausgang eines Bauteils und dann auf den Eingang des nächsten. Unten am Rand steht danach „angeschlossen“. Einen Knotenpunkt auf einer Leitung setzt du mit gedrückter Umschalttaste. Mit Entf löschst du Markiertes.','log3','Die letzte Leitung ist noch offen, es fehlt der Klick auf den Eingang der LED'],
['Simulieren','Klicke auf „Simulieren“ und schalte die Schalter durch Anklicken. Rote Leitungen führen eine 1. Zum Weiterzeichnen beendest du die Simulation mit einem zweiten Klick.','log1','Simulation: A = 1 und B = 1, die Tür öffnet'],
['Vollständig prüfen','Stelle nacheinander alle Zeilen der Wahrheitstabelle ein, bei drei Schaltern sind das acht. Vergleiche jedes Mal die LED mit der Tabelle.'],
['Sichern','Beende die Simulation und speichere mit dem Diskettensymbol oder über das Menü Datei.']],
stolper:['Die LED reagiert nicht: Die Simulation ist nicht eingeschaltet oder eine Leitung endet neben dem Anschluss.']}
];
const SOFT=[
{id:'p-fil1',lh:'deb',w:'filius',t:'Filius',n:'Fehlersuche im Netz der Kletterhalle',k:'rn2',
auftrag:'Die Kletterhalle hat zwei Netze, verbunden durch einen Router. Alle Rechner sollen die Seite http://www.kletterhalle.de anzeigen. Das gelingt zurzeit an keinem einzigen Rechner. In der Konfiguration stecken drei Fehler.',
dat:[['Filius_1_Kletterhalle_Fehlersuche.fls','Netz mit drei Fehlern']],ldat:[['Filius_1_Kletterhalle_Fehlersuche_Loesung.fls','repariertes Netz']],
mat:'<table><tr><th>Gerät</th><th>IP-Adresse</th><th>Netzmaske</th></tr><tr><td>Router</td><td>172.16.10.1 und 172.16.20.1</td><td>255.255.255.0</td></tr><tr><td>Webserver</td><td>172.16.10.10</td><td>255.255.255.0</td></tr><tr><td>DNS-Server</td><td>172.16.10.2</td><td>255.255.255.0</td></tr><tr><td>Theke</td><td>172.16.10.21</td><td>255.255.255.0</td></tr><tr><td>Büro 1 und 2</td><td>172.16.20.21 und 172.16.20.22</td><td>255.255.255.0</td></tr></table><p class="klein">Die Adressen in der Tabelle stimmen. Die Fehler liegen an anderer Stelle.</p>',
auf:['Beschreibe den Aufbau des Netzes. Begründe, warum ein Router nötig ist.','Prüfe in dieser Reihenfolge an Theke, Büro 1 und Büro 2: ping auf 172.16.10.10, dann die Seite über die IP-Adresse, dann über den Namen. Halte die Ergebnisse in einer Tabelle fest.','Leite aus der Tabelle Vermutungen ab. Ermittle und korrigiere die drei Fehler.','Weise nach, dass die Seite an allen drei Rechnern erscheint.'],
kon:['vorher: Theke und Büro 1 erreichen den Webserver über die IP-Adresse, aber nicht über den Namen','vorher: Büro 2 erreicht den Webserver gar nicht','Fehler 1: Bei Büro 2 fehlt das Gateway 172.16.20.1','Fehler 2: Bei Theke fehlt der DNS-Server 172.16.10.2','Fehler 3: Auf dem DNS-Server ist für www.kletterhalle.de die Adresse 172.16.10.100 eingetragen, richtig ist 172.16.10.10','nachher: Alle drei Rechner zeigen die Seite über den Namen an'],
loes:'<p>Büro 2: im Entwurfsmodus Gateway 172.16.20.1 eintragen. Theke: Domain Name Server 172.16.10.2 eintragen. DNS-Server: im Aktionsmodus das Programm DNS-Server öffnen und im Eintrag die Adresse auf 172.16.10.10 ändern.</p><p>Vom Einfachen zum Zusammengesetzten prüfen: Klappt ping, sind Verkabelung, Adressen und Gateway in Ordnung. Klappt die Seite über die IP-Adresse, arbeitet der Webserver. Bleibt nur die Namensauflösung.</p>',
erk:['Warum kann Theke ohne DNS-Server trotzdem den Webserver erreichen?','Warum braucht Theke für den Zugriff auf den Webserver kein Gateway, Büro 1 aber schon?','Was passiert Schritt für Schritt, wenn Büro 1 die Seite über den Namen aufruft?']},
{id:'p-fil2',lh:'bau',w:'filius',t:'Filius',n:'DHCP in der Jugendherberge',k:'rn2',
auftrag:'In einer Jugendherberge melden sich täglich andere Gäste an. Zurzeit erreicht keines der Gastgeräte den Drucker. Statt jede Adresse von Hand einzutragen, soll ein DHCP-Server sie vergeben.',
dat:[['Filius_2_Jugendherberge_DHCP.fls','Netz ohne DHCP']],ldat:[['Filius_2_Jugendherberge_DHCP_Loesung.fls','Netz mit eingerichtetem DHCP']],
mat:'<p>Netz 10.20.30.0, Netzmaske 255.255.255.0. Feste Adressen: DHCP-Server 10.20.30.2, Drucker 10.20.30.5, dazu Router 10.20.30.1 und DNS-Server 10.20.30.3 (beide nicht eingezeichnet). Gäste erhalten 10.20.30.100 bis 10.20.30.150.</p>',
auf:['Zeige mit ping von Gast 1 auf den Drucker, dass keine Verbindung besteht. Begründe dies anhand der Adressen.','Öffne im Entwurfsmodus beim DHCP-Server „DHCP-Server einrichten“. Trage Untergrenze und Obergrenze ein und aktiviere DHCP.','Stelle die drei Gastgeräte auf „DHCP zur Konfiguration verwenden“ um.','Starte die Simulation, warte kurz und prüfe mit ipconfig und ping, ob alle drei Geräte richtig eingestellt sind.'],
kon:['vorher: Gast 1 hat 169.254.10.11 und liegt damit in einem anderen Netz als 10.20.30.5','nachher: Die Gäste haben Adressen ab 10.20.30.100, in der Regel .100, .101 und .102 in beliebiger Reihenfolge','Netzmaske 255.255.255.0, Gateway 10.20.30.1 und DNS-Server 10.20.30.3 wurden mit übertragen','ping auf 10.20.30.5 wird beantwortet'],
loes:'<p>DHCP-Server einrichten: Adress-Untergrenze 10.20.30.100, Adress-Obergrenze 10.20.30.150, Häkchen bei „DHCP aktivieren“, mit OK bestätigen. Bei jedem Gast das Häkchen „DHCP zur Konfiguration verwenden“ setzen. Netzmaske, Gateway und DNS-Server übernimmt der DHCP-Server aus seinen eigenen Einstellungen.</p>',
erk:['Warum behalten Drucker und Server feste Adressen?','Welche vier Angaben bekommt ein Gastgerät vom DHCP-Server, und wozu dient jede?','Was geschieht, wenn mehr als 51 Gäste gleichzeitig ein Gerät anmelden?']},
{id:'p-fla',lh:'deb',w:'flaci',t:'FLACI',n:'Parkhaus-Tickets',k:'sa2',
auftrag:'Ein Ticket besteht aus P, danach mindestens einer Ziffer (vereinfacht nur 0 und 1) und am Ende E für Einfahrt oder A für Ausfahrt.',
dat:[['FLACI_1_Parkhaus_Grammatik.json','für „Kontextfreie Grammatiken“'],['FLACI_2_Parkhaus_Automat_Fehlersuche.json','für „Abstrakte Automaten“, mit zwei Fehlern']],ldat:[['FLACI_2_Parkhaus_Automat_Loesung.json','korrigierter Automat'],['FLACI_3_Parkhaus_hoechstens_drei_Ziffern_Loesung.json','Automat zu Aufgabe 4']],
mat:'<p>Gültig: P0E, P11A, P010E. Ungültig: PE, P0, 0E, P0EA.</p>',
auf:['Öffne die Grammatik und lass das Wort P11A ableiten. Notiere die Ableitung und lies sie am Baum ab.','Öffne den Automaten und teste alle sieben Wörter. Nenne die Wörter, die falsch bewertet werden.','Ermittle und korrigiere die zwei Fehler im Automaten.','Ändere den Automaten so, dass höchstens drei Ziffern erlaubt sind. Erkläre, warum er dafür mehr Zustände braucht.'],
kon:['S ⇒ PZ ⇒ P1R ⇒ P11R ⇒ P11A','falsch bewertet werden P11A (wird abgelehnt) und P0EA (wird akzeptiert)','der Übergang mit 1 führt von q1 nach q3 statt nach q2','q3 hat eine Schleife mit A, die dort nicht hingehört','mit Obergrenze sechs Zustände: Start, nach P, nach einer, zwei und drei Ziffern, Ende'],
loes:'<p>q0 mit P nach q1. q1 mit 0 oder 1 nach q2. q2 mit 0 oder 1 nach q2 und mit E oder A nach q3 (Endzustand). q3 hat keinen ausgehenden Übergang.</p><p>Mit Obergrenze stehen q2, q3 und q4 für eine, zwei und drei Ziffern. Von jedem führt E oder A in den Endzustand. Ohne Obergrenze genügt eine Schleife, mit Obergrenze muss der Automat zählen und braucht für jede Anzahl einen Zustand.</p>',
erk:['Welche Bedeutung hat jeder Zustand?','Warum reichen gültige Testwörter allein nicht aus?','Welcher Zustand entspricht welchem Nichtterminal der Grammatik?']},
{id:'p-py',lh:'deb',w:'python',t:'Python',n:'Schließfächer im Hallenbad',k:'al3',
auftrag:'Eine Klasse verwaltet Schließfächer. Das Programm läuft, hat aber einen inhaltlichen Fehler.',
dat:[['schliessfach.py','Programm'],['schliessfach_test.py','Kontrolldatei, prüft deine Lösung']],ldat:[['schliessfach_loesung.py','Musterlösung']],zeig:'schliessfach.py',
auf:['Gib vor dem Start die beiden erwarteten Ausgaben an. Führe das Programm erst danach aus.','Ein belegtes Fach kann derzeit von einer zweiten Person neu verschlossen werden. Weise das mit einem Test nach und korrigiere den Fehler.','Die Rückgabe von oeffnen ist missverständlich. Ändere sie so, dass True „erfolgreich geöffnet“ bedeutet.','Implementiere eine Funktion freies_fach(faecher), die das erste freie Fach mit linearer Suche liefert, sonst None. Starte danach die Kontrolldatei.'],
kon:['Ausgaben vorher: True, dann False (belegt)','nach der Änderung liefert ein zweites verschliessen bei belegtem Fach False und ändert den Code nicht','oeffnen liefert erst False, dann True','die Kontrolldatei meldet sechsmal „in Ordnung“'],
loesDatei:'schliessfach_loesung.py',loes:'',
erk:['Woran hast du den Fehler erkannt, und warum fällt er bei einem einzelnen Test nicht auf?','Warum gibt freies_fach ein Objekt zurück und nicht nur die Nummer?','Welche Attribute sollten privat sein? Begründe.']},
{id:'p-sql',lh:'unt',w:'dbbrowser',t:'DB Browser',n:'Tierpraxis',k:'dm3',
auftrag:'Eine Tierpraxis speichert Halter, Tiere, Ärztinnen und Behandlungen.',
dat:[['tierpraxis.db','Datenbank mit vier Tabellen']],ldat:[['tierpraxis_loesung.sql','alle Abfragen']],
auf:['Untersuche im Reiter „Datenbankstruktur“, wie die vier Tabellen zusammenhängen, und skizziere das ER-Modell.','Entwickle eine Abfrage, die alle Behandlungen im Juni 2026 mit Tiername und Grund ausgibt.','Entwickle eine Abfrage, die für jede Ärztin die Anzahl der Behandlungen ausgibt, absteigend sortiert.','Ermittle, welches Tier noch nie behandelt wurde. Erkläre, warum ein einfacher JOIN hier nicht genügt.'],
kon:['Halter 1:n Tier, Tier 1:n Behandlung, Aerztin 1:n Behandlung; Behandlung löst die n:m-Beziehung zwischen Tier und Ärztin auf','zwei Zeilen: Balu (Kontrolle), Simba (Impfung)','Dr. Hofmann 4, Dr. Yilmaz 4, Dr. Krüger 2','Flocke'],
loesDatei:'tierpraxis_loesung.sql',loes:'<p>Ein JOIN liefert nur Tiere mit mindestens einer passenden Behandlung. Flocke hat keine und fällt weg. <span class="erg">Ergänzung</span> Die Unterabfrage mit NOT IN geht über den Schwerpunktzettel hinaus. Alternativ vergleicht man die Listen von Hand.</p>',
erk:['Wie hast du die Verknüpfungsbedingung gefunden?','Woran erkennst du, ob ein Ergebnis plausibel ist?','Was wäre anders, wenn zwei Tiere denselben Namen hätten?']},
{id:'p-log',lh:'bau',w:'logicsim',t:'LogicSim',n:'Aufzugtür',k:'ti2',
auftrag:'A = 1: Der Aufzug steht auf einem Stockwerk. B = 1: Die Taste „Tür auf“ ist gedrückt. C = 1: Die Lichtschranke ist unterbrochen. T = 1: Die Tür öffnet oder bleibt offen. Die Tür darf nur offen sein, wenn der Aufzug auf einem Stockwerk steht. Sie öffnet, wenn die Taste gedrückt oder die Lichtschranke unterbrochen ist.',
dat:[['LogicSim_Aufzugtuer_Start','Schalter und LED, noch ohne Gatter']],ldat:[['LogicSim_Aufzugtuer_Loesung','fertige Schaltung']],
auf:['Stelle die vollständige Wahrheitstabelle mit acht Zeilen auf und gib die Schaltfunktion an.','Ergänze in der Datei die Gatter und Leitungen.','Prüfe alle acht Zeilen in der Simulation.','Baue absichtlich OR statt AND ein. Beschreibe, bei welcher Zeile der Fehler auffällt und welche Folge er hätte.'],
kon:['T = A ∧ (B ∨ C), Ausgang für ABC = 000 bis 111: 00000111','zwei Gatter genügen','mit T = A ∨ (B ∨ C) fällt der Fehler zum Beispiel bei 011 auf: Die Tür würde zwischen den Stockwerken öffnen'],
loes:'<p>B und C an ein OR-Gatter, dessen Ausgang und A an ein AND-Gatter, danach die LED. Nur die Zeilen 101, 110 und 111 ergeben 1.</p>',
erk:['Warum gehört A an das AND-Gatter?','Lässt sich die Schaltung auch nach dem Distributivgesetz bauen? Wie viele Gatter wären es dann?']}
];

