// The guide's "Executables" page (src/guide/pages/executables.js) in French, keyed by its English.
export default {
    Executables: 'Exécutables',
    'Native executables, WASI commands, prebuilt command-line tools, and library archives in your own build.':
        'Exécutables natifs, commandes WASI, outils en ligne de commande précompilés et les bibliothèques statiques de crossbind dans votre propre build.',
    "For programs with no JavaScript host, crossbind links your `main()` and the libraries it uses into a native executable for macOS, Linux and Windows, or a WASI command for wasmtime. You can also run the command-line tools of {count} libraries straight from npm, or link the libraries' archives into a build of your own.":
        'Pour les programmes sans hôte JavaScript, crossbind lie votre `main()` et les bibliothèques qu’il utilise en un exécutable natif pour macOS, Linux et Windows, ou en une commande WASI pour wasmtime. Vous pouvez aussi exécuter les outils en ligne de commande de {count} bibliothèques directement depuis npm, ou lier leurs bibliothèques statiques dans votre propre build.',
    '`-e native` links the `main(int, char**)` in `src/native` into an executable. A library joins through its desktop packages, which `crossbind add -p` installs for the platforms you build:':
        '`-e native` lie le `main(int, char**)` de `src/native` en un exécutable. Une bibliothèque s’ajoute par ses paquets de bureau, que `crossbind add -p` installe pour les plateformes que vous compilez\u00a0:',
    'Writes `dist/<name>.linux-<arch>`. Runs on glibc 2.28 or later and needs only libc, libm, libdl, libpthread and libgcc_s.':
        'Écrit `dist/<name>.linux-<arch>`. Fonctionne avec glibc 2.28 ou version ultérieure et n’a besoin que de libc, libm, libdl, libpthread et libgcc_s.',
    'Writes `dist/<name>.linuxmusl-<arch>`, fully static: it runs on any Linux, musl or glibc.':
        'Écrit `dist/<name>.linuxmusl-<arch>`, entièrement statique\u00a0: il fonctionne sur n’importe quel Linux, musl ou glibc.',
    'Writes `dist/<name>.darwin-<arch>`. Runs on macOS 11 or later.':
        'Écrit `dist/<name>.darwin-<arch>`. Fonctionne sur macOS 11 ou version ultérieure.',
    'Writes `dist/<name>.win32-<arch>.exe`, with the C++ runtime linked in. Runs on Windows 10 or later.':
        'Écrit `dist/<name>.win32-<arch>.exe`, avec la bibliothèque d’exécution C++ intégrée. Fonctionne sur Windows 10 ou version ultérieure.',
    "`<arch>` is `arm64` or `x64`; a debug build adds `.debug` before the extension. `-p host` builds this machine's platform for both; `-p linux,linuxmusl,darwin,win32` builds all four. Linux and Windows executables build in Docker, macOS ones only on a Mac with Xcode's command line tools.":
        '`<arch>` vaut `arm64` ou `x64`\u202f; un build de débogage ajoute `.debug` avant l’extension. `-p host` compile pour la plateforme de cette machine, pour les deux architectures\u202f; `-p linux,linuxmusl,darwin,win32` compile pour les quatre. Les exécutables Linux et Windows se compilent dans Docker, ceux pour macOS uniquement sur un Mac doté des outils en ligne de commande de Xcode.',
    "Your own archive links whole; a library's archive keeps only what `main` reaches.":
        'Votre propre bibliothèque statique est liée en entier\u202f; celle d’une bibliothèque ne garde que ce qu’atteint `main`.',
    "A library's data, such as `GDAL_DATA` and `proj.db`, is copied to `dist/data`, but nothing points the executable at it: set `GDAL_DATA` and `PROJ_DATA` before running it.":
        'Les données d’une bibliothèque, comme `GDAL_DATA` et `proj.db`, sont copiées dans `dist/data`, mais rien n’indique à l’exécutable où elles se trouvent\u00a0: définissez `GDAL_DATA` et `PROJ_DATA` avant de le lancer.',
    '`-e node,native` makes the addon and the executable from the same archives. A Rust package (`rust({ crate })`) makes no executable.':
        '`-e node,native` produit l’addon et l’exécutable à partir des mêmes bibliothèques statiques. Un paquet Rust (`rust({ crate })`) ne produit pas d’exécutable.',
    "An executable also carries toolchain code: LLVM's C++ runtime on Linux and Windows, parts of the mingw-w64 runtime on Windows and musl's C library in the musl build. `npx crossbind licenses --platform <platform> -e native --notices` writes their notices with the packages'.":
        'Un exécutable embarque aussi du code de la toolchain\u00a0: la bibliothèque d’exécution C++ de LLVM sous Linux et Windows, des parties de la bibliothèque d’exécution mingw-w64 sous Windows et la bibliothèque C de musl dans le build musl. `npx crossbind licenses --platform <platform> -e native --notices` écrit leurs mentions de licence avec celles des paquets.',
    'WASI commands': 'Commandes WASI',
    '`-p wasi -e wasi` builds the same kind of program into a `wasm32-wasip3` command, with no JavaScript. It runs on a WASI 0.3 runtime with Wasm 3.0 exceptions, such as wasmtime 47 or newer. Libraries link from their `-wasi` packages, which `crossbind add -p wasi` installs; the `-wasm` ones do not link here.':
        '`-p wasi -e wasi` compile le même genre de programme en une commande `wasm32-wasip3`, sans JavaScript. Elle s’exécute sur un runtime WASI 0.3 avec les exceptions Wasm 3.0, comme wasmtime 47 ou plus récent. Les bibliothèques se lient depuis leurs paquets `-wasi`, qu’installe `crossbind add -p wasi`\u202f; les paquets `-wasm` ne se lient pas ici.',
    "The command and its dependencies' `data/` folder land in `paths.output`. The program sees only the folders you preopen with `--dir` and the variables you pass with `--env`; sockets work once granted with `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [PROJ's page](/extensions/proj/#wasi-program) has the whole program, and every library page ends with one like it.":
        'La commande et le dossier `data/` de ses dépendances arrivent dans `paths.output`. Le programme ne voit que les dossiers que vous pré-ouvrez avec `--dir` et les variables que vous passez avec `--env`\u202f; les sockets fonctionnent une fois autorisés avec `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [La page de PROJ](/extensions/proj/#wasi-program) contient le programme complet, et chaque page de bibliothèque se termine par un programme du même genre.',
    "curl's `-wasi` package speaks the protocols of the other platforms over `wasi:sockets`, with TLS from OpenSSL's and no CA path built in: pass `CURLOPT_CAINFO`. OpenSSL's package ships one, `ssl/certs/cacert.pem`.":
        'Le paquet `-wasi` de curl parle via `wasi:sockets` les mêmes protocoles que sur les autres plateformes, avec le TLS de celui d’OpenSSL et aucun chemin d’autorité de certification intégré\u00a0: passez `CURLOPT_CAINFO`. Le paquet d’OpenSSL en fournit un, `ssl/certs/cacert.pem`.',
    'The build runs in the `web` Docker image, which ships the wasi-sdk. To build on the host instead, point crossbind at a wasi-sdk 34 or newer with the `wasm32-wasip3` sysroot:':
        'Le build s’exécute dans l’image Docker `web`, qui fournit le wasi-sdk. Pour compiler plutôt directement sur votre machine, indiquez à crossbind un wasi-sdk 34 ou version ultérieure avec le sysroot `wasm32-wasip3`\u00a0:',
    'Single-threaded: the WASI threads ABI is still in flux.':
        'Monothread\u00a0: l’ABI des threads WASI évolue encore.',
    'No processes and no dynamic loading. What crossbind stubs out, such as the `dlopen` family, fails at run time instead of at instantiation.':
        'Ni processus ni chargement dynamique. Ce que crossbind remplace par des fonctions factices (stubs), comme la famille `dlopen`, échoue à l’exécution plutôt qu’à l’instanciation.',
    'No Rust: there is no `wasm32-wasip3` Rust target yet.':
        'Pas de Rust\u00a0: il n’existe pas encore de cible Rust `wasm32-wasip3`.',
    'Prebuilt tools on npm': 'Outils précompilés sur npm',
    'Where an upstream project ships command-line tools, a `-standalone-wasi` package carries them prebuilt for `wasm32-wasip3`. Nothing compiles; wasmtime 47 or newer has to be on `PATH`:':
        'Quand un projet amont publie des outils en ligne de commande, un paquet `-standalone-wasi` les fournit précompilés pour `wasm32-wasip3`. Rien n’est compilé\u202f; wasmtime 47 ou version ultérieure doit être dans le `PATH`\u00a0:',
    "Each tool installs as `<tool>-wasi`, so it never shadows a native one. It sees only the current folder, so paths must be inside it. The data a package needs (such as GDAL's and PROJ's data and OpenSSL's CA bundle) and network access come set up. To run a tool without installing it: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.":
        'Chaque outil s’installe sous le nom `<tool>-wasi`, si bien qu’il ne masque jamais un outil natif. Il ne voit que le dossier courant\u00a0: les chemins doivent s’y trouver. Les données dont un paquet a besoin (comme celles de GDAL et de PROJ et le bundle d’autorités de certification d’OpenSSL) et l’accès réseau sont déjà configurés. Pour exécuter un outil sans l’installer\u00a0: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.',
    Library: 'Bibliothèque',
    Commands: 'Commandes',
    "A package's npm `license` field covers everything linked into it, and the package ships the license texts, an SBOM and a provenance record of its build.":
        'Le champ npm `license` d’un paquet couvre tout ce qui y est lié, et le paquet fournit les textes de licence, un SBOM et une attestation de provenance de son build.',
    'Your own command on npm': 'Votre propre commande sur npm',
    "A `main()` of your own becomes an npm command as the libraries' tools do: name it in the config's `bin` map and give the package an output of its own.":
        'Votre propre `main()` devient une commande npm comme les outils des bibliothèques\u00a0: nommez-la dans la table `bin` de la configuration et donnez au paquet une sortie qui lui est propre.',
    'Install crossbind as a dependency, beside the libraries the config imports, since the command runs with them. `crossbind build -p wasi -e wasi -b release` then also writes `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` with its `crossbind-bin.json`, and `bin/wordfreq-wasi.mjs`, which runs the command through `crossbind/wasi-run` as the `-standalone-wasi` packages do: it mounts the working folder and the data of the libraries the config depends on. Whoever installs the package needs wasmtime 47 or newer on `PATH`:':
        'Installez crossbind comme dépendance, à côté des bibliothèques qu’importe la configuration, puisque la commande s’exécute avec elles. `crossbind build -p wasi -e wasi -b release` écrit alors aussi `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` avec son `crossbind-bin.json`, et `bin/wordfreq-wasi.mjs`, qui exécute la commande via `crossbind/wasi-run` comme le font les paquets `-standalone-wasi`\u00a0: il monte le dossier de travail et les données des bibliothèques dont dépend la configuration. Quiconque installe le paquet a besoin de wasmtime 47 ou version ultérieure dans le `PATH`\u00a0:',
    "The map names one command, of `kind: 'binary'`, and it becomes `<tool>-wasi`.":
        "La table nomme une commande, de `kind: 'binary'`, qui devient `<tool>-wasi`.",
    "Beside the command the build writes the `sbom.cdx.json` and `THIRD-PARTY-LICENSES.md` of what it links, the libraries and the wasi-sdk runtime. Your `LICENSE` and `package.json`'s `license` stay yours.":
        'À côté de la commande, le build écrit le `sbom.cdx.json` et le `THIRD-PARTY-LICENSES.md` de ce qu’il lie, les bibliothèques et la bibliothèque d’exécution de wasi-sdk. Votre `LICENSE` et le champ `license` de `package.json` restent les vôtres.',
    "The build stops, naming the line to add, when `paths.output` is the build folder or when `package.json`'s `bin` lacks the command; it never edits `package.json`.":
        'Le build s’arrête, en nommant la ligne à ajouter, quand `paths.output` est le dossier de build ou quand le `bin` de `package.json` n’a pas la commande\u202f; il ne modifie jamais `package.json`.',
    "`files` names `dist/prebuilt/*/bin/*`: the folder's own pattern, `dist/prebuilt/*/bin/`, packs none of its files.":
        '`files` nomme `dist/prebuilt/*/bin/*`\u00a0: le motif du dossier lui-même, `dist/prebuilt/*/bin/`, n’empaquette aucun de ses fichiers.',
    'Prebuilt archives in your own build': 'Bibliothèques statiques précompilées dans votre propre build',
    'Each desktop package, `@crossbind/extension-<name>-<platform>` for `darwin`, `linux`, `linuxmusl` and `win32`, ships one install tree per architecture that a C or C++ build of your own can link:':
        'Chaque paquet de bureau, `@crossbind/extension-<name>-<platform>` pour `darwin`, `linux`, `linuxmusl` et `win32`, fournit pour chaque architecture une arborescence d’installation que votre propre build C ou C++ peut lier\u00a0:',
    'Built with': 'Compilé avec',
    'Runs on': 'Fonctionne sur',
    'clang 19 and a static libc++ 19, against Debian 10 packages':
        'clang 19 et une libc++ 19 statique, sur la base des paquets de Debian 10',
    'glibc 2.28 or later': 'glibc 2.28 ou version ultérieure',
    'clang 19 and a static libc++ 19, against Alpine packages':
        'clang 19 et une libc++ 19 statique, sur la base des paquets d’Alpine',
    'musl 1.2.5 or later': 'musl 1.2.5 ou version ultérieure',
    "Xcode's clang and the system libc++": 'le clang de Xcode et la libc++ du système',
    'macOS 11 or later': 'macOS 11 ou version ultérieure',
    'llvm-mingw': 'llvm-mingw',
    'Windows 10 or later, through the Universal C Runtime':
        'Windows 10 ou version ultérieure, via l’Universal C Runtime',
    "**pkg-config and CMake.** The pkg-config files work wherever the tree lands, but a package names its dependencies by library name only (`-lproj`), so put every dependency's `lib/pkgconfig` on `PKG_CONFIG_PATH` too. Where upstream installs CMake configs, point `CMAKE_PREFIX_PATH` at the tree.":
        '**pkg-config et CMake.** Les fichiers pkg-config fonctionnent quel que soit l’emplacement de l’arborescence, mais un paquet ne nomme ses dépendances que par le nom de leur bibliothèque (`-lproj`)\u00a0: ajoutez donc aussi le `lib/pkgconfig` de chaque dépendance à `PKG_CONFIG_PATH`. Quand le projet amont installe des configurations CMake, faites pointer `CMAKE_PREFIX_PATH` vers l’arborescence.',
    '**C++ means libc++.** A package with C++ code, or one that links such a package, needs clang with `-stdlib=libc++`, and libc++ 19 or later on Linux: GEOS, PROJ and Lerc, and what links them, such as libtiff, libgeotiff, SpatiaLite and GDAL. C packages such as zlib, zstd, SQLite and Expat link with any compiler.':
        '**C++ implique libc++.** Un paquet qui contient du code C++, ou qui lie un tel paquet, a besoin de clang avec `-stdlib=libc++`, et de libc++ 19 ou version ultérieure sous Linux\u00a0: GEOS, PROJ et Lerc, et ce qui les lie, comme libtiff, libgeotiff, SpatiaLite et GDAL. Les paquets C comme zlib, zstd, SQLite et Expat se lient avec n’importe quel compilateur.',
    '**Data has to be pointed at.** Set `GDAL_DATA` and `PROJ_DATA` to the `share/gdal` and `share/proj` directories of their packages; the path compiled into the archives belongs to the machine that built them.':
        '**Indiquez où sont les données.** Définissez `GDAL_DATA` et `PROJ_DATA` sur les dossiers `share/gdal` et `share/proj` de leurs paquets\u202f; le chemin compilé dans les bibliothèques statiques est celui de la machine qui les a compilées.',
    '[examples/native-executable]({repo}/tree/main/examples/native-executable) is a complete program, a `main()` with a library linked in for every desktop platform, and `{create} -- my-tool Native Executable` scaffolds it.':
        '[examples/native-executable]({repo}/tree/main/examples/native-executable) est un programme complet, un `main()` auquel une bibliothèque est liée pour chaque plateforme de bureau, et `{create} -- my-tool Native Executable` le génère.',
    '[{name}]({href})': '[{name}]({href})',
    '{count} commands': '{count} commandes',
    'Native executables': 'Exécutables natifs',
    Package: 'Paquet',
    Platform: 'Plateforme',
};
