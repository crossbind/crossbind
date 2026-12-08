// The guide's "CLI" page (src/guide/pages/cli.js) in Italian, keyed by its English.
export default {
    CLI: 'CLI',
    'Every crossbind command and its options.': 'Ogni comando di crossbind e le sue opzioni.',
    'The `crossbind` command builds native code, builds and opens apps, and manages extensions, licenses, build containers and settings. Bundler plugins and React Native run `crossbind build` for you.':
        'Il comando `crossbind` compila il codice nativo, compila e apre le app e gestisce estensioni, licenze, container di build e impostazioni. I plugin per bundler e React Native eseguono `crossbind build` per te.',
    'Commands at a glance': 'I comandi in breve',
    Command: 'Comando',
    Does: 'Cosa fa',
    'compiles the project': 'compila il progetto',
    'builds an app, opens it on the dev server, or makes the key pair for its updates':
        'compila un’app, la apre sul server di sviluppo o crea la coppia di chiavi per i suoi aggiornamenti',
    'installs an extension and adds it to `crossbind.config.js`':
        'installa un’estensione e la aggiunge a `crossbind.config.js`',
    'lists the licenses of the native dependencies': 'elenca le licenze delle dipendenze native',
    'deletes the dependencies built from source': 'elimina le dipendenze compilate dai sorgenti',
    'manages the toolchain containers': 'gestisce i container delle toolchain',
    'starts, removes or scaffolds build runners': 'avvia, rimuove o prepara i runner di build',
    'checks this machine and the project for what a build needs':
        'controlla che questa macchina e il progetto abbiano ciò che serve a una build',
    'your crossbind cloud account': 'il tuo account crossbind cloud',
    'the machine settings in `~/.crossbind/config.json`':
        'le impostazioni della macchina in `~/.crossbind/config.json`',
    'Run it from a package script or with `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` and `--version` (`-V`) work anywhere; the other commands need a project in the current folder. `--help` after a command lists its options. Set `DEBUG=1` to see the whole error of a failure.':
        'Eseguilo da uno script del pacchetto o con `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` e `--version` (`-V`) funzionano ovunque; gli altri comandi richiedono un progetto nella cartella corrente. `--help` dopo un comando elenca le sue opzioni. Imposta `DEBUG=1` per vedere l’errore completo di un fallimento.',
    build: 'build',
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
    app: 'app',
    'Opens the app on the dev server. Editing the page reloads it; editing native code rebuilds the host and opens the app again.':
        'Apre l’app sul server di sviluppo. Modificare la pagina la ricarica; modificare il codice nativo ricompila l’host e riapre l’app.',
    'Opens an iOS app on the connected iPhone or iPad, or the one named, instead of the Simulator.':
        'Apre un’app iOS sull’iPhone o sull’iPad collegato, o su quello indicato, invece che nel Simulator.',
    'Builds the page and the host and writes the app to `dist/`.':
        'Compila la pagina e l’host e scrive l’app in `dist/`.',
    "Says which keys sign the app and where each is kept. `app key upload` makes this machine's upload key for Google Play; `app key updater` prints a new key pair for a desktop app's updates: the public key for `updater({ publicKey })`, the private key for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.":
        'Indica quali chiavi firmano l’app e dove è conservata ciascuna. `app key upload` crea la chiave di caricamento di questa macchina per Google Play; `app key updater` stampa una nuova coppia di chiavi per gli aggiornamenti di un’app desktop: la chiave pubblica per `updater({ publicKey })`, la chiave privata per `CROSSBIND_UPDATER_PRIVATE_KEY` dove viene compilata l’app.',
    "`app` runs the project's tool, with `crossbind()` in its config: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup or Rolldown, or the command `app({ build })` names in `crossbind.config.js`, as an esbuild or Bun script. `-p` is `macos`, `linux`, `windows`, `ios` or `android`; without it, crossbind takes `CROSSBIND_APP_PLATFORM`, else this machine's desktop platform. The tool's own options, such as `--port` or `--mode`, pass through to it.":
        '`app` esegue lo strumento del progetto, con `crossbind()` nella sua configurazione: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup o Rolldown, oppure il comando indicato da `app({ build })` in `crossbind.config.js`, come uno script esbuild o Bun. `-p` è `macos`, `linux`, `windows`, `ios` o `android`; senza, crossbind usa `CROSSBIND_APP_PLATFORM`, altrimenti la piattaforma desktop di questa macchina. Le opzioni proprie dello strumento, come `--port` o `--mode`, gli vengono passate.',
    "What each platform's build writes is listed in [Apps](/guide/apps/#develop). `app build -p android` signs with this machine's debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.":
        'Cosa scrive la build di ogni piattaforma è elencato in [App](/guide/apps/#develop). `app build -p android` firma con la chiave di debug di questa macchina, o con la chiave di caricamento indicata da `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` e `CROSSBIND_ANDROID_KEYSTORE_PASSWORD`, e in quel caso scrive anche `dist/<name>-android.aab`, il bundle che accetta Google Play.',
    "**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android's Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine's `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.":
        '**Cosa tocca:** le app Linux, Windows e Android si compilano nelle immagini Docker fissate, quindi richiedono `RUNNER=DOCKER_RUN` o `DOCKER_EXEC`. Le cache Gradle di Android restano in `~/.crossbind/cache/android/` e la sua chiave di debug in `~/.crossbind/android/`. Un’app Android si apre tramite l’`adb` di questa macchina, che crossbind non installa. Con `--device`, Xcode firma l’app per il suo team con un account con cui Xcode ha eseguito l’accesso, e registra il dispositivo in quel team.',
    add: 'add',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'Installa un pacchetto di estensione (un nome, `name@version` o un percorso) con il gestore di pacchetti del tuo progetto e lo aggiunge a `extensions` in `crossbind.config.js`. Una libreria arriva con i suoi pacchetti per le piattaforme che il progetto compila, o per quelle che `-p` nomina. Eseguirlo di nuovo per lo stesso pacchetto non cambia nulla. Su Windows il nome o il percorso non può contenere spazi, virgolette o altri caratteri che la shell interpreta.',
    licenses: 'licenses',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'Stampa ogni dipendenza nativa inclusa con la sua licenza SPDX, la versione nativa e l’URL del sorgente, e segna con `!` quelle copyleft. Scrive un file solo quando un’opzione lo chiede.',
    'Writes a third-party notices file in Markdown.': 'Scrive un file di avvisi di terze parti in Markdown.',
    'Writes a CycloneDX SBOM.': 'Scrive un SBOM CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`, o il percorso in `crossbind.provenance.sbom` del pacchetto',
    'Writes the list with each license text.': 'Scrive l’elenco con il testo di ogni licenza.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Termina con un codice diverso da zero quando un campo della licenza manca o non è un identificatore SPDX valido. Con `-e`, anche quando al binario manca un avviso richiesto dalla licenza di un runtime incluso.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Aggiunge ciò che il binario di quella piattaforma collega staticamente oltre al grafo dei pacchetti: copie incorporate e il runtime della toolchain.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Aggiunge il runtime di crossbind che un addon per `--platform` incorpora; senza `--platform`, quello che include il suo loader.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Aggiunge ciò che un’app porta con sé oltre ai suoi pacchetti: il runtime di crossbind, Hermes, `jsi.cpp` di JSI e webview/webview, per l’app indicata da `--platform`.',
    "Adds musl's libc, which a static musl executable links.":
        'Aggiunge la libc di musl, che un eseguibile musl statico collega.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'Con `-e node`: scrive `LICENSE`, `sbom.cdx.json` e il campo della licenza nel `package.json` di un pacchetto Node-API.',
    'clean-deps': 'clean-deps',
    '`crossbind clean-deps [names...]` deletes the dependencies `--rebuild-deps` built from source (`.crossbind/deps/`), or only the ones named. The next build uses their prebuilt archives again.':
        '`crossbind clean-deps [names...]` elimina le dipendenze che `--rebuild-deps` ha compilato dai sorgenti (`.crossbind/deps/`), o solo quelle indicate. La build successiva usa di nuovo i loro archivi precompilati.',
    docker: 'docker',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Un container per immagine della toolchain e per progetto. `[image]` è `web` (il valore predefinito), `android`, `android-app`, `linux` o `windows`.',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'crea il container di lunga durata in cui `RUNNER=DOCKER_EXEC` esegue i passaggi',
    'starts it': 'lo avvia',
    'stops it': 'lo ferma',
    'removes it': 'lo rimuove',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'esegue un programma nell’immagine web come farebbe un passaggio di build, in `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'Il valore predefinito, `RUNNER=DOCKER_RUN`, non ha bisogno di nessuno di questi: avvia un nuovo container dell’immagine fissata per ogni passaggio.',
    runner: 'runner',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'Avvia `crossbind-local-runner-<role>` nel Docker locale e stampa i comandi che indirizzano le build verso di esso.',
    'Stops and removes that container.': 'Ferma e rimuove quel container.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        'Scrive una cartella di distribuzione per `fly`, `cloudflare`, `cloudrun` o `azure` e stampa i suoi passaggi con un nuovo token. Non avvia nulla.',
    'Their options:': 'Le loro opzioni:',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'La toolchain del runner: `web`, `android`, `linux` o `windows`. Ogni comando runner la accetta.',
    '`start`: the port it listens on.': '`start`: la porta su cui resta in ascolto.',
    '8787 to 8790, by role': 'da 8787 a 8790, in base al ruolo',
    '`start`: the address it listens on.': '`start`: l’indirizzo su cui resta in ascolto.',
    '`start`: the token builds send to it.': '`start`: il token che le build gli inviano.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`, altrimenti uno nuovo',
    '`init`: the folder to write.': '`init`: la cartella da scrivere.',
    '`init` for `cloudflare` only: 1 to 4 vCPUs.': '`init` solo per `cloudflare`: da 1 a 4 vCPU.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'Come le build usano un runner: [Build remote](/guide/remote-builds/#own-runner).',
    doctor: 'doctor',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Controlla che questa macchina e il progetto della cartella corrente abbiano ciò che serve alle build di crossbind: Node; Docker, o i runner di `RUNNER=REMOTE`; su un Mac, Xcode, CMake e `@crossbind/bridge-tools`; che la configurazione e le estensioni del progetto si carichino; e per un’app, il suo strumento, `adb` e ciò che serve a ciascun installer. Un’estensione può aggiungere controlli propri: ad esempio `@crossbind/extension-conan` controlla il `conan` nel `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Ogni controllo stampa una riga: `✓` se è superato, `!` per un avviso, che ferma alcune build, o `✗` per un problema, che ferma una build, con ciò che c’è da fare. Termina con il codice di uscita 1 se c’è un problema. Non chiede nulla e non cambia nulla, quindi può girare anche in CI; fuori da un progetto controlla solo la macchina. Per gli store e le chiavi che firmano l’app, esegui `crossbind app store` e `crossbind app key`.',
    'login, logout, usage, account': 'login, logout, usage, account',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Accede a crossbind cloud: inserisci il codice stampato su crossbind.dev/device, dopo aver eseguito lì l’accesso con Apple, Google o GitHub, poi digita il numero che mostra la pagina; per questo richiede un terminale. Il token è conservato in `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Dimentica e revoca il token di questa macchina. `--all` revoca i token di tutte le macchine che hanno eseguito l’accesso all’account.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'Il tempo di build cloud di questo mese per immagine e quanto ne resta, e le compilazioni del Playground rimaste per oggi.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Elimina l’account e disconnette tutte le macchine. Senza `--yes` non elimina nulla.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Comunicano con `CLOUD_URL`: `https://api.crossbind.dev`, a meno che `~/.crossbind/config.json` o `CROSSBIND_CLOUD_URL` non ne indichi un altro. Limiti, e cosa conserva il cloud: [Build remote](/guide/remote-builds/#cloud).',
    config: 'config',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'Stampa il valore e il valore predefinito di `<key>` e di ogni chiave il cui nome lo contiene.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'Imposta una chiave in `~/.crossbind/config.json`. Una chiave sconosciuta viene rifiutata.',
    'Removes a key, so its default applies again.':
        'Rimuove una chiave, così torna a valere il suo valore predefinito.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'Stampa le impostazioni della macchina (`system`, il valore predefinito). `all` aggiunge la configurazione risolta del progetto e `project` stampa solo quella, quindi entrambi richiedono un progetto.',
    'Lists every key with its description and default.':
        'Elenca ogni chiave con la sua descrizione e il suo valore predefinito.',
    'The keys:': 'Le chiavi:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Dove girano i passaggi della toolchain: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` o `REMOTE`. Variabile d’ambiente: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'Indirizzi dei runner per `RUNNER=REMOTE`. Variabili d’ambiente: gli stessi nomi con il prefisso `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'Il crossbind cloud dei comandi dell’account e delle build cloud. Variabile d’ambiente: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.': 'Il team di sviluppo Xcode con cui firmano le build iOS.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'Un wasi-sdk locale, versione 34 o successiva, per le build WASI con `RUNNER=LOCAL`. Variabile d’ambiente: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Un prefisso di registro da cui scaricare le immagini fissate; il digest della versione resta lo stesso. Variabile d’ambiente: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Un’immagine da usare al posto di quella fissata. Senza il digest della versione, le build non sono più riproducibili. Variabile d’ambiente: `CROSSBIND_IMAGE_WEB` e simili.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'I token dei runner non sono chiavi: `CROSSBIND_TOKEN` e `CROSSBIND_TOKEN_<IMAGE>` vengono solo dall’ambiente.',
    'npm create crossbind': 'npm create crossbind',
    'A separate package, `create-crossbind`, scaffolds a project from a template. It asks for a name, a folder and a template, and arguments answer in order: `<dir> <group> <framework|variant> [<variant>]`. The groups are Web, Mobile, Desktop, Backend, Cloud, Native, Library and Extension; `-- --help` lists every template. It writes the folder and prints the next steps; it installs nothing.':
        'Un pacchetto separato, `create-crossbind`, crea un progetto da un template. Chiede un nome, una cartella e un template, e gli argomenti rispondono nell’ordine: `<dir> <group> <framework|variant> [<variant>]`. I gruppi sono Web, Mobile, Desktop, Backend, Cloud, Native, Library ed Extension; `-- --help` elenca tutti i template. Scrive la cartella e stampa i passaggi successivi; non installa nulla.',
};
