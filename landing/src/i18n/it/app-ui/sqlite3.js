// The sqlite3 demo apps (src/apps/sqlite3.jsx) in Italian, keyed by the English.
export default {
    '{count} row': '{count} riga',
    '{count} rows': '{count} righe',
    'Every guide, reference, library and changelog page of crossbind.dev, split into its sections, goes into a SQLite FTS4 index in this tab. It matches word stems, phrases, prefixes, NEAR and NOT, and a BM25 function written in C++ ranks the results, because FTS4 has no ranking of its own.':
        'Ogni pagina della guida, dei riferimenti, delle librerie e delle note di rilascio di crossbind.dev, divisa nelle sue sezioni, entra in un indice FTS4 di SQLite in questa scheda. Trova radici delle parole, frasi, prefissi, NEAR e NOT, e una funzione BM25 scritta in C++ ordina i risultati, perché FTS4 non ha un ordinamento proprio.',
    'FTS QUERY': 'QUERY FTS',
    'Index this site': 'Indicizza questo sito',
    'The text is the site\'s own page data, the same copy you are reading. Try what substring matching cannot do: `parse` also finds "parsing", quotes make a phrase, `*` a prefix.':
        'Il testo è quello dei dati delle pagine del sito, nella loro versione inglese. Prova ciò che la ricerca per sottostringhe non sa fare: `parse` trova anche «parsing», le virgolette formano una frase, `*` un prefisso.',
    'matching sections': 'sezioni corrispondenti',
    'to match and rank, in SQLite': 'per trovare e ordinare, in SQLite',
    'Not a complete FTS query yet: {error}': 'Non è ancora una query FTS completa: {error}',
    '{sections} sections from {pages} pages, {characters} K characters, indexed in {ms} ms':
        '{sections} sezioni da {pages} pagine, {characters} K caratteri, indicizzate in {ms} ms',
    'Index the site, then search it as you type.': 'Indicizza il sito, poi cercalo mentre digiti.',
    'B-tree index on x': 'Indice B-tree su x',
    'No index: every row': 'Nessun indice: ogni riga',
    corner: 'angolo',
    center: 'centro',
    'wide strip': 'striscia larga',
    '{count} generated point; drag to query a box': '{count} punto generato; trascina per interrogare un riquadro',
    '{count} generated points; drag to query a box': '{count} punti generati; trascina per interrogare un riquadro',
    "Drag a box across the points. SQLite's R*Tree finds them through its spatial index; the same query then runs against a B-tree index on x and against a table with no index at all, each timed here in your tab, next to the plan SQLite chose for it.":
        'Trascina un riquadro sui punti. L’R*Tree di SQLite li trova attraverso il suo indice spaziale; la stessa query viene poi eseguita su un indice B-tree su x e su una tabella senza alcun indice, ciascuna cronometrata qui nella tua scheda, accanto al piano che SQLite ha scelto per essa.',
    'or try': 'o prova',
    'A B-tree index narrows the search by x alone, so a box that is wide in x can make it slower than reading every row. The R*Tree narrows by both.':
        'Un indice B-tree restringe la ricerca solo per x, quindi un riquadro largo in x può renderlo più lento della lettura di ogni riga. L’R*Tree restringe per entrambe le coordinate.',
    'Load {count} point': 'Carica {count} punto',
    'Load {count} points': 'Carica {count} punti',
    'The module fills three tables with the same generated points; the page draws them from the same xorshift32 sequence, so only the answers cross over.':
        'Il modulo riempie tre tabelle con gli stessi punti generati; la pagina li disegna dalla stessa sequenza xorshift32, quindi tra le due passano solo le risposte.',
    'points in x {x0}–{x1}, y {y0}–{y1}': 'punti in x {x0}–{x1}, y {y0}–{y1}',
    'faster than reading every row': 'più veloce della lettura di ogni riga',
    'Release to time the three queries.': 'Rilascia per cronometrare le tre query.',
    '{count} point in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '{count} punto in tre tabelle, generato in {ms} ms · ogni tempo è la media di esecuzioni ripetute dentro il modulo',
    '{count} points in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '{count} punti in tre tabelle, generati in {ms} ms · ogni tempo è la media di esecuzioni ripetute dentro il modulo',
    'Load the points, then drag a box over them.': 'Carica i punti, poi trascina un riquadro sopra di essi.',
    'p50 and p95 per route': 'p50 e p95 per route',
    'error spike, 5-minute average': 'picco di errori, media su 5 minuti',
    'JSON: cache hits by region': 'JSON: cache hit per regione',
    schema: 'schema',
    'The statement ran and returned no columns.': 'L’istruzione è stata eseguita e non ha restituito colonne.',
    'TABLES AND VIEWS': 'TABELLE E VISTE',
    '{count} index or trigger': '{count} indice o trigger',
    '{count} indexes and triggers': '{count} indici e trigger',
    'CSV of the last statement: {count} row': 'CSV dell’ultima istruzione: {count} riga',
    'CSV of the last statement: {count} rows': 'CSV dell’ultima istruzione: {count} righe',
    'VACUUM INTO wrote a compacted copy: {size} B, from {original} B':
        'VACUUM INTO ha scritto una copia compattata: {size} B, da {original} B',
    "Open a .sqlite or .db file, a GeoPackage or an MBTiles tile set to see its tables, run SQL on it and export the result as CSV. SQLite opens it read-only as an immutable database, so it never writes to your file, and a WAL-mode file opens without its -wal and -shm companions. Or generate a log of 100,000 API requests and ask it for p95 latency with SQLite's percentile().":
        'Apri un file .sqlite o .db, un GeoPackage o un set di tile MBTiles per vederne le tabelle, eseguirvi SQL ed esportare il risultato come CSV. SQLite lo apre in sola lettura come database immutabile, quindi non scrive mai nel tuo file, e un file in modalità WAL si apre senza i suoi file -wal e -shm. Oppure genera un log di 100.000 richieste API e chiedigli la latenza p95 con percentile() di SQLite.',
    'Open the sample log': 'Apri il log di esempio',
    'Download CSV': 'Scarica il CSV',
    'Save a compacted copy': 'Salva una copia compattata',
    'Check integrity': 'Verifica l’integrità',
    "Your file stays in this tab: it is copied into the module's in-memory filesystem and never uploaded. Changes still waiting in a separate -wal file are not part of what you see.":
        'Il tuo file resta in questa scheda: viene copiato nel filesystem in memoria del modulo e non viene mai caricato. Le modifiche ancora in attesa in un file -wal separato non fanno parte di ciò che vedi.',
    'SQLite database': 'database SQLite',
    table: 'tabella',
    tables: 'tabelle',
    'journal mode': 'modalità journal',
    'pages of {size} B': 'pagine da {size} B',
    '(the first {count})': '(le prime {count})',
    '{time} in SQLite': '{time} in SQLite',
    'last written by SQLite {version}': 'scritto l’ultima volta da SQLite {version}',
    'Open the sample or a SQLite file of your own to see its tables and query it.':
        'Apri l’esempio o un tuo file SQLite per vederne le tabelle e interrogarlo.',
};
