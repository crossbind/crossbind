// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Italian, keyed by its English.
export default {
    Configuration: 'Configurazione',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'Imposta i valori predefiniti della build in crossbind.config.js o crossbind.config.mjs nella radice del progetto.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'Imposta i valori predefiniti della build in `crossbind.config.js` o `crossbind.config.mjs` nella radice del progetto. Il file esporta un oggetto. Le opzioni di runtime appartengono a [initNative](/reference/js/init-native/).',
    'A browser project': 'Un progetto per browser',
    'Project and extensions': 'Progetto ed estensioni',
    'Base name for files. Defaults to the package name without its scope.':
        'Nome base dei file. Predefinito: il nome del pacchetto senza il suo scope.',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        'Un array di descrittori di estensione o una funzione di `{ platform }` che ne restituisce uno. Importa il pacchetto e chiama la sua esportazione predefinita con le sue opzioni.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "Nomi delle estensioni da escludere, per esempio `['deb', 'zip']`. Un pacchetto richiesto può rendere non valida questa selezione.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        'Cambia le [impostazioni di una libreria](/reference/config/overrides/) per nome dell’estensione.',
    Directories: 'Directory',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'Una cartella o un elenco di cartelle con sorgenti nativi. I percorsi sono relativi al progetto.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        'Cartella per i file finiti. Predefinita: `dist`. Usa `release` per un’app il cui strumento web scrive in `dist`. Le due directory devono essere separate, anche attraverso collegamenti simbolici.',
    'C++ sources': 'Sorgenti C++',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "Fornisci all’[estensione C++](/reference/extension-options/cpp/) le directory aggiuntive, per esempio `cpp({ headerDir: ['include'] })`.",
    Targets: 'Target',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        'Un nome o un elenco. Le scelte integrate comprendono `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` e `wasi-http`. Le estensioni possono aggiungere output come `app` e `react-native`.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'Elenco di piattaforme. Usa `host` per questa macchina o scegli `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` o `wasi`.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        'Un’architettura, un array o una funzione che seleziona le architetture. Un’app macOS combina arm64 e x64 per impostazione predefinita.',
    'Select `st` or `mt`, or an array, for outputs that support a choice.':
        'Seleziona `st` o `mt`, o un array, per gli output che consentono la scelta.',
    'Settings that vary by target': 'Impostazioni che variano con il target',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        'Le impostazioni seguenti accettano anche funzioni del target. Restituire `null` o `undefined` lascia l’impostazione al suo valore predefinito per quel target. Dai a un’impostazione letterale un valore del tipo dichiarato.',
    'List of compiler arguments for project sources.':
        'Elenco di argomenti del compilatore per i sorgenti del progetto.',
    'List of linker arguments.': 'Elenco di argomenti del linker.',
    'Map environment names to string values.': 'Associa nomi di ambiente a valori stringa.',
    'Map data files to their destinations in the build.': 'Associa i file di dati alle loro destinazioni nella build.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "Nomi o prefissi che terminano con `*` da inoltrare ai programmi WASI. Solo il progetto dell’applicazione può abilitare ogni variabile con `['*']`.",
    'Apps and stores': 'App e store',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "Scegli uno strumento per nome quando più strumenti hanno file di configurazione. Per una build personalizzata, indica un array di comando come `['node', 'build.mjs']`.",
    'List of store names to use by default for upload, release and store commands.':
        'Elenco dei nomi degli store da usare per impostazione predefinita nei comandi di caricamento, rilascio e store.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'L’estensione di output dichiara ciò che produce. Imposta l’identità e le opzioni di visualizzazione dell’app su [app()](/reference/app/window/). Imposta l’archivio e i dettagli della ricetta di una libreria su [library](/reference/extension-api/libraries/).',
    'Type declarations': 'Dichiarazioni di tipo',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        'Usa `sync` o `promise` come stile delle dichiarazioni generate. Con `-sJSPI` in `linkFlags` è `promise` da solo.',
    'License metadata': 'Metadati della licenza',
    'Tag identifying the source revision in the license information.':
        'Tag che identifica la revisione dei sorgenti nelle informazioni di licenza.',
    'Runtime settings': 'Impostazioni di runtime',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        'Una build può avere come target più piattaforme alla volta. [Seleziona un output dalla riga di comando](/reference/cli/build/) per restringerla. Configura worker e file quando inizializzi il modulo.',
    none: 'nessun valore',
    App: 'App',
    Export: 'Esportazione',
};
