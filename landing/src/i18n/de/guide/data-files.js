// The guide's "Data files" page (src/guide/pages/data-files.js) in German, keyed by its English.
export default {
    'Data files': 'Datendateien',
    'Ship the data files a native library needs, and point it at them on every platform.':
        'Liefere die Datendateien aus, die eine native Bibliothek braucht, und verweise sie auf jeder Plattform darauf.',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `targetSpecs`, and they are copied to the right place on every platform, with matching environment variables.':
        'Viele C++-Bibliotheken brauchen Datendateien: PROJ seine Koordinatendatenbank, GDAL seine Formattabellen, OpenSSL ein CA-Bundle. Deklariere sie einmal in `targetSpecs`, und sie werden auf jeder Plattform an den richtigen Ort kopiert, mit passenden Umgebungsvariablen.',
    'The shape': 'Der Aufbau',
    'In a `targetSpecs` entry ([how entries match](/reference/config/crossbind-config/#target-specs)), `specs.data` copies files and `specs.env` sets environment variables in the running module:':
        'In einem `targetSpecs`-Eintrag ([wie Einträge passen](/reference/config/crossbind-config/#target-specs)) kopiert `specs.data` Dateien, und `specs.env` setzt Umgebungsvariablen im laufenden Modul:',
    'How data paths resolve': 'Wie Datenpfade aufgelöst werden',
    'In `data`, the **key** is where the files are in the build (`share/proj`), and the **value** is where they land on the target platform.':
        'In `data` ist der **Schlüssel** der Ort der Dateien im Build (`share/proj`) und der **Wert** der Ort, an dem sie auf der Zielplattform landen.',
    "A value starting with `/` is an absolute path in the module's virtual filesystem, as `/usr/share/proj` in the browser entry.":
        'Ein Wert, der mit `/` beginnt, ist ein absoluter Pfad im virtuellen Dateisystem des Moduls, wie `/usr/share/proj` im Eintrag für den Browser.',
    "A value without a leading slash is relative to the platform's data folder, which `_CROSSBIND_DATA_PATH_` expands to.":
        'Ein Wert ohne führenden Schrägstrich ist relativ zum Datenordner der Plattform, zu dem `_CROSSBIND_DATA_PATH_` aufgelöst wird.',
    'So the browser entry differs: in the browser everything lives in the virtual filesystem, while Node.js and mobile apps have a real data folder on disk.':
        'Daher unterscheidet sich der Eintrag für den Browser: Im Browser liegt alles im virtuellen Dateisystem, während Node.js und mobile Apps einen echten Datenordner auf der Festplatte haben.',
    'Environment variables': 'Umgebungsvariablen',
    '`specs.env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder. A value can also be a function of `(state, target)` that returns a string, for a path known only at build time.':
        'Die Werte von `specs.env` erreichen das laufende Modul, wobei `_CROSSBIND_DATA_PATH_` durch den Datenordner ersetzt wird. Ein Wert kann auch eine Funktion von `(state, target)` sein, die einen String zurückgibt, für einen Pfad, der erst beim Build bekannt ist.',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).':
        '`initNative()` nimmt ebenfalls `env` an, für Werte, die beim Build nicht bekannt sind ([Runtime-API](/reference/js/init-native/#logging)).',
    'Assets that come with a package': 'Dateien, die ein Paket mitbringt',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `targetSpecs` only for data of your own, or to change where a dependency's data goes.":
        'Ein vorkompiliertes Paket deklariert seine eigenen Daten, daher bringt die Installation von `@crossbind/extension-proj` die Koordinatendatenbank und ihre Einstellung `PROJ_LIB` mit. Schreibe `targetSpecs` nur für eigene Daten oder um zu ändern, wohin die Daten einer Abhängigkeit kommen.',
    WASI: 'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        'Ein eigener WASI-Befehl bekommt einen Ordner `data/` daneben: Übergib `--dir` und `--env` selbst an `wasmtime run` ([Ausführbare Dateien](/guide/executables/#wasi)). Die vorkompilierten Kommandozeilen-Tools richten beides für dich ein.',
    'What else targetSpecs carries': 'Was targetSpecs noch enthält',
    'The same entries hold the build settings of each target:':
        'Dieselben Einträge enthalten die Build-Einstellungen jedes Ziels:',
    Key: 'Schlüssel',
    Effect: 'Wirkung',
    'extra compiler flags for the sources crossbind compiles itself':
        'zusätzliche Compiler-Flags für den Quellcode, den crossbind selbst kompiliert',
    'extra flags for the emscripten link (wasm only)': 'zusätzliche Flags für das Linken mit emscripten (nur wasm)',
    'extra flags for the wasi command link': 'zusätzliche Flags für das Linken des WASI-Befehls',
    'environment variables for the build and the running module':
        'Umgebungsvariablen für den Build und das laufende Modul',
    'data files to ship, as described above': 'auszuliefernde Datendateien, wie oben beschrieben',
    'drop a specific `.a` from the link line': 'eine bestimmte `.a`-Datei aus der Linker-Zeile entfernen',
    'More in [Configuration](/reference/config/crossbind-config/#target-specs).':
        'Mehr unter [Konfiguration](/reference/config/crossbind-config/#target-specs).',
};
