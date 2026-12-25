-- Kostuemfundus: zwei Abfragen der Leitung zu kostuem.db
-- Im DB Browser: Reiter "SQL ausfuehren", dann "SQL-Datei oeffnen"

-- Abfrage A: Welche Gruppe hat wann welches Kostuem ausgeliehen?
SELECT Gruppe.name, Kostuem.name, Ausleihe.datum
FROM Ausleihe
JOIN Kostuem ON Ausleihe.k_id = Kostuem.k_id
JOIN Gruppe ON Ausleihe.l_id = Gruppe.g_id;

-- Abfrage B: Wie oft wurde jedes Kostuem ausgeliehen?
SELECT Kostuem.name, COUNT(*) AS anzahl
FROM Kostuem JOIN Ausleihe ON Kostuem.k_id = Ausleihe.k_id
GROUP BY Kostuem.groesse;
