-- Musterloesung zu kostuem.db

-- Abfrage A: verknuepft wird mit dem Fremdschluessel g_id, nicht mit l_id
SELECT Gruppe.name, Kostuem.name, Ausleihe.datum
FROM Ausleihe
JOIN Kostuem ON Ausleihe.k_id = Kostuem.k_id
JOIN Gruppe ON Ausleihe.g_id = Gruppe.g_id;

-- Abfrage B: gruppiert wird nach dem Kostuem, nicht nach der Groesse
SELECT Kostuem.name, COUNT(*) AS anzahl
FROM Kostuem JOIN Ausleihe ON Kostuem.k_id = Ausleihe.k_id
GROUP BY Kostuem.k_id;

-- Aufgabe 3: Einnahmen je Kostuem, hoechste zuerst
SELECT Kostuem.name, SUM(Kostuem.gebuehr * Ausleihe.tage) AS einnahmen
FROM Kostuem JOIN Ausleihe ON Kostuem.k_id = Ausleihe.k_id
GROUP BY Kostuem.k_id
ORDER BY einnahmen DESC;
