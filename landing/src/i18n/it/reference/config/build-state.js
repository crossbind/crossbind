// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Italian, keyed by its English.
export default {
    'Build state and targets': 'Stato della build e target',
    'The state and target objects a build hook receives, and every built-in target.':
        'Gli oggetti state e target che riceve un hook di build, e ogni target integrato.',
    'A `crossbind.build.js` hook receives a `state` object and a `target` object. This page lists every key of both and the built-in targets.':
        'Un hook di `crossbind.build.js` riceve un oggetto `state` e un oggetto `target`. Questa pagina elenca ogni chiave di entrambi e i target integrati.',
    'The state object': 'L’oggetto state',
    'state.config (the resolved configuration)': 'state.config (la configurazione risolta)',
    'The output of `loadConfig()` in `src/state/loadConfig.js`. Every key:':
        'L’output di `loadConfig()` in `src/state/loadConfig.js`. Ogni chiave:',
    'state.cache': 'state.cache',
    'Persisted to `.crossbind/cache.json` between builds:':
        'Salvato in `.crossbind/cache.json` tra una build e l’altra:',
    '`isSourceNewer` checks mtime against this cache to decide whether to rebuild a target.':
        '`isSourceNewer` confronta l’mtime con questa cache per decidere se ricompilare un target.',
    'Alongside `cache.json`, the build writes fingerprint files next to its artifacts and treats a mismatch as a cache miss even when the artifact exists:':
        'Accanto a `cache.json`, la build scrive file di impronta vicino ai suoi artefatti e tratta una discrepanza come un cache miss anche quando l’artefatto esiste:',
    "The Bridge lib's bridge-file set (names + contents, and each bridge's `.key`: the hash of what it was made from, its header included), so a lib built from a smaller bridge set, or from a header that has changed since, cannot satisfy later builds.":
        'L’insieme dei file bridge della lib Bridge (nomi + contenuti, e il `.key` di ogni bridge: l’hash di ciò da cui è stato creato, compreso il suo file di intestazione), così una lib compilata da un insieme di bridge più piccolo, o da un file di intestazione cambiato nel frattempo, non può soddisfare le build successive.',
    'The config `emccFlags`, which also feed compile-time state (`CROSSBIND_JSPI`).':
        'Gli `emccFlags` della configurazione, che alimentano anche lo stato in fase di compilazione (`CROSSBIND_JSPI`).',
    "The final link's inputs: resolved `emccFlags`, the lib list with each archive's size+mtime, the preloaded data map, the runtime assets bundled into the artifact (`assets/js-runtime` + `assets/cpp-runtime`, content-hashed), and the link layout (which archives are `--whole-archive`d, so flipping `export.wholeArchive` relinks automatically).":
        'Gli input del collegamento finale: gli `emccFlags` risolti, l’elenco delle lib con dimensione+mtime di ogni archivio, la mappa dei dati precaricati, gli asset del runtime inclusi nell’artefatto (`assets/js-runtime` + `assets/cpp-runtime`, con hash del contenuto), e la disposizione del collegamento (quali archivi sono collegati con `--whole-archive`, così cambiare `export.wholeArchive` ricollega automaticamente).',
    'So changing `emccFlags`, adding or removing a `.h` import, rebuilding a dependency package or editing the crossbind runtime relinks by itself, with no `.crossbind` clear. `crossbind build` does not stop at an existing dist file either: the link fingerprint decides, and a wiped dist forces a fresh link. Clear `.crossbind` only when the toolchain itself changes (the Docker image or emsdk).':
        'Così cambiare `emccFlags`, aggiungere o rimuovere un import `.h`, ricompilare un pacchetto di una dipendenza o modificare il runtime di crossbind ricollega da sé, senza svuotare `.crossbind`. Nemmeno `crossbind build` si ferma davanti a un file dist esistente: decide l’impronta del collegamento, e una dist cancellata forza un nuovo collegamento. Svuota `.crossbind` solo quando cambia la toolchain stessa (l’immagine Docker o emsdk).',
    'state.system': 'state.system',
    'Loaded from `~/.crossbind/config.json`, merged with defaults from `core/crossbind/src/utils/systemKeys.js`:':
        'Caricato da `~/.crossbind/config.json`, unito ai valori predefiniti di `core/crossbind/src/utils/systemKeys.js`:',
    'The target object': 'L’oggetto target',
    'A single entry from `state.targets[]`. Every key:': 'Una singola voce di `state.targets[]`. Ogni chiave:',
    'The 32 built-in targets': 'I 32 target integrati',
    'From `core/crossbind/src/utils/targets.js` (the single source; state and the wasi bin runner both read it):':
        'Da `core/crossbind/src/utils/targets.js` (l’unica fonte; lo leggono sia lo state sia il runner dei bin wasi):',
    Wasm32: 'Wasm32',
    platform: 'platform',
    arch: 'arch',
    runtime: 'runtime',
    buildType: 'buildType',
    runtimeEnv: 'runtimeEnv',
    wasm: 'wasm',
    wasm32: 'wasm32',
    st: 'st',
    release: 'release',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    debug: 'debug',
    mt: 'mt',
    "**mt has no `edge` runtimeEnv.** Edge runtimes (Cloudflare Workers, Deno Deploy) don't expose Web Workers / SharedArrayBuffer. See [Edge](/guide/edge/#limits).":
        '**mt non ha il runtimeEnv `edge`.** I runtime edge (Cloudflare Workers, Deno Deploy) non espongono Web Workers / SharedArrayBuffer. Vedi [Edge](/guide/edge/#limits).',
    'Wasm64 (memory-64; same axes)': 'Wasm64 (memory-64; stessi assi)',
    "Same shape as wasm32 above, but `arch: 'wasm64'`. Used when you need >4GB linear memory. Browser support is partial (Chrome 119+).":
        "Stessa forma di wasm32 qui sopra, ma con `arch: 'wasm64'`. Si usa quando serve una memoria lineare superiore a 4 GB. Il supporto dei browser è parziale (Chrome 119+).",
    WASI: 'WASI',
    wasi: 'wasi',
    http: 'http',
    '**Single-module builds** (`wasm32-wasip3`): `wasi` makes a command and `http` an HTTP component (a `wasi:http/handler` export) of the same archives; both run under a WASI runtime like wasmtime, not a JS host. See [Executables and WASI](/guide/executables/#wasi).':
        '**Build a modulo singolo** (`wasm32-wasip3`): `wasi` crea un comando e `http` un componente HTTP (un export `wasi:http/handler`) degli stessi archivi; entrambi girano in un runtime WASI come wasmtime, non in un host JS. Vedi [Eseguibili e WASI](/guide/executables/#wasi).',
    Android: 'Android',
    android: 'android',
    'arm64-v8a': 'arm64-v8a',
    x86_64: 'x86_64',
    '**Android is always `mt`.** No single-thread variant. NDK API 33, NDK {ndk}.':
        '**Android è sempre `mt`.** Nessuna variante a thread singolo. NDK API 33, NDK {ndk}.',
    iOS: 'iOS',
    ios: 'ios',
    iphoneos: 'iphoneos',
    iphonesimulator: 'iphonesimulator',
    "**iOS is always `mt`.** No single-thread variant. iOS deployment target 15.1 (Xcode 27 accepts nothing below 15.0; React Native's floor is 15.1); bitcode embedded.":
        '**iOS è sempre `mt`.** Nessuna variante a thread singolo. Target di distribuzione iOS 15.1 (Xcode 27 non accetta nulla sotto la 15.0; il minimo di React Native è 15.1); bitcode incorporato.',
    targetSpecs: 'targetSpecs',
    'The entries of `targetSpecs[]` are on the configuration page: [targetSpecs](/reference/config/crossbind-config/#target-specs).':
        'Le voci di `targetSpecs[]` sono nella pagina della configurazione: [targetSpecs](/reference/config/crossbind-config/#target-specs).',
    "When you write a hook, here's what to do": 'Quando scrivi un hook, ecco cosa fare',
    'You want to': 'Vuoi',
    'Use this': 'Usa questo',
    'Read which target is being built': 'Leggere quale target viene compilato',
    'Find where source code is': 'Trovare dove si trova il codice sorgente',
    '`state.config.paths.build` (extracted upstream sources land here)':
        '`state.config.paths.build` (qui finiscono i sorgenti upstream estratti)',
    'Find where artifacts go': 'Trovare dove vanno gli artefatti',
    "Find a dep's installed headers/libs": 'Trovare i file di intestazione e le librerie installati di una dipendenza',
    '`state.allDependencyPaths[target.path][libName].header` / `.lib`':
        '`state.allDependencyPaths[target.path][libName].header` / `.lib`',
    'Add a CMake configure flag (`-D…`) to a recipe build':
        'Aggiungere un flag di configurazione CMake (`-D…`) alla build di una ricetta',
    '`getBuildParams` return value': 'valore restituito da `getBuildParams`',
    'Add a compiler flag to the sources crossbind compiles itself':
        'Aggiungere un flag del compilatore ai sorgenti che crossbind compila da sé',
    'Add an emcc flag': 'Aggiungere un flag di emcc',
    'Inject env to the running Wasm': 'Iniettare variabili d’ambiente nel Wasm in esecuzione',
    'Patch upstream source': 'Applicare una patch al sorgente upstream',
    '`crossbind.build.js` `replaceList` or `sourceReplaceList(target, depPaths)` hook':
        'hook `replaceList` o `sourceReplaceList(target, depPaths)` di `crossbind.build.js`',
    'Bundle data files into the .data preload': 'Includere file di dati nel precaricamento .data',
    '`targetSpecs[].specs.data` or platform-variant `data: {}`':
        '`targetSpecs[].specs.data` o `data: {}` della variante di piattaforma',
    'Run something before cmake': 'Eseguire qualcosa prima di cmake',
};
