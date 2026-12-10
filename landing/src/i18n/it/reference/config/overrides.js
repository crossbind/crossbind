// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Italian, keyed by its English.
export default {
    '33': '33',
    'Override points': 'Punti di sostituzione',
    'The sixteen places a build can be changed, from the least invasive to the most, and the defaults they change.':
        'I sedici punti in cui si può cambiare una build, dal meno invasivo al più invasivo, e i valori predefiniti che cambiano.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. These are the sixteen places to change one, in five layers from the least invasive to the most; start with the least invasive one that does the job.':
        'crossbind sceglie un valore predefinito per ogni flag di build, variabile d’ambiente, percorso e toolchain. Questi sono i sedici punti in cui cambiarne uno, in cinque livelli dal meno invasivo al più invasivo; inizia dal meno invasivo che fa al caso tuo.',
    'Layer 1: Target filter (narrow the build matrix)':
        'Livello 1: filtro dei target (restringe la matrice delle build)',
    '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}':
        '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}',
    'Restrict which built-in targets build. It changes no default; it skips the targets you do not need.':
        'Limita quali target integrati vengono compilati. Non cambia alcun valore predefinito; salta i target che non ti servono.',
    "When to reach for this **first**: shipping faster (don't build iOS for an internal Node tool), or constraining a per-package build (a wasm-only package has no reason to define ios/android variants).":
        'Quando usarlo **per primo**: per distribuire più in fretta (non compilare iOS per uno strumento Node interno), o per limitare la build di un pacchetto (un pacchetto solo wasm non ha motivo di definire varianti ios/android).',
    'Layer 2: Per-target declarative overrides': 'Livello 2: sostituzioni dichiarative per target',
    '2. targetSpecs[].specs.cmake.compileOptions': '2. targetSpecs[].specs.cmake.compileOptions',
    "Add compiler flags to the sources crossbind compiles with its own CMakeLists (your native sources and the generated bindings) for matching targets. Entries from dependencies are added too. CMake configure flags (`-D…`) for an upstream library belong in its recipe's `getBuildParams` (#11); an array under `specs.cmake` is rejected.":
        'Aggiunge flag del compilatore ai sorgenti che crossbind compila con le proprie CMakeLists (i tuoi sorgenti nativi e i binding generati) per i target corrispondenti. Vengono aggiunte anche le voci delle dipendenze. I flag di configurazione CMake (`-D…`) per una libreria upstream vanno nel `getBuildParams` della sua ricetta (#11); un array sotto `specs.cmake` viene rifiutato.',
    '3. targetSpecs[].specs.binary.emccFlags': '3. targetSpecs[].specs.binary.emccFlags',
    'Append `-s` / `-O` flags to emcc command. Wasm only.': 'Aggiunge flag `-s` / `-O` al comando emcc. Solo wasm.',
    '4. targetSpecs[].specs.env': '4. targetSpecs[].specs.env',
    'Environment variables of the running module. A value can be a pure function of `(state, target)`, which crossbind calls wherever it reads the env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), and `_CROSSBIND_DATA_PATH_` in a value becomes the runtime data folder. `crossbind.config.js` has no top-level `env`.':
        'Variabili d’ambiente del modulo in esecuzione. Un valore può essere una funzione pura di `(state, target)`, che crossbind chiama ovunque legga l’env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), e `_CROSSBIND_DATA_PATH_` in un valore diventa la cartella dei dati in fase di esecuzione. `crossbind.config.js` non ha un `env` di primo livello.',
    '5. targetSpecs[].specs.data': '5. targetSpecs[].specs.data',
    'Bundle data files into the `.data` preload.': 'Include file di dati nel precaricamento `.data`.',
    '6. targetSpecs[].specs.ignoreLibName': '6. targetSpecs[].specs.ignoreLibName',
    'Suppress specific `.a` names from the link line. Use when an upstream lib clashes with another transitive dep.':
        'Toglie specifici nomi `.a` dalla riga di collegamento. Usalo quando una lib upstream entra in conflitto con un’altra dipendenza transitiva.',
    'Layer 3: crossbind.config.js global': 'Livello 3: impostazioni globali di crossbind.config.js',
    '7. functions.isEnabled: (target) => boolean': '7. functions.isEnabled: (target) => boolean',
    'Override the default "is this target buildable?" check (default: returns true if the target\'s output binary already exists). Useful for skipping heavy targets in CI subsets.':
        'Sostituisce il controllo predefinito «questo target si può compilare?» (predefinito: restituisce true se il binario di output del target esiste già). Utile per saltare target pesanti in sottoinsiemi della CI.',
    '8. extensions: [...], without and overrides': '8. extensions: [...], without e overrides',
    "`extensions` lists what the project builds with: libraries, package sources, languages and an app's extensions, each called with its options, as `gdal({ features: ['jpeg2000'] })` ([The graph](/reference/extension-api/libraries/#the-graph)). A library's platform packages link in the order their `package.json` files give (pnpm topological per ADR-0002), and a library of the graph whose `target.runtime` is `'mt'` auto-promotes you to `mt`.":
        "`extensions` elenca ciò con cui il progetto compila: librerie, sorgenti di pacchetti, linguaggi e le estensioni di un’app, ciascuna chiamata con le sue opzioni, come `gdal({ features: ['jpeg2000'] })` ([Il grafo](/reference/extension-api/libraries/#the-graph)). I pacchetti di piattaforma di una libreria si collegano nell’ordine indicato dai loro file `package.json` (ordine topologico di pnpm secondo l’ADR-0002), e una libreria del grafo il cui `target.runtime` è `'mt'` ti porta automaticamente a `mt`.",
    "`without: ['lerc']` leaves out a library or an extension the graph would bring, and `overrides: { proj: { getBuildParams } }` rebuilds a library from source with other flags ([Customizing a build](/guide/customizing-a-build/)). Both are read in the project being built alone.":
        "`without: ['lerc']` esclude una libreria o un’estensione che il grafo porterebbe, e `overrides: { proj: { getBuildParams } }` ricompila una libreria dai sorgenti con altri flag ([Personalizzare una build](/guide/customizing-a-build/)). Entrambi vengono letti solo nel progetto in fase di build.",
    '9. paths.cmake': '9. paths.cmake',
    "Point at a custom `CMakeLists.txt` instead of the project default. Rarely needed: crossbind's bundled CMakeLists works for almost every project.":
        'Punta a un `CMakeLists.txt` personalizzato invece di quello predefinito del progetto. Raramente necessario: le CMakeLists incluse in crossbind funzionano per quasi ogni progetto.',
    'Layer 4: crossbind.build.js hooks (package authors only)':
        'Livello 4: hook di crossbind.build.js (solo per chi crea pacchetti)',
    "These are for the authors of the library families in `extensions/`, wrapping an upstream library. Consumer apps don't write `crossbind.build.js`.":
        'Sono per gli autori delle famiglie di librerie in `extensions/`, che incapsulano una libreria upstream. Le app che le usano non scrivono `crossbind.build.js`.',
    '10. getURL: (version) => string': '10. getURL: (version) => string',
    'Source acquisition: the CLI downloads the tarball at this URL and extracts it.':
        'Acquisizione del sorgente: la CLI scarica il tarball a questo URL e lo estrae.',
    '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]':
        '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]',
    "Returns flags appended to `cmake configure` (or `configureProgram`, default `./configure`, if `buildType: 'configure'`). Receives the current `target`, this target's dependency paths (`depPaths.<libName>.header`, `.lib`), the library extension (`'so'` on Android, `'a'` elsewhere) and the target's build directory.":
        "Restituisce i flag aggiunti a `cmake configure` (o a `configureProgram`, `./configure` per impostazione predefinita, se `buildType: 'configure'`). Riceve il `target` corrente, i percorsi delle dipendenze di questo target (`depPaths.<libName>.header`, `.lib`), l’estensione della libreria (`'so'` su Android, `'a'` altrove) e la cartella di build del target.",
    '12. getExtraLibs: (target) => string[]': '12. getExtraLibs: (target) => string[]',
    'Returns extra libs to add to the link line beyond what `dependencies` already wires up.':
        'Restituisce lib aggiuntive da aggiungere alla riga di collegamento oltre a ciò che `dependencies` collega già.',
    '13. env: ((target) => string[]) | string[]': '13. env: ((target) => string[]) | string[]',
    'Build-time env vars (CFLAGS, CXXFLAGS, LDFLAGS as string literals). Different from `targetSpecs[].specs.env` (#4), which is runtime.':
        'Variabili d’ambiente in fase di build (CFLAGS, CXXFLAGS, LDFLAGS come stringhe letterali). Diverse da `targetSpecs[].specs.env` (#4), che vale in fase di esecuzione.',
    '14. replaceList: [{regex, replacement, paths}] or sourceReplaceList: (target, depPaths) => Array<...>':
        '14. replaceList: [{regex, replacement, paths}] o sourceReplaceList: (target, depPaths) => Array<...>',
    "Patch upstream source via regex. Use when the upstream lib has CPU intrinsics, raw pointers, or platform-specific assembly that doesn't compile for your target.":
        'Applica patch al sorgente upstream tramite regex. Usalo quando la lib upstream ha intrinseci della CPU, puntatori non elaborati o assembly specifico della piattaforma che non si compila per il tuo target.',
    'Real example: gdal-wasm uses this to gate CPU intrinsics; curl-wasm uses it to swap socket calls for `emscripten_fetch`.':
        'Esempio reale: gdal-wasm lo usa per disattivare gli intrinseci della CPU; curl-wasm lo usa per sostituire le chiamate ai socket con `emscripten_fetch`.',
    "`replaceList` patches the extracted source once, for every target. `sourceReplaceList` runs per target in a `configure` build, on the target's copy of the source.":
        '`replaceList` applica una patch al sorgente estratto una volta, per ogni target. `sourceReplaceList` viene eseguito per ogni target in una build `configure`, sulla copia del sorgente del target.',
    "An upstream fix the pinned release lacks goes in `patches` instead, as the unified diff upstream published: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. It is applied with `git apply` before `replaceList`, and a patch that does not apply stops the build ([crossbind.build.js](/reference/config/crossbind-build/)).":
        "Una correzione upstream che manca nella release fissata va invece in `patches`, come il diff unificato pubblicato upstream: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. Viene applicata con `git apply` prima di `replaceList`, e una patch che non si applica ferma la build ([crossbind.build.js](/reference/config/crossbind-build/)).",
    '15. beforeRun: (cmakeDir) => Array<{program, parameters}>':
        '15. beforeRun: (cmakeDir) => Array<{program, parameters}>',
    'Run shell commands before cmake configure (e.g. `autoreconf -fi` for autotools projects).':
        'Esegue comandi della shell prima di cmake configure (per esempio `autoreconf -fi` per i progetti autotools).',
    "16. copyToSource / copyToDist: { 'src': ['dest', ...] }":
        "16. copyToSource / copyToDist: { 'src': ['dest', ...] }",
    "`copyToSource` injects files into the build dir before configure (gdal's empty.cpp linker hint). `copyToDist` ships extra files alongside artifacts (openssl's cacert.pem).":
        '`copyToSource` inserisce file nella cartella di build prima della configurazione (il suggerimento per il linker empty.cpp di gdal). `copyToDist` distribuisce file aggiuntivi accanto agli artefatti (cacert.pem di openssl).',
    'Layer 5: System (machine-wide)': 'Livello 5: sistema (per l’intera macchina)',
    '~/.crossbind/config.json: host-wide keys': '~/.crossbind/config.json: chiavi valide per tutta la macchina',
    'Required for iOS device builds (not the simulator).':
        'Necessario per le build per dispositivi iOS (non per il simulatore).',
    "This machine's upload key, which signs an Android app's release and its bundle; `crossbind app key upload` sets it ([The upload key](/guide/google-play/#upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.":
        'La chiave di caricamento di questa macchina, che firma la release di un’app Android e il suo bundle; la imposta `crossbind app key upload` ([La chiave di caricamento](/guide/google-play/#upload-key)). Variabile d’ambiente: `CROSSBIND_ANDROID_KEYSTORE`.',
    "The upload key's alias in `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'L’alias della chiave di caricamento in `ANDROID_KEYSTORE`. Variabile d’ambiente: `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The `.p8` file of an App Store Connect API key, with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go in place of Xcode's account and Apple notarizes a macOS app ([Signing a macOS app](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` keeps its full path and refuses the key's own text. Env: `CROSSBIND_APPLE_API_KEY`.":
        'Il file `.p8` di una chiave API di App Store Connect, con cui `crossbind app store --send` e `crossbind app release` raggiungono App Store Connect, i caricamenti arrivano al posto dell’account di Xcode e Apple notarizza un’app macOS ([Firmare un’app macOS](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` ne conserva il percorso completo e rifiuta il testo della chiave stessa. Variabile d’ambiente: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.":
        'L’ID della chiave, che rivela il nome del file quando è `AuthKey_<key id>.p8`. Variabile d’ambiente: `CROSSBIND_APPLE_API_KEY_ID`.',
    "The key's issuer ID, which App Store Connect shows above its keys. Env: `CROSSBIND_APPLE_API_ISSUER`.":
        'L’ID emittente della chiave, che App Store Connect mostra sopra le sue chiavi. Variabile d’ambiente: `CROSSBIND_APPLE_API_ISSUER`.',
    "Where toolchain steps run. `'DOCKER_EXEC'` reuses a long-lived container that you create yourself. crossbind never creates one; when it is missing or wrong, it prints the exact `docker run` command, name and both mounts. `'LOCAL'` skips Docker and needs every toolchain installed. `'REMOTE'` sends each image's steps to that image's runner, without waiting on the lock below, and stops a step whose image has no address ([Remote builds](/guide/remote-builds/)). On a Mac, `@crossbind/bridge-tools` makes every bridge but Android's under any runner, so a macOS or iOS build, which Xcode compiles, runs on the Mac alone. Under either Docker runner, builds running at the same time compile one at a time, as their containers share the memory of Docker's VM; a waiting build says so and names `~/.crossbind/docker-compile.lock`. Env: `CROSSBIND_RUNNER`.":
        "Dove vengono eseguiti i passaggi della toolchain. `'DOCKER_EXEC'` riutilizza un container di lunga durata che crei tu. crossbind non ne crea mai uno; quando manca o è sbagliato, stampa il comando `docker run` esatto, il nome ed entrambi i mount. `'LOCAL'` salta Docker e richiede che ogni toolchain sia installata. `'REMOTE'` invia i passaggi di ogni immagine al runner di quell’immagine, senza attendere il lock qui sotto, e ferma un passaggio la cui immagine non ha un indirizzo ([Build remote](/guide/remote-builds/)). Su un Mac, `@crossbind/bridge-tools` crea ogni bridge tranne quello di Android con qualsiasi runner, quindi una build macOS o iOS, che compila Xcode, gira solo sul Mac. Con entrambi i runner Docker, le build eseguite contemporaneamente compilano una alla volta, perché i loro container condividono la memoria della VM di Docker; una build in attesa lo segnala e indica `~/.crossbind/docker-compile.lock`. Variabile d’ambiente: `CROSSBIND_RUNNER`.",
    "Under `RUNNER=REMOTE`, the address of that image's runner. Its token comes only from `CROSSBIND_TOKEN_<IMAGE>` in the environment. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.":
        'Con `RUNNER=REMOTE`, l’indirizzo del runner di quell’immagine. Il suo token viene solo da `CROSSBIND_TOKEN_<IMAGE>` nell’ambiente. Variabile d’ambiente: `CROSSBIND_REMOTE_URL_<IMAGE>`.',
    'Under `RUNNER=REMOTE`, the runner of every image without an address of its own; its token comes from `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.':
        'Con `RUNNER=REMOTE`, il runner di ogni immagine senza un proprio indirizzo; il suo token viene da `CROSSBIND_TOKEN`. Variabile d’ambiente: `CROSSBIND_REMOTE_URL`.',
    'A registry prefix to pull the build images from, such as `registry.example.dev/crossbind`. crossbind appends the release digest, so builds stay reproducible. Env: `CROSSBIND_REGISTRY_MIRROR`.':
        'Un prefisso di registro da cui scaricare le immagini di build, come `registry.example.dev/crossbind`. crossbind aggiunge il digest della release, quindi le build restano riproducibili. Variabile d’ambiente: `CROSSBIND_REGISTRY_MIRROR`.',
    'The image for wasm and wasi builds instead of the pinned one. A reference without the release digest loses the reproducibility guarantee. Env: `CROSSBIND_IMAGE_WEB`.':
        'L’immagine per le build wasm e wasi al posto di quella fissata. Un riferimento senza il digest della release perde la garanzia di riproducibilità. Variabile d’ambiente: `CROSSBIND_IMAGE_WEB`.',
    'The same, for android builds. Env: `CROSSBIND_IMAGE_ANDROID`.':
        'Lo stesso, per le build android. Variabile d’ambiente: `CROSSBIND_IMAGE_ANDROID`.',
    'The same, for Android apps, which build and package in the android-app image. Env: `CROSSBIND_IMAGE_ANDROID_APP`.':
        'Lo stesso, per le app Android, che si compilano e si impacchettano nell’immagine android-app. Variabile d’ambiente: `CROSSBIND_IMAGE_ANDROID_APP`.',
    "Environment only. An image of this machine's Docker that builds of that image mount as Rust's tool image, to test one. It loses the reproducibility guarantee. Mounting an image takes Docker Engine 28 or later.":
        'Solo nell’ambiente. Un’immagine del Docker di questa macchina che le build di quell’immagine montano come immagine dello strumento Rust, per provarne una. Perde la garanzia di riproducibilità. Montare un’immagine richiede Docker Engine 28 o successivo.',
    "These apply to every crossbind project on the machine. Use them sparingly: they don't travel with the project.":
        'Valgono per ogni progetto crossbind sulla macchina. Usale con parsimonia: non viaggiano con il progetto.',
    "`~/.crossbind/` keeps the rest of what crossbind has on the machine: the crossbind cloud sign-in (`credentials.json`), the Android upload key (`keys/`), Android's debug key (`android/`) and, on Windows, extensions' secrets (`secrets/`). What crossbind downloads or builds again (crates, Conan packages, Hermes, Gradle's caches) is in `~/.crossbind/cache/`, which can be deleted whenever no build runs. Earlier releases kept the settings in `~/.crossbind.json` and their caches in `~/.crossbind/` itself; the first run after upgrading from one moves the settings to `~/.crossbind/config.json` and deletes those caches, which builds then download again into `cache/`. A `RUNNER=DOCKER_EXEC` container mounts parts of `cache/`: make it again after the upgrade, and after deleting `cache/`.":
        '`~/.crossbind/` conserva il resto di ciò che crossbind ha sulla macchina: l’accesso a crossbind cloud (`credentials.json`), la chiave di caricamento Android (`keys/`), la chiave di debug di Android (`android/`) e, su Windows, i secret delle estensioni (`secrets/`). Ciò che crossbind scarica o ricompila (crate, pacchetti Conan, Hermes, le cache di Gradle) si trova in `~/.crossbind/cache/`, che si può eliminare quando nessuna build è in esecuzione. Le release precedenti tenevano le impostazioni in `~/.crossbind.json` e le loro cache in `~/.crossbind/` stessa; la prima esecuzione dopo l’aggiornamento da una di esse sposta le impostazioni in `~/.crossbind/config.json` ed elimina quelle cache, che le build poi scaricano di nuovo in `cache/`. Un container `RUNNER=DOCKER_EXEC` monta parti di `cache/`: ricrealo dopo l’aggiornamento, e dopo aver eliminato `cache/`.',
    '`CROSSBIND_SCCACHE=1`, set in the environment only, sends every C, C++, Objective-C and Objective-C++ compile through [sccache](https://github.com/mozilla/sccache), which its own `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` and the `AWS_*` keys.':
        '`CROSSBIND_SCCACHE=1`, impostata solo nell’ambiente, fa passare ogni compilazione C, C++, Objective-C e Objective-C++ attraverso [sccache](https://github.com/mozilla/sccache), che le sue variabili `SCCACHE_*` indirizzano a una cache: una cartella per impostazione predefinita, oppure S3 e R2 con `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` e le chiavi `AWS_*`.',
    "A wasm build compiles without it: sccache can cache none of emscripten's compiles.":
        'Una build wasm compila senza di essa: sccache non può mettere in cache nessuna delle compilazioni di emscripten.',
    "crossbind appends the target's platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes into every key, as the Windows image's compilers take their target from their own names.":
        'crossbind aggiunge la piattaforma e l’architettura del target a `SCCACHE_C_CUSTOM_CACHE_BUSTER`, che sccache include nell’hash di ogni chiave, perché i compilatori dell’immagine Windows prendono il loro target dal proprio nome.',
    "A Mac needs sccache on the `PATH` (`brew install sccache`). Docker builds run the image's own, from image family 1.0.21, and get the settings by name, so no key sits on the command line; `SCCACHE_DIR` is mounted, and under `DOCKER_EXEC` it must be inside the project.":
        'Un Mac richiede sccache nel `PATH` (`brew install sccache`). Le build Docker eseguono quello dell’immagine, dalla famiglia di immagini 1.0.21, e ricevono le impostazioni per nome, così nessuna chiave compare sulla riga di comando; `SCCACHE_DIR` viene montata, e con `DOCKER_EXEC` deve trovarsi dentro il progetto.',
    "`RUNNER=REMOTE` refuses it, as the runner would need your cache's keys.":
        '`RUNNER=REMOTE` la rifiuta, perché il runner avrebbe bisogno delle chiavi della tua cache.',
    'Defaults reference': 'Riferimento dei valori predefiniti',
    'Emscripten flags (always-on, set by buildWasm.js)':
        'Flag di Emscripten (sempre attivi, impostati da buildWasm.js)',
    '🔒 leave it, ✅ safe to override, ⚠️ change it only for the reason given.':
        '🔒 lascialo, ✅ si può sostituire senza rischi, ⚠️ cambialo solo per il motivo indicato.',
    '🔒 **`-O3`**, release: maximum optimization. Leave it unless you are debugging a codegen issue.':
        '🔒 **`-O3`**, release: ottimizzazione massima. Lascialo a meno che tu non stia facendo il debug di un problema di generazione del codice.',
    '✅ **`-O0`**, debug: no optimization.': '✅ **`-O0`**, debug: nessuna ottimizzazione.',
    '🔒 **`-msimd128`**, wasm: the SIMD128 instruction set.': '🔒 **`-msimd128`**, wasm: il set di istruzioni SIMD128.',
    '🔒 **`-sMEMORY64=1`**, wasm64 only: 64-bit memory, set by `target.arch`, not by a flag.':
        '🔒 **`-sMEMORY64=1`**, solo wasm64: memoria a 64 bit, impostata da `target.arch`, non da un flag.',
    "✅ **`-sSTACK_SIZE=1MB`** (and `-sSTACK_OVERFLOW_CHECK=1` in debug), when the link includes Rust: the stack for Rust code; a C++ build keeps Emscripten's 64KB. A size in the config wins (see `STACK_SIZE` below).":
        '✅ **`-sSTACK_SIZE=1MB`** (e `-sSTACK_OVERFLOW_CHECK=1` in debug), quando il collegamento include Rust: lo stack per il codice Rust; una build C++ mantiene i 64KB di Emscripten. Una dimensione nella configurazione ha la precedenza (vedi `STACK_SIZE` qui sotto).',
    '✅ **`-pthread`** and **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt only: a thread pool of at most 2 workers, 1 where `hardwareConcurrency` is unavailable. `PTHREAD_POOL_SIZE` is tunable (see below).':
        '✅ **`-pthread`** e **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, solo mt: un pool di thread di al massimo 2 worker, 1 dove `hardwareConcurrency` non è disponibile. `PTHREAD_POOL_SIZE` è regolabile (vedi sotto).',
    '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt only: abort when more pthreads are asked for than the pool holds; no growth. Lower it to `1` (warn and grow) or `0` (grow silently) only if your code starts threads without bound.':
        '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, solo mt: interrompe quando vengono richiesti più pthread di quanti ne contenga il pool; nessuna crescita. Abbassalo a `1` (avvisa e cresce) o `0` (cresce senza avvisi) solo se il tuo codice avvia thread senza limite.',
    '🔒 **`-lembind`**, always: the embind binding library. Required.':
        '🔒 **`-lembind`**, sempre: la libreria di binding embind. Obbligatorio.',
    '✅ **`-Wl,--whole-archive`**, the Bridge archive only: keeps embind registrations (static initializers) alive. `export.wholeArchive: true` on the app restores the old all-archives layout; a library can declare the same in its own config.':
        '✅ **`-Wl,--whole-archive`**, solo l’archivio Bridge: mantiene in vita le registrazioni embind (inizializzatori statici). `export.wholeArchive: true` nell’app ripristina la vecchia disposizione con tutti gli archivi; una libreria può dichiarare lo stesso nella propria configurazione.',
    '🔒 **`-fwasm-exceptions`**, always: C++ exceptions through Wasm EH. Required for `throw` to work.':
        '🔒 **`-fwasm-exceptions`**, sempre: eccezioni C++ tramite Wasm EH. Obbligatorio perché `throw` funzioni.',
    '🔒 **`-sWASM=1`**, always: wasm output, not asm.js.': '🔒 **`-sWASM=1`**, sempre: output wasm, non asm.js.',
    "🔒 **`-sMODULARIZE=1`**, always: the ES module wrapper crossbind's bundling depends on.":
        '🔒 **`-sMODULARIZE=1`**, sempre: il wrapper di modulo ES da cui dipende il bundling di crossbind.',
    '🔒 **`-sDYNAMIC_EXECUTION=0`**, always: no `eval` or `new Function`. Required under a strict Content Security Policy.':
        '🔒 **`-sDYNAMIC_EXECUTION=0`**, sempre: niente `eval` né `new Function`. Obbligatorio con una Content Security Policy rigorosa.',
    '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, always: the function table size. Raise it on "Cannot enlarge function table".':
        '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, sempre: la dimensione della tabella delle funzioni. Aumentalo in caso di «Cannot enlarge function table».',
    '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, always: the heap grows at run time. Do not disable it.':
        '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, sempre: l’heap cresce in fase di esecuzione. Non disattivarlo.',
    "🔒 **`-sFORCE_FILESYSTEM=1`**, always: always includes the filesystem, which crossbind's fs adapters depend on.":
        '🔒 **`-sFORCE_FILESYSTEM=1`**, sempre: include sempre il file system, da cui dipendono gli adattatori fs di crossbind.',
    '🔒 **`-sWASMFS`**, browser and node: the new filesystem backend, which OPFS depends on.':
        '🔒 **`-sWASMFS`**, browser e node: il nuovo backend del file system, da cui dipende OPFS.',
    "🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` and `fdatasync` on a host file succeed instead of trapping in WasmFS's Node backend.":
        '🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` e `fdatasync` su un file dell’host riescono invece di generare una trap nel backend Node di WasmFS.',
    "🔒 **`-sEXPORT_NAME=Module2`**, always: the JavaScript namespace crossbind's bundling depends on.":
        '🔒 **`-sEXPORT_NAME=Module2`**, sempre: il namespace JavaScript da cui dipende il bundling di crossbind.',
    'Emscripten 6.0.13 enables WebAssembly BigInt integration for every supported engine. Crossbind therefore relies on that toolchain default instead of passing the deprecated `WASM_BIGINT` setting; `i64` values still cross the JavaScript boundary as `bigint`.':
        'Emscripten 6.0.13 attiva l’integrazione BigInt di WebAssembly per ogni motore supportato. crossbind si affida quindi a quel valore predefinito della toolchain invece di passare l’impostazione deprecata `WASM_BIGINT`; i valori `i64` attraversano comunque il confine con JavaScript come `bigint`.',
    'Per-runtimeEnv flags': 'Flag per runtimeEnv',
    runtimeEnv: 'runtimeEnv',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    'CMake flags (set by getCmakeParameters.js)': 'Flag di CMake (impostati da getCmakeParameters.js)',
    '🔒 **`-DPROJECT_NAME`**: `general.name`; internal.': '🔒 **`-DPROJECT_NAME`**: `general.name`; interno.',
    '🔒 **`-DPROJECT_TARGET_*`**: the platform, arch, runtime and buildType, for routing.':
        '🔒 **`-DPROJECT_TARGET_*`**: la piattaforma, l’arch, il runtime e il buildType, per l’instradamento.',
    '🔒 **`-DBUILD_TYPE=STATIC`**, wasm and ios: static libraries, which emcc and iOS frameworks require.':
        '🔒 **`-DBUILD_TYPE=STATIC`**, wasm e ios: librerie statiche, richieste da emcc e dai framework iOS.',
    "🔒 **`-DBUILD_TYPE=SHARED`**, android: shared libraries, which Android's dynamic loading requires.":
        '🔒 **`-DBUILD_TYPE=SHARED`**, android: librerie condivise, richieste dal caricamento dinamico di Android.',
    '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm and ios: the inverse of the above.':
        '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm e ios: l’inverso del precedente.',
    '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per platform: the toolchain pin.':
        '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per piattaforma: la toolchain fissata.',
    '🔒 **`-DANDROID_PLATFORM=android-33`**, android: the NDK API level, fixed (see Android API level below).':
        '🔒 **`-DANDROID_PLATFORM=android-33`**, android: il livello API dell’NDK, fisso (vedi il livello API Android qui sotto).',
    '🔒 **`-DANDROID_STL=c++_shared`**, android: one C++ runtime. Every library of an app links the one `libc++_shared.so` it ships, as Android compares `type_info` by address.':
        '🔒 **`-DANDROID_STL=c++_shared`**, android: un unico runtime C++. Ogni libreria di un’app collega l’unica `libc++_shared.so` che l’app distribuisce, perché Android confronta `type_info` per indirizzo.',
    '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: the iOS minimum, fixed (see iOS deployment target below).':
        '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: il minimo di iOS, fisso (vedi il target di distribuzione iOS qui sotto).',
    'System defaults': 'Valori predefiniti del sistema',
    Variable: 'Variabile',
    Source: 'Codice sorgente',
    'Android NDK': 'Android NDK',
    'Docker image pin': 'Immagine Docker fissata',
    'Android API': 'API Android',
    'CMake flag': 'Flag di CMake',
    'iOS deployment': 'Distribuzione iOS',
    '15.1': '15.1',
    Bitcode: 'Bitcode',
    'embedded (release) / marker (debug)': 'incorporato (release) / marker (debug)',
    'iOS only': 'Solo iOS',
    'Emscripten cache': 'Cache di Emscripten',
    '`/emsdk/upstream/emscripten/cache` in the web image': '`/emsdk/upstream/emscripten/cache` nell’immagine web',
    'WASI flags (`-p wasi`)': 'Flag WASI (`-p wasi`)',
    "Compile (C and C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` for C++). The explicit `--target` matters: the sdk's clang still defaults to wasip1. The `-mexception-handling` target feature is what unlocks wasi-libc's `setjmp.h`; engines only run the standard EH format, hence the legacy toggle.":
        'Compilazione (C e C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` per il C++). Il `--target` esplicito è importante: il clang dell’sdk usa ancora wasip1 per impostazione predefinita. La feature del target `-mexception-handling` è ciò che sblocca `setjmp.h` di wasi-libc; i motori eseguono solo il formato EH standard, da cui l’opzione legacy.',
    'Link (after every archive, as order matters): `-lunwind -lsetjmp -lwasi-emulated-*`, plus `assets/wasi-runtime/stubs.c` (clean-failing `dlopen` family, no-op `pthread_atfork`).':
        'Collegamento (dopo ogni archivio, perché l’ordine conta): `-lunwind -lsetjmp -lwasi-emulated-*`, più `assets/wasi-runtime/stubs.c` (la famiglia `dlopen` che fallisce in modo pulito, `pthread_atfork` che non fa nulla).',
    "`-Wl,--wrap=lseek` routes `SEEK_END` through `fstat` and an absolute `SEEK_SET`. This keeps subsequent writes at the returned position with wasi-sdk 34's p3 libc, including negative end-relative offsets.":
        '`-Wl,--wrap=lseek` fa passare `SEEK_END` attraverso `fstat` e un `SEEK_SET` assoluto. Così le scritture successive restano alla posizione restituita con la libc p3 di wasi-sdk 34, compresi gli offset negativi relativi alla fine.',
    'Extra flags per target: `targetSpecs[].specs.binary.wasiFlags`.':
        'Flag aggiuntivi per target: `targetSpecs[].specs.binary.wasiFlags`.',
};
