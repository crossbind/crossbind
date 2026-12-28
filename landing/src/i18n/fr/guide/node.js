// The guide's "Node.js" page (src/guide/pages/node.js) in French, keyed by its English.
export default {
    "Bun and Deno":
        "Bun et Deno",
    "After building the addon, preload the generated hooks to import headers and Rust modules. This example uses an Apple silicon Mac. Give Deno FFI access only to the `.node` file for your machine.":
        "Après la compilation du module natif, préchargez les hooks générés pour importer les en-têtes et les modules Rust. Cet exemple utilise un Mac avec puce Apple. Limitez l’accès FFI de Deno au fichier `.node` de votre machine.",
    'With an existing addon, use `prebuilt` for [Lambda](/reference/config/crossbind-config/#lambda) or [Vercel](/reference/config/crossbind-config/#vercel). Existing imports from `@crossbind/extension-node-addon/functions` still work.':
        'Si vous disposez déjà d’un module natif, utilisez `prebuilt` pour [Lambda](/reference/config/crossbind-config/#lambda) ou [Vercel](/reference/config/crossbind-config/#vercel). Les imports depuis `@crossbind/extension-node-addon/functions` continuent de fonctionner.',
    "Run `crossbind doctor` to check the handler and its imports. Lambda also needs `zip` on `PATH`.":
        "Exécutez `crossbind doctor` pour vérifier le gestionnaire et ses imports. Lambda exige aussi que `zip` soit dans le `PATH`.",
    'Lambda and Vercel functions':
        'Fonctions Lambda et Vercel',
    'Build a Node.js 24 function for Linux with glibc. For each architecture, `crossbind build -b release` writes a Lambda ZIP and a Vercel directory. Choose the files for the CPU that runs the function.':
        'Compilez une fonction Node.js 24 pour Linux avec glibc. Pour chaque architecture, `crossbind build -b release` crée une archive ZIP pour Lambda et un dossier pour Vercel. Choisissez les fichiers qui correspondent au processeur sur lequel la fonction s’exécutera.',
    'Export `handler` from `index.mjs` for Lambda and a default HTTP handler from `serve.mjs` for Vercel. Import local headers and Rust files as usual. Check [which dependencies the build can bundle](/reference/config/crossbind-config/#function-dependencies).':
        'Pour Lambda, exportez `handler` depuis `index.mjs`. Pour Vercel, définissez un gestionnaire HTTP comme export par défaut de `serve.mjs`. Importez les fichiers d’en-tête locaux et les fichiers Rust comme d’habitude. Vérifiez [quelles dépendances le build peut regrouper](/reference/config/crossbind-config/#function-dependencies).',
    'For a package that loads files at runtime, declare it as a dependency and list each required file relative to its installed directory. The build includes its `package.json` and replaces `{arch}` with `arm64` or `x64`. Supply a Linux glibc Node-API binary for each CPU. `import(name)` in the handler accepts only listed package names.':
        'Si un paquet charge des fichiers à l’exécution, déclarez-le comme dépendance et indiquez le chemin de chaque fichier requis par rapport au répertoire d’installation du paquet. Le build inclut le fichier `package.json` du paquet et remplace `{arch}` par `arm64` ou `x64`. Pour chaque processeur, fournissez un binaire Node-API compilé pour Linux avec glibc. Dans le gestionnaire, `import(name)` n’accepte que les noms de paquets figurant dans la liste.',
    'The build creates the files locally. It does not deploy them.':
        'Le build crée les fichiers localement. Il ne les déploie pas.',
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Exécutez du C++ dans Node.js en WebAssembly ou en addon Node-API natif, et importez directement des fichiers d’en-tête.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js exécute votre C++ de deux façons\u00a0: en WebAssembly, un seul fichier `.wasm` pour tous les systèmes d’exploitation, ou en addon Node-API, du code natif compilé pour chaque plateforme. Les deux respectent le contrat de `initNative()`, si bien que le même code d’app fonctionne avec l’un comme avec l’autre.',
    'Which one': 'Lequel choisir',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Addon Node-API',
    'one `.wasm` and a loader, for every OS and CPU':
        'un fichier `.wasm` et un loader, pour tout OS et tout processeur',
    'a `.node` file per platform, and a loader that picks one':
        'un fichier `.node` par plateforme, et un loader qui choisit le bon',
    'Built on': 'Compilé sur',
    'any machine with Docker': 'toute machine avec Docker',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'addons Linux et Windows dans Docker sur toute machine, addons macOS sur un Mac',
    '`m.FS` reads and writes the host disk': '`m.FS` lit et écrit sur le disque de la machine',
    'C++ uses the OS directly; there is no `m.FS`': 'le C++ utilise directement l’OS\u202f; il n’y a pas de `m.FS`',
    Threads: 'Threads',
    '`-t mt` runs pthreads, with no setup': '`-t mt` exécute des pthreads, sans configuration',
    'one Node environment per process, so no `worker_threads`':
        'un seul environnement Node par processus, donc pas de `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'Choisissez l’addon pour le processus principal d’[Electron](/guide/electron/), pour la mémoire native ou l’accès au système, ou pour utiliser une bibliothèque précompilée sans rien compiler. Il n’est pas automatiquement plus rapide\u00a0: certains appels sont plus rapides en addon, d’autres en wasm ([mesures](/guide/performance/#speed))\u202f; mesurez donc votre charge de travail avant de changer.',
    'Install `crossbind`, point `outDir` at `dist` and build with `-o node`:':
        'Installez `crossbind`, faites pointer `outDir` vers `dist` et compilez avec `-o node`\u00a0:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker. In a module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) they return promises.':
        'Le loader, `dist/my-app-wasm-wasm32-st-release.node.js`, est en CommonJS\u00a0: `require` et `import` peuvent donc tous deux le charger. Les appels sont synchrones\u00a0: Node.js exécute le module sans worker. Dans un module lié avec [`-sJSPI`](/reference/bindings/cpp/#jspi), ils renvoient des promesses.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "Le même build écrit `dist/node/wasm.mjs`, qui exporte directement chaque nom exposé\u00a0: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'Importer directement des fichiers d’en-tête',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Une app Node.js peut aussi importer son code natif comme le fait une app avec bundler\u00a0: son propre fichier d’en-tête, celui d’une bibliothèque, un fichier d’en-tête `conan:`, un fichier `.rs` ou une crate `cargo:`.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        'Pendant le développement, lancez Node via `crossbind/node/dev`\u00a0: il lance un build avant le démarrage de l’app si les sources natives, la configuration ou les imports ont changé. La deuxième ligne redémarre aussi l’app quand un fichier de `src/native` change\u00a0:',
    '`crossbind build -o node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -o node` trouve ces imports dans vos sources, les expose à JavaScript et écrit les hooks qui les servent, `dist/node/wasm.register.mjs`. Une app déployée démarre avec ces hooks et n’a pas besoin de crossbind\u00a0:',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'Un import que le build n’a pas vu, comme un spécificateur de module calculé à l’exécution, échoue jusqu’au build suivant. `require()` d’un fichier d’en-tête fonctionne aussi\u202f; lisez ses noms une fois la promesse de `initNative()` résolue.',
    'The build reads `import`, `export … from`, `import()` and `require()` with a string literal, in your own `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` and `.cts` files, outside `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` and dot folders. From there:':
        'Le build lit les `import`, `export … from`, `import()` et `require()` avec une chaîne littérale, dans vos propres fichiers `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` et `.cts`, hors de `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` et des dossiers commençant par un point. Ensuite\u00a0:',
    'A name first imported since the last build, a constant or a function of a dependency, stops Node at the import with `does not provide an export named` until you build again.':
        'Un nom importé pour la première fois depuis le dernier build, une constante ou une fonction d’une dépendance, arrête Node sur l’import avec `does not provide an export named` jusqu’au prochain build.',
    'A `cargo:` or `conan:` import that the config does not declare fails the build.':
        'Un import `cargo:` ou `conan:` que la configuration ne déclare pas fait échouer le build.',
    'A relative import needs its file on disk when the app runs, since Node checks that it exists; a package, `conan:` or `cargo:` import does not.':
        'Un import relatif a besoin de son fichier sur le disque à l’exécution de l’app, car Node vérifie qu’il existe\u202f; un import de paquet, `conan:` ou `cargo:`, non.',
    '`require()` takes the whole module, so the header binds every constant and function it has.':
        '`require()` prend le module entier\u00a0: le fichier d’en-tête expose donc chacune de ses constantes et fonctions.',
    'A build whose sources import nothing native writes no hooks, and removes those an earlier build wrote.':
        'Un build dont les sources n’importent rien de natif n’écrit aucun hook, et supprime ceux qu’a écrits un build précédent.',
    '`crossbind/node/dev` writes the build\'s output to stderr, and a build that fails stops the app with its error; a start with nothing changed costs a few tens of milliseconds. A running process cannot swap the binary it loaded: a native import added while the app runs takes a restart, which `--watch` does, and a dependency rebuilt in place takes a `crossbind build`. A command that starts Node itself takes the hooks as `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.':
        '`crossbind/node/dev` écrit la sortie du build dans stderr, et un build qui échoue arrête l’app avec son erreur\u202f; un démarrage sans changement coûte quelques dizaines de millisecondes. Un processus en cours d’exécution ne peut pas remplacer le binaire qu’il a chargé\u00a0: un import natif ajouté pendant que l’app tourne demande un redémarrage, ce que fait `--watch`, et une dépendance recompilée sur place demande un `crossbind build`. Une commande qui démarre Node elle-même reçoit les hooks sous la forme `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.',
    'Files and threads': 'Fichiers et threads',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-t mt` for a multithreaded module, which Node runs with no setup, though its first `initNative()` takes longer while the worker threads start; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` est le système de fichiers de la machine\u00a0: le C++ ouvre de vrais chemins, relatifs à `process.cwd()`, et `/memfs/` est en mémoire. Les fichiers de données qu’une bibliothèque lit arrivent dans `dist/data`\u202f; déployez-les avec le loader. Compilez avec `-t mt` pour un module multithread, que Node exécute sans configuration, même si son premier `initNative()` prend plus de temps pendant que démarrent les threads de worker\u202f; `dist/node/wasm.mjs` ne couvre que le build monothread.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'Un addon est du code natif dans le processus Node\u00a0: un fichier `.node` par plateforme et par architecture, et un loader CommonJS qui choisit le bon (sous Linux, aussi selon la bibliothèque C).',
    Prebuilt: 'Précompilé',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'Chaque bibliothèque publie son addon précompilé sous le nom `@crossbind/extension-<name>-standalone-napi`\u00a0: ni build, ni Docker, ni crossbind. npm n’installe que l’addon de la machine. Ces paquets nécessitent Node.js 22.12 ou version ultérieure.',
    'Your own addon': 'Votre propre addon',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `outDir: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "Compilez-en un quand l’app a son propre C++. Installez l’hôte Node-API à côté de `crossbind`, gardez `outDir: 'dist'` dans la configuration, et compilez pour la plateforme de cette machine avec `-p host`\u00a0:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`; a debug build (`-b debug`) writes `my-app.native.debug.cjs` and `.debug.node` addons. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/prebuilt-libraries/).':
        'Cela écrit un addon par architecture (comme `dist/my-app.darwin-arm64.node`), le loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` avec chaque nom exposé, et les fichiers de données des bibliothèques dans `dist/data`\u202f; un build de débogage (`-b debug`) écrit `my-app.native.debug.cjs` et des addons `.debug.node`. Une bibliothèque a besoin de ses paquets de bureau, comme `@crossbind/extension-zlib-linux`, qu’installe `crossbind add -p`\u202f; voir [Bibliothèques précompilées](/guide/prebuilt-libraries/).',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'Les hooks d’import fonctionnent de la même façon\u00a0: avec `@crossbind/core-embind-napi` installé, `crossbind/node/dev` compile l’addon au lieu du wasm, et une app déployée démarre avec `--import ./dist/node/napi.register.mjs`.',
    'Runs on': 'Fonctionne sur',
    "a Mac with Xcode's command line tools": 'un Mac avec les outils en ligne de commande de Xcode',
    'macOS 11 or later': 'macOS 11 ou version ultérieure',
    'any host, in Docker': 'toute machine, dans Docker',
    'glibc 2.28 or later': 'glibc 2.28 ou version ultérieure',
    'musl 1.2.5 or later (Alpine 3.21 and newer)':
        'musl 1.2.5 ou version ultérieure (Alpine 3.21 et versions suivantes)',
    'Windows 10 or later': 'Windows 10 ou version ultérieure',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p macos,linux,linuxmusl,windows` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker.":
        '`-p host` choisit la plateforme de cette machine (sous Linux, `linux` ou `linuxmusl` selon sa bibliothèque C)\u202f; `-p macos,linux,linuxmusl,windows` compile pour les quatre, chacune pour arm64 et x64. Un Mac compile ses propres addons sans Docker.',
    "A Linux or Windows addon carries its C++ runtime; a macOS addon uses the system's. A Windows addon also carries parts of the mingw-w64 runtime and winpthreads, whose licenses ask for their notices when you distribute it: `crossbind licenses --platform windows --notices` lists them.":
        'Un addon Linux ou Windows embarque sa bibliothèque d’exécution C++\u202f; un addon macOS utilise celle du système. Un addon Windows embarque aussi des parties de la bibliothèque d’exécution mingw-w64 et de winpthreads, dont les licences exigent leurs mentions quand vous le distribuez\u00a0: `crossbind licenses --platform windows --notices` les liste.',
    "Rust, a `.rs` file or a `cargo:` crate, builds in Docker for Linux and Windows. A macOS addon builds it with this machine's Rust and the cargo target of each architecture, as `rustup target add x86_64-apple-darwin` on an arm64 Mac.":
        'Le Rust, un fichier `.rs` ou une crate `cargo:`, se compile dans Docker pour Linux et Windows. Un addon macOS le compile avec le Rust de cette machine et la cible cargo de chaque architecture, comme `rustup target add x86_64-apple-darwin` sur un Mac arm64.',
    'Publish addons as packages': 'Publier des addons sous forme de paquets',
    'To publish a library so that npm installs only the addon a machine needs, split it as the `@crossbind/extension-<name>-standalone-napi` packages are:':
        'Pour publier une bibliothèque de sorte que npm n’installe que l’addon dont une machine a besoin, découpez-la comme le sont les paquets `@crossbind/extension-<name>-standalone-napi`\u00a0:',
    'One package per platform you publish for, named `<package>-<platform>-<arch>`, as `my-lib-linux-x64`. It sets `os`, `cpu` and, on Linux, `libc`, points `main` at its addon in `dist`, and builds it itself: `crossbind build -p linux -a x64 -o node-addon -b release`. Its `crossbind.config.js` binds what the package users install binds.':
        'Un paquet par plateforme visée, nommé `<package>-<platform>-<arch>`, comme `my-lib-linux-x64`. Il définit `os`, `cpu` et, sous Linux, `libc`, fait pointer `main` vers son addon dans `dist`, et le compile lui-même\u00a0: `crossbind build -p linux -a x64 -o node-addon -b release`. Son `crossbind.config.js` expose ce qu’expose le paquet que l’on installe.',
    'The package users install lists those in `optionalDependencies`. Its build, `crossbind build -p <platforms> -o node-addon -b release`, links no addon: it writes the loader, `dist/node/napi.mjs` with its types, and the data.':
        'Le paquet que l’on installe les liste dans `optionalDependencies`. Son build, `crossbind build -p <platforms> -o node-addon -b release`, ne lie aucun addon\u00a0: il écrit le loader, `dist/node/napi.mjs` avec ses types, et les données.',
    "List as many platforms as you publish for. On a machine none of them covers, `initNative()` rejects, naming the platforms the package has addons for. `crossbind licenses -o node --package`, with `--platform <platform>` for one platform, writes each package's `LICENSE`, `sbom.cdx.json` and `license` field.":
        'Listez autant de plateformes que vous en visez. Sur une machine qu’aucune ne couvre, `initNative()` est rejetée, en nommant les plateformes pour lesquelles le paquet a des addons. `crossbind licenses -o node --package`, avec `--platform <platform>` pour une seule plateforme, écrit le `LICENSE`, le `sbom.cdx.json` et le champ `license` de chaque paquet.',
    Limits: 'Limites',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**Un seul environnement Node par processus.** L’addon ne peut pas être chargé une seconde fois dans un worker `worker_threads`\u202f; la promesse de `initNative()` y est rejetée avec une erreur.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them, while a glibc addon loaded by hand under musl crashes the process.':
        '**Un addon Linux ne se charge qu’avec la bibliothèque C pour laquelle il a été compilé.** Fournissez à la fois `linux` et `linuxmusl` si l’app peut tourner sur Alpine\u202f; le loader choisit entre les deux, alors qu’un addon glibc chargé à la main sous musl fait planter le processus.',
    '**The browser build does not run in Node.** A `-o browser` loader is built for the web only; build with `-o node`.':
        '**Le build pour navigateur ne fonctionne pas dans Node.** Un loader `-o browser` est conçu uniquement pour le Web\u202f; compilez avec `-o node`.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'Apps complètes\u00a0: {wasm}, {native} et {standalone}. Chacune est aussi un modèle\u00a0: `{create} my-app Backend Node.js WebAssembly`, avec `Node-API` ou `Standalone` comme dernier mot.',
    Output: 'Sortie',
    Files: 'Fichiers',
    Platform: 'Plateforme',
};
