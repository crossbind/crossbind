// The guide's "CLI" page (src/guide/pages/cli.js) in French, keyed by its English.
export default {
    CLI: 'CLI',
    'Every crossbind command and its options.': 'Toutes les commandes crossbind et leurs options.',
    'The `crossbind` command builds native code, builds and opens apps, and manages extensions, licenses, build containers and settings. Bundler plugins and React Native run `crossbind build` for you.':
        'La commande `crossbind` compile le code natif, crée et ouvre des apps, et gère les extensions, les licences, les conteneurs de build et les paramètres. Les plugins de bundler et React Native lancent `crossbind build` pour vous.',
    'Commands at a glance': 'Les commandes en bref',
    Command: 'Commande',
    Does: 'Rôle',
    'compiles the project': 'compile le projet',
    'builds an app, opens it on the dev server, or makes the key pair for its updates':
        'crée une app, l’ouvre sur le serveur de développement ou génère la paire de clés de ses mises à jour',
    'installs an extension and adds it to `crossbind.config.js`':
        'installe une extension et l’ajoute à `crossbind.config.js`',
    'lists the licenses of the native dependencies': 'liste les licences des dépendances natives',
    'deletes the dependencies built from source': 'supprime les dépendances compilées depuis les sources',
    'manages the toolchain containers': 'gère les conteneurs des toolchains',
    'starts, removes or scaffolds build runners': 'démarre, supprime ou génère des runners de build',
    'checks this machine and the project for what a build needs':
        'vérifie que cette machine et le projet ont ce dont un build a besoin',
    'your crossbind cloud account': 'votre compte crossbind cloud',
    'the machine settings in `~/.crossbind/config.json`': 'les paramètres locaux dans `~/.crossbind/config.json`',
    'Run it from a package script or with `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` and `--version` (`-V`) work anywhere; the other commands need a project in the current folder. `--help` after a command lists its options. Set `DEBUG=1` to see the whole error of a failure.':
        'Lancez-la depuis un script du paquet ou avec `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` et `--version` (`-V`) fonctionnent partout\u202f; les autres commandes exigent un projet dans le dossier courant. `--help` après une commande liste ses options. Définissez `DEBUG=1` pour voir l’erreur complète d’un échec.',
    build: 'build',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, ou `host` pour la plateforme de bureau de cette machine.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`, `wasi`, `android` et `ios`\u202f; les plateformes de bureau ne sont compilées que si elles sont nommées',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` ou `x64`.',
    'every arch but `wasm64`': 'toutes les architectures sauf `wasm64`',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st` (monothread) ou `mt` (multithread).',
    both: 'les deux',
    '`release` or `debug`.': '`release` ou `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'Les binaires à produire\u00a0: `browser`, `edge`, `node`, `native`, `wasi`, `http` ou `app`. Voir ci-dessous.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`target.runtimeEnv` de `crossbind.config.js`\u202f; sans cette clé, seulement les archives',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        'Compile depuis les sources, dans `.crossbind/deps/`, toutes les dépendances avec `all`, ou celles qui sont nommées (séparées par des virgules). `CROSSBIND_REBUILD_DEPS` fait de même.',
    'the prebuilt dependencies': 'les dépendances précompilées',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'Expose aussi à JavaScript ce qu’importe le JavaScript de l’app dans un module `browser` et écrit `browser/imports.json`, pour une page qui résout elle-même ses imports, comme le fait le playground. Avec un bundler, le plugin s’en charge.',
    'a `browser` module binds only the headers in `paths.native`':
        'un module `browser` n’expose que les fichiers d’en-tête de `paths.native`',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'Une option de liste accepte des virgules ou des répétitions\u00a0: `-p darwin,linux` ou `-p darwin -p linux`. Toutes les combinaisons n’existent pas\u00a0: `android`, `ios` et les plateformes de bureau ne se compilent qu’en `mt`, `wasi` et `edge` sont monothread, et `ios` et `darwin` ne se compilent que sur un Mac (ailleurs, elles sont ignorées).',
    'What `-e` makes on each platform:': 'Ce que produit `-e` sur chaque plateforme\u00a0:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        'Sur `wasm`\u00a0: `browser`, `edge` et `node` produisent chacun un module et son loader.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'Sur une plateforme de bureau\u00a0: `node` produit un addon Node-API, `native` un exécutable.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        'Sur `wasi`\u00a0: `wasi` produit une commande, `http` un composant wasi:http.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'Sur toute plateforme d’app\u00a0: `app` produit l’app sans sa page, que `app build` ajoute. Il s’agit de l’app elle-même sur `darwin`, `linux` et `win32`, et d’un projet Xcode ou Gradle sur `ios` et `android`.',
    'Android and iOS take no other value: React Native links their archives.':
        'Android et iOS n’acceptent aucune autre valeur\u00a0: React Native lie leurs archives.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        'Plus de détails dans [Navigateur](/guide/browser/), [Node.js](/guide/node/) et [Exécutables](/guide/executables/).',
    '**What it touches:**': '**Ce à quoi elle touche\u00a0:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        'Chaque étape s’exécute dans un conteneur de l’image épinglée de la toolchain, ou là où l’envoient les [builds distants](/guide/remote-builds/). `ios` et `darwin` se compilent avec Xcode sur le Mac.',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        'Elle écrit le cache dans `.crossbind/`, le dossier de sortie (`paths.output`, par défaut `.crossbind/build`) et des caches partagés dans `~/.crossbind/cache/`, que vous pouvez supprimer dès qu’aucun build n’est en cours\u202f; un conteneur `DOCKER_EXEC` est ensuite recréé.',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        'Dans un projet qui utilise des paquets Conan ou des crates, `conan.lock` et `crossbind.cargo.lock` apparaissent à côté de sa configuration.',
    'It downloads the crates, Conan packages and sources a build needs.':
        'Elle télécharge les crates, les paquets Conan et les sources dont un build a besoin.',
    app: 'app',
    'Opens the app on the dev server. Editing the page reloads it; editing native code rebuilds the host and opens the app again.':
        'Ouvre l’app sur le serveur de développement. Modifier la page la recharge\u202f; modifier le code natif recompile l’hôte et rouvre l’app.',
    'Opens an iOS app on the connected iPhone or iPad, or the one named, instead of the Simulator.':
        'Ouvre une app iOS sur l’iPhone ou l’iPad connecté, ou sur celui qui est nommé, au lieu du simulateur.',
    'Builds the page and the host and writes the app to `dist/`.':
        'Compile la page et l’hôte, et écrit l’app dans `dist/`.',
    "Says which keys sign the app and where each is kept. `app key upload` makes this machine's upload key for Google Play; `app key updater` prints a new key pair for a desktop app's updates: the public key for `updater({ publicKey })`, the private key for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.":
        'Indique quelles clés signent l’app et où chacune est conservée. `app key upload` crée la clé d’importation Google Play de cette machine\u202f; `app key updater` affiche une nouvelle paire de clés pour les mises à jour d’une app de bureau\u00a0: la clé publique pour `updater({ publicKey })`, la clé privée pour `CROSSBIND_UPDATER_PRIVATE_KEY` là où l’app est compilée.',
    "`app` runs the project's tool, with `crossbind()` in its config: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup or Rolldown, or the command `app({ build })` names in `crossbind.config.js`, as an esbuild or Bun script. `-p` is `macos`, `linux`, `windows`, `ios` or `android`; without it, crossbind takes `CROSSBIND_APP_PLATFORM`, else this machine's desktop platform. The tool's own options, such as `--port` or `--mode`, pass through to it.":
        '`app` lance l’outil du projet, avec `crossbind()` dans sa configuration\u00a0: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup ou Rolldown, ou la commande que nomme `app({ build })` dans `crossbind.config.js`, comme un script esbuild ou Bun. `-p` vaut `macos`, `linux`, `windows`, `ios` ou `android`\u202f; sans cette option, crossbind prend `CROSSBIND_APP_PLATFORM`, sinon la plateforme de bureau de cette machine. Les options propres à l’outil, comme `--port` ou `--mode`, lui sont transmises.',
    "What each platform's build writes is listed in [Apps](/guide/apps/#develop). `app build -p android` signs with this machine's debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.":
        'Ce qu’écrit le build de chaque plateforme est listé dans [Apps](/guide/apps/#develop). `app build -p android` signe avec la clé de débogage de cette machine, ou avec la clé d’importation que désignent `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` et `CROSSBIND_ANDROID_KEYSTORE_PASSWORD`, et écrit alors aussi `dist/<name>-android.aab`, le bundle qu’accepte Google Play.',
    "**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android's Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine's `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.":
        '**Ce à quoi elle touche\u00a0:** les apps Linux, Windows et Android se compilent dans les images Docker épinglées, et exigent donc `RUNNER=DOCKER_RUN` ou `DOCKER_EXEC`. Les caches Gradle d’Android restent dans `~/.crossbind/cache/android/` et sa clé de débogage dans `~/.crossbind/android/`. Une app Android s’ouvre via l’outil `adb` de cette machine, que crossbind n’installe pas. Avec `--device`, Xcode signe l’app pour son équipe avec un compte auquel Xcode est connecté, et enregistre l’appareil auprès de cette équipe.',
    add: 'add',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'Installe un paquet d’extension (un nom, `name@version` ou un chemin) avec le gestionnaire de paquets de votre projet et l’ajoute à `extensions` dans `crossbind.config.js`. Une bibliothèque arrive avec ses paquets pour les plateformes que compile le projet, ou celles que nomme `-p`. Le relancer pour le même paquet ne change rien. Sous Windows, le nom ou le chemin ne peut contenir ni espaces, ni guillemets, ni d’autres caractères que lit le shell.',
    licenses: 'licenses',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'Affiche chaque dépendance native embarquée avec sa licence SPDX, sa version native et l’URL de ses sources, et marque d’un `!` celles qui sont sous copyleft. Elle n’écrit un fichier que si une option le demande.',
    'Writes a third-party notices file in Markdown.':
        'Écrit un fichier de mentions de licence des composants tiers, en Markdown.',
    'Writes a CycloneDX SBOM.': 'Écrit un SBOM CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`, ou le chemin indiqué dans `crossbind.provenance.sbom` du paquet',
    'Writes the list with each license text.': 'Écrit la liste avec le texte de chaque licence.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Se termine avec un code non nul quand un champ de licence manque ou n’est pas un SPDX valide. Avec `-e`, aussi quand il manque au binaire une mention qu’exige la licence d’une bibliothèque d’exécution embarquée.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Ajoute ce que le binaire de cette plateforme lie statiquement en dehors du graphe des paquets\u00a0: les copies embarquées et la bibliothèque d’exécution de la toolchain.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Ajoute la bibliothèque d’exécution de crossbind qu’un addon pour `--platform` intègre à la compilation\u202f; sans `--platform`, celle qu’embarque son loader.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Ajoute ce qu’une app embarque en plus de ses paquets\u00a0: la bibliothèque d’exécution de crossbind, Hermes, le fichier `jsi.cpp` de JSI et webview/webview, pour l’app que nomme `--platform`.',
    "Adds musl's libc, which a static musl executable links.":
        'Ajoute la libc de musl, à laquelle est lié un exécutable musl statique.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'Avec `-e node`\u00a0: écrit, pour un paquet Node-API, son fichier `LICENSE`, son `sbom.cdx.json` et le champ de licence de son `package.json`.',
    'clean-deps': 'clean-deps',
    '`crossbind clean-deps [names...]` deletes the dependencies `--rebuild-deps` built from source (`.crossbind/deps/`), or only the ones named. The next build uses their prebuilt archives again.':
        '`crossbind clean-deps [names...]` supprime les dépendances que `--rebuild-deps` a compilées depuis les sources (`.crossbind/deps/`), ou seulement celles qui sont nommées. Le build suivant réutilise leurs archives précompilées.',
    docker: 'docker',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Un conteneur par image de toolchain et par projet. `[image]` vaut `web` (par défaut), `android`, `android-app`, `linux` ou `windows`.',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'crée le conteneur persistant dans lequel `RUNNER=DOCKER_EXEC` exécute les étapes',
    'starts it': 'le démarre',
    'stops it': 'l’arrête',
    'removes it': 'le supprime',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'exécute un programme dans l’image web comme le ferait une étape de build, dans `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'Le mode par défaut, `RUNNER=DOCKER_RUN`, n’a besoin d’aucune de ces commandes\u00a0: il démarre un nouveau conteneur de l’image épinglée à chaque étape.',
    runner: 'runner',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'Démarre `crossbind-local-runner-<role>` dans le Docker local et affiche les commandes qui y dirigent les builds.',
    'Stops and removes that container.': 'Arrête et supprime ce conteneur.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        'Écrit un dossier à déployer sur `fly`, `cloudflare`, `cloudrun` ou `azure` et affiche ses étapes avec un nouveau jeton. Elle ne démarre rien.',
    'Their options:': 'Leurs options\u00a0:',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'La toolchain du runner\u00a0: `web`, `android`, `linux` ou `windows`. Toutes les commandes runner l’acceptent.',
    '`start`: the port it listens on.': '`start`\u00a0: le port sur lequel il écoute.',
    '8787 to 8790, by role': 'de 8787 à 8790, selon le rôle',
    '`start`: the address it listens on.': '`start`\u00a0: l’adresse sur laquelle il écoute.',
    '`start`: the token builds send to it.': '`start`\u00a0: le jeton que les builds lui envoient.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`, sinon un nouveau jeton',
    '`init`: the folder to write.': '`init`\u00a0: le dossier à écrire.',
    '`init` for `cloudflare` only: 1 to 4 vCPUs.': '`init` pour `cloudflare` uniquement\u00a0: de 1 à 4 vCPU.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'Comment les builds utilisent un runner\u00a0: [Builds distants](/guide/remote-builds/#own-runner).',
    doctor: 'doctor',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Vérifie que cette machine et le projet du dossier courant ont ce dont les builds de crossbind ont besoin\u00a0: Node\u202f; Docker, ou les runners de `RUNNER=REMOTE`\u202f; sur un Mac, Xcode, CMake et `@crossbind/bridge-tools`\u202f; que la configuration et les extensions du projet se chargent\u202f; et, pour une app, son outil, `adb` et ce dont chaque installateur a besoin. Une extension peut ajouter ses propres vérifications\u202f; par exemple, `@crossbind/extension-conan` vérifie le `conan` du `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Chaque vérification affiche une ligne\u00a0: `✓` quand elle réussit, `!` pour un avertissement, qui arrête certains builds, ou `✗` pour un problème, qui arrête un build, avec ce qu’il faut faire. La commande se termine avec le code de sortie 1 en cas de problème. Elle ne demande rien et ne modifie rien, donc la CI peut aussi l’exécuter\u202f; hors d’un projet, elle ne vérifie que la machine. Pour les stores et les clés qui signent l’app, lancez `crossbind app store` et `crossbind app key`.',
    'login, logout, usage, account': 'login, logout, usage, account',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Se connecte à crossbind cloud\u00a0: saisissez le code affiché sur crossbind.dev/device, en vous y connectant avec Apple, Google ou GitHub, puis tapez le nombre qu’affiche la page\u202f; la commande a donc besoin d’un terminal. Le jeton est conservé dans `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Oublie et révoque le jeton de cette machine. `--all` révoque les jetons de toutes les machines connectées au compte.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'Le temps de build cloud du mois par image et ce qu’il en reste, et les compilations du Playground qui restent pour aujourd’hui.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Supprime le compte et déconnecte toutes les machines. Sans `--yes`, rien n’est supprimé.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Elles communiquent avec `CLOUD_URL`\u00a0: `https://api.crossbind.dev`, sauf si `~/.crossbind/config.json` ou `CROSSBIND_CLOUD_URL` en désigne une autre. Les limites, et ce que conserve le cloud\u00a0: [Builds distants](/guide/remote-builds/#cloud).',
    config: 'config',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'Affiche la valeur et la valeur par défaut de `<key>` et de chaque clé dont le nom contient cette chaîne.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'Définit une clé dans `~/.crossbind/config.json`. Une clé inconnue est refusée.',
    'Removes a key, so its default applies again.':
        'Supprime une clé, pour que sa valeur par défaut s’applique de nouveau.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'Affiche les paramètres locaux (`system`, par défaut). `all` y ajoute la configuration résolue du projet et `project` n’affiche que celle-ci\u202f; les deux exigent donc un projet.',
    'Lists every key with its description and default.':
        'Liste toutes les clés avec leur description et leur valeur par défaut.',
    'The keys:': 'Les clés\u00a0:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Où s’exécutent les étapes de la toolchain\u00a0: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` ou `REMOTE`. Variable d’environnement\u00a0: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'Adresses des runners pour `RUNNER=REMOTE`. Variables d’environnement\u00a0: les mêmes noms avec le préfixe `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'L’instance crossbind cloud qu’utilisent les commandes de compte et les builds cloud. Variable d’environnement\u00a0: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.':
        'L’équipe de développement Xcode avec laquelle les builds iOS sont signés.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'Un wasi-sdk local, version 34 ou ultérieure, pour les builds WASI avec `RUNNER=LOCAL`. Variable d’environnement\u00a0: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Un préfixe de registre depuis lequel télécharger les images épinglées\u202f; le digest de la version reste le même. Variable d’environnement\u00a0: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Une image à utiliser à la place de l’image épinglée. Sans le digest de la version, les builds ne sont plus reproductibles. Variables d’environnement\u00a0: `CROSSBIND_IMAGE_WEB` et ses équivalents.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Les jetons des runners ne sont pas des clés\u00a0: `CROSSBIND_TOKEN` et `CROSSBIND_TOKEN_<IMAGE>` ne viennent que de l’environnement.',
    'npm create crossbind': 'npm create crossbind',
    'A separate package, `create-crossbind`, scaffolds a project from a template. It asks for a name, a folder and a template, and arguments answer in order: `<dir> <group> <framework|variant> [<variant>]`. The groups are Web, Mobile, Desktop, Backend, Cloud, Native, Library and Extension; `-- --help` lists every template. It writes the folder and prints the next steps; it installs nothing.':
        'Un paquet distinct, `create-crossbind`, génère un projet à partir d’un modèle. Il demande un nom, un dossier et un modèle, et les arguments éventuels y répondent dans l’ordre\u00a0: `<dir> <group> <framework|variant> [<variant>]`. Les groupes sont «\u00a0Web\u00a0», «\u00a0Mobile\u00a0», «\u00a0Desktop\u00a0», «\u00a0Backend\u00a0», «\u00a0Cloud\u00a0», «\u00a0Native\u00a0», «\u00a0Library\u00a0» et «\u00a0Extension\u00a0»\u202f; `-- --help` liste tous les modèles. Il écrit le dossier et affiche les étapes suivantes\u202f; il n’installe rien.',
};
