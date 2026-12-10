// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Italian, keyed by its English.
export default {
    'crossbind build': 'crossbind build',
    build: 'build',
    "Compiles the project's native code for each platform, architecture and runtime.":
        'Compila il codice nativo del progetto per ogni piattaforma, architettura e runtime.',
    "`crossbind build` compiles the project's native code. Bundler plugins and React Native run it for you.":
        '`crossbind build` compila il codice nativo del progetto. I plugin dei bundler e React Native lo eseguono al posto tuo.',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32` oppure `host` per la piattaforma desktop di questa macchina.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`, `wasi`, `android` e `ios`; le piattaforme desktop si compilano solo se indicate',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` o `x64`.',
    'every arch but `wasm64`': 'ogni architettura tranne `wasm64`',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st` (single-thread) o `mt` (multithread).',
    both: 'entrambi',
    '`release` or `debug`.': '`release` o `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'I binari da creare: `browser`, `edge`, `node`, `native`, `wasi`, `http` o `app`. Vedi sotto.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`target.runtimeEnv` di `crossbind.config.js`; senza, solo gli archivi',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        'Compila dai sorgenti in `.crossbind/deps/` tutte le dipendenze (`all`) o quelle indicate (separate da virgole). `CROSSBIND_REBUILD_DEPS` fa lo stesso.',
    'the prebuilt dependencies': 'le dipendenze precompilate',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'Espone anche a JavaScript ciò che il JavaScript dell’app importa in un modulo `browser` e scrive `browser/imports.json`, per una pagina che risolve da sé i propri import, come fa il playground. Con un bundler se ne occupa il plugin.',
    'a `browser` module binds only the headers in `paths.native`':
        'un modulo `browser` espone solo i file di intestazione in `paths.native`',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'Un’opzione elenco accetta virgole o ripetizioni: `-p darwin,linux` oppure `-p darwin -p linux`. Non tutte le combinazioni esistono: `android`, `ios` e le piattaforme desktop si compilano solo `mt`, `wasi` ed `edge` sono single-thread, e `ios` e `darwin` si compilano solo su un Mac (altrove vengono saltati).',
    'What `-e` makes on each platform:': 'Cosa crea `-e` su ogni piattaforma:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        'Su `wasm`: `browser`, `edge` e `node` creano ciascuno un modulo e il suo loader.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'Su una piattaforma desktop: `node` crea un addon Node-API, `native` un eseguibile.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        'Su `wasi`: `wasi` crea un comando, `http` un componente wasi:http.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'Su qualsiasi piattaforma per app: `app` crea l’app senza la sua pagina, che aggiunge `app build`. È l’app stessa su `darwin`, `linux` e `win32`, e un progetto Xcode o Gradle su `ios` e `android`.',
    'Android and iOS take no other value: React Native links their archives.':
        'Android e iOS non accettano altri valori: React Native collega i loro archivi.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        'Altro in [Browser](/guide/browser/), [Node.js](/guide/node/) ed [Eseguibili](/guide/executables/).',
    '**What it touches:**': '**Cosa tocca:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        'Ogni passaggio gira in un container dell’immagine della toolchain fissata, o dove lo inviano le [Build remote](/guide/remote-builds/). `ios` e `darwin` compilano con Xcode sul Mac.',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        'Scrive la cache in `.crossbind/`, la cartella di output (`paths.output`, per impostazione predefinita `.crossbind/build`) e le cache condivise in `~/.crossbind/cache/`, che si possono eliminare quando non è in corso alcuna build; un container `DOCKER_EXEC` viene poi ricreato.',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        'Un progetto con pacchetti Conan o crate riceve `conan.lock` e `crossbind.cargo.lock` accanto alla sua configurazione.',
    'It downloads the crates, Conan packages and sources a build needs.':
        'Scarica i crate, i pacchetti Conan e i sorgenti di cui una build ha bisogno.',
};
