// The sqlite3 demo apps (src/apps/sqlite3.jsx) in Spanish, keyed by the English.
export default {
    '{count} row': '{count} fila',
    '{count} rows': '{count} filas',
    'Every guide, reference, library and changelog page of crossbind.dev, split into its sections, goes into a SQLite FTS4 index in this tab. It matches word stems, phrases, prefixes, NEAR and NOT, and a BM25 function written in C++ ranks the results, because FTS4 has no ranking of its own.':
        'Todas las páginas de la guía, la referencia, las bibliotecas y el registro de cambios de crossbind.dev, divididas en sus secciones, entran en un índice FTS4 de SQLite en esta pestaña. Encuentra raíces de palabras, frases, prefijos, NEAR y NOT, y una función BM25 escrita en C++ ordena los resultados, porque FTS4 no tiene un ranking propio.',
    'FTS QUERY': 'CONSULTA FTS',
    'Index this site': 'Indexar este sitio',
    'The text is the site\'s own page data, the same copy you are reading. Try what substring matching cannot do: `parse` also finds "parsing", quotes make a phrase, `*` a prefix.':
        'El texto son los propios datos de las páginas del sitio, el mismo texto que estás leyendo. Prueba lo que no puede hacer la búsqueda por subcadenas: `parse` también encuentra «parsing», las comillas forman una frase y `*`, un prefijo.',
    'matching sections': 'secciones que coinciden',
    'to match and rank, in SQLite': 'para buscar y ordenar, en SQLite',
    'Not a complete FTS query yet: {error}': 'Todavía no es una consulta FTS completa: {error}',
    '{sections} sections from {pages} pages, {characters} K characters, indexed in {ms} ms':
        '{sections} secciones de {pages} páginas, {characters} K caracteres, indexadas en {ms} ms',
    'Index the site, then search it as you type.': 'Indexa el sitio y después busca en él mientras escribes.',
    'B-tree index on x': 'Índice B-tree sobre x',
    'No index: every row': 'Sin índice: todas las filas',
    corner: 'esquina',
    center: 'centro',
    'wide strip': 'franja ancha',
    '{count} generated point; drag to query a box': '{count} punto generado; arrastra para consultar un rectángulo',
    '{count} generated points; drag to query a box': '{count} puntos generados; arrastra para consultar un rectángulo',
    "Drag a box across the points. SQLite's R*Tree finds them through its spatial index; the same query then runs against a B-tree index on x and against a table with no index at all, each timed here in your tab, next to the plan SQLite chose for it.":
        'Arrastra un rectángulo sobre los puntos. El R*Tree de SQLite los encuentra mediante su índice espacial; después, la misma consulta se ejecuta contra un índice B-tree sobre x y contra una tabla sin ningún índice, cada una cronometrada aquí en tu pestaña, junto al plan que eligió SQLite para ella.',
    'or try': 'o prueba',
    'A B-tree index narrows the search by x alone, so a box that is wide in x can make it slower than reading every row. The R*Tree narrows by both.':
        'Un índice B-tree acota la búsqueda solo por x, así que un rectángulo ancho en x puede hacerlo más lento que leer todas las filas. El R*Tree acota por ambas.',
    'Load {count} point': 'Cargar {count} punto',
    'Load {count} points': 'Cargar {count} puntos',
    'The module fills three tables with the same generated points; the page draws them from the same xorshift32 sequence, so only the answers cross over.':
        'El módulo llena tres tablas con los mismos puntos generados; la página los dibuja a partir de la misma secuencia xorshift32, así que solo cruzan las respuestas.',
    'points in x {x0}–{x1}, y {y0}–{y1}': 'puntos con x {x0}–{x1} e y {y0}–{y1}',
    'faster than reading every row': 'más rápido que leer todas las filas',
    'Release to time the three queries.': 'Suelta para cronometrar las tres consultas.',
    '{count} point in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '{count} punto en tres tablas, generado en {ms} ms · cada tiempo es la media de varias ejecuciones dentro del módulo',
    '{count} points in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '{count} puntos en tres tablas, generados en {ms} ms · cada tiempo es la media de varias ejecuciones dentro del módulo',
    'Load the points, then drag a box over them.': 'Carga los puntos y después arrastra un rectángulo sobre ellos.',
    'p50 and p95 per route': 'p50 y p95 por ruta',
    'error spike, 5-minute average': 'pico de errores, media de 5 minutos',
    'JSON: cache hits by region': 'JSON: aciertos de caché por región',
    schema: 'esquema',
    'The statement ran and returned no columns.': 'La sentencia se ejecutó y no devolvió columnas.',
    'TABLES AND VIEWS': 'TABLAS Y VISTAS',
    '{count} index or trigger': '{count} índice o disparador',
    '{count} indexes and triggers': '{count} índices y disparadores',
    'CSV of the last statement: {count} row': 'CSV de la última sentencia: {count} fila',
    'CSV of the last statement: {count} rows': 'CSV de la última sentencia: {count} filas',
    'VACUUM INTO wrote a compacted copy: {size} B, from {original} B':
        'VACUUM INTO escribió una copia compactada: {size} B, desde {original} B',
    "Open a .sqlite or .db file, a GeoPackage or an MBTiles tile set to see its tables, run SQL on it and export the result as CSV. SQLite opens it read-only as an immutable database, so it never writes to your file, and a WAL-mode file opens without its -wal and -shm companions. Or generate a log of 100,000 API requests and ask it for p95 latency with SQLite's percentile().":
        'Abre un archivo .sqlite o .db, un GeoPackage o un conjunto de teselas MBTiles para ver sus tablas, ejecutar SQL sobre él y exportar el resultado como CSV. SQLite lo abre en solo lectura como una base de datos inmutable, así que nunca escribe en tu archivo, y un archivo en modo WAL se abre sin sus archivos -wal y -shm. O genera un registro de 100.000 solicitudes a una API y pídele la latencia p95 con percentile() de SQLite.',
    'Open the sample log': 'Abrir el registro de ejemplo',
    'Download CSV': 'Descargar CSV',
    'Save a compacted copy': 'Guardar una copia compactada',
    'Check integrity': 'Comprobar la integridad',
    "Your file stays in this tab: it is copied into the module's in-memory filesystem and never uploaded. Changes still waiting in a separate -wal file are not part of what you see.":
        'Tu archivo se queda en esta pestaña: se copia en el sistema de archivos en memoria del módulo y nunca se sube. Los cambios que siguen pendientes en un archivo -wal aparte no forman parte de lo que ves.',
    'SQLite database': 'base de datos SQLite',
    table: 'tabla',
    tables: 'tablas',
    'journal mode': 'modo de journal',
    'pages of {size} B': 'páginas de {size} B',
    '(the first {count})': '(las primeras {count})',
    '{time} in SQLite': '{time} en SQLite',
    'last written by SQLite {version}': 'escrito por última vez por SQLite {version}',
    'Open the sample or a SQLite file of your own to see its tables and query it.':
        'Abre el ejemplo o un archivo SQLite propio para ver sus tablas y consultarlo.',
};
