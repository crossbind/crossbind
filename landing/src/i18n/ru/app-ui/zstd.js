// The zstd demo apps (src/apps/zstd.jsx) in Russian, keyed by the English.
export default {
    file: 'файл',
    directory: 'каталог',
    symlink: 'симлинк',
    hardlink: 'жёсткая ссылка',
    other: 'другое',
    'Per-record compressed sizes': 'Размеры сжатых записей',
    'The first {count} held-out records: raw size (outline), zstd alone (grey), zstd with the dictionary (green).':
        'Первые {count} отложенных записей: исходный размер (контур), только zstd (серый), zstd со словарём (зелёный).',
    'A single JSON record barely compresses: there is too little of it to learn from. Train a dictionary on a thousand records and every new record compresses about four times further. The training runs here, in this tab; none of the JavaScript zstd packages we checked can train one.':
        'Одна запись JSON почти не сжимается: в ней слишком мало данных, чтобы на них учиться. Обучите словарь на тысяче записей, и каждая новая запись сожмётся примерно в четыре раза сильнее. Обучение выполняется здесь, в этой вкладке; ни один из проверенных нами пакетов zstd на JavaScript не умеет обучать словари.',
    'TRAIN ON': 'ОБУЧИТЬ НА',
    DICTIONARY: 'СЛОВАРЬ',
    LEVEL: 'УРОВЕНЬ',
    'Drop the content size and dictionary ID from each frame':
        'Убрать из каждого фрейма размер содержимого и ID словаря',
    'Train and compress': 'Обучить и сжать',
    "The records look like a public API's user objects and are generated in the module, so the numbers are the same on every machine.":
        'Записи похожи на объекты пользователей публичного API и генерируются в модуле, поэтому цифры одинаковы на любой машине.',
    'smaller, with the dictionary': 'меньше со словарём',
    'smaller, zstd alone': 'меньше только с zstd',
    '{count} records, raw': {
        one: '{count} запись, без сжатия',
        few: '{count} записи, без сжатия',
        many: '{count} записей, без сжатия',
        other: '{count} записи, без сжатия',
    },
    'zstd, one frame per record': 'zstd, по фрейму на запись',
    'zstd + the {size}-byte dictionary': 'zstd + словарь на {size} байт',
    'WHAT THE TRAINER KEPT': 'ЧТО СОХРАНИЛ ОБУЧАЮЩИЙ АЛГОРИТМ',
    'Download the .zdict': 'Скачать .zdict',
    'Works with `zstd -D` and every zstd binding.': 'Работает с `zstd -D` и любой обёрткой zstd.',
    'dictionary ID {id}': 'ID словаря {id}',
    'trained in {ms} ms': 'обучен за {ms} ms',
    'every record decoded back byte for byte': 'каждая запись декодирована обратно байт в байт',
    'ROUND TRIP FAILED': 'ОБРАТНОЕ ПРЕОБРАЗОВАНИЕ НЕ УДАЛОСЬ',
    'Train a dictionary to compare zstd with and without it, record by record.':
        'Обучите словарь, чтобы сравнить zstd с ним и без него запись за записью.',
    'Version two of a 1 MB dataset changes a few numbers and adds twenty records. zstd compresses it with version one as its dictionary, and the page wraps the result in RFC 9842 dcz framing: the Compression Dictionary Transport format Chrome decodes natively over HTTP.':
        'Вторая версия набора данных на 1 MB меняет несколько чисел и добавляет двадцать записей. zstd сжимает её, используя первую версию как словарь, а страница оборачивает результат во фрейминг dcz из RFC 9842\u00a0— формат Compression Dictionary Transport, который Chrome сам декодирует по HTTP.',
    '{value} (fast)': '{value} (быстро)',
    '{value} (smallest)': '{value} (компактнее всего)',
    'Long-distance matching': 'Поиск совпадений на большом расстоянии',
    'Build the update': 'Собрать обновление',
    'Both versions are generated in the module: v1 is 2,000 records, and v2 raises every fiftieth follower count and appends 20 records.':
        'Обе версии генерируются в модуле: v1\u00a0— 2000 записей, а v2 увеличивает каждое пятидесятое число подписчиков и добавляет 20 записей.',
    'to ship {size} B of v2': 'чтобы передать {size} B версии v2',
    'smaller than zstd alone': 'меньше, чем только zstd',
    "v2 with this browser's gzip": 'v2 с gzip этого браузера',
    'v2 with zstd -{level}': 'v2 с zstd -{level}',
    'v2 with zstd -{level}, v1 as the dictionary': 'v2 с zstd -{level}, v1 как словарь',
    'dcz = 40-byte header (v1 sha-256 {sha}…) + {size}-byte zstd frame':
        'dcz = 40-байтовый заголовок (sha-256 v1 {sha}…) + фрейм zstd на {size} байт',
    'decoded back to v2 byte for byte': 'декодировано обратно в v2 байт в байт',
    'VERIFY FAILED': 'ПРОВЕРКА НЕ ПРОШЛА',
    'Build the update to compare gzip, zstd, and zstd with the previous version as its dictionary.':
        'Соберите обновление, чтобы сравнить gzip, zstd и zstd с предыдущей версией в качестве словаря.',
    'Open a Linux package, a backup or a dataset archive and list what is inside. zstd streams the file in 128 KB steps while the tar headers are read as they pass, so nothing is unpacked, and windows up to 1 GiB decode, far past the 32 MB that fzstd, the popular pure-JavaScript decoder, supports.':
        'Откройте пакет Linux, резервную копию или архив набора данных и посмотрите, что внутри. zstd читает файл потоком шагами по 128 KB, а заголовки tar читаются по ходу, поэтому ничего не распаковывается, и декодируются окна до 1 GiB\u00a0— намного больше 32 MB, которые поддерживает fzstd, популярный декодер на чистом JavaScript.',
    'Open your own .zst': 'Открыть свой .zst',
    "The sample is a three-file .tar.zst the module writes itself. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'Образец\u00a0— .tar.zst из трёх файлов, который модуль записывает сам. Ваш собственный файл остаётся в этой вкладке: он монтируется в файловую систему модуля в памяти и никуда не загружается.',
    window: 'окно',
    'not stored': 'не указан',
    'content size': 'размер содержимого',
    checksum: 'контрольная сумма',
    plain: 'обычный',
    'files inside': 'файлы внутри',
    'not a tar archive': 'не архив tar',
    'Show the first 2 KB': 'Показать первые 2 KB',
    'FIRST 2 KB OF {name}': 'ПЕРВЫЕ 2 KB ФАЙЛА {name}',
    'FIRST 2 KB': 'ПЕРВЫЕ 2 KB',
    '{size} B decoded in a stream': '{size} B декодировано потоком',
    'Open the sample, or a .zst or .tar.zst of your own, to see its frame header and what is inside.':
        'Откройте образец или свой .zst или .tar.zst, чтобы увидеть заголовок его фрейма и содержимое.',
};
