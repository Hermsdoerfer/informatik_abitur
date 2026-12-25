-- Musterloesung zu tierpraxis.db
-- Im DB Browser: Reiter "SQL ausfuehren", dann "SQL-Datei oeffnen"

-- Aufgabe 2: Behandlungen im Juni 2026
SELECT Tier.name, Behandlung.grund
FROM Tier JOIN Behandlung ON Tier.t_id = Behandlung.t_id
WHERE Behandlung.datum BETWEEN '2026-06-01' AND '2026-06-30';

-- Aufgabe 3: Behandlungen je Aerztin
SELECT Aerztin.name, COUNT(*) AS anzahl
FROM Aerztin JOIN Behandlung ON Aerztin.a_id = Behandlung.a_id
GROUP BY Aerztin.a_id
ORDER BY anzahl DESC;

-- Aufgabe 4: Tier ohne Behandlung (Ergaenzung)
SELECT name FROM Tier
WHERE t_id NOT IN (SELECT t_id FROM Behandlung);
