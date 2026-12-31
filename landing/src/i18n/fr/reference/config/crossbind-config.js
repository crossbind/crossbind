// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in French, keyed by its English.
export default {
    Configuration: 'Configuration',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'Définissez les valeurs par défaut du build dans crossbind.config.js ou crossbind.config.mjs à la racine du projet.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'Définissez les valeurs par défaut du build dans `crossbind.config.js` ou `crossbind.config.mjs` à la racine du projet. Le fichier exporte un objet. Les options d’exécution relèvent d’[initNative](/reference/js/init-native/).',
    'A browser project': 'Un projet pour navigateur',
    'Project and extensions': 'Projet et extensions',
    'Base name for files. Defaults to the package name without its scope.':
        'Nom de base des fichiers. Par défaut, le nom du paquet sans sa portée.',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        'Un tableau de descripteurs d’extension ou une fonction de `{ platform }` qui en renvoie un. Importez le paquet et appelez son export par défaut avec ses options.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "Noms des extensions à écarter, par exemple `['deb', 'zip']`. Un paquet requis peut rendre cette sélection invalide.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        'Modifiez les [paramètres d’une bibliothèque](/reference/config/overrides/) par nom d’extension.',
    Directories: 'Répertoires',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'Un dossier ou une liste de dossiers contenant les sources natives. Les chemins sont relatifs au projet.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        'Dossier des fichiers terminés. Par défaut\u00a0: `dist`. Utilisez `release` pour une app dont l’outil web écrit dans `dist`. Les deux répertoires doivent être distincts, y compris à travers des liens symboliques.',
    'C++ sources': 'Sources C++',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "Donnez à l’[extension C++](/reference/extension-options/cpp/) les répertoires supplémentaires, par exemple `cpp({ headerDir: ['include'] })`.",
    Targets: 'Cibles',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        'Un nom ou une liste. Les choix intégrés comprennent `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` et `wasi-http`. Les extensions peuvent ajouter des sorties comme `app` et `react-native`.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'Liste de plateformes. Utilisez `host` pour cette machine ou choisissez `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` ou `wasi`.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        'Une architecture, un tableau ou une fonction qui sélectionne les architectures. Une app macOS combine arm64 et x64 par défaut.',
    'Select `st` or `mt`, or an array, for outputs that support a choice.':
        'Sélectionnez `st` ou `mt`, ou un tableau, pour les sorties qui offrent le choix.',
    'Settings that vary by target': 'Paramètres qui varient selon la cible',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        'Les paramètres suivants acceptent aussi des fonctions de la cible. Renvoyer `null` ou `undefined` laisse le paramètre à sa valeur par défaut pour cette cible. Donnez à un paramètre littéral une valeur du type déclaré.',
    'List of compiler arguments for project sources.': 'Liste d’arguments du compilateur pour les sources du projet.',
    'List of linker arguments.': 'Liste d’arguments de l’éditeur de liens.',
    'Map environment names to string values.': 'Associe des valeurs de chaîne à des noms d’environnement.',
    'Map data files to their destinations in the build.':
        'Associe les fichiers de données à leurs destinations dans le build.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "Noms ou préfixes terminés par `*` à transmettre aux programmes WASI. Seul le projet de l’application peut ouvrir toutes les variables avec `['*']`.",
    'Apps and stores': 'Apps et stores',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "Choisissez un outil par son nom quand plusieurs ont des fichiers de configuration. Pour un build personnalisé, donnez un tableau de commande comme `['node', 'build.mjs']`.",
    'List of store names to use by default for upload, release and store commands.':
        'Liste des noms de stores utilisés par défaut par les commandes d’envoi, de publication et de store.',
    'An explicit `page` applies to all page outputs. Omit it to let each static output use its own `source` alongside your bundler. In `files`, list exact relative paths with stable ASCII filenames and no spaces.':
        'Un `page` explicite s’applique à toutes les sorties de page. Omettez-le pour que chaque sortie statique utilise sa propre `source` en parallèle du bundler. Dans `files`, indiquez les chemins relatifs exacts avec des noms de fichiers ASCII stables sans espaces.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'L’extension de sortie déclare ce qu’elle produit. Définissez l’identité et les options d’affichage de l’app sur [app()](/reference/app/window/). Définissez l’archive et les détails de recette d’une bibliothèque sur [library](/reference/extension-api/libraries/).',
    QuickJS: 'QuickJS',
    'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.':
        'Utilisez l’[extension QuickJS](/extensions/quickjs/) pour compiler un exécutable en mode release sous macOS ou pour Linux sur ARM64. Indiquez un fichier Rust, un fichier d’en-tête C++ contenant des déclarations dans l’espace de noms `quickjs_api`, ou les deux. Cet exemple utilise Rust sur un Mac avec puce Apple.',
    'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.':
        'Le script affiche `42`. Chaque script s’exécute dans son propre contexte. Pour le C++, ajoutez l’option `header` à `quickjs()` et indiquez les dossiers sources dans `nativeDir`.',
    'QuickJS runs queued promise jobs. Top-level `await` must finish without external events.':
        'QuickJS exécute les tâches des promesses en attente. Au niveau supérieur, `await` doit se terminer sans événement externe.',
    'Set `CROSSBIND_QUICKJS_CACHE` to an absolute directory outside `node_modules` to store the QuickJS source archive. The default is `~/.crossbind/cache/quickjs`.':
        'Pour stocker l’archive des sources de QuickJS, définissez `CROSSBIND_QUICKJS_CACHE` sur le chemin absolu d’un répertoire situé hors de `node_modules`. Le chemin par défaut est `~/.crossbind/cache/quickjs`.',
    'AWS Lambda': 'AWS Lambda',
    'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).':
        'L’[extension Lambda](/extensions/lambda/) empaquette `index.mjs` avec `index.handler` comme point d’entrée. Utilisez `handler` pour choisir un autre fichier source. Omettez `prebuilt` pour [compiler à partir des sources](/guide/node/#functions).',
    'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.':
        'Pour Lambda et Vercel, `prebuilt` désigne un répertoire relatif à la racine du projet. Pour chaque `{arch}`, incluez `<name>.linux-<arch>.node`, `<name>.native.cjs` et les éventuels fichiers de `data/`. Remplacez `<name>` par le nom du projet.',
    'Lambda and Vercel dependencies': 'Dépendances de Lambda et Vercel',
    'In installed dependencies, the build bundles JavaScript and JSON loaded by `import` or `require` with literal paths. `#imports` must resolve to files inside the same package. Project code cannot import relative `.json` files.':
        'Dans les dépendances installées, le build regroupe le JavaScript et le JSON chargés par `import` ou `require` avec des chemins littéraux. `#imports` doit pointer vers des fichiers du même paquet. Le code du projet ne peut pas importer de fichiers `.json` par chemin relatif.',
    'Use `runtimePackages` for packages that read files at runtime, compute `require` paths or use `__dirname` or `__filename`. Map each direct dependency to package-relative files. The build includes `package.json` automatically and expands `{arch}` to the target CPU.':
        'Utilisez `runtimePackages` pour les paquets qui lisent des fichiers à l’exécution, calculent des chemins pour `require` ou utilisent `__dirname` ou `__filename`. Associez à chaque dépendance directe des chemins relatifs au paquet. Le build inclut `package.json` automatiquement et remplace `{arch}` par l’architecture cible.',
    'For a JSON file in `runtimePackages`, use `with { type: \'json\' }` in the ESM import. JSON exports only `default`.':
        'Pour un fichier JSON de `runtimePackages`, utilisez `with { type: \'json\' }` dans l’import ESM. JSON exporte uniquement `default`.',
    'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.':
        'Seuls les gestionnaires compilés avec `prebuilt` peuvent importer les liaisons du module virtuel `crossbind/native`. Node.js ne peut pas le charger directement. Ces exemples utilisent un module natif qui exporte `rustDouble`.',
    Vercel: 'Vercel',
    'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.':
        'L’[extension Vercel](/extensions/vercel/) regroupe l’export par défaut de `serve.mjs` pour l’environnement d’exécution Node.js. Utilisez `handler` pour changer de fichier source. Chaque architecture a son propre répertoire Build Output API v3.',
    'Raspberry Pi': 'Raspberry Pi',
    'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.':
        'L’[extension Raspberry Pi](/extensions/raspberry-pi/) crée un paquet Debian pour une borne plein écran sous Linux ARM64. `labwc: true` écrit un extrait de configuration dans un fichier `.labwc` séparé et laisse le démarrage automatique intact. Si votre application utilise déjà un bundler, appelez `piDeb()` et définissez `without` sur `["deb", "tar-gz"]`.',
    'In `piKiosk()`, use a synchronous `prepare(directory)` to edit only the listed copies.':
        'Dans `piKiosk()`, utilisez une fonction synchrone `prepare(directory)` pour modifier uniquement les copies indiquées.',
    FreeBSD: 'FreeBSD',
    'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.':
        'L’[extension FreeBSD](/extensions/freebsd/) utilise Clang sous FreeBSD amd64. Pour la compilation croisée, ajoutez `clang`, `clang++` et `ld.lld` au `PATH`. Indiquez dans `CROSSBIND_FREEBSD_SYSROOT` ou dans l’option `sysroot` le chemin absolu du système de base FreeBSD 14.4 amd64 décompressé.',
    'Fastly Compute': 'Fastly Compute',
    'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.':
        'L’[extension Fastly](/extensions/fastly/) crée localement un paquet contenant un gestionnaire HTTP. Utilisez le même nom de projet dans `fastly.toml`. Un module Wasm précompilé doit exporter `_start` et importer `fastly_http_resp.send_downstream`.',
    'The build downloads missing archives and checks their hashes before running `Fastly CLI 18.0.0` and, for C++, `WASI SDK 35`. Rust builds also fetch the `wasm32-wasip1` standard library.':
        'La compilation télécharge les archives manquantes et vérifie leurs empreintes avant d’exécuter `Fastly CLI 18.0.0` et, pour C++, `WASI SDK 35`. Pour Rust, elle récupère aussi la bibliothèque standard de `wasm32-wasip1`.',
    'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.':
        'Exécutez `npx crossbind build` pour créer `handler.tar.gz`. Pour compiler à partir des sources, choisissez `fastly-cpp` pour `main.cpp` ou `fastly-rust` pour `main.rs` accompagné de `Cargo.toml` et de `Cargo.lock`. Vous pouvez modifier ces chemins avec `cpp` ou `rust`. Indiquez les fichiers sources supplémentaires dans `inputs`.',
    '`fastly-rust` requires Rust 1.99.1. To change the cache directory from `~/.crossbind/cache/fastly`, set `CROSSBIND_FASTLY_CACHE` to an absolute path. With `CROSSBIND_FASTLY_OFFLINE=1`, missing archives stop the build and Cargo uses `--frozen`.':
        '`fastly-rust` nécessite Rust 1.99.1. Pour changer le répertoire de cache par défaut `~/.crossbind/cache/fastly`, attribuez un chemin absolu à `CROSSBIND_FASTLY_CACHE`. Avec `CROSSBIND_FASTLY_OFFLINE=1`, la compilation s’arrête si une archive manque et Cargo utilise `--frozen`.',
    'Browser extensions': 'Extensions de navigateur',
    'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.':
        'Le [paquet pour extensions de navigateur](/extensions/web-extension/) copie les fichiers indiqués depuis `source`. Ajoutez une fenêtre contextuelle et un service worker pour Manifest V3. Firefox utilise ce worker comme script d’arrière-plan. Déclarez les données que votre extension collecte réellement.',
    'Put `zip` on `PATH` for Chrome and Firefox. All three browsers use the offline profile. Set `connect-src \'self\'` and `script-src \'self\' \'wasm-unsafe-eval\'` exactly as shown.':
        'Pour Chrome et Firefox, ajoutez `zip` au `PATH`. Les trois navigateurs utilisent le profil hors ligne. Définissez `connect-src \'self\'` et `script-src \'self\' \'wasm-unsafe-eval\'` exactement comme dans l’exemple.',
    'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.':
        'Exécutez `npx crossbind build` pour créer les deux fichiers ZIP et une archive du code source pour Firefox. Sous macOS avec Xcode, importez aussi `safari`, ajoutez `safari` à `output` et l’appel suivant à `extensions`. Placez une image PNG de 1024 × 1024 pixels à la racine du projet. Les applications macOS et iOS sont toutes deux générées sans signature.',
    'All three extensions can edit the staged files and manifest in `prepare(directory, context, manifest)`. Return `{ files: [...] }` listing any new files.':
        'Les trois extensions peuvent modifier les fichiers préparés et le manifeste dans `prepare(directory, context, manifest)`. Renvoyez `{ files: [...] }` avec la liste des nouveaux fichiers.',
    Figma: 'Figma',
    'The [Figma extension](/extensions/figma/) copies the listed files to `figma/`. Set `main` to `code.js` and `ui` to `ui.html` in `src/manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in the UI script.':
        'L’[extension Figma](/extensions/figma/) copie les fichiers indiqués dans `figma/`. Dans `src/manifest.json`, attribuez la valeur `code.js` à `main` et la valeur `ui.html` à `ui`. Insérez `new Uint8Array([/* crossbind.wasm */])` une seule fois dans le script de l’interface.',
    Obsidian: 'Obsidian',
    'The [Obsidian extension](/extensions/obsidian/) names the plugin folder after the `id` in `manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in `main.js`. Omit `styles.css` from `files` if unused.':
        'L’[extension Obsidian](/extensions/obsidian/) utilise la valeur de `id` dans `manifest.json` comme nom du dossier du plugin. Insérez `new Uint8Array([/* crossbind.wasm */])` une seule fois dans `main.js`. Retirez `styles.css` de `files` si vous ne l’utilisez pas.',
    'Figma and Obsidian accept a `wasm` path relative to `root` or a function that takes the build context and returns a `Uint8Array`, optionally through a promise. Omit `wasm` if the script already contains the bytes.':
        'Pour Figma et Obsidian, `wasm` accepte un chemin relatif à `root` ou une fonction qui reçoit le contexte de compilation et renvoie un `Uint8Array` directement ou via une promesse. Omettez `wasm` si le script contient déjà les octets.',
    'VS Code': 'VS Code',
    'The [VS Code extension](/extensions/vscode/) uses `vsce` on `PATH` to build two VSIX packages. First bundle the scripts named by `main` and `browser` in `package.json`. Each package includes its script and the shared `files`. List extra assets under `host` or `web`.':
        'L’[extension VS Code](/extensions/vscode/) utilise l’exécutable `vsce` disponible dans le `PATH` pour créer deux paquets VSIX. Regroupez d’abord les scripts indiqués par `main` et `browser` dans `package.json`. Chaque paquet contient son script et les fichiers communs de `files`. Indiquez les fichiers supplémentaires dans `host` ou `web`.',
    'Build on macOS or Linux with `@vscode/vsce` 4.1.1.':
        'Compilez sous macOS ou Linux avec `@vscode/vsce` 4.1.1.',
    'Adobe UXP': 'Adobe UXP',
    'On macOS the [Adobe UXP extension](/extensions/uxp/) reads a Photoshop manifest v6. Set `host.app` to `PS`, `host.minVersion` to `24.2.0` or later, `requiredPermissions.enableAddon` to `true` and `addon.name` to `counter.uxpaddon`.':
        'Sous macOS, l’[extension Adobe UXP](/extensions/uxp/) lit un manifeste Photoshop de version 6. Définissez `host.app` sur `PS`, `host.minVersion` sur `24.2.0` ou une version ultérieure, `requiredPermissions.enableAddon` sur `true` et `addon.name` sur `counter.uxpaddon`.',
    'Map each plugin path in `files` to a source under `root`. Set `main` to `main.js`. Guard Node-API registration with `CROSSBIND_NODE_CHECK`. Run `npx crossbind build` to create `dist/counter.node` for local tests. Set `NODE_INCLUDE_DIR` if Node headers are elsewhere.':
        'Associez chaque chemin du module externe dans `files` à une source sous `root`. Définissez `main` sur `main.js`. Conditionnez l’enregistrement Node-API à la définition de `CROSSBIND_NODE_CHECK`. Exécutez `npx crossbind build` pour créer `dist/counter.node` pour les tests locaux. Si les en-têtes de Node se trouvent ailleurs, définissez `NODE_INCLUDE_DIR`.',
    'For Photoshop, select `uxp` and point `UXP_HYBRID_SDK` at the extracted SDK. Alternatively, replace `cpp`, `headers` and `rust` with `prebuilt: "counter.uxpaddon"`. The local plugin in `dist/<id>/` includes `mac/<arch>/counter.uxpaddon`. Packaging as `.ccx` is separate.':
        'Pour Photoshop, choisissez `uxp` et faites pointer `UXP_HYBRID_SDK` vers le SDK décompressé. Vous pouvez aussi remplacer `cpp`, `headers` et `rust` par `prebuilt: "counter.uxpaddon"`. Le module externe local sous `dist/<id>/` inclut `mac/<arch>/counter.uxpaddon`. Le paquet `.ccx` se crée séparément.',
    '`uxp-node` tests the native code in Node.js. Verify the plugin separately in Photoshop.':
        '`uxp-node` teste le code natif dans Node.js. Vérifiez le module séparément dans Photoshop.',
    'Tizen TV / webOS TV': 'Tizen TV / webOS TV',
    'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.':
        'L’[extension TV](/extensions/tv/) crée des paquets pour Samsung et LG à partir d’une même page. Placez `config.xml`, `appinfo.json` et une image PNG carrée à la racine du projet. Les deux manifestes doivent faire référence à `index.html` et `icon.png`.',
    'Both outputs accept a custom `manifest` path. Return `{ files: [...] }` from `prepare(directory, context)` for generated assets. On Tizen, `archive` names the widget file.':
        'Les deux sorties acceptent un chemin `manifest` personnalisé. Renvoyez `{ files: [...] }` depuis `prepare(directory, context)` pour les ressources générées. Sur Tizen, `archive` donne le nom du fichier du widget.',
    'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.':
        'Avec `source: null`, webOS réutilise la page sélectionnée dans `page`. Indiquez les fichiers dans `files` et omettez `exclude` dans `appinfo.json`.',
    'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.':
        'Le widget Tizen non signé nécessite `zip` et `unzip`. Le paquet IPK de webOS nécessite `ares-package` et le profil `tv` dans `ares-config`. Exécutez `npx crossbind build` pour créer les deux archives.',
    'Android TV / Wear OS': 'Android TV / Wear OS',
    'For Android TV and Wear OS, set `ANDROID_HOME` to an SDK with platform 36, Build Tools 37.0.0 and NDK 30.0.16248370. Install JDK 17 or later and Gradle 9.8.1. Gradle runs offline and needs its dependencies cached. Check the tools with `npx crossbind doctor`.':
        'Pour Android TV et Wear OS, faites pointer `ANDROID_HOME` vers un SDK comprenant la plateforme 36, les Build Tools 37.0.0 et le NDK 30.0.16248370. Installez le JDK 17 ou ultérieur et Gradle 9.8.1. Gradle fonctionne hors ligne et doit trouver ses dépendances en cache. Vérifiez les outils avec `npx crossbind doctor`.',
    'On macOS or Linux, run the command for your target once online. `prepare()` downloads the Gradle dependencies to `GRADLE_USER_HOME` (default `~/.gradle`).':
        'Sous macOS ou Linux, exécutez une fois en ligne la commande de votre cible. `prepare()` télécharge les dépendances Gradle dans `GRADLE_USER_HOME` (par défaut `~/.gradle`).',
    'Under `main`, supply `AndroidManifest.xml`, `java/`, `res/` and any `assets/`. Use the Java namespace as `id`. List JNI sources in `cpp` and extra headers in `headers`. The default `library` name is `screen`.':
        'Placez `AndroidManifest.xml`, `java/`, `res/` et, le cas échéant, `assets/` sous `main`. Utilisez l’espace de noms Java comme `id`. Listez les sources JNI dans `cpp` et les en-têtes supplémentaires dans `headers`. Le nom par défaut de `library` est `screen`.',
    'Select `arm64` once to build both ABIs. Each output produces `<name>-<output>.apk` and `<name>-<output>.aab` in `dist/`, signed with a debug key for testing.':
        'Sélectionnez `arm64` une seule fois pour compiler pour les deux ABI. Chaque sortie produit `<name>-<output>.apk` et `<name>-<output>.aab` dans `dist/`, signés avec une clé de débogage pour les tests.',
    'Android TV': 'Android TV',
    'Beside [`app()`](/guide/apps/#config), `androidTV({ banner })` gives the app a package of its own for TVs. The banner is a PNG of 320 × 180, by which a TV shows the app.':
        'À côté de [`app()`](/guide/apps/#config), `androidTV({ banner })` donne à l’app un paquet qui lui est propre pour les téléviseurs. La bannière est un PNG de 320 × 180 avec lequel le téléviseur affiche l’app.',
    '`crossbind build -p android -o android-tv` builds that package alone: `<name>-android-tv.apk`, and an `.aab` with an upload key. It runs from Android 12 on and holds 32-bit code too, which many a TV runs alone. Google Play takes it apart from the phone’s, on a TV track and with a build number of its own.':
        '`crossbind build -p android -o android-tv` ne compile que ce paquet : `<name>-android-tv.apk` et, avec une clé d’importation, un `.aab`. Il fonctionne à partir d’Android 12 et contient aussi du code 32 bits, le seul que de nombreux téléviseurs exécutent. Google Play le reçoit séparément de celui du téléphone, sur un canal TV et avec son propre numéro de build.',
    'In 32-bit code, `std::fstream` does not seek past 2 GiB in a file and `std::filesystem::resize_file` does not make a file larger than that, a limit of the NDK’s C++ library. Use `fopen` and `fseeko` for such files.':
        'Dans du code 32 bits, `std::fstream` ne se positionne pas au-delà de 2 GiB dans un fichier et `std::filesystem::resize_file` n’agrandit pas un fichier au-delà de cette taille : c’est une limite de la bibliothèque C++ du NDK. Pour ces fichiers, utilisez `fopen` et `fseeko`.',
    'In the page, `takeArrows()` from `@crossbind/extension-android-tv/page` has the arrows of the remote move the focus from control to control. On any other device it does nothing.':
        'Dans la page, `takeArrows()` de `@crossbind/extension-android-tv/page` permet aux flèches de la télécommande de déplacer le focus d’un contrôle à l’autre. Sur tout autre appareil, elle ne fait rien.',
    'Without `app()`, the extension builds a TV app of your own Android sources. Prepare it once:':
        'Sans `app()`, l’extension compile une app TV à partir de vos propres sources Android. Préparez-la une fois :',
    'This one builds for ARMv7 and ARM64 from API 31. Require `android.software.leanback` in the manifest, declare a `LEANBACK_LAUNCHER` activity and a banner, and make `android.hardware.touchscreen` optional.':
        'Celle-ci se compile pour ARMv7 et ARM64 à partir de l’API 31. Dans le manifeste, rendez `android.software.leanback` obligatoire et `android.hardware.touchscreen` facultatif. Déclarez une activité avec `LEANBACK_LAUNCHER` et une bannière.',
    'Wear OS': 'Wear OS',
    'The [Wear OS extension](/extensions/wear-os/) builds for ARM64 and x64 from API 33. Require `android.hardware.type.watch` in the manifest, declare a `LAUNCHER` activity and set `com.google.android.wearable.standalone` to `true`.':
        'L’[extension Wear OS](/extensions/wear-os/) compile pour ARM64 et x64 à partir de l’API 33. Dans le manifeste, rendez `android.hardware.type.watch` obligatoire, déclarez une activité avec `LAUNCHER` et définissez `com.google.android.wearable.standalone` sur `true`.',
    SwiftUI: 'SwiftUI',
    'On a Mac, install Xcode, the selected SDKs and XcodeGen. For all three platforms, call `swiftui()` once. List `swift` files, the `cpp` source and the bridging `header` relative to `root`. Use `headers` for extra headers and `resources` for files to copy to the bundle root.':
        'Sur Mac, installez Xcode, les SDK choisis et XcodeGen. Appelez `swiftui()` une seule fois pour les trois plateformes. Indiquez les chemins des fichiers `swift`, de la source `cpp` et de l’en-tête de liaison `header` par rapport à `root`. Utilisez `headers` pour les autres en-têtes et `resources` pour les fichiers à copier à la racine du paquet de l’application.',
    'The minimum OS defaults to each SDK version. Setting `deployment` overrides it for all platforms. List individual files with unique basenames in `resources`.':
        'La version minimale du système correspond par défaut à celle de chaque SDK. `deployment` la remplace pour toutes les plateformes. Listez dans `resources` des fichiers individuels dont les noms sont uniques.',
    'Optionally set `rust` to a `no_std` crate directory with a `Cargo.lock` file. Its object must have no unresolved symbols. Install Rust nightly with `rust-src` and select the toolchain with `CROSSBIND_APPLE_RUST_TOOLCHAIN`.':
        'Vous pouvez définir `rust` sur le répertoire d’une crate `no_std` contenant un fichier `Cargo.lock`. Son fichier objet doit être exempt de symboles non résolus. Installez Rust nightly avec `rust-src` et sélectionnez la chaîne d’outils avec `CROSSBIND_APPLE_RUST_TOOLCHAIN`.',
    '`npx crossbind build` writes `Counter.app` and `lib<sdk>-arm64.a` under `dist/<platform>/<arch>/`. Device apps are unsigned. Simulator apps use an ad hoc signature.':
        '`npx crossbind build` écrit `Counter.app` et `lib<sdk>-arm64.a` dans `dist/<platform>/<arch>/`. Les apps pour appareils ne sont pas signées. Celles du simulateur reçoivent une signature ad hoc.',
    visionOS: 'visionOS',
    'The [visionOS extension](/extensions/visionos/) uses `xros` for the device and `xrsimulator` for the simulator.':
        'L’[extension visionOS](/extensions/visionos/) utilise `xros` pour l’appareil et `xrsimulator` pour le simulateur.',
    tvOS: 'tvOS',
    'The [tvOS extension](/extensions/tvos/) uses `appletvos` for Apple TV and `appletvsimulator` for the simulator.':
        'L’[extension tvOS](/extensions/tvos/) utilise `appletvos` pour l’Apple TV et `appletvsimulator` pour le simulateur.',
    watchOS: 'watchOS',
    'The [watchOS extension](/extensions/watchos/) uses `watchos` for Apple Watch and `watchsimulator` for the simulator. ARM64 device builds require watchOS 26.0 or later.':
        'L’[extension watchOS](/extensions/watchos/) utilise `watchos` pour l’Apple Watch et `watchsimulator` pour le simulateur. Les compilations pour appareils ARM64 nécessitent watchOS 26.0 ou ultérieur.',
    'HarmonyOS NEXT': 'HarmonyOS NEXT',
    'The [HarmonyOS extension](/extensions/harmonyos/) prepares an ARM64 module in `dist/entry/` without an SDK. Each module key names a native library. Import `libcounter.so` and `librustcounter.so` in ArkTS. The bridge receives the module name as `CROSSBIND_HARMONY_NAME`.':
        'L’[extension HarmonyOS](/extensions/harmonyos/) prépare un module ARM64 sous `dist/entry/` sans SDK. Chaque clé de module désigne une bibliothèque native. Importez `libcounter.so` et `librustcounter.so` dans ArkTS. Le pont reçoit le nom du module via `CROSSBIND_HARMONY_NAME`.',
    'Merge `dist/entry/` into an existing application module.':
        'Intégrez `dist/entry/` à un module d’application existant.',
    'To build `dist/arm64-v8a/*.so`, select `harmonyos-native` and set `OHOS_NDK_HOME` to the SDK’s `openharmony/native` directory. Rust needs `aarch64-unknown-linux-ohos`. Set `OHOS_RUST_SYSROOT` for a custom sysroot. Build the HAP separately in DevEco Studio. The app needs a matching `libc++_shared.so` from the SDK.':
        'Pour compiler `dist/arm64-v8a/*.so`, choisissez `harmonyos-native` et faites pointer `OHOS_NDK_HOME` vers le répertoire `openharmony/native` du SDK. Rust requiert la cible `aarch64-unknown-linux-ohos`. Définissez `OHOS_RUST_SYSROOT` pour un sysroot personnalisé. Compilez le HAP séparément dans DevEco Studio. L’application doit inclure la version de `libc++_shared.so` correspondant au SDK.',
    'To test with Node-API 7, select `harmonyos-node`, platform `macos` or `linux`, and `arch: process.arch`. Use `CROSSBIND_HARMONY_NODE` to select the Node code in the bridge. CMake 3.18 or later builds `dist/host/*.node` for local tests.':
        'Pour tester avec Node-API 7, choisissez la sortie `harmonyos-node`, la plateforme `macos` ou `linux` et le réglage `arch: process.arch`. Utilisez `CROSSBIND_HARMONY_NODE` pour sélectionner le code Node dans le pont. CMake 3.18 ou version ultérieure compile `dist/host/*.node` pour les tests locaux.',
    Godot: 'Godot',
    'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK, or an app bundle for Google Play.':
        'Installez l’[extension Godot](/extensions/godot/) et les modèles d’exportation correspondants. Activez le plugin crossbind dans Godot. Pour Gradle et [OpenXR](/reference/js/xr/#godot), conservez le réglage par défaut `godot()` pour exporter un APK ARM64, ou un app bundle pour Google Play.',
    'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.':
        'Pour les téléphones Android, cette configuration inclut `arm64-v8a` et `x86_64`. Utilisez le modèle d’APK standard, désactivez Gradle et donnez à `package/unique_name` un identifiant explicite comme `com.example.game`.',
    'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.':
        'Installez le JDK 17 et `python3`. Faites pointer `ANDROID_HOME` vers un SDK doté de Build Tools 35 ou d’une version ultérieure.',
    'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.':
        'Les builds de débogage et les builds de production sans clé d’importation génèrent un APK signé pour les tests. Pour produire un APK et un AAB de production, configurez la [clé d’importation](/guide/google-play/#upload-key) et indiquez dans `BUNDLETOOL_CLASSPATH` le JAR de bundletool et ses dépendances.',
    'For an AAB, use Godot 4.6.3 with matching templates. The build requires `targetSdkVersion` of at least 36 and `compileSdkVersion` at least as high.':
        'Pour un AAB, utilisez Godot 4.6.3 avec les modèles correspondants. La compilation exige une valeur de `targetSdkVersion` d’au moins 36 et une valeur de `compileSdkVersion` égale ou supérieure.',
    "For a TV, keep `godot()` and set `arch: ['arm64', 'arm']`, since many a TV runs 32-bit code alone. In the preset, select `arm64-v8a` and `armeabi-v7a`, use the Gradle build, set `gradle_build/min_sdk` to `31` and turn on `package/show_in_android_tv`. For Google Play, add a banner and an optional `android.hardware.touchscreen` to the manifest of the project’s Android build template.":
        "Pour un téléviseur, gardez `godot()` et définissez `arch: ['arm64', 'arm']`, car de nombreux téléviseurs n’exécutent que du code 32 bits. Dans le préréglage, sélectionnez `arm64-v8a` et `armeabi-v7a`, utilisez le build Gradle, réglez `gradle_build/min_sdk` sur `31` et activez `package/show_in_android_tv`. Pour Google Play, ajoutez une bannière et un `android.hardware.touchscreen` facultatif au manifeste du modèle de build Android du projet.",
    'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).':
        'Modifiez `platforms` pour les autres cibles. Les builds macOS sont universels par défaut. Sous Windows et Linux, chaque préréglage sélectionne une seule architecture de processeur avec `binary_format/architecture` (`x86_64` ou `arm64`).',
    'Linux and Windows default to x64. For ARM64, pass `-a arm64` and set `binary_format/architecture` to `arm64` in the preset. In a project with a preset for each CPU, `-a` picks the preset.':
        'Linux et Windows utilisent x64 par défaut. Pour ARM64, passez `-a arm64` et réglez `binary_format/architecture` sur `arm64` dans le préréglage. Dans un projet qui a un préréglage par processeur, `-a` choisit le préréglage.',
    'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.':
        'Sur un Mac équipé de Xcode, définissez `application/export_project_only=true` et `application/bundle_identifier` dans le préréglage iOS. Le build pour appareil produit une archive `.xcarchive` non signée et celui pour simulateur une application `.app` non signée.',
    'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.':
        'Le modèle de simulateur iOS de Godot 4.6.1 contient uniquement `x86_64`. Un simulateur `arm64` nécessite un modèle et une GDExtension compatibles.',
    'Rust dependencies require an `arm64` simulator template. Use `-a device` to build just the device archive.':
        'Les dépendances Rust nécessitent un modèle de simulateur `arm64`. Utilisez `-a device` pour créer uniquement l’archive pour appareil.',
    Unity: 'Unity',
    'On macOS, the [Unity extension](/extensions/unity/) packages C# scripts and native libraries for Unity 6000.3. Each key in `libraries` names a library. Supply a C++ source, a standalone Rust file or a `.dylib` for the host architecture.':
        'Sous macOS, l’[extension Unity](/extensions/unity/) regroupe des scripts C# et des bibliothèques natives pour Unity 6000.3. Chaque clé de `libraries` nomme une bibliothèque. Fournissez un fichier source C++, un fichier Rust autonome ou une bibliothèque `.dylib` pour l’architecture de votre Mac.',
    'The package `displayName` defaults to `assembly`.':
        'Par défaut, `displayName` du paquet reprend la valeur de `assembly`.',
    'List extra C++ headers in `headers` and C# tests in `tests`. Run `npx crossbind build` to create `dist/org.example.counter-1.0.0.tgz` with an ad hoc signature on `libcounter.dylib`. Packaging works without Unity Editor.':
        'Indiquez les en-têtes C++ supplémentaires dans `headers` et les tests C# dans `tests`. Exécutez `npx crossbind build` pour créer `dist/org.example.counter-1.0.0.tgz` avec une signature ad hoc sur `libcounter.dylib`. L’éditeur Unity n’est pas nécessaire.',
    'Unreal Engine': 'Unreal Engine',
    'The [Unreal Engine extension](/extensions/unreal/) uses `zip` to package plugin sources and prebuilt Win64 DLLs in `Counter-Win64.zip`. Declare the DLLs in `RuntimeDependencies` in the build rules. Packaging skips UnrealBuildTool.':
        'L’[extension Unreal Engine](/extensions/unreal/) utilise `zip` pour regrouper les sources du plugin et les DLL Win64 précompilées dans `Counter-Win64.zip`. Déclarez les DLL sous `RuntimeDependencies` dans les règles de compilation. La création de l’archive se fait sans UnrealBuildTool.',
    'In `Counter.uplugin`, set `FileVersion` to `3` and `SupportedTargetPlatforms` to `["Win64"]`. Declare one `Runtime` module named `Counter` with `PlatformAllowList` set to `["Win64"]`.':
        'Dans `Counter.uplugin`, réglez `FileVersion` sur `3` et `SupportedTargetPlatforms` sur `["Win64"]`. Déclarez un seul module `Runtime` nommé `Counter` et réglez `PlatformAllowList` sur `["Win64"]`.',
    Defold: 'Defold',
    'On a Mac with Apple silicon, the [Defold extension](/extensions/defold/) builds `libcounter.a` for `arm64-osx` without calling Extender. Match the name in `ext.manifest` to `DM_DECLARE_EXTENSION` in the C++ bridge.':
        'Sur un Mac avec puce Apple, l’[extension Defold](/extensions/defold/) compile `libcounter.a` pour `arm64-osx` sans appeler Extender. Le nom dans `ext.manifest` doit correspondre à celui de `DM_DECLARE_EXTENSION` dans le pont C++.',
    'Supply `cpp`, a standalone `rust` source or both. The `library` option defaults to `name`. Copy either `dist/cpp/counter/` or `dist/rust/counter/` into the game.':
        'Indiquez une source C++ dans `cpp`, un fichier Rust autonome dans `rust` ou les deux. Par défaut, `library` prend la valeur de `name`. Copiez un seul des deux dossiers dans le jeu, `dist/cpp/counter/` ou `dist/rust/counter/`.',
    'Cocos Creator': 'Cocos Creator',
    'On macOS, the [Cocos Creator extension](/extensions/cocos/) maps each destination in `files` to a source under `root`. It packages the TypeScript, CMake and native sources in `Counter-Creator-3.8.7.zip` without compiling them.':
        'Sous macOS, l’[extension Cocos Creator](/extensions/cocos/) associe chaque destination de `files` à un fichier source sous `root`. Elle regroupe les sources TypeScript, CMake et natives dans `Counter-Creator-3.8.7.zip` sans les compiler.',
    'Each source must be nonempty and at most 1 MiB, with a total limit of 32 MiB. First export the macOS project so that `native/engine/mac/CMakeLists.txt` exists.':
        'Chaque fichier source doit être non vide et faire au plus 1 Mio, dans la limite de 32 Mio au total. Exportez d’abord le projet macOS pour créer `native/engine/mac/CMakeLists.txt`.',
    'Install `zip` and `unzip`. To add a trusted archive to an exported Creator 3.8.7 project, call the named export `install(project, archive, { name: "Counter", files: Object.keys(files) })`. It preserves local edits.':
        'Installez `zip` et `unzip`. Pour ajouter une archive de confiance à un projet exporté depuis Creator 3.8.7, appelez l’export nommé `install(project, archive, { name: "Counter", files: Object.keys(files) })`. Vos modifications locales sont préservées.',
    'Steam Deck': 'Steam Deck',
    'The [Steam Deck extension](/extensions/steam-deck/) uses `tar` on macOS or Linux to package the entire `export/` directory. Supply a Linux x64 executable linked statically or against glibc. Exclude symlinks and reserve `launch.sh` for the launcher.':
        'Sous macOS ou Linux, l’[extension Steam Deck](/extensions/steam-deck/) utilise `tar` pour archiver tout le dossier `export/`. Fournissez un exécutable Linux x64 lié statiquement ou à la glibc. Excluez les liens symboliques et réservez `launch.sh` au lanceur.',
    'Replace the sample IDs. The `.steam.tar.gz` archive includes a local SteamPipe preview. The build runs without signing in or uploading files. If your Linux x64 app already declares its executable, use its existing `output` with `steamDeck({ appId, depotId })` and omit `deckGame()`.':
        'Remplacez les identifiants de l’exemple. L’archive `.steam.tar.gz` contient un aperçu local de SteamPipe. La compilation se fait sans connexion à un compte ni envoi de fichiers. Si votre application Linux x64 déclare déjà son exécutable, gardez la valeur actuelle de `output` et l’appel à `steamDeck({ appId, depotId })` et omettez `deckGame()`.',
    'Type declarations': 'Déclarations de types',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        'Utilisez `sync` ou `promise` comme style des déclarations générées. Avec `-sJSPI` dans `linkFlags`, c’est `promise` d’office.',
    'License metadata': 'Métadonnées de licence',
    'Tag identifying the source revision in the license information.':
        'Tag qui identifie la révision des sources dans les informations de licence.',
    'Runtime settings': 'Paramètres d’exécution',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        'Un build peut cibler plusieurs plateformes à la fois. [Sélectionnez une sortie sur la ligne de commande](/reference/cli/build/) pour le restreindre. Configurez les workers et les fichiers à l’initialisation du module.',
    none: 'néant',
    App: 'App',
    Export: 'Exporter',
};
