// The guide's "How it works" page (src/guide/pages/how-it-works.js) in Italian, keyed by its English.
export default {
    'How it works': 'Come funziona',
    'What runs when you build: targets, bridges, the toolchain boundary, and the cache.':
        'Cosa succede quando compili: target, bridge, il confine della toolchain e la cache.',
    'You never call the compiler yourself, so it helps to know what a crossbind build does, from `crossbind build` to the files your bundler picks up.':
        'Non chiami mai direttamente il compilatore, quindi è utile sapere cosa fa una build di crossbind, da `crossbind build` ai file che il tuo bundler raccoglie.',
    'The pipeline': 'La pipeline',
    '**Config.** `crossbind.config.js` is read and merged with the extensions listed by the project and the machine settings in `~/.crossbind/config.json`. Dependencies of dependencies come along; if any is multithreaded, the project builds `mt`.':
        '**Configurazione.** `crossbind.config.js` viene letto e unito alle estensioni elencate dal progetto e alle impostazioni della macchina in `~/.crossbind/config.json`. Le dipendenze delle dipendenze arrivano con esse; se una qualsiasi è multithread, il progetto si compila `mt`.',
    '**Targets.** CLI options narrow the target matrix to the `{platform, arch, threading, output, buildType}` combinations this machine can build.':
        '**Target.** Le opzioni della CLI restringono la matrice dei target alle combinazioni `{platform, arch, threading, output, buildType}` che questa macchina può compilare.',
    '**Library.** Per target, your C++ compiles to a static library with CMake or configure: in Docker for wasm, Android and WASI, through Xcode for iOS.':
        '**Libreria.** Per ogni target, il tuo C++ viene compilato in una libreria statica con CMake o configure: in Docker per wasm, Android e WASI, tramite Xcode per iOS.',
    '**Bridges.** Each imported header becomes a bridge source that registers its bindings; that is what makes classes and functions appear in JavaScript.':
        '**Bridge.** Ogni file di intestazione (header) importato diventa un sorgente bridge che registra i suoi binding; è ciò che fa comparire classi e funzioni in JavaScript.',
    "**Link.** The archives link into the wasm module or the WASI command, a Rust crate's archive is staged, and for iOS, Xcode links the archives the build lists.":
        '**Linking.** Gli archivi vengono collegati nel modulo wasm o nel comando WASI, l’archivio di un crate Rust viene preparato, e per iOS Xcode collega gli archivi che la build elenca.',
    '**Loader.** The JavaScript loader for the runtime environment is written next to the binary.':
        '**Loader.** Il loader JavaScript per l’ambiente di esecuzione viene scritto accanto al binario.',
    'Targets are the unit of work': 'I target sono l’unità di lavoro',
    'Everything after the config is per target, and the target is in every file name: `myapp-wasm-wasm32-st-release.browser.js` is platform, arch, runtime, build type and runtime environment. So `st` and `mt` builds cannot be confused, and mixing them in one bundle fails loudly.':
        'Tutto ciò che segue la configurazione è per target, e il target è in ogni nome di file: `myapp-wasm-wasm32-st-release.browser.js` è piattaforma, architettura, runtime, tipo di build e ambiente di esecuzione. Così le build `st` e `mt` non si possono confondere, e mescolarle in un bundle fallisce in modo evidente.',
    'The JavaScript runtime layer': 'Il livello di runtime JavaScript',
    'The loader is one core with a small adapter per environment: how files are found (URLs in the browser, the filesystem in Node.js and on the edge), OPFS and file mounting in the browser, and the bridge to a worker. So `initNative()` behaves the same everywhere.':
        'Il loader è un unico nucleo con un piccolo adattatore per ambiente: come vengono trovati i file (URL nel browser, il file system in Node.js e sull’edge), OPFS e il montaggio dei file nel browser, e il bridge verso un worker. Così `initNative()` si comporta allo stesso modo ovunque.',
    'Where the toolchain lives': 'Dove vive la toolchain',
    Target: 'Target',
    'Runs in': 'Gira in',
    Needs: 'Richiede',
    'wasm, Android': 'wasm, Android',
    'the digest-pinned Docker image': 'l’immagine Docker fissata per digest',
    Docker: 'Docker',
    WASI: 'WASI',
    'Docker, or a local wasi-sdk when configured': 'Docker, o un wasi-sdk locale se configurato',
    'Docker or wasi-sdk 34+': 'Docker o wasi-sdk 34+',
    iOS: 'iOS',
    'the host': 'la macchina locale',
    'macOS, Xcode, CocoaPods': 'macOS, Xcode, CocoaPods',
    Rust: 'Rust',
    "Rust's tool image beside the platform's; the host for iOS and macOS":
        'L’immagine degli strumenti di Rust accanto a quella della piattaforma; l’host per iOS e macOS',
    'Docker; on a Mac, the cargo toolchain': 'Docker; su un Mac, la toolchain di cargo',
    "Docker sees the project's workspace root, the nearest folder up with a `pnpm-workspace.yaml` or a `package.json` that has `workspaces`, else the project folder, and each package linked in from outside it, read-only.":
        'Docker vede la radice del workspace del progetto (la cartella più vicina salendo che contiene un `pnpm-workspace.yaml` o un `package.json` con `workspaces`, altrimenti la cartella del progetto) e ogni pacchetto collegato dall’esterno di essa, in sola lettura.',
    'Cache and rebuilds': 'Cache e ricompilazioni',
    Path: 'Percorso',
    'What it holds': 'Cosa contiene',
    'Safe to delete': 'Si può eliminare',
    "build cache: CMake output, the project's own archive, generated bridges, generated types":
        'cache della build: output di CMake, l’archivio del progetto stesso, bridge generati, tipi generati',
    'yes; the next build remakes it': 'sì; la build successiva la ricrea',
    "a library's static archive and headers, which other packages link against":
        'l’archivio statico e i file di intestazione di una libreria, a cui altri pacchetti si collegano',
    'yes, but dependents must rebuild': 'sì, ma i pacchetti dipendenti devono essere ricompilati',
    'what your app loads': 'ciò che la tua app carica',
    yes: 'sì',
    'A build is skipped when its output is newer than the sources. In dev, the bundler plugins rebuild when a `.h` or `.cpp` changes.':
        'Una build viene saltata quando il suo output è più recente dei sorgenti. In sviluppo, i plugin per bundler ricompilano quando cambia un `.h` o un `.cpp`.',
    'When a change is not picked up': 'Quando una modifica non viene recepita',
    'Restart the dev server first. A stale artifact almost always means the source is older than the output, or `nativeDir` does not point where you think it does.':
        'Riavvia prima il server di sviluppo. Un artefatto non aggiornato significa quasi sempre che il sorgente è più vecchio dell’output, o che `nativeDir` non punta dove pensi.',
    'The override hierarchy': 'La gerarchia delle sostituzioni',
    'To change what the build does, use the **highest** layer that works: the higher the layer, the less of the build you own.':
        'Per cambiare ciò che fa la build, usa il livello **più alto** che funziona: più alto è il livello, meno parte della build devi gestire tu.',
    'Narrow which targets build: `target.{platform, arch, runtime, buildType}`.':
        'Restringi quali target vengono compilati: `target.{platform, arch, runtime, buildType}`.',
    'Compiler and linker options: `compileFlags` and `linkFlags` take lists or functions of the target.':
        'Opzioni del compilatore e del linker: `compileFlags` e `linkFlags` accettano liste o funzioni del target.',
    'Project-wide: `extensions`, `overrides`, `without`, `platforms`, `output`.':
        'A livello di progetto: `extensions`, `overrides`, `without`, `platforms`, `output`.',
    'Package authoring: `library.recipe` hooks - source fetch, patches, build parameters, extra libs.':
        'Creazione di pacchetti: gli hook di `library.recipe` (recupero dei sorgenti, patch, parametri di build, librerie aggiuntive).',
    'Machine-wide: `~/.crossbind/config.json` (runner, Xcode team, local wasi-sdk).':
        'Per l’intera macchina: `~/.crossbind/config.json` (runner, team Xcode, wasi-sdk locale).',
    'Layers one to three are in [Configuration](/reference/config/crossbind-config/), the fourth in [Publishing packages](/guide/publishing-a-library/#build-hooks). Every layer in full: [Override points](/reference/config/overrides/).':
        'I livelli da uno a tre sono in [Configurazione](/reference/config/crossbind-config/), il quarto in [Pubblicazione dei pacchetti](/guide/publishing-a-library/#build-hooks). Ogni livello per intero: [Punti di sostituzione](/reference/config/overrides/).',
};
