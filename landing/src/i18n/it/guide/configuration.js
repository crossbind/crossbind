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
    'Identity and dependencies': 'Identità e dipendenze',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'Dà il nome all’output (`lib<name>.a`) e alla cartella del browser `/opfs/<name>/`.',
    'your package name': 'il nome del tuo pacchetto',
    "Other packages' configs, each imported from a platform variant such as `@crossbind/port-*-wasm/crossbind.config.js`, one per platform you build. Their own dependencies come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)).":
        'Le configurazioni di altri pacchetti, ciascuna importata da una variante per piattaforma come `@crossbind/port-*-wasm/crossbind.config.js`, una per ogni piattaforma che compili. Le loro dipendenze arrivano con esse, e una dipendenza multithread rende `mt` la tua build ([Thread e worker](/guide/threading/#mt)).',
    'What the project takes from outside npm: `packages.cargo` holds the crates `cargo:` imports (crate name and Cargo dependency spec), `packages.conan` the packages `conan:` imports. See [Rust](/guide/rust/) and [Conan](/guide/conan/).':
        'Ciò che il progetto prende da fuori npm: `packages.cargo` contiene i crate importati da `cargo:` (nome del crate e specifica di dipendenza Cargo), `packages.conan` i pacchetti importati da `conan:`. Vedi [Rust](/guide/rust/) e [Conan](/guide/conan/).',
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
    'Set them only when your layout differs.': 'Impostali solo quando la tua struttura è diversa.',
    'derived from `native`': 'derivato da `native`',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker non vede nulla sopra la cartella del progetto. In un monorepo, fai puntare `base` alla radice del repository:',
    Target: 'Target',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` restringe ciò che viene compilato. La maggior parte dei progetti imposta solo `runtime`: `'st'` (il valore predefinito) o `'mt'`. `mt` chiede di più al server; vedi [Thread e worker](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Impostazioni solo per alcuni target. Una voce si applica quando ogni campo che imposta (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) corrisponde al target.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'Il suo uso più comune, distribuire file di dati, ha una pagina dedicata: [File di dati](/guide/assets/).',
    App: 'App',
    "`app` describes an app (`target: { runtimeEnv: 'app' }`): its name, id, icon and window, the links that open it, the reasons it gives for devices, and its updates. [Apps](/guide/apps/#config) lists every key. `extensions` lists the app's extensions, each from its package's `crossbind.extension.js`.":
        "`app` descrive un’app (`target: { runtimeEnv: 'app' }`): il suo nome, l’ID, l’icona e la finestra, i link che la aprono, i motivi che indica per l’accesso ai dispositivi e i suoi aggiornamenti. [App](/guide/apps/#config) elenca ogni chiave. `extensions` elenca le estensioni dell’app, ciascuna dal `crossbind.extension.js` del suo pacchetto.",
    Export: 'Esportazione',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` conta solo quando pubblichi un pacchetto: descrive ciò che riceve chi lo usa.',
    "`'cmake'` for C and C++, or `'cargo'` for a Rust crate built per platform.":
        "`'cmake'` per C e C++, o `'cargo'` per un crate Rust compilato per piattaforma.",
    '`cargo` only: the folder that holds `Cargo.toml`.': 'Solo `cargo`: la cartella che contiene `Cargo.toml`.',
    'The `.a` basenames the build makes, one per entry.': 'I nomi base dei file `.a` che crea la build, uno per voce.',
    'The include and library folder names inside `dist`.': 'I nomi delle cartelle include e library dentro `dist`.',
    'Extra `Vec<T>` classes to expose without touching the Rust source.':
        'Classi `Vec<T>` aggiuntive da esporre senza toccare il sorgente Rust.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'Collega ogni archivio per intero invece di scartare il codice inutilizzato. Usalo solo quando i membri si registrano da inizializzatori statici.',
    'TypeScript output': 'Output TypeScript',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` racchiude ogni tipo restituito generato in `Promise<...>`, per i runtime con worker.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Per chi crea pacchetti: scrive un unico `.d.ts` sui file di intestazione pubblici e configura `package.json`, così gli import di `<pkg>/<any>.h` ricevono i tipi.',
    'The rest': 'Il resto',
    'Which file extensions count as headers, sources and SWIG modules.':
        'Quali estensioni di file contano come file di intestazione (header), sorgenti e moduli SWIG.',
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
