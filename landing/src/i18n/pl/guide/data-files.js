// The guide's "Data files" page (src/guide/pages/data-files.js) in Polish, keyed by its English.
export default {
    'Data files': 'Pliki danych',
    'Ship the data files a native library needs, and point it at them on every platform.':
        'Dostarczaj pliki danych, których potrzebuje biblioteka natywna, i wskaż jej, gdzie są, na każdej platformie.',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `targetSpecs`, and they are copied to the right place on every platform, with matching environment variables.':
        'Wiele bibliotek C++ potrzebuje plików danych: PROJ – swojej bazy układów współrzędnych, GDAL – tabel formatów, OpenSSL – pakietu certyfikatów CA. Zadeklaruj je raz w `targetSpecs`, a zostaną skopiowane we właściwe miejsce na każdej platformie, wraz z odpowiednimi zmiennymi środowiskowymi.',
    'The shape': 'Budowa wpisu',
    'In a `targetSpecs` entry ([how entries match](/reference/config/crossbind-config/#target-specs)), `specs.data` copies files and `specs.env` sets environment variables in the running module:':
        'We wpisie `targetSpecs` ([jak dopasowywane są wpisy](/reference/config/crossbind-config/#target-specs)) `specs.data` kopiuje pliki, a `specs.env` ustawia zmienne środowiskowe w działającym module:',
    'How data paths resolve': 'Jak wyznaczane są ścieżki danych',
    'In `data`, the **key** is where the files are in the build (`share/proj`), and the **value** is where they land on the target platform.':
        'W `data` **klucz** to miejsce plików w wyniku budowania (`share/proj`), a **wartość** to miejsce, do którego trafiają na platformie docelowej.',
    "A value starting with `/` is an absolute path in the module's virtual filesystem, as `/usr/share/proj` in the browser entry.":
        'Wartość zaczynająca się od `/` to ścieżka bezwzględna w wirtualnym systemie plików modułu, jak `/usr/share/proj` we wpisie dla przeglądarki.',
    "A value without a leading slash is relative to the platform's data folder, which `_CROSSBIND_DATA_PATH_` expands to.":
        'Wartość bez ukośnika na początku jest względna wobec folderu danych platformy, na który rozwija się `_CROSSBIND_DATA_PATH_`.',
    'So the browser entry differs: in the browser everything lives in the virtual filesystem, while Node.js and mobile apps have a real data folder on disk.':
        'Dlatego wpis dla przeglądarki jest inny: w przeglądarce wszystko jest w wirtualnym systemie plików, a środowisko Node.js i aplikacje mobilne mają prawdziwy folder danych na dysku.',
    'Environment variables': 'Zmienne środowiskowe',
    '`specs.env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder. A value can also be a function of `(state, target)` that returns a string, for a path known only at build time.':
        'Wartości `specs.env` trafiają do działającego modułu, a `_CROSSBIND_DATA_PATH_` jest w nich zastępowane folderem danych. Wartość może też być funkcją `(state, target)`, która zwraca ciąg znaków, dla ścieżki znanej dopiero podczas budowania.',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).':
        '`initNative()` też przyjmuje `env`, dla wartości nieznanych podczas budowania ([Runtime API](/reference/js/init-native/#logging)).',
    'Assets that come with a package': 'Zasoby dostarczane z pakietem',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `targetSpecs` only for data of your own, or to change where a dependency's data goes.":
        'Gotowy pakiet deklaruje własne dane, więc instalacja pakietu `@crossbind/extension-proj` dostarcza bazę układów współrzędnych i ustawienie `PROJ_LIB`. Pisz `targetSpecs` tylko dla własnych danych albo aby zmienić, dokąd trafiają dane zależności.',
    WASI: 'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        'Twoje własne polecenie WASI dostaje obok siebie folder `data/`: sam przekaż `--dir` i `--env` do `wasmtime run` ([Programy](/guide/executables/#wasi)). Gotowe narzędzia wiersza poleceń konfigurują jedno i drugie za Ciebie.',
    'What else targetSpecs carries': 'Co jeszcze zawiera targetSpecs',
    'The same entries hold the build settings of each target:':
        'Te same wpisy zawierają ustawienia budowania każdego celu:',
    Key: 'Klucz',
    Effect: 'Działanie',
    'extra compiler flags for the sources crossbind compiles itself':
        'dodatkowe flagi kompilatora dla źródeł, które crossbind kompiluje sam',
    'extra flags for the emscripten link (wasm only)': 'dodatkowe flagi linkowania Emscripten (tylko wasm)',
    'extra flags for the wasi command link': 'dodatkowe flagi linkowania polecenia WASI',
    'environment variables for the build and the running module':
        'zmienne środowiskowe dla budowania i działającego modułu',
    'data files to ship, as described above': 'pliki danych do dostarczenia, jak opisano wyżej',
    'drop a specific `.a` from the link line': 'usuwa konkretny plik `.a` z wiersza linkowania',
    'More in [Configuration](/reference/config/crossbind-config/#target-specs).':
        'Więcej na stronie [Konfiguracja](/reference/config/crossbind-config/#target-specs).',
};
