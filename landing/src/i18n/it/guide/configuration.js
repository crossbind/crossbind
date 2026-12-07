// The guide's "Configuration" page (src/guide/pages/configuration.js) in Italian, keyed by its English.
export default {
    Configuration: 'Configurazione',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'Tutto ciò che crossbind.config.js può dichiarare e come si risolvono i suoi percorsi.',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        '`crossbind.config.js` sta nella radice del progetto e configura la build. Le opzioni di runtime vanno invece a `initNative(opts)`. Alla maggior parte dei progetti bastano le righe qui sotto.',
    'The minimum': 'Il minimo',
    'Always set paths.config': 'Imposta sempre paths.config',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        'I percorsi relativi si risolvono a partire da questo file. Senza, una build avviata da un’altra cartella cerca i tuoi sorgenti nel posto sbagliato.',
    'Identity and extensions': 'Identità ed estensioni',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'Dà il nome all’output (`lib<name>.a`) e alla cartella del browser `/opfs/<name>/`.',
    'your package name': 'il nome del tuo pacchetto',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/).":
        'Librerie, sorgenti di pacchetti, linguaggi e le estensioni di un’app, ciascuna il `crossbind.extension.js` del suo pacchetto chiamato con le sue opzioni, che `crossbind add` installa ed elenca. Le librerie proprie di una libreria arrivano con essa, e una multithread rende la tua build `mt` ([Thread e worker](/guide/threading/#mt)). `cpp({ … })` espone a JavaScript i tuoi file di intestazione C e C++ ([sotto](#cpp)), `cargo({ … })` contiene i crate che `cargo:` importa e `conan({ … })` i pacchetti che `conan:` importa: vedi [Rust](/guide/rust/) e [Conan](/guide/conan/).',
    'A library rebuilt from source with other flags, and the libraries and extensions left out, read in the project being built alone: see [Rebuilding from source](/guide/libraries/#rebuild).':
        'Una libreria ricompilata dai sorgenti con altri flag, e le librerie e le estensioni escluse, lette solo nel progetto in build: vedi [Ricompilare dai sorgenti](/guide/libraries/#rebuild).',
    Paths: 'Percorsi',
    'Always `import.meta.url`.': 'Sempre `import.meta.url`.',
    'The project root.': 'La radice del progetto.',
    'the folder of `config`': 'la cartella di `config`',
    'A root above the project, for a monorepo (see below).':
        'Una radice sopra il progetto, per un monorepo (vedi sotto).',
    'The C++ source roots, **an array**. Their order sets include precedence.':
        'Le radici dei sorgenti C++, **un array**. Il loro ordine stabilisce la precedenza degli include.',
    'The build cache.': 'La cache della build.',
    'The staging folder.': 'La cartella di preparazione.',
    'Where the built files go.': 'Dove vanno i file compilati.',
    'the same as `build`': 'lo stesso di `build`',
    'Set it only when your layout differs.': 'Impostalo solo quando la tua struttura è diversa.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker non vede nulla sopra la cartella del progetto. In un monorepo, fai puntare `base` alla radice del repository:',
    'C and C++ headers': 'File di intestazione C e C++',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'I tuoi file di intestazione sono esposti a JavaScript tramite `cpp`, da `@crossbind/extension-cpp`, che `crossbind add @crossbind/extension-cpp` installa ed elenca. Una libreria che distribuisce file di intestazione lo porta con sé, quindi un progetto che importa solo i file di intestazione delle sue librerie non elenca altro. Le sue impostazioni sono le opzioni della sua chiamata:',
    'The folders of your headers and of your SWIG modules (`.i`), relative to this file.':
        'Le cartelle dei tuoi file di intestazione e dei tuoi moduli SWIG (`.i`), relative a questo file.',
    'The endings of headers and of SWIG modules.': 'Le estensioni dei file di intestazione e dei moduli SWIG.',
    "Your libraries' headers a package binds whole into its Node.js addons, by path or by package name.":
        'I file di intestazione delle tue librerie che un pacchetto espone per intero nei suoi addon Node.js, per percorso o per nome del pacchetto.',
    "What SWIG needs to read a library's headers, which the library gives cpp in its own `crossbind.extension.js` and which reach its headers alone: see [Publishing](/guide/publishing/#family).":
        'Ciò di cui SWIG ha bisogno per leggere i file di intestazione di una libreria, che la libreria dà a cpp nel suo `crossbind.extension.js` e che vale solo per i suoi file di intestazione: vedi [Pubblicazione dei pacchetti](/guide/publishing/#family).',
    Target: 'Target',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` restringe ciò che viene compilato. La maggior parte dei progetti imposta solo `runtime`: `'st'` (il valore predefinito) o `'mt'`. `mt` chiede di più al server; vedi [Thread e worker](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Impostazioni solo per alcuni target. Una voce si applica quando ogni campo che imposta (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) corrisponde al target.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'Il suo uso più comune, distribuire file di dati, ha una pagina dedicata: [File di dati](/guide/assets/).',
    App: 'App',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [Apps](/guide/apps/#config) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app()` in `extensions` descrive un’app (`target: { runtimeEnv: 'app' }`) con le sue opzioni: il suo nome, ID, icona e finestra, i link che la aprono e i motivi che fornisce per i dispositivi. [App](/guide/apps/#config) elenca ogni opzione. `extensions` elenca anche le altre estensioni dell’app, ciascuna chiamata con le sue opzioni, come `updater({ url, publicKey })`.",
    Export: 'Esportazione',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` conta solo quando pubblichi un pacchetto: descrive ciò che riceve chi lo usa.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing/#rust)).":
        "`'cmake'` per C e C++. Un crate Rust elenca invece `rust({ crate: '.' })` nelle sue `extensions` ([Pubblicazione dei pacchetti](/guide/publishing/#rust)).",
    'The `.a` basenames the build makes, one per entry.': 'I nomi base dei file `.a` che crea la build, uno per voce.',
    'The include and library folder names inside `dist`.': 'I nomi delle cartelle include e library dentro `dist`.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'Collega ogni archivio per intero invece di scartare il codice inutilizzato. Usalo solo quando i membri si registrano da inizializzatori statici.',
    'TypeScript output': 'Output TypeScript',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` racchiude ogni tipo restituito generato in `Promise<...>`, per i runtime con worker.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Per chi crea pacchetti: scrive un unico `.d.ts` sui file di intestazione pubblici e configura `package.json`, così gli import di `<pkg>/<any>.h` ricevono i tipi.',
    'The rest': 'Il resto',
    "Which file extensions count as C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'Quali estensioni di file contano come sorgenti C e C++; quelle dei file di intestazione e dei moduli SWIG le decide cpp ([sopra](#cpp)).',
    'Do not set it here: build hooks live in `crossbind.build.js`, which is merged in.':
        'Non impostarlo qui: gli hook di build stanno in `crossbind.build.js`, che viene unito alla configurazione.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Sostituisce il controllo che stabilisce se un target è abilitato, che per impostazione predefinita verifica se il suo output esiste.',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see the [override hierarchy](/guide/architecture/#overrides).':
        'Le impostazioni della macchina (runner, team Xcode, wasi-sdk locale) stanno in `~/.crossbind/config.json`, mai nella configurazione del progetto. Quando più di un livello può cambiare un’impostazione, usa quello più alto: vedi la [gerarchia delle sostituzioni](/guide/architecture/#overrides).',
    'Not in this file: runtime options': 'Non in questo file: le opzioni di runtime',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` in `crossbind.config.js` non ha alcun effetto. Le opzioni di runtime vanno a `initNative`:',
    'Every option is in [Runtime API](/guide/runtime-api/#options). The ones that change behavior most: [Threads and workers](/guide/threading/) and [Files](/guide/filesystem/).':
        'Ogni opzione è in [API runtime](/guide/runtime-api/#options). Quelle che cambiano di più il comportamento: [Thread e worker](/guide/threading/) e [File](/guide/filesystem/).',
};
