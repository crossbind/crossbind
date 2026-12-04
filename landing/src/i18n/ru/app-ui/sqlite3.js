// The sqlite3 demo apps (src/apps/sqlite3.jsx) in Russian, keyed by the English.
export default {
    '{count} rows': {
        one: '{count} строка',
        few: '{count} строки',
        many: '{count} строк',
        other: '{count} строки',
    },
    'Every guide, reference, library and changelog page of crossbind.dev, split into its sections, goes into a SQLite FTS4 index in this tab. It matches word stems, phrases, prefixes, NEAR and NOT, and a BM25 function written in C++ ranks the results, because FTS4 has no ranking of its own.':
        'Все страницы руководства, справочника, библиотек и истории изменений crossbind.dev, разбитые на разделы, попадают в индекс SQLite FTS4 в этой вкладке. Он находит основы слов, фразы, префиксы, NEAR и NOT, а функция BM25, написанная на C++, ранжирует результаты, потому что у FTS4 нет собственного ранжирования.',
    'FTS QUERY': 'ЗАПРОС FTS',
    'Index this site': 'Проиндексировать этот сайт',
    'The text is the site\'s own page data, the same copy you are reading. Try what substring matching cannot do: `parse` also finds "parsing", quotes make a phrase, `*` a prefix.':
        'Текст\u00a0— собственные данные страниц сайта, тот же текст, который вы читаете. Попробуйте то, что не умеет поиск по подстроке: `parse` находит и «parsing», кавычки задают фразу, `*`\u00a0— префикс.',
    'matching sections': 'совпавшие разделы',
    'to match and rank, in SQLite': 'на поиск и ранжирование в SQLite',
    'Not a complete FTS query yet: {error}': 'Запрос FTS ещё не завершён: {error}',
    '{sections} sections from {pages} pages, {characters} K characters, indexed in {ms} ms':
        'Разделов: {sections}, страниц: {pages}, символов: {characters} тыс.; проиндексировано за {ms} ms',
    'Index the site, then search it as you type.': 'Проиндексируйте сайт, а затем ищите по нему по мере ввода.',
    'B-tree index on x': 'Индекс B-дерева по x',
    'No index: every row': 'Без индекса: все строки',
    corner: 'угол',
    center: 'центр',
    'wide strip': 'широкая полоса',
    '{count} generated points; drag to query a box': {
        one: '{count} сгенерированная точка; выделите прямоугольник для запроса',
        few: '{count} сгенерированные точки; выделите прямоугольник для запроса',
        many: '{count} сгенерированных точек; выделите прямоугольник для запроса',
        other: '{count} сгенерированной точки; выделите прямоугольник для запроса',
    },
    "Drag a box across the points. SQLite's R*Tree finds them through its spatial index; the same query then runs against a B-tree index on x and against a table with no index at all, each timed here in your tab, next to the plan SQLite chose for it.":
        'Выделите прямоугольник поверх точек. R*Tree в SQLite находит их через пространственный индекс; затем тот же запрос выполняется по индексу B-дерева по x и по таблице вовсе без индекса, и каждый замеряется здесь, в вашей вкладке, рядом с планом, который выбрал для него SQLite.',
    'or try': 'или попробуйте',
    'A B-tree index narrows the search by x alone, so a box that is wide in x can make it slower than reading every row. The R*Tree narrows by both.':
        'Индекс B-дерева сужает поиск только по x, поэтому прямоугольник, широкий по x, может сделать его медленнее чтения всех строк. R*Tree сужает по обеим осям.',
    'Load {count} points': {
        one: 'Загрузить {count} точку',
        few: 'Загрузить {count} точки',
        many: 'Загрузить {count} точек',
        other: 'Загрузить {count} точки',
    },
    'The module fills three tables with the same generated points; the page draws them from the same xorshift32 sequence, so only the answers cross over.':
        'Модуль заполняет три таблицы одними и теми же сгенерированными точками; страница рисует их из той же последовательности xorshift32, поэтому между ними передаются только ответы.',
    'points in x {x0}–{x1}, y {y0}–{y1}': 'точки в x {x0}–{x1}, y {y0}–{y1}',
    'faster than reading every row': 'быстрее, чем чтение всех строк',
    'Release to time the three queries.': 'Отпустите, чтобы замерить три запроса.',
    '{count} points in three tables, generated in {ms} ms · each time is the mean of repeated runs inside the module': {
        one:
            '{count} точка в трёх таблицах, сгенерировано за {ms} ms · каждое время\u00a0— среднее повторных запусков внутри модуля',
        few:
            '{count} точки в трёх таблицах, сгенерировано за {ms} ms · каждое время\u00a0— среднее повторных запусков внутри модуля',
        many:
            '{count} точек в трёх таблицах, сгенерировано за {ms} ms · каждое время\u00a0— среднее повторных запусков внутри модуля',
        other:
            '{count} точки в трёх таблицах, сгенерировано за {ms} ms · каждое время\u00a0— среднее повторных запусков внутри модуля',
    },
    'Load the points, then drag a box over them.': 'Загрузите точки, затем выделите над ними прямоугольник.',
    'p50 and p95 per route': 'p50 и p95 по маршрутам',
    'error spike, 5-minute average': 'всплеск ошибок, среднее за 5 минут',
    'JSON: cache hits by region': 'JSON: попадания в кеш по регионам',
    schema: 'схема',
    'The statement ran and returned no columns.': 'Запрос выполнен и не вернул столбцов.',
    'TABLES AND VIEWS': 'ТАБЛИЦЫ И ПРЕДСТАВЛЕНИЯ',
    '{count} indexes and triggers': {
        one: 'Индексы и триггеры: {count}',
        few: 'Индексы и триггеры: {count}',
        many: 'Индексы и триггеры: {count}',
        other: 'Индексы и триггеры: {count}',
    },
    'CSV of the last statement: {count} rows': {
        one: 'CSV последнего запроса: {count} строка',
        few: 'CSV последнего запроса: {count} строки',
        many: 'CSV последнего запроса: {count} строк',
        other: 'CSV последнего запроса: {count} строки',
    },
    'VACUUM INTO wrote a compacted copy: {size} B, from {original} B':
        'VACUUM INTO записал сжатую копию: {size} B вместо {original} B',
    "Open a .sqlite or .db file, a GeoPackage or an MBTiles tile set to see its tables, run SQL on it and export the result as CSV. SQLite opens it read-only as an immutable database, so it never writes to your file, and a WAL-mode file opens without its -wal and -shm companions. Or generate a log of 100,000 API requests and ask it for p95 latency with SQLite's percentile().":
        'Откройте файл .sqlite или .db, GeoPackage или набор тайлов MBTiles, чтобы увидеть его таблицы, выполнить по нему SQL и экспортировать результат в CSV. SQLite открывает его только для чтения как неизменяемую базу данных, поэтому никогда не пишет в ваш файл, а файл в режиме WAL открывается без своих спутников -wal и -shm. Или сгенерируйте журнал из 100 000 запросов к API и спросите у него задержку p95 через percentile() из SQLite.',
    'Open the sample log': 'Открыть образец журнала',
    'Download CSV': 'Скачать CSV',
    'Save a compacted copy': 'Сохранить сжатую копию',
    'Check integrity': 'Проверить целостность',
    "Your file stays in this tab: it is copied into the module's in-memory filesystem and never uploaded. Changes still waiting in a separate -wal file are not part of what you see.":
        'Ваш файл остаётся в этой вкладке: он копируется в файловую систему модуля в памяти и никуда не загружается. Изменения, которые ещё ждут в отдельном файле -wal, в то, что вы видите, не входят.',
    'SQLite database': 'база данных SQLite',
    tables: {
        one: 'таблица',
        few: 'таблицы',
        many: 'таблиц',
        other: 'таблицы',
    },
    'journal mode': 'режим журнала',
    'pages of {size} B': 'страницы по {size} B',
    '(the first {count})': '(первые {count})',
    '{time} in SQLite': '{time} в SQLite',
    'last written by SQLite {version}': 'последняя запись\u00a0— SQLite {version}',
    'Open the sample or a SQLite file of your own to see its tables and query it.':
        'Откройте образец или свой файл SQLite, чтобы увидеть его таблицы и выполнять по нему запросы.',
};
