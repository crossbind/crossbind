// The sqlite3 demo apps (src/apps/sqlite3.jsx) in German, keyed by the English.
export default {
    '{count} row': '{count} Zeile',
    '{count} rows': '{count} Zeilen',
    'Every guide, reference, library and changelog page of crossbind.dev, split into its sections, goes into a SQLite FTS4 index in this tab. It matches word stems, phrases, prefixes, NEAR and NOT, and a BM25 function written in C++ ranks the results, because FTS4 has no ranking of its own.':
        'Jede Seite von crossbind.dev aus Leitfaden, Referenz, Bibliotheken und Änderungsprotokoll, in ihre Abschnitte zerlegt, kommt in diesem Tab in einen FTS4-Index von SQLite. Er findet Wortstämme, Phrasen, Präfixe, NEAR und NOT, und eine in C++ geschriebene BM25-Funktion ordnet die Ergebnisse, weil FTS4 kein eigenes Ranking hat.',
    'FTS QUERY': 'FTS-ABFRAGE',
    'Index this site': 'Diese Website indexieren',
    'The text is the site\'s own page data, the same copy you are reading. Try what substring matching cannot do: `parse` also finds "parsing", quotes make a phrase, `*` a prefix.':
        'Der Text sind die eigenen Seitendaten der Website, derselbe Text, den du gerade liest. Probiere, was eine Teilstring-Suche nicht kann: `parse` findet auch „parsing“, Anführungszeichen bilden eine Phrase, `*` ein Präfix.',
    'matching sections': 'passende Abschnitte',
    'to match and rank, in SQLite': 'zum Finden und Ordnen, in SQLite',
    'Not a complete FTS query yet: {error}': 'Noch keine vollständige FTS-Abfrage: {error}',
    '{sections} sections from {pages} pages, {characters} K characters, indexed in {ms} ms':
        '{sections} Abschnitte aus {pages} Seiten, {characters} Tsd. Zeichen, in {ms} ms indexiert',
    'Index the site, then search it as you type.': 'Indexiere die Website und durchsuche sie dann beim Tippen.',
    'B-tree index on x': 'B-Baum-Index auf x',
    'No index: every row': 'Kein Index: jede Zeile',
    corner: 'Ecke',
    center: 'Mitte',
    'wide strip': 'breiter Streifen',
    '{count} generated point; drag to query a box': '{count} generierter Punkt; ziehe, um einen Rahmen abzufragen',
    '{count} generated points; drag to query a box': '{count} generierte Punkte; ziehe, um einen Rahmen abzufragen',
    "Drag a box across the points. SQLite's R*Tree finds them through its spatial index; the same query then runs against a B-tree index on x and against a table with no index at all, each timed here in your tab, next to the plan SQLite chose for it.":
        'Ziehe einen Rahmen über die Punkte. Der R*Tree von SQLite findet sie über seinen räumlichen Index; dieselbe Abfrage läuft dann gegen einen B-Baum-Index auf x und gegen eine Tabelle ganz ohne Index, jede hier in deinem Tab gemessen, neben dem Plan, den SQLite dafür gewählt hat.',
    'or try': 'oder probiere',
    'A B-tree index narrows the search by x alone, so a box that is wide in x can make it slower than reading every row. The R*Tree narrows by both.':
        'Ein B-Baum-Index grenzt die Suche nur über x ein, daher kann ein in x breiter Rahmen sie langsamer machen, als jede Zeile zu lesen. Der R*Tree grenzt über beide ein.',
    'Load {count} point': '{count} Punkt laden',
    'Load {count} points': '{count} Punkte laden',
    'The module fills three tables with the same generated points; the page draws them from the same xorshift32 sequence, so only the answers cross over.':
        'Das Modul füllt drei Tabellen mit denselben generierten Punkten; die Seite zeichnet sie aus derselben xorshift32-Folge, daher gelangen nur die Antworten herüber.',
    'points in x {x0}–{x1}, y {y0}–{y1}': 'Punkte in x {x0}–{x1}, y {y0}–{y1}',
    'faster than reading every row': 'schneller, als jede Zeile zu lesen',
    'Release to time the three queries.': 'Loslassen, um die drei Abfragen zu messen.',
    '{count} point in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '{count} Punkt in drei Tabellen, in {ms} ms generiert · jede Zeit ist der Mittelwert wiederholter Läufe im Modul',
    '{count} points in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '{count} Punkte in drei Tabellen, in {ms} ms generiert · jede Zeit ist der Mittelwert wiederholter Läufe im Modul',
    'Load the points, then drag a box over them.': 'Lade die Punkte und ziehe dann einen Rahmen darüber.',
    'p50 and p95 per route': 'p50 und p95 pro Route',
    'error spike, 5-minute average': 'Fehlerspitze, 5-Minuten-Mittel',
    'JSON: cache hits by region': 'JSON: Cache-Treffer nach Region',
    schema: 'Schema',
    'The statement ran and returned no columns.': 'Die Anweisung lief und lieferte keine Spalten.',
    'TABLES AND VIEWS': 'TABELLEN UND SICHTEN',
    '{count} index or trigger': '{count} Index oder Trigger',
    '{count} indexes and triggers': '{count} Indizes und Trigger',
    'CSV of the last statement: {count} row': 'CSV der letzten Anweisung: {count} Zeile',
    'CSV of the last statement: {count} rows': 'CSV der letzten Anweisung: {count} Zeilen',
    'VACUUM INTO wrote a compacted copy: {size} B, from {original} B':
        'VACUUM INTO hat eine verdichtete Kopie geschrieben: {size} B, vorher {original} B',
    "Open a .sqlite or .db file, a GeoPackage or an MBTiles tile set to see its tables, run SQL on it and export the result as CSV. SQLite opens it read-only as an immutable database, so it never writes to your file, and a WAL-mode file opens without its -wal and -shm companions. Or generate a log of 100,000 API requests and ask it for p95 latency with SQLite's percentile().":
        'Öffne eine .sqlite- oder .db-Datei, ein GeoPackage oder einen MBTiles-Kachelsatz, um die Tabellen zu sehen, SQL darauf auszuführen und das Ergebnis als CSV zu exportieren. SQLite öffnet die Datei schreibgeschützt als unveränderliche Datenbank, daher schreibt es nie in deine Datei, und eine Datei im WAL-Modus öffnet sich ohne ihre Begleiter -wal und -shm. Oder generiere ein Log von 100.000 API-Anfragen und frage es mit percentile() von SQLite nach der p95-Latenz.',
    'Open the sample log': 'Beispiel-Log öffnen',
    'Download CSV': 'CSV herunterladen',
    'Save a compacted copy': 'Verdichtete Kopie speichern',
    'Check integrity': 'Integrität prüfen',
    "Your file stays in this tab: it is copied into the module's in-memory filesystem and never uploaded. Changes still waiting in a separate -wal file are not part of what you see.":
        'Deine Datei bleibt in diesem Tab: Sie wird in das Dateisystem im Speicher des Moduls kopiert und nie hochgeladen. Änderungen, die noch in einer separaten -wal-Datei warten, sind nicht Teil dessen, was du siehst.',
    'SQLite database': 'SQLite-Datenbank',
    table: 'Tabelle',
    tables: 'Tabellen',
    'journal mode': 'Journal-Modus',
    'pages of {size} B': 'Seiten zu {size} B',
    '(the first {count})': '(die ersten {count})',
    '{time} in SQLite': '{time} in SQLite',
    'last written by SQLite {version}': 'zuletzt geschrieben von SQLite {version}',
    'Open the sample or a SQLite file of your own to see its tables and query it.':
        'Öffne das Beispiel oder eine eigene SQLite-Datei, um die Tabellen zu sehen und sie abzufragen.',
};
