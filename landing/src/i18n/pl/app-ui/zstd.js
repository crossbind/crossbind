// The zstd demo apps (src/apps/zstd.jsx) in Polish, keyed by the English.
export default {
    file: 'plik',
    directory: 'katalog',
    symlink: 'dowiązanie symboliczne',
    hardlink: 'dowiązanie twarde',
    other: 'inny',
    'Per-record compressed sizes': 'Rozmiary po kompresji dla każdego rekordu',
    'The first {count} held-out records: raw size (outline), zstd alone (grey), zstd with the dictionary (green).':
        'Pierwsze rekordy spoza zbioru treningowego ({count}): rozmiar surowy (obrys), sam zstd (szary), zstd ze słownikiem (zielony).',
    'A single JSON record barely compresses: there is too little of it to learn from. Train a dictionary on a thousand records and every new record compresses about four times further. The training runs here, in this tab; none of the JavaScript zstd packages we checked can train one.':
        'Pojedynczy rekord JSON prawie się nie kompresuje: jest go zbyt mało, by było się z czego uczyć. Wytrenuj słownik na tysiącu rekordów, a każdy nowy rekord skompresuje się mniej więcej cztery razy lepiej. Trening odbywa się tutaj, w tej karcie; żaden ze sprawdzonych przez nas pakietów zstd dla języka JavaScript nie potrafi go wytrenować.',
    'TRAIN ON': 'TRENUJ NA',
    DICTIONARY: 'SŁOWNIK',
    LEVEL: 'POZIOM',
    'Drop the content size and dictionary ID from each frame':
        'Usuń rozmiar zawartości i identyfikator słownika z każdej ramki',
    'Train and compress': 'Wytrenuj i skompresuj',
    "The records look like a public API's user objects and are generated in the module, so the numbers are the same on every machine.":
        'Rekordy wyglądają jak obiekty użytkowników z publicznego API i są generowane w module, więc liczby są takie same na każdym komputerze.',
    'smaller, with the dictionary': 'mniejszy, ze słownikiem',
    'smaller, zstd alone': 'mniejszy, sam zstd',
    '{count} records, raw': {
        one: '{count} rekord bez kompresji',
        few: '{count} rekordy bez kompresji',
        many: '{count} rekordów bez kompresji',
        other: '{count} rekordu bez kompresji',
    },
    'zstd, one frame per record': 'zstd, jedna ramka na rekord',
    'zstd + the {size}-byte dictionary': 'zstd + słownik o rozmiarze {size} B',
    'WHAT THE TRAINER KEPT': 'CO ZACHOWAŁ ALGORYTM TRENOWANIA',
    'Download the .zdict': 'Pobierz plik .zdict',
    'Works with `zstd -D` and every zstd binding.': 'Działa z `zstd -D` i każdym bindingiem zstd.',
    'dictionary ID {id}': 'identyfikator słownika {id}',
    'trained in {ms} ms': 'wytrenowano w {ms} ms',
    'every record decoded back byte for byte': 'każdy rekord zdekodowany z powrotem bajt po bajcie',
    'ROUND TRIP FAILED': 'ODTWORZENIE NIE POWIODŁO SIĘ',
    'Train a dictionary to compare zstd with and without it, record by record.':
        'Wytrenuj słownik, aby porównać zstd z nim i bez niego, rekord po rekordzie.',
    'Version two of a 1 MB dataset changes a few numbers and adds twenty records. zstd compresses it with version one as its dictionary, and the page wraps the result in RFC 9842 dcz framing: the Compression Dictionary Transport format Chrome decodes natively over HTTP.':
        'Druga wersja zbioru danych o rozmiarze 1 MB zmienia kilka liczb i dodaje dwadzieścia rekordów. zstd kompresuje ją z wersją pierwszą jako słownikiem, a strona opakowuje wynik w ramkę dcz z RFC 9842: format Compression Dictionary Transport, który Chrome natywnie dekoduje przez HTTP.',
    '{value} (fast)': '{value} (szybki)',
    '{value} (smallest)': '{value} (najmniejszy wynik)',
    'Long-distance matching': 'Dopasowywanie na dużą odległość',
    'Build the update': 'Zbuduj aktualizację',
    'Both versions are generated in the module: v1 is 2,000 records, and v2 raises every fiftieth follower count and appends 20 records.':
        'Obie wersje są generowane w module: v1 to 2000 rekordów, a v2 zwiększa co pięćdziesiątą liczbę obserwujących i dodaje 20 rekordów.',
    'to ship {size} B of v2': 'na przesłanie {size} B wersji v2',
    'smaller than zstd alone': 'mniejszy niż sam zstd',
    "v2 with this browser's gzip": 'v2 z gzip tej przeglądarki',
    'v2 with zstd -{level}': 'v2 z zstd -{level}',
    'v2 with zstd -{level}, v1 as the dictionary': 'v2 z zstd -{level}, v1 jako słownik',
    'dcz = 40-byte header (v1 sha-256 {sha}…) + {size}-byte zstd frame':
        'dcz = 40-bajtowy nagłówek (v1 sha-256 {sha}…) + ramka zstd o rozmiarze {size} B',
    'decoded back to v2 byte for byte': 'zdekodowano z powrotem do v2 bajt po bajcie',
    'VERIFY FAILED': 'WERYFIKACJA NIE POWIODŁA SIĘ',
    'Build the update to compare gzip, zstd, and zstd with the previous version as its dictionary.':
        'Zbuduj aktualizację, aby porównać gzip, zstd i zstd z poprzednią wersją jako słownikiem.',
    'Open a Linux package, a backup or a dataset archive and list what is inside. zstd streams the file in 128 KB steps while the tar headers are read as they pass, so nothing is unpacked, and windows up to 1 GiB decode, far past the 32 MB that fzstd, the popular pure-JavaScript decoder, supports.':
        'Otwórz pakiet dla systemu Linux, kopię zapasową lub archiwum zbioru danych i wyświetl, co jest w środku. zstd przetwarza plik strumieniowo krokami po 128 KB, a nagłówki tar są odczytywane w locie, więc nic nie jest rozpakowywane, a dekodują się okna do 1 GiB, znacznie powyżej 32 MB obsługiwanych przez fzstd, popularny dekoder napisany w czystym języku JavaScript.',
    'Open your own .zst': 'Otwórz własny plik .zst',
    "The sample is a three-file .tar.zst the module writes itself. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'Przykład to plik .tar.zst z trzema plikami, który moduł zapisuje sam. Twój własny plik pozostaje w tej karcie: jest montowany w systemie plików w pamięci modułu i nigdy nie jest wysyłany.',
    window: 'okno',
    'not stored': 'nie zapisano',
    'content size': 'rozmiar zawartości',
    checksum: 'suma kontrolna',
    plain: 'zwykły',
    'files inside': 'pliki w środku',
    'not a tar archive': 'to nie archiwum tar',
    'Show the first 2 KB': 'Pokaż pierwsze 2 KB',
    'FIRST 2 KB OF {name}': 'PIERWSZE 2 KB PLIKU {name}',
    'FIRST 2 KB': 'PIERWSZE 2 KB',
    '{size} B decoded in a stream': '{size} B zdekodowano strumieniowo',
    'Open the sample, or a .zst or .tar.zst of your own, to see its frame header and what is inside.':
        'Otwórz przykład albo własny plik .zst lub .tar.zst, aby zobaczyć nagłówek jego ramki i to, co jest w środku.',
};
