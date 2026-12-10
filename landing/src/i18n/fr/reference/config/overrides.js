// The reference's "Override points" page (src/reference/pages/config/overrides.js) in French, keyed by its English.
export default {
    '33': '33',
    'Override points': 'Points de remplacement',
    'The sixteen places a build can be changed, from the least invasive to the most, and the defaults they change.':
        'Les seize endroits où un build peut être modifié, du moins invasif au plus invasif, et les valeurs par défaut qu’ils changent.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. These are the sixteen places to change one, in five layers from the least invasive to the most; start with the least invasive one that does the job.':
        'crossbind choisit une valeur par défaut pour chaque flag de build, variable d’environnement, chemin et toolchain. Voici les seize endroits où en changer une, en cinq couches, de la moins invasive à la plus invasive\u202f; commencez par la moins invasive qui fait l’affaire.',
    'Layer 1: Target filter (narrow the build matrix)':
        'Couche 1\u00a0: filtre de cibles (restreindre la matrice de build)',
    '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}':
        '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}',
    'Restrict which built-in targets build. It changes no default; it skips the targets you do not need.':
        'Restreint les cibles intégrées qui sont compilées. Ne change aucune valeur par défaut\u202f; ignore les cibles dont vous n’avez pas besoin.',
    "When to reach for this **first**: shipping faster (don't build iOS for an internal Node tool), or constraining a per-package build (a wasm-only package has no reason to define ios/android variants).":
        'Quand y recourir **en premier**\u00a0: pour livrer plus vite (ne compilez pas iOS pour un outil Node interne), ou pour restreindre un build par paquet (un paquet uniquement wasm n’a aucune raison de définir des variantes ios/android).',
    'Layer 2: Per-target declarative overrides': 'Couche 2\u00a0: remplacements déclaratifs par cible',
    '2. targetSpecs[].specs.cmake.compileOptions': '2. targetSpecs[].specs.cmake.compileOptions',
    "Add compiler flags to the sources crossbind compiles with its own CMakeLists (your native sources and the generated bindings) for matching targets. Entries from dependencies are added too. CMake configure flags (`-D…`) for an upstream library belong in its recipe's `getBuildParams` (#11); an array under `specs.cmake` is rejected.":
        'Ajoute des flags du compilateur aux sources que crossbind compile avec ses propres CMakeLists (vos sources natives et les bindings générés) pour les cibles correspondantes. Les entrées des dépendances sont ajoutées aussi. Les flags de configuration CMake (`-D…`) d’une bibliothèque amont vont dans le `getBuildParams` de sa recette (#11)\u202f; un tableau sous `specs.cmake` est rejeté.',
    '3. targetSpecs[].specs.binary.emccFlags': '3. targetSpecs[].specs.binary.emccFlags',
    'Append `-s` / `-O` flags to emcc command. Wasm only.':
        'Ajoute des flags `-s` / `-O` à la commande emcc. Wasm uniquement.',
    '4. targetSpecs[].specs.env': '4. targetSpecs[].specs.env',
    'Environment variables of the running module. A value can be a pure function of `(state, target)`, which crossbind calls wherever it reads the env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), and `_CROSSBIND_DATA_PATH_` in a value becomes the runtime data folder. `crossbind.config.js` has no top-level `env`.':
        'Variables d’environnement du module en cours d’exécution. Une valeur peut être une fonction pure de `(state, target)`, que crossbind appelle partout où il lit l’environnement ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), et `_CROSSBIND_DATA_PATH_` dans une valeur devient le dossier de données à l’exécution. `crossbind.config.js` n’a pas d’`env` de premier niveau.',
    '5. targetSpecs[].specs.data': '5. targetSpecs[].specs.data',
    'Bundle data files into the `.data` preload.': 'Intègre des fichiers de données au préchargement `.data`.',
    '6. targetSpecs[].specs.ignoreLibName': '6. targetSpecs[].specs.ignoreLibName',
    'Suppress specific `.a` names from the link line. Use when an upstream lib clashes with another transitive dep.':
        'Retire des noms de `.a` précis de la ligne d’édition de liens. À utiliser quand une bibliothèque amont entre en conflit avec une autre dépendance transitive.',
    'Layer 3: crossbind.config.js global': 'Couche 3\u00a0: crossbind.config.js global',
    '7. functions.isEnabled: (target) => boolean': '7. functions.isEnabled: (target) => boolean',
    'Override the default "is this target buildable?" check (default: returns true if the target\'s output binary already exists). Useful for skipping heavy targets in CI subsets.':
        'Remplace la vérification par défaut «\u00a0cette cible peut-elle être compilée\u202f?\u00a0» (par défaut\u00a0: renvoie true si le binaire de sortie de la cible existe déjà). Utile pour ignorer les cibles lourdes dans des sous-ensembles de CI.',
    '8. extensions: [...], without and overrides': '8. extensions\u00a0: [...], without et overrides',
    "`extensions` lists what the project builds with: libraries, package sources, languages and an app's extensions, each called with its options, as `gdal({ features: ['jpeg2000'] })` ([The graph](/reference/extension-api/libraries/#the-graph)). A library's platform packages link in the order their `package.json` files give (pnpm topological per ADR-0002), and a library of the graph whose `target.runtime` is `'mt'` auto-promotes you to `mt`.":
        "`extensions` liste ce avec quoi le projet se construit\u00a0: bibliothèques, sources de paquets, langages et extensions d’une app, chacune appelée avec ses options, comme `gdal({ features: ['jpeg2000'] })` ([Le graphe](/reference/extension-api/libraries/#the-graph)). Les paquets de plateforme d’une bibliothèque sont liés dans l’ordre que donnent leurs fichiers `package.json` (ordre topologique de pnpm, selon l’ADR-0002), et une bibliothèque du graphe dont le `target.runtime` est `'mt'` vous fait passer automatiquement en `mt`.",
    "`without: ['lerc']` leaves out a library or an extension the graph would bring, and `overrides: { proj: { getBuildParams } }` rebuilds a library from source with other flags ([Customizing a build](/guide/customizing-a-build/)). Both are read in the project being built alone.":
        "`without: ['lerc']` exclut une bibliothèque ou une extension qu’apporterait le graphe, et `overrides: { proj: { getBuildParams } }` recompile une bibliothèque depuis les sources avec d’autres flags ([Personnaliser un build](/guide/customizing-a-build/)). Les deux ne sont lus que dans le projet en cours de build.",
    '9. paths.cmake': '9. paths.cmake',
    "Point at a custom `CMakeLists.txt` instead of the project default. Rarely needed: crossbind's bundled CMakeLists works for almost every project.":
        'Pointe vers un `CMakeLists.txt` personnalisé au lieu de celui du projet par défaut. Rarement nécessaire\u00a0: le CMakeLists fourni avec crossbind convient à presque tous les projets.',
    'Layer 4: crossbind.build.js hooks (package authors only)':
        'Couche 4\u00a0: hooks de crossbind.build.js (auteurs de paquets uniquement)',
    "These are for the authors of the library families in `extensions/`, wrapping an upstream library. Consumer apps don't write `crossbind.build.js`.":
        'Ils s’adressent aux auteurs des familles de bibliothèques de `extensions/`, qui enveloppent une bibliothèque amont. Les apps qui les utilisent n’écrivent pas de `crossbind.build.js`.',
    '10. getURL: (version) => string': '10. getURL: (version) => string',
    'Source acquisition: the CLI downloads the tarball at this URL and extracts it.':
        'Récupération des sources\u00a0: la CLI télécharge l’archive tar à cette URL et l’extrait.',
    '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]':
        '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]',
    "Returns flags appended to `cmake configure` (or `configureProgram`, default `./configure`, if `buildType: 'configure'`). Receives the current `target`, this target's dependency paths (`depPaths.<libName>.header`, `.lib`), the library extension (`'so'` on Android, `'a'` elsewhere) and the target's build directory.":
        "Renvoie des flags ajoutés à `cmake configure` (ou à `configureProgram`, par défaut `./configure`, si `buildType: 'configure'`). Reçoit la `target` courante, les chemins des dépendances de cette cible (`depPaths.<libName>.header`, `.lib`), l’extension des bibliothèques (`'so'` sur Android, `'a'` ailleurs) et le dossier de build de la cible.",
    '12. getExtraLibs: (target) => string[]': '12. getExtraLibs: (target) => string[]',
    'Returns extra libs to add to the link line beyond what `dependencies` already wires up.':
        'Renvoie des bibliothèques supplémentaires à ajouter à la ligne d’édition de liens, en plus de ce que `dependencies` relie déjà.',
    '13. env: ((target) => string[]) | string[]': '13. env: ((target) => string[]) | string[]',
    'Build-time env vars (CFLAGS, CXXFLAGS, LDFLAGS as string literals). Different from `targetSpecs[].specs.env` (#4), which is runtime.':
        'Variables d’environnement du build (CFLAGS, CXXFLAGS, LDFLAGS sous forme de chaînes littérales). À distinguer de `targetSpecs[].specs.env` (#4), qui s’applique à l’exécution.',
    '14. replaceList: [{regex, replacement, paths}] or sourceReplaceList: (target, depPaths) => Array<...>':
        '14. replaceList\u00a0: [{regex, replacement, paths}] ou sourceReplaceList\u00a0: (target, depPaths) => Array<...>',
    "Patch upstream source via regex. Use when the upstream lib has CPU intrinsics, raw pointers, or platform-specific assembly that doesn't compile for your target.":
        'Patche les sources amont par regex. À utiliser quand la bibliothèque amont contient des intrinsèques CPU, des pointeurs bruts ou de l’assembleur propre à une plateforme qui ne se compile pas pour votre cible.',
    'Real example: gdal-wasm uses this to gate CPU intrinsics; curl-wasm uses it to swap socket calls for `emscripten_fetch`.':
        'Exemple réel\u00a0: gdal-wasm l’utilise pour conditionner des intrinsèques CPU\u202f; curl-wasm l’utilise pour remplacer les appels de socket par `emscripten_fetch`.',
    "`replaceList` patches the extracted source once, for every target. `sourceReplaceList` runs per target in a `configure` build, on the target's copy of the source.":
        '`replaceList` patche les sources extraites une seule fois, pour toutes les cibles. `sourceReplaceList` s’exécute par cible dans un build `configure`, sur la copie des sources propre à la cible.',
    "An upstream fix the pinned release lacks goes in `patches` instead, as the unified diff upstream published: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. It is applied with `git apply` before `replaceList`, and a patch that does not apply stops the build ([crossbind.build.js](/reference/config/crossbind-build/)).":
        "Un correctif amont qui manque à la version épinglée va plutôt dans `patches`, sous la forme du diff unifié publié par le projet amont\u00a0: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. Il est appliqué avec `git apply` avant `replaceList`, et un patch qui ne s’applique pas arrête le build ([crossbind.build.js](/reference/config/crossbind-build/)).",
    '15. beforeRun: (cmakeDir) => Array<{program, parameters}>':
        '15. beforeRun: (cmakeDir) => Array<{program, parameters}>',
    'Run shell commands before cmake configure (e.g. `autoreconf -fi` for autotools projects).':
        'Exécute des commandes shell avant la configuration cmake (par exemple `autoreconf -fi` pour les projets autotools).',
    "16. copyToSource / copyToDist: { 'src': ['dest', ...] }":
        "16. copyToSource / copyToDist: { 'src': ['dest', ...] }",
    "`copyToSource` injects files into the build dir before configure (gdal's empty.cpp linker hint). `copyToDist` ships extra files alongside artifacts (openssl's cacert.pem).":
        '`copyToSource` injecte des fichiers dans le dossier de build avant la configuration (l’indice empty.cpp de gdal pour l’éditeur de liens). `copyToDist` livre des fichiers supplémentaires à côté des artefacts (le cacert.pem d’openssl).',
    'Layer 5: System (machine-wide)': 'Couche 5\u00a0: système (pour toute la machine)',
    '~/.crossbind/config.json: host-wide keys': '~/.crossbind/config.json\u00a0: clés valables pour toute la machine',
    'Required for iOS device builds (not the simulator).':
        'Requis pour les builds iOS sur appareil (pas pour le simulateur).',
    "This machine's upload key, which signs an Android app's release and its bundle; `crossbind app key upload` sets it ([The upload key](/guide/google-play/#upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.":
        'La clé d’importation de cette machine, qui signe le build de production d’une app Android et son bundle\u202f; `crossbind app key upload` la définit ([La clé d’importation](/guide/google-play/#upload-key)). Environnement\u00a0: `CROSSBIND_ANDROID_KEYSTORE`.',
    "The upload key's alias in `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'L’alias de la clé d’importation dans `ANDROID_KEYSTORE`. Environnement\u00a0: `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The `.p8` file of an App Store Connect API key, with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go in place of Xcode's account and Apple notarizes a macOS app ([Signing a macOS app](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` keeps its full path and refuses the key's own text. Env: `CROSSBIND_APPLE_API_KEY`.":
        'Le fichier `.p8` d’une clé d’API App Store Connect, avec laquelle `crossbind app store --send` et `crossbind app release` atteignent App Store Connect, avec laquelle les envois se font à la place du compte de Xcode, et avec laquelle Apple notarise une app macOS ([Signer une app macOS](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` conserve son chemin complet et refuse le texte de la clé lui-même. Environnement\u00a0: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.":
        'L’ID de la clé, qu’indique le nom du fichier quand celui-ci est `AuthKey_<key id>.p8`. Environnement\u00a0: `CROSSBIND_APPLE_API_KEY_ID`.',
    "The key's issuer ID, which App Store Connect shows above its keys. Env: `CROSSBIND_APPLE_API_ISSUER`.":
        'L’ID de l’émetteur (Issuer ID) de la clé, qu’App Store Connect affiche au-dessus de ses clés. Environnement\u00a0: `CROSSBIND_APPLE_API_ISSUER`.',
    "Where toolchain steps run. `'DOCKER_EXEC'` reuses a long-lived container that you create yourself. crossbind never creates one; when it is missing or wrong, it prints the exact `docker run` command, name and both mounts. `'LOCAL'` skips Docker and needs every toolchain installed. `'REMOTE'` sends each image's steps to that image's runner, without waiting on the lock below, and stops a step whose image has no address ([Remote builds](/guide/remote-builds/)). On a Mac, `@crossbind/bridge-tools` makes every bridge but Android's under any runner, so a macOS or iOS build, which Xcode compiles, runs on the Mac alone. Under either Docker runner, builds running at the same time compile one at a time, as their containers share the memory of Docker's VM; a waiting build says so and names `~/.crossbind/docker-compile.lock`. Env: `CROSSBIND_RUNNER`.":
        "L’endroit où s’exécutent les étapes de toolchain. `'DOCKER_EXEC'` réutilise un conteneur de longue durée que vous créez vous-même. crossbind n’en crée jamais\u202f; quand il manque ou ne convient pas, il affiche la commande `docker run` exacte, le nom et les deux montages. `'LOCAL'` se passe de Docker et demande que toutes les toolchains soient installées. `'REMOTE'` envoie les étapes de chaque image au runner de cette image, sans attendre le verrou décrit plus bas, et arrête une étape dont l’image n’a pas d’adresse ([Builds distants](/guide/remote-builds/)). Sur un Mac, `@crossbind/bridge-tools` crée tous les bridges sauf celui d’Android, quel que soit le runner\u00a0: un build macOS ou iOS, que compile Xcode, s’exécute donc sur le Mac seul. Avec l’un ou l’autre runner Docker, les builds lancés en même temps compilent l’un après l’autre, car leurs conteneurs partagent la mémoire de la VM de Docker\u202f; un build en attente l’indique et nomme `~/.crossbind/docker-compile.lock`. Environnement\u00a0: `CROSSBIND_RUNNER`.",
    "Under `RUNNER=REMOTE`, the address of that image's runner. Its token comes only from `CROSSBIND_TOKEN_<IMAGE>` in the environment. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.":
        'Avec `RUNNER=REMOTE`, l’adresse du runner de cette image. Son jeton provient uniquement de `CROSSBIND_TOKEN_<IMAGE>` dans l’environnement. Environnement\u00a0: `CROSSBIND_REMOTE_URL_<IMAGE>`.',
    'Under `RUNNER=REMOTE`, the runner of every image without an address of its own; its token comes from `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.':
        'Avec `RUNNER=REMOTE`, le runner de toute image sans adresse propre\u202f; son jeton provient de `CROSSBIND_TOKEN`. Environnement\u00a0: `CROSSBIND_REMOTE_URL`.',
    'A registry prefix to pull the build images from, such as `registry.example.dev/crossbind`. crossbind appends the release digest, so builds stay reproducible. Env: `CROSSBIND_REGISTRY_MIRROR`.':
        'Un préfixe de registre depuis lequel télécharger les images de build, comme `registry.example.dev/crossbind`. crossbind y ajoute le digest de la version, si bien que les builds restent reproductibles. Environnement\u00a0: `CROSSBIND_REGISTRY_MIRROR`.',
    'The image for wasm and wasi builds instead of the pinned one. A reference without the release digest loses the reproducibility guarantee. Env: `CROSSBIND_IMAGE_WEB`.':
        'L’image des builds wasm et wasi à la place de l’image épinglée. Une référence sans le digest de la version perd la garantie de reproductibilité. Environnement\u00a0: `CROSSBIND_IMAGE_WEB`.',
    'The same, for android builds. Env: `CROSSBIND_IMAGE_ANDROID`.':
        'Idem, pour les builds android. Environnement\u00a0: `CROSSBIND_IMAGE_ANDROID`.',
    'The same, for Android apps, which build and package in the android-app image. Env: `CROSSBIND_IMAGE_ANDROID_APP`.':
        'Idem, pour les apps Android, qui se compilent et s’empaquettent dans l’image android-app. Environnement\u00a0: `CROSSBIND_IMAGE_ANDROID_APP`.',
    "Environment only. An image of this machine's Docker that builds of that image mount as Rust's tool image, to test one. It loses the reproducibility guarantee. Mounting an image takes Docker Engine 28 or later.":
        'Environnement uniquement. Une image du Docker de cette machine que les builds de cette image montent comme image d’outil de Rust, pour en tester une. Elle perd la garantie de reproductibilité. Monter une image demande Docker Engine 28 ou une version ultérieure.',
    "These apply to every crossbind project on the machine. Use them sparingly: they don't travel with the project.":
        'Ces clés s’appliquent à tous les projets crossbind de la machine. Utilisez-les avec parcimonie\u00a0: elles ne voyagent pas avec le projet.',
    "`~/.crossbind/` keeps the rest of what crossbind has on the machine: the crossbind cloud sign-in (`credentials.json`), the Android upload key (`keys/`), Android's debug key (`android/`) and, on Windows, extensions' secrets (`secrets/`). What crossbind downloads or builds again (crates, Conan packages, Hermes, Gradle's caches) is in `~/.crossbind/cache/`, which can be deleted whenever no build runs. Earlier releases kept the settings in `~/.crossbind.json` and their caches in `~/.crossbind/` itself; the first run after upgrading from one moves the settings to `~/.crossbind/config.json` and deletes those caches, which builds then download again into `cache/`. A `RUNNER=DOCKER_EXEC` container mounts parts of `cache/`: make it again after the upgrade, and after deleting `cache/`.":
        '`~/.crossbind/` conserve le reste de ce que crossbind possède sur la machine\u00a0: la connexion à crossbind cloud (`credentials.json`), la clé d’importation Android (`keys/`), la clé de débogage d’Android (`android/`) et, sous Windows, les secrets des extensions (`secrets/`). Ce que crossbind télécharge ou recompile (crates, paquets Conan, Hermes, caches de Gradle) se trouve dans `~/.crossbind/cache/`, que l’on peut supprimer chaque fois qu’aucun build ne tourne. Les versions antérieures conservaient les paramètres dans `~/.crossbind.json` et leurs caches dans `~/.crossbind/` lui-même\u202f; la première exécution après une mise à jour depuis l’une d’elles déplace les paramètres dans `~/.crossbind/config.json` et supprime ces caches, que les builds téléchargent ensuite de nouveau dans `cache/`. Un conteneur `RUNNER=DOCKER_EXEC` monte des parties de `cache/`\u00a0: recréez-le après la mise à jour, et après avoir supprimé `cache/`.',
    '`CROSSBIND_SCCACHE=1`, set in the environment only, sends every C, C++, Objective-C and Objective-C++ compile through [sccache](https://github.com/mozilla/sccache), which its own `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` and the `AWS_*` keys.':
        '`CROSSBIND_SCCACHE=1`, défini uniquement dans l’environnement, fait passer chaque compilation C, C++, Objective-C et Objective-C++ par [sccache](https://github.com/mozilla/sccache), que ses propres variables `SCCACHE_*` font pointer vers un cache\u00a0: un dossier par défaut, ou S3 et R2 avec `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` et les clés `AWS_*`.',
    "A wasm build compiles without it: sccache can cache none of emscripten's compiles.":
        'Un build wasm compile sans lui\u00a0: sccache ne peut mettre en cache aucune des compilations d’emscripten.',
    "crossbind appends the target's platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes into every key, as the Windows image's compilers take their target from their own names.":
        'crossbind ajoute la plateforme et l’architecture de la cible à `SCCACHE_C_CUSTOM_CACHE_BUSTER`, que sccache intègre au hachage de chaque clé, car les compilateurs de l’image Windows tirent leur cible de leur propre nom.',
    "A Mac needs sccache on the `PATH` (`brew install sccache`). Docker builds run the image's own, from image family 1.0.21, and get the settings by name, so no key sits on the command line; `SCCACHE_DIR` is mounted, and under `DOCKER_EXEC` it must be inside the project.":
        'Un Mac a besoin de sccache dans le `PATH` (`brew install sccache`). Les builds Docker exécutent celui de l’image, à partir de la famille d’images 1.0.21, et reçoivent les paramètres par leur nom, si bien qu’aucune clé ne figure sur la ligne de commande\u202f; `SCCACHE_DIR` est monté, et avec `DOCKER_EXEC` il doit se trouver à l’intérieur du projet.',
    "`RUNNER=REMOTE` refuses it, as the runner would need your cache's keys.":
        '`RUNNER=REMOTE` le refuse, car le runner aurait besoin des clés de votre cache.',
    'Defaults reference': 'Référence des valeurs par défaut',
    'Emscripten flags (always-on, set by buildWasm.js)': 'Flags Emscripten (toujours actifs, définis par buildWasm.js)',
    '🔒 leave it, ✅ safe to override, ⚠️ change it only for the reason given.':
        '🔒 à laisser tel quel, ✅ peut être remplacé sans risque, ⚠️ à ne modifier que pour la raison indiquée.',
    '🔒 **`-O3`**, release: maximum optimization. Leave it unless you are debugging a codegen issue.':
        '🔒 **`-O3`**, release\u00a0: optimisation maximale. Laissez-le, sauf si vous déboguez un problème de génération de code.',
    '✅ **`-O0`**, debug: no optimization.': '✅ **`-O0`**, debug\u00a0: aucune optimisation.',
    '🔒 **`-msimd128`**, wasm: the SIMD128 instruction set.':
        '🔒 **`-msimd128`**, wasm\u00a0: le jeu d’instructions SIMD128.',
    '🔒 **`-sMEMORY64=1`**, wasm64 only: 64-bit memory, set by `target.arch`, not by a flag.':
        '🔒 **`-sMEMORY64=1`**, wasm64 uniquement\u00a0: mémoire 64 bits, définie par `target.arch`, pas par un flag.',
    "✅ **`-sSTACK_SIZE=1MB`** (and `-sSTACK_OVERFLOW_CHECK=1` in debug), when the link includes Rust: the stack for Rust code; a C++ build keeps Emscripten's 64KB. A size in the config wins (see `STACK_SIZE` below).":
        '✅ **`-sSTACK_SIZE=1MB`** (et `-sSTACK_OVERFLOW_CHECK=1` en debug), quand l’édition de liens inclut du Rust\u00a0: la pile du code Rust\u202f; un build C++ garde les 64\u00a0KB d’Emscripten. Une taille définie dans la configuration l’emporte (voir `STACK_SIZE` plus bas).',
    '✅ **`-pthread`** and **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt only: a thread pool of at most 2 workers, 1 where `hardwareConcurrency` is unavailable. `PTHREAD_POOL_SIZE` is tunable (see below).':
        '✅ **`-pthread`** et **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt uniquement\u00a0: un pool de threads d’au plus 2 workers, 1 là où `hardwareConcurrency` n’est pas disponible. `PTHREAD_POOL_SIZE` est réglable (voir plus bas).',
    '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt only: abort when more pthreads are asked for than the pool holds; no growth. Lower it to `1` (warn and grow) or `0` (grow silently) only if your code starts threads without bound.':
        '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt uniquement\u00a0: abandon quand plus de pthreads sont demandés que le pool n’en contient\u202f; pas d’agrandissement. Ne le baissez à `1` (avertir et agrandir) ou à `0` (agrandir sans rien dire) que si votre code démarre des threads sans limite.',
    '🔒 **`-lembind`**, always: the embind binding library. Required.':
        '🔒 **`-lembind`**, toujours\u00a0: la bibliothèque de bindings embind. Obligatoire.',
    '✅ **`-Wl,--whole-archive`**, the Bridge archive only: keeps embind registrations (static initializers) alive. `export.wholeArchive: true` on the app restores the old all-archives layout; a library can declare the same in its own config.':
        '✅ **`-Wl,--whole-archive`**, archive Bridge uniquement\u00a0: maintient en vie les enregistrements embind (initialiseurs statiques). `export.wholeArchive: true` dans l’app rétablit l’ancienne disposition, avec toutes les archives entières\u202f; une bibliothèque peut déclarer la même chose dans sa propre configuration.',
    '🔒 **`-fwasm-exceptions`**, always: C++ exceptions through Wasm EH. Required for `throw` to work.':
        '🔒 **`-fwasm-exceptions`**, toujours\u00a0: les exceptions C++ via Wasm EH. Obligatoire pour que `throw` fonctionne.',
    '🔒 **`-sWASM=1`**, always: wasm output, not asm.js.':
        '🔒 **`-sWASM=1`**, toujours\u00a0: sortie wasm, pas asm.js.',
    "🔒 **`-sMODULARIZE=1`**, always: the ES module wrapper crossbind's bundling depends on.":
        '🔒 **`-sMODULARIZE=1`**, toujours\u00a0: l’enveloppe de module ES dont dépend l’intégration au bundle de crossbind.',
    '🔒 **`-sDYNAMIC_EXECUTION=0`**, always: no `eval` or `new Function`. Required under a strict Content Security Policy.':
        '🔒 **`-sDYNAMIC_EXECUTION=0`**, toujours\u00a0: ni `eval` ni `new Function`. Obligatoire avec une Content Security Policy stricte.',
    '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, always: the function table size. Raise it on "Cannot enlarge function table".':
        '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, toujours\u00a0: la taille de la table des fonctions. Augmentez-la en cas de «\u00a0Cannot enlarge function table\u00a0».',
    '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, always: the heap grows at run time. Do not disable it.':
        '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, toujours\u00a0: le tas grandit à l’exécution. Ne le désactivez pas.',
    "🔒 **`-sFORCE_FILESYSTEM=1`**, always: always includes the filesystem, which crossbind's fs adapters depend on.":
        '🔒 **`-sFORCE_FILESYSTEM=1`**, toujours\u00a0: inclut toujours le système de fichiers, dont dépendent les adaptateurs fs de crossbind.',
    '🔒 **`-sWASMFS`**, browser and node: the new filesystem backend, which OPFS depends on.':
        '🔒 **`-sWASMFS`**, navigateur et node\u00a0: le nouveau backend de système de fichiers, dont dépend OPFS.',
    "🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` and `fdatasync` on a host file succeed instead of trapping in WasmFS's Node backend.":
        '🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node\u00a0: `fsync` et `fdatasync` sur un fichier de l’hôte réussissent au lieu de déclencher une trappe dans le backend Node de WasmFS.',
    "🔒 **`-sEXPORT_NAME=Module2`**, always: the JavaScript namespace crossbind's bundling depends on.":
        '🔒 **`-sEXPORT_NAME=Module2`**, toujours\u00a0: l’espace de noms JavaScript dont dépend l’intégration au bundle de crossbind.',
    'Emscripten 6.0.13 enables WebAssembly BigInt integration for every supported engine. Crossbind therefore relies on that toolchain default instead of passing the deprecated `WASM_BIGINT` setting; `i64` values still cross the JavaScript boundary as `bigint`.':
        'Emscripten 6.0.13 active l’intégration BigInt de WebAssembly pour tous les moteurs pris en charge. crossbind s’appuie donc sur cette valeur par défaut de la toolchain au lieu de passer le réglage obsolète `WASM_BIGINT`\u202f; les valeurs `i64` franchissent toujours la frontière JavaScript sous forme de `bigint`.',
    'Per-runtimeEnv flags': 'Flags par runtimeEnv',
    runtimeEnv: 'runtimeEnv',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    'CMake flags (set by getCmakeParameters.js)': 'Flags CMake (définis par getCmakeParameters.js)',
    '🔒 **`-DPROJECT_NAME`**: `general.name`; internal.':
        '🔒 **`-DPROJECT_NAME`**\u00a0: `general.name`\u202f; interne.',
    '🔒 **`-DPROJECT_TARGET_*`**: the platform, arch, runtime and buildType, for routing.':
        '🔒 **`-DPROJECT_TARGET_*`**\u00a0: la plateforme, l’architecture, le runtime et le buildType, pour l’aiguillage.',
    '🔒 **`-DBUILD_TYPE=STATIC`**, wasm and ios: static libraries, which emcc and iOS frameworks require.':
        '🔒 **`-DBUILD_TYPE=STATIC`**, wasm et ios\u00a0: bibliothèques statiques, qu’exigent emcc et les frameworks iOS.',
    "🔒 **`-DBUILD_TYPE=SHARED`**, android: shared libraries, which Android's dynamic loading requires.":
        '🔒 **`-DBUILD_TYPE=SHARED`**, android\u00a0: bibliothèques partagées, qu’exige le chargement dynamique d’Android.',
    '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm and ios: the inverse of the above.':
        '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm et ios\u00a0: l’inverse du précédent.',
    '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per platform: the toolchain pin.':
        '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, par plateforme\u00a0: la toolchain épinglée.',
    '🔒 **`-DANDROID_PLATFORM=android-33`**, android: the NDK API level, fixed (see Android API level below).':
        '🔒 **`-DANDROID_PLATFORM=android-33`**, android\u00a0: le niveau d’API du NDK, fixe (voir le niveau d’API Android plus bas).',
    '🔒 **`-DANDROID_STL=c++_shared`**, android: one C++ runtime. Every library of an app links the one `libc++_shared.so` it ships, as Android compares `type_info` by address.':
        '🔒 **`-DANDROID_STL=c++_shared`**, android\u00a0: une seule bibliothèque d’exécution C++. Chaque bibliothèque d’une app lie l’unique `libc++_shared.so` que celle-ci livre, car Android compare les `type_info` par adresse.',
    '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: the iOS minimum, fixed (see iOS deployment target below).':
        '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios\u00a0: le minimum iOS, fixe (voir la cible de déploiement iOS plus bas).',
    'System defaults': 'Valeurs par défaut du système',
    Variable: 'Variable',
    Source: 'Code source',
    'Android NDK': 'NDK Android',
    'Docker image pin': 'Épinglage de l’image Docker',
    'Android API': 'API Android',
    'CMake flag': 'Flag CMake',
    'iOS deployment': 'Déploiement iOS',
    '15.1': '15.1',
    Bitcode: 'Bitcode',
    'embedded (release) / marker (debug)': 'intégré (release) / marqueur (debug)',
    'iOS only': 'iOS uniquement',
    'Emscripten cache': 'Cache Emscripten',
    '`/emsdk/upstream/emscripten/cache` in the web image': '`/emsdk/upstream/emscripten/cache` dans l’image web',
    'WASI flags (`-p wasi`)': 'Flags WASI (`-p wasi`)',
    "Compile (C and C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` for C++). The explicit `--target` matters: the sdk's clang still defaults to wasip1. The `-mexception-handling` target feature is what unlocks wasi-libc's `setjmp.h`; engines only run the standard EH format, hence the legacy toggle.":
        'Compilation (C et C++)\u00a0: `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` pour le C++). Le `--target` explicite compte\u00a0: le clang du sdk cible encore wasip1 par défaut. C’est la feature de cible `-mexception-handling` qui débloque le `setjmp.h` de wasi-libc\u202f; les moteurs n’exécutent que le format EH standard, d’où le réglage legacy désactivé.',
    'Link (after every archive, as order matters): `-lunwind -lsetjmp -lwasi-emulated-*`, plus `assets/wasi-runtime/stubs.c` (clean-failing `dlopen` family, no-op `pthread_atfork`).':
        'Édition de liens (après toutes les archives, car l’ordre compte)\u00a0: `-lunwind -lsetjmp -lwasi-emulated-*`, plus `assets/wasi-runtime/stubs.c` (famille `dlopen` qui échoue proprement, `pthread_atfork` sans effet).',
    "`-Wl,--wrap=lseek` routes `SEEK_END` through `fstat` and an absolute `SEEK_SET`. This keeps subsequent writes at the returned position with wasi-sdk 34's p3 libc, including negative end-relative offsets.":
        '`-Wl,--wrap=lseek` fait passer `SEEK_END` par `fstat` et un `SEEK_SET` absolu. Les écritures suivantes restent ainsi à la position renvoyée avec la libc p3 de wasi-sdk 34, y compris pour des décalages négatifs relatifs à la fin.',
    'Extra flags per target: `targetSpecs[].specs.binary.wasiFlags`.':
        'Flags supplémentaires par cible\u00a0: `targetSpecs[].specs.binary.wasiFlags`.',
};
