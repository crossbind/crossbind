// The guide's "Data files" page (src/guide/pages/data-files.js) in Italian, keyed by its English.
export default {
    'Data files': 'File di dati',
    'Ship the data files a native library needs, and point it at them on every platform.':
        'Distribuisci i file di dati di cui ha bisogno una libreria nativa e indicaglieli su ogni piattaforma.',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `data`, and they are copied to the right place on every platform, with matching environment variables.':
        'Molte librerie C++ hanno bisogno di file di dati: PROJ del suo database di coordinate, GDAL delle sue tabelle di formati, OpenSSL di un bundle di CA. Dichiarali una volta in `data` e vengono copiati nel posto giusto su ogni piattaforma, con le variabili d’ambiente corrispondenti.',
    'The shape': 'La struttura',
    'Use `data` for the files to copy and `env` for the names your native code reads. Both can be functions of the target.':
        'Usa `data` per i file da copiare ed `env` per i nomi che legge il tuo codice nativo. Entrambi possono essere funzioni del target.',
    'How data paths resolve': 'Come si risolvono i percorsi dei dati',
    'In `data`, the **key** is where the files are in the build (`share/proj`), and the **value** is where they land on the target platform.':
        'In `data`, la **chiave** è dove si trovano i file nella build (`share/proj`), e il **valore** è dove finiscono sulla piattaforma di destinazione.',
    "A value starting with `/` is an absolute path in the module's virtual filesystem, as `/usr/share/proj` in the browser entry.":
        'Un valore che inizia con `/` è un percorso assoluto nel file system virtuale del modulo, come `/usr/share/proj` nella voce del browser.',
    "A value without a leading slash is relative to the platform's data folder, which `_CROSSBIND_DATA_PATH_` expands to.":
        'Un valore senza barra iniziale è relativo alla cartella dei dati della piattaforma, a cui si espande `_CROSSBIND_DATA_PATH_`.',
    'So the browser entry differs: in the browser everything lives in the virtual filesystem, while Node.js and mobile apps have a real data folder on disk.':
        'Per questo la voce del browser è diversa: nel browser tutto sta nel file system virtuale, mentre Node.js e le app mobile hanno una vera cartella dei dati su disco.',
    'Environment variables': 'Variabili d’ambiente',
    '`env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder.':
        'I valori di `env` raggiungono il modulo in esecuzione, con `_CROSSBIND_DATA_PATH_` sostituito dalla cartella dei dati.',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).':
        'Anche `initNative()` accetta `env`, per i valori non noti al momento della build ([API runtime](/reference/js/init-native/#logging)).',
    'Assets that come with a package': 'Risorse incluse in un pacchetto',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `data` only for data of your own, or to change where a dependency's data goes.":
        'Un pacchetto precompilato dichiara i propri dati, quindi installare `@crossbind/extension-proj` porta con sé il database delle coordinate e la sua impostazione `PROJ_LIB`. Scrivi `data` solo per dati tuoi, o per cambiare dove vanno i dati di una dipendenza.',
    WASI: 'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        'Un tuo comando WASI riceve una cartella `data/` accanto a sé: passa tu `--dir` e `--env` a `wasmtime run` ([Eseguibili](/guide/executables/#wasi)). Gli strumenti da riga di comando precompilati li configurano entrambi per te.',
    'Other target settings': 'Altre impostazioni del target',
    'The same entries hold the build settings of each target:':
        'Le stesse voci contengono le impostazioni di build di ogni target:',
    Key: 'Chiave',
    Effect: 'Effetto',
    'extra compiler flags for the sources crossbind compiles itself':
        'flag del compilatore aggiuntivi per i sorgenti che crossbind compila da sé',
    'extra flags for the linker on the selected targets': 'flag aggiuntivi per il linker sui target selezionati',
    'environment variables for the build and the running module':
        'variabili d’ambiente per la build e per il modulo in esecuzione',
    'data files to ship, as described above': 'file di dati da distribuire, come descritto sopra',
    'leave out named extensions': 'escludere estensioni per nome',
    'More in [Configuration](/reference/config/crossbind-config/#target-specs).':
        'Altro in [Configurazione](/reference/config/crossbind-config/#target-specs).',
};
