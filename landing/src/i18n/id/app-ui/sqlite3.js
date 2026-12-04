// The sqlite3 demo apps (src/apps/sqlite3.jsx) in Indonesian, keyed by the English.
export default {
    '{count} row': '{count} baris',
    '{count} rows': '{count} baris',
    'Every guide, reference, library and changelog page of crossbind.dev, split into its sections, goes into a SQLite FTS4 index in this tab. It matches word stems, phrases, prefixes, NEAR and NOT, and a BM25 function written in C++ ranks the results, because FTS4 has no ranking of its own.':
        'Setiap halaman panduan, referensi, pustaka, dan log perubahan crossbind.dev, yang dipecah per bagian, dimasukkan ke indeks FTS4 SQLite di tab ini. Indeks ini mencocokkan akar kata, frasa, awalan, NEAR, dan NOT, dan fungsi BM25 yang ditulis dalam C++ memeringkat hasilnya, karena FTS4 tidak memiliki pemeringkatan sendiri.',
    'FTS QUERY': 'KUERI FTS',
    'Index this site': 'Indeks situs ini',
    'The text is the site\'s own page data, the same copy you are reading. Try what substring matching cannot do: `parse` also finds "parsing", quotes make a phrase, `*` a prefix.':
        'Teksnya adalah data halaman situs ini sendiri, teks yang sama dengan yang sedang Anda baca. Coba yang tidak dapat dilakukan pencocokan substring: `parse` juga menemukan “parsing”, tanda kutip membentuk frasa, `*` membentuk awalan.',
    'matching sections': 'bagian yang cocok',
    'to match and rank, in SQLite': 'untuk mencocokkan dan memeringkat, di SQLite',
    'Not a complete FTS query yet: {error}': 'Belum menjadi kueri FTS yang lengkap: {error}',
    '{sections} sections from {pages} pages, {characters} K characters, indexed in {ms} ms':
        '{sections} bagian dari {pages} halaman, {characters} ribu karakter, diindeks dalam {ms} ms',
    'Index the site, then search it as you type.': 'Indeks situs ini, lalu cari di dalamnya sambil mengetik.',
    'B-tree index on x': 'Indeks B-tree pada x',
    'No index: every row': 'Tanpa indeks: setiap baris',
    corner: 'sudut',
    center: 'tengah',
    'wide strip': 'jalur lebar',
    '{count} generated point; drag to query a box': '{count} titik yang dihasilkan; seret untuk membuat kotak kueri',
    '{count} generated points; drag to query a box': '{count} titik yang dihasilkan; seret untuk membuat kotak kueri',
    "Drag a box across the points. SQLite's R*Tree finds them through its spatial index; the same query then runs against a B-tree index on x and against a table with no index at all, each timed here in your tab, next to the plan SQLite chose for it.":
        'Seret kotak melintasi titik-titik ini. R*Tree SQLite menemukannya lewat indeks spasialnya; kueri yang sama lalu dijalankan pada indeks B-tree di x dan pada tabel tanpa indeks sama sekali, masing-masing diukur waktunya di sini, di tab Anda, di samping rencana kueri yang dipilih SQLite untuknya.',
    'or try': 'atau coba',
    'A B-tree index narrows the search by x alone, so a box that is wide in x can make it slower than reading every row. The R*Tree narrows by both.':
        'Indeks B-tree mempersempit pencarian hanya berdasarkan x, sehingga kotak yang lebar di x dapat membuatnya lebih lambat daripada membaca setiap baris. R*Tree mempersempit berdasarkan keduanya.',
    'Load {count} point': 'Muat {count} titik',
    'Load {count} points': 'Muat {count} titik',
    'The module fills three tables with the same generated points; the page draws them from the same xorshift32 sequence, so only the answers cross over.':
        'Modul ini mengisi tiga tabel dengan titik-titik yang sama yang dihasilkan; halaman ini menggambarnya dari urutan xorshift32 yang sama, sehingga hanya jawabannya yang menyeberang.',
    'points in x {x0}–{x1}, y {y0}–{y1}': 'titik di x {x0}–{x1}, y {y0}–{y1}',
    'faster than reading every row': 'lebih cepat daripada membaca setiap baris',
    'Release to time the three queries.': 'Lepaskan untuk mengukur waktu ketiga kueri.',
    '{count} point in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '{count} titik dalam tiga tabel, dihasilkan dalam {ms} ms · setiap waktu adalah rata-rata dari eksekusi berulang di dalam modul',
    '{count} points in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module':
        '{count} titik dalam tiga tabel, dihasilkan dalam {ms} ms · setiap waktu adalah rata-rata dari eksekusi berulang di dalam modul',
    'Load the points, then drag a box over them.': 'Muat titik-titiknya, lalu seret kotak di atasnya.',
    'p50 and p95 per route': 'p50 dan p95 per rute',
    'error spike, 5-minute average': 'lonjakan kesalahan, rata-rata 5 menit',
    'JSON: cache hits by region': 'JSON: cache hit per wilayah',
    schema: 'skema',
    'The statement ran and returned no columns.': 'Pernyataan dijalankan dan tidak mengembalikan kolom.',
    'TABLES AND VIEWS': 'TABEL DAN VIEW',
    '{count} index or trigger': '{count} indeks atau pemicu',
    '{count} indexes and triggers': '{count} indeks atau pemicu',
    'CSV of the last statement: {count} row': 'CSV dari pernyataan terakhir: {count} baris',
    'CSV of the last statement: {count} rows': 'CSV dari pernyataan terakhir: {count} baris',
    'VACUUM INTO wrote a compacted copy: {size} B, from {original} B':
        'VACUUM INTO menulis salinan padat: {size} B, dari {original} B',
    "Open a .sqlite or .db file, a GeoPackage or an MBTiles tile set to see its tables, run SQL on it and export the result as CSV. SQLite opens it read-only as an immutable database, so it never writes to your file, and a WAL-mode file opens without its -wal and -shm companions. Or generate a log of 100,000 API requests and ask it for p95 latency with SQLite's percentile().":
        'Buka file .sqlite atau .db, GeoPackage, atau kumpulan petak (tile) MBTiles untuk melihat tabelnya, menjalankan SQL padanya, dan mengekspor hasilnya sebagai CSV. SQLite membukanya dalam mode baca-saja sebagai database yang tidak dapat diubah, sehingga tidak pernah menulis ke file Anda, dan file mode WAL terbuka tanpa file pendamping -wal dan -shm. Atau hasilkan log berisi 100.000 permintaan API dan tanyakan latensi p95 dengan percentile() milik SQLite.',
    'Open the sample log': 'Buka log sampel',
    'Download CSV': 'Unduh CSV',
    'Save a compacted copy': 'Simpan salinan padat',
    'Check integrity': 'Periksa integritas',
    "Your file stays in this tab: it is copied into the module's in-memory filesystem and never uploaded. Changes still waiting in a separate -wal file are not part of what you see.":
        'File Anda tetap di tab ini: file disalin ke sistem file dalam memori milik modul dan tidak pernah diunggah. Perubahan yang masih menunggu di file -wal terpisah tidak termasuk dalam yang Anda lihat.',
    'SQLite database': 'database SQLite',
    table: 'tabel',
    tables: 'tabel',
    'journal mode': 'mode jurnal',
    'pages of {size} B': 'halaman berukuran {size} B',
    '(the first {count})': '({count} pertama)',
    '{time} in SQLite': '{time} di SQLite',
    'last written by SQLite {version}': 'terakhir ditulis oleh SQLite {version}',
    'Open the sample or a SQLite file of your own to see its tables and query it.':
        'Buka sampel atau file SQLite Anda sendiri untuk melihat tabelnya dan menjalankan kueri padanya.',
};
