// The sqlite3 demo apps (src/apps/sqlite3.jsx) in French, keyed by the English.
export default {
    '{count} row': '{count} ligne',
    '{count} rows': '{count} lignes',
    'Every guide, reference, library and changelog page of crossbind.dev, split into its sections, goes into a SQLite FTS4 index in this tab. It matches word stems, phrases, prefixes, NEAR and NOT, and a BM25 function written in C++ ranks the results, because FTS4 has no ranking of its own.':
        'Chaque page du guide, de la référence, des bibliothèques et des notes de version de crossbind.dev, découpée en sections, entre dans un index FTS4 de SQLite, dans cet onglet. Il trouve les radicaux de mots, les expressions, les préfixes, NEAR et NOT, et une fonction BM25 écrite en C++ classe les résultats, car FTS4 n’a pas de classement propre.',
    'FTS QUERY': 'REQUÊTE FTS',
    'Index this site': 'Indexer ce site',
    'The text is the site\'s own page data, the same copy you are reading. Try what substring matching cannot do: `parse` also finds "parsing", quotes make a phrase, `*` a prefix.':
        'Le texte est celui des données des pages du site, dans leur version anglaise. Essayez ce que la recherche de sous-chaînes ne sait pas faire\u00a0: `parse` trouve aussi «\u00a0parsing\u00a0», les guillemets forment une expression, `*` un préfixe.',
    'matching sections': 'sections correspondantes',
    'to match and rank, in SQLite': 'pour trouver et classer, dans SQLite',
    'Not a complete FTS query yet: {error}': 'Requête FTS encore incomplète\u00a0: {error}',
    '{sections} sections from {pages} pages, {characters} K characters, indexed in {ms} ms':
        '{sections} sections issues de {pages} pages, {characters} K caractères, indexées en {ms}\u00a0ms',
    'Index the site, then search it as you type.': 'Indexez le site, puis lancez une recherche au fil de la frappe.',
    'B-tree index on x': 'Index en arbre B sur x',
    'No index: every row': 'Sans index\u00a0: toutes les lignes',
    corner: 'coin',
    center: 'centre',
    'wide strip': 'bande large',
    '{count} generated point; drag to query a box':
        '{count} point généré\u202f; faites glisser pour interroger un rectangle',
    '{count} generated points; drag to query a box':
        '{count} points générés\u202f; faites glisser pour interroger un rectangle',
    "Drag a box across the points. SQLite's R*Tree finds them through its spatial index; the same query then runs against a B-tree index on x and against a table with no index at all, each timed here in your tab, next to the plan SQLite chose for it.":
        'Tracez un rectangle sur les points. Le R*Tree de SQLite les trouve grâce à son index spatial\u202f; la même requête s’exécute ensuite sur un index en arbre B sur x et sur une table sans aucun index, chacune chronométrée ici dans votre onglet, à côté du plan que SQLite a choisi pour elle.',
    'or try': 'ou essayez',
    'A B-tree index narrows the search by x alone, so a box that is wide in x can make it slower than reading every row. The R*Tree narrows by both.':
        'Un index en arbre B ne restreint la recherche que selon x\u00a0: un rectangle large en x peut le rendre plus lent qu’une lecture de toutes les lignes. Le R*Tree restreint selon les deux.',
    'Load {count} point': 'Charger {count} point',
    'Load {count} points': 'Charger {count} points',
    'The module fills three tables with the same generated points; the page draws them from the same xorshift32 sequence, so only the answers cross over.':
        'Le module remplit trois tables avec les mêmes points générés\u202f; la page les dessine à partir de la même suite xorshift32, si bien que seules les réponses transitent entre les deux.',
    'points in x {x0}–{x1}, y {y0}–{y1}': 'points pour x {x0}–{x1}, y {y0}–{y1}',
    'faster than reading every row': 'plus rapide que de lire toutes les lignes',
    'Release to time the three queries.': 'Relâchez pour chronométrer les trois requêtes.',
    '{count} point in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '{count} point dans trois tables, généré en {ms}\u00a0ms · chaque temps est la moyenne de plusieurs exécutions dans le module',
    '{count} points in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '{count} points dans trois tables, générés en {ms}\u00a0ms · chaque temps est la moyenne de plusieurs exécutions dans le module',
    'Load the points, then drag a box over them.': 'Chargez les points, puis tracez un rectangle dessus.',
    'p50 and p95 per route': 'p50 et p95 par route',
    'error spike, 5-minute average': 'pic d’erreurs, moyenne sur 5\u00a0minutes',
    'JSON: cache hits by region': 'JSON\u00a0: succès du cache par région',
    schema: 'schéma',
    'The statement ran and returned no columns.': 'L’instruction s’est exécutée et n’a renvoyé aucune colonne.',
    'TABLES AND VIEWS': 'TABLES ET VUES',
    '{count} index or trigger': '{count} index ou déclencheur',
    '{count} indexes and triggers': '{count} index et déclencheurs',
    'CSV of the last statement: {count} row': 'CSV de la dernière instruction\u00a0: {count} ligne',
    'CSV of the last statement: {count} rows': 'CSV de la dernière instruction\u00a0: {count} lignes',
    'VACUUM INTO wrote a compacted copy: {size} B, from {original} B':
        'VACUUM INTO a écrit une copie compactée\u00a0: {size}\u00a0B, contre {original}\u00a0B',
    "Open a .sqlite or .db file, a GeoPackage or an MBTiles tile set to see its tables, run SQL on it and export the result as CSV. SQLite opens it read-only as an immutable database, so it never writes to your file, and a WAL-mode file opens without its -wal and -shm companions. Or generate a log of 100,000 API requests and ask it for p95 latency with SQLite's percentile().":
        'Ouvrez un fichier .sqlite ou .db, un GeoPackage ou un jeu de tuiles MBTiles pour voir ses tables, y exécuter du SQL et exporter le résultat en CSV. SQLite l’ouvre en lecture seule comme une base de données immuable\u00a0: il n’écrit donc jamais dans votre fichier, et un fichier en mode WAL s’ouvre sans ses compagnons -wal et -shm. Ou générez un journal de 100\u202f000 requêtes d’API et demandez-lui la latence p95 avec la fonction percentile() de SQLite.',
    'Open the sample log': 'Ouvrir le journal d’exemple',
    'Download CSV': 'Télécharger le CSV',
    'Save a compacted copy': 'Enregistrer une copie compactée',
    'Check integrity': 'Vérifier l’intégrité',
    "Your file stays in this tab: it is copied into the module's in-memory filesystem and never uploaded. Changes still waiting in a separate -wal file are not part of what you see.":
        'Votre fichier reste dans cet onglet\u00a0: il est copié dans le système de fichiers en mémoire du module et n’est jamais envoyé. Les modifications encore en attente dans un fichier -wal séparé ne font pas partie de ce que vous voyez.',
    'SQLite database': 'base de données SQLite',
    table: 'table',
    tables: 'tables',
    'journal mode': 'mode de journalisation',
    'pages of {size} B': 'pages de {size}\u00a0B',
    '(the first {count})': '(les {count} premières)',
    '{time} in SQLite': '{time} dans SQLite',
    'last written by SQLite {version}': 'dernière écriture par SQLite {version}',
    'Open the sample or a SQLite file of your own to see its tables and query it.':
        'Ouvrez l’exemple ou votre propre fichier SQLite pour voir ses tables et l’interroger.',
};
