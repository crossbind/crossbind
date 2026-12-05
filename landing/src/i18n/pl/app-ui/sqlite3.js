// The sqlite3 demo apps (src/apps/sqlite3.jsx) in Polish, keyed by the English.
export default {
    '{count} rows': {
        one: '{count} wiersz',
        few: '{count} wiersze',
        many: '{count} wierszy',
        other: '{count} wiersza',
    },
    'Every guide, reference, library and changelog page of crossbind.dev, split into its sections, goes into a SQLite FTS4 index in this tab. It matches word stems, phrases, prefixes, NEAR and NOT, and a BM25 function written in C++ ranks the results, because FTS4 has no ranking of its own.':
        'Każda strona przewodnika, dokumentacji, bibliotek i historii zmian serwisu crossbind.dev, podzielona na sekcje, trafia do indeksu SQLite FTS4 w tej karcie. Indeks dopasowuje rdzenie słów, frazy, prefiksy, NEAR i NOT, a funkcja BM25 napisana w C++ szereguje wyniki, ponieważ FTS4 nie ma własnego rankingu.',
    'FTS QUERY': 'ZAPYTANIE FTS',
    'Index this site': 'Zindeksuj tę witrynę',
    'The text is the site\'s own page data, the same copy you are reading. Try what substring matching cannot do: `parse` also finds "parsing", quotes make a phrase, `*` a prefix.':
        'Tekst to dane stron tej witryny, ten sam, który czytasz. Wypróbuj to, czego nie potrafi dopasowanie podciągów: `parse` znajduje też „parsing”, cudzysłowy tworzą frazę, a `*` – prefiks.',
    'matching sections': 'pasujące sekcje',
    'to match and rank, in SQLite': 'na dopasowanie i ranking w SQLite',
    'Not a complete FTS query yet: {error}': 'To jeszcze nie jest pełne zapytanie FTS: {error}',
    '{sections} sections from {pages} pages, {characters} K characters, indexed in {ms} ms':
        'Sekcje: {sections} z {pages} stron, {characters} tys. znaków, zindeksowane w {ms} ms',
    'Index the site, then search it as you type.': 'Zindeksuj witrynę, a potem przeszukuj ją w trakcie pisania.',
    'B-tree index on x': 'Indeks B-drzewa na x',
    'No index: every row': 'Bez indeksu: każdy wiersz',
    corner: 'róg',
    center: 'środek',
    'wide strip': 'szeroki pas',
    '{count} generated points; drag to query a box': {
        one: '{count} wygenerowany punkt; przeciągnij, aby zapytać o prostokąt',
        few: '{count} wygenerowane punkty; przeciągnij, aby zapytać o prostokąt',
        many: '{count} wygenerowanych punktów; przeciągnij, aby zapytać o prostokąt',
        other: '{count} wygenerowanego punktu; przeciągnij, aby zapytać o prostokąt',
    },
    "Drag a box across the points. SQLite's R*Tree finds them through its spatial index; the same query then runs against a B-tree index on x and against a table with no index at all, each timed here in your tab, next to the plan SQLite chose for it.":
        'Przeciągnij prostokąt przez punkty. R*Tree w SQLite znajduje je przez swój indeks przestrzenny; to samo zapytanie wykonuje się potem na indeksie B-drzewa na x i na tabeli bez żadnego indeksu, a każde jest mierzone tutaj, w Twojej karcie, obok planu, który SQLite dla niego wybrał.',
    'or try': 'albo wypróbuj',
    'A B-tree index narrows the search by x alone, so a box that is wide in x can make it slower than reading every row. The R*Tree narrows by both.':
        'Indeks B-drzewa zawęża wyszukiwanie tylko według x, więc prostokąt szeroki w osi x może sprawić, że będzie wolniejszy niż odczyt każdego wiersza. R*Tree zawęża według obu osi.',
    'Load {count} points': {
        one: 'Załaduj {count} punkt',
        few: 'Załaduj {count} punkty',
        many: 'Załaduj {count} punktów',
        other: 'Załaduj {count} punktu',
    },
    'The module fills three tables with the same generated points; the page draws them from the same xorshift32 sequence, so only the answers cross over.':
        'Moduł wypełnia trzy tabele tymi samymi wygenerowanymi punktami; strona rysuje je z tej samej sekwencji xorshift32, więc przekazywane są tylko odpowiedzi.',
    'points in x {x0}–{x1}, y {y0}–{y1}': 'punkty w zakresie x {x0}–{x1}, y {y0}–{y1}',
    'faster than reading every row': 'szybciej niż odczyt każdego wiersza',
    'Release to time the three queries.': 'Puść, aby zmierzyć czas trzech zapytań.',
    '{count} points in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module': {
        one:
            '{count} punkt w trzech tabelach, wygenerowane w {ms} ms · każdy czas to średnia z powtórzonych uruchomień w module',
        few:
            '{count} punkty w trzech tabelach, wygenerowane w {ms} ms · każdy czas to średnia z powtórzonych uruchomień w module',
        many:
            '{count} punktów w trzech tabelach, wygenerowane w {ms} ms · każdy czas to średnia z powtórzonych uruchomień w module',
        other:
            '{count} punktu w trzech tabelach, wygenerowane w {ms} ms · każdy czas to średnia z powtórzonych uruchomień w module',
    },
    'Load the points, then drag a box over them.': 'Załaduj punkty, a potem przeciągnij nad nimi prostokąt.',
    'p50 and p95 per route': 'p50 i p95 dla każdej trasy',
    'error spike, 5-minute average': 'skok błędów, średnia 5-minutowa',
    'JSON: cache hits by region': 'JSON: trafienia w pamięci podręcznej według regionu',
    schema: 'schemat',
    'The statement ran and returned no columns.': 'Instrukcja została wykonana i nie zwróciła kolumn.',
    'TABLES AND VIEWS': 'TABELE I WIDOKI',
    '{count} indexes and triggers': {
        one: '{count} indeks lub wyzwalacz',
        few: '{count} indeksy i wyzwalacze',
        many: '{count} indeksów i wyzwalaczy',
        other: '{count} indeksu lub wyzwalacza',
    },
    'CSV of the last statement: {count} rows': {
        one: 'CSV ostatniej instrukcji: {count} wiersz',
        few: 'CSV ostatniej instrukcji: {count} wiersze',
        many: 'CSV ostatniej instrukcji: {count} wierszy',
        other: 'CSV ostatniej instrukcji: {count} wiersza',
    },
    'VACUUM INTO wrote a compacted copy: {size} B, from {original} B':
        'VACUUM INTO zapisało skompaktowaną kopię: {size} B zamiast {original} B',
    "Open a .sqlite or .db file, a GeoPackage or an MBTiles tile set to see its tables, run SQL on it and export the result as CSV. SQLite opens it read-only as an immutable database, so it never writes to your file, and a WAL-mode file opens without its -wal and -shm companions. Or generate a log of 100,000 API requests and ask it for p95 latency with SQLite's percentile().":
        'Otwórz plik .sqlite lub .db, GeoPackage albo zestaw kafelków MBTiles, aby zobaczyć jego tabele, wykonać na nim SQL i wyeksportować wynik do CSV. SQLite otwiera go tylko do odczytu jako niezmienną bazę danych, więc nigdy nie zapisuje do Twojego pliku, a plik w trybie WAL otwiera się bez towarzyszących mu plików -wal i -shm. Możesz też wygenerować dziennik 100\u00a0000 żądań API i zapytać go o opóźnienie p95 funkcją percentile() z SQLite.',
    'Open the sample log': 'Otwórz przykładowy dziennik',
    'Download CSV': 'Pobierz CSV',
    'Save a compacted copy': 'Zapisz skompaktowaną kopię',
    'Check integrity': 'Sprawdź integralność',
    "Your file stays in this tab: it is copied into the module's in-memory filesystem and never uploaded. Changes still waiting in a separate -wal file are not part of what you see.":
        'Twój plik pozostaje w tej karcie: jest kopiowany do systemu plików w pamięci modułu i nigdy nie jest wysyłany. Zmiany czekające jeszcze w osobnym pliku -wal nie są częścią tego, co widzisz.',
    'SQLite database': 'Baza danych SQLite',
    tables: {
        one: 'tabela',
        few: 'tabele',
        many: 'tabel',
        other: 'tabeli',
    },
    'journal mode': 'tryb dziennika',
    'pages of {size} B': 'strony po {size} B',
    '(the first {count})': '(pierwsze {count})',
    '{time} in SQLite': '{time} w SQLite',
    'last written by SQLite {version}': 'ostatni zapis przez SQLite {version}',
    'Open the sample or a SQLite file of your own to see its tables and query it.':
        'Otwórz przykład lub własny plik SQLite, aby zobaczyć jego tabele i wykonać na nim zapytania.',
};
