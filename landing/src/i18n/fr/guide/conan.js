// The guide's "ConanCenter" page (src/guide/pages/conan.js) in French, keyed by its English.
export default {
    ConanCenter: 'ConanCenter',
    'Import a C or C++ library from ConanCenter with the conan: scheme, built from source by crossbind.':
        'Importez depuis ConanCenter, avec le schéma conan:, une bibliothèque C ou C++ que crossbind compile depuis les sources.',
    "Declare a ConanCenter package in `conan({ … })` in `crossbind.config.js` and import its headers with the `conan:` prefix. crossbind builds the package from source, links it statically and binds the header like a prebuilt library's.":
        'Déclarez un paquet ConanCenter dans `conan({ … })` dans `crossbind.config.js` et importez ses fichiers d’en-tête avec le préfixe `conan:`. crossbind compile le paquet depuis les sources, le lie statiquement et expose le fichier d’en-tête comme celui d’une bibliothèque précompilée.',
    'What you need': 'Prérequis',
    'With the default Docker runner, web, Android, Linux and Windows builds need nothing installed: the images carry Conan. iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH`. The first build of a package needs the network.':
        'Avec le runner Docker par défaut, les builds web, Android, Linux et Windows n’ont besoin d’aucune installation\u00a0: les images embarquent Conan. Les paquets iOS et macOS se compilent sur votre Mac avec Xcode, quel que soit le runner\u00a0: ils ont donc besoin de Conan 2.19 ou version ultérieure et de CMake dans le `PATH`. Le premier build d’un paquet a besoin du réseau.',
    'Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`; Android, Linux and Windows packages cannot build there.':
        'Avec `RUNNER=local`, les builds web ont besoin de Conan 2.19 ou version ultérieure, d’Emscripten et de CMake dans le `PATH`\u202f; les paquets Android, Linux et Windows ne peuvent pas s’y compiler.',
    'Declare the package': 'Déclarer le paquet',
    "`crossbind add @crossbind/extension-conan` installs conan and lists it; its call holds what `conan:` imports. The key is the Conan package name; the value is a version, a Conan version range, or `{ version, options }` with the recipe's options as strings, numbers or booleans.":
        '`crossbind add @crossbind/extension-conan` installe conan et le liste\u202f; son appel contient ce qu’importe `conan:`. La clé est le nom du paquet Conan\u202f; la valeur est une version, une plage de versions Conan ou `{ version, options }` avec les options de la recette en chaînes, nombres ou booléens.',
    '`shared` cannot be set: every package links statically.':
        '`shared` ne peut pas être défini\u00a0: chaque paquet est lié statiquement.',
    'Import a header': 'Importer un fichier d’en-tête',
    "`conan:<package>/<header>` names a header in the package's include folder, subfolders included: `conan:libxml2/libxml/parser.h`. Importing a package that `conan({ … })` does not declare fails the build. A package another one requires (zlib under libpng) is built and linked either way; declare it to import it too. A library your project lists may declare packages to conan as well: each builds once, as your project declares it, or else at the highest version where the options agree.":
        '`conan:<package>/<header>` désigne un fichier d’en-tête dans le dossier include du paquet, sous-dossiers compris\u00a0: `conan:libxml2/libxml/parser.h`. Importer un paquet que `conan({ … })` ne déclare pas fait échouer le build. Un paquet qu’un autre requiert (zlib sous libpng) est compilé et lié dans tous les cas\u202f; déclarez-le pour l’importer aussi. Une bibliothèque que liste votre projet peut aussi déclarer des paquets à conan\u00a0: chacun est compilé une fois, tel que votre projet le déclare, sinon à la version la plus haute où les options concordent.',
    'The header binds like any [library header](/guide/cpp/#imports). Without a bundler, Node.js resolves `conan:` imports through the hooks `crossbind build -o node` writes ([Node.js](/guide/node/)).':
        'Le fichier d’en-tête est exposé à JavaScript comme tout [fichier d’en-tête de bibliothèque](/guide/cpp/#imports). Sans bundler, Node.js résout les imports `conan:` grâce aux hooks qu’écrit `crossbind build -o node` ([Node.js](/guide/node/)).',
    'Through your own header': 'Par votre propre fichier d’en-tête',
    "Every package's headers are on your native include path, so your own header can use them. That is also how to reach what cannot bind directly, such as templates and header-only libraries:":
        'Les fichiers d’en-tête de chaque paquet sont dans le chemin d’inclusion de votre code natif\u00a0: votre propre fichier d’en-tête peut donc les utiliser. C’est aussi le moyen d’atteindre ce qui ne peut pas être exposé directement à JavaScript, comme les templates et les bibliothèques constituées uniquement de fichiers d’en-tête\u00a0:',
    "An exception thrown inside a package, such as libfmt's `fmt::format_error`, reaches your `catch`. Your sources compile with the defines a recipe declares for its users, such as libcurl's `CURL_STATICLIB` on Windows.":
        'Une exception levée dans un paquet, comme `fmt::format_error` de libfmt, atteint votre `catch`. Vos sources se compilent avec les macros de préprocesseur qu’une recette déclare pour les projets qui l’utilisent, comme `CURL_STATICLIB` de libcurl sous Windows.',
    'React Native and Node.js': 'React Native et Node.js',
    "The same imports work in a React Native app on Android and iOS. Android packages build for API level 33: in an app with a lower `minSdkVersion`, a package that calls a newer libc function fails to link. iOS packages build for iOS 15.1, device and simulator, and the `react-native-crossbind` pod links their archives; Metro reads Android's headers for arm64-v8a, so those packages build even for an app that builds x86_64 alone. The native build installs the packages before Metro bundles the bridges, and a Metro server started before that first build picks them up once they are staged.":
        'Les mêmes imports fonctionnent dans une app React Native sur Android et iOS. Les paquets Android se compilent pour le niveau d’API 33\u00a0: dans une app dont le `minSdkVersion` est plus bas, un paquet qui appelle une fonction libc plus récente ne peut pas être lié. Les paquets iOS se compilent pour iOS 15.1, appareil et simulateur, et le pod `react-native-crossbind` lie leurs archives\u202f; Metro lit les fichiers d’en-tête d’Android pour arm64-v8a, si bien que ces paquets se compilent même pour une app qui ne compile que x86_64. Le build natif installe les paquets avant que Metro n’intègre les bridges au bundle, et un serveur Metro démarré avant ce premier build les prend en compte une fois qu’ils sont préparés.',
    'A [Node.js addon](/guide/node/#addon) for macOS, Linux or Windows links the packages for its target, with the system libraries their recipes ask for. Their symbols stay inside the addon, so they never clash with the zlib and OpenSSL that Node.js exports.':
        'Un [addon Node.js](/guide/node/#addon) pour macOS, Linux ou Windows lie les paquets de sa cible, avec les bibliothèques système que demandent leurs recettes. Leurs symboles restent à l’intérieur de l’addon\u00a0: ils n’entrent donc jamais en conflit avec les versions de zlib et d’OpenSSL qu’exporte Node.js.',
    'What a build does': 'Ce que fait un build',
    "Packages install as a build starts: Vite's and Rollup's `buildStart`, Webpack's and Rspack's `beforeRun` and `watchRun`, `crossbind build`, and a React Native app's Gradle or Xcode build each run `conan install` for every release target they need, with a profile crossbind writes from its own toolchain:":
        'Les paquets s’installent au démarrage d’un build\u00a0: `buildStart` de Vite et de Rollup, `beforeRun` et `watchRun` de Webpack et de Rspack, `crossbind build`, ainsi que le build Gradle ou Xcode d’une app React Native exécutent chacun `conan install` pour chaque cible de production dont ils ont besoin, avec un profil que crossbind écrit à partir de sa propre toolchain\u00a0:',
    Target: 'Cible',
    Built: 'Compilé',
    With: 'Avec',
    wasm: 'wasm',
    'in the web image': 'dans l’image web',
    "the image's `emcc`, `-fwasm-exceptions -msimd128`, `-pthread` on `mt`, `-sMEMORY64=1` on wasm64":
        'l’`emcc` de l’image, `-fwasm-exceptions -msimd128`, `-pthread` en `mt`, `-sMEMORY64=1` en wasm64',
    Android: 'Android',
    'in the android image': 'dans l’image android',
    "its NDK through the NDK's own CMake toolchain, API level 33 and `c++_static`":
        'son NDK via la toolchain CMake propre au NDK, niveau d’API 33 et `c++_static`',
    iOS: 'iOS',
    'on your Mac': 'sur votre Mac',
    'the clang and archive tools of `/Applications/Xcode.app`, arm64, iOS 15.1 and `libc++`':
        'le clang et les outils d’archive de `/Applications/Xcode.app`, arm64, iOS 15.1 et `libc++`',
    'Linux addons': 'Addons Linux',
    'in the linux image': 'dans l’image linux',
    'clang against the glibc 2.28 or musl sysroot, with `libc++`, `-fPIC` and `-pthread`':
        'clang avec le sysroot glibc 2.28 ou musl, `libc++`, `-fPIC` et `-pthread`',
    'macOS addons': 'Addons macOS',
    'the clang `xcode-select` picks, for macOS 11.0, with `libc++` and `-pthread`':
        'le clang que choisit `xcode-select`, pour macOS 11.0, avec `libc++` et `-pthread`',
    'Windows addons': 'Addons Windows',
    'in the windows image': 'dans l’image windows',
    'llvm-mingw clang, with `libc++` and `-pthread`': 'le clang de llvm-mingw, avec `libc++` et `-pthread`',
    "Each matches the archives of crossbind's own libraries, and every package links in statically. On a Mac, Conan finds Xcode's `ar`, `nm`, `ranlib` and `strip` ahead of any on your `PATH`, such as Homebrew's binutils, whose archives Apple's linker cannot read, and CMake and pkg-config leave out what Homebrew and MacPorts installed.":
        'Chacun correspond aux archives des bibliothèques propres à crossbind, et chaque paquet est lié statiquement. Sur un Mac, Conan trouve `ar`, `nm`, `ranlib` et `strip` de Xcode avant ceux de votre `PATH`, comme les binutils de Homebrew, dont l’éditeur de liens d’Apple ne sait pas lire les archives, et CMake et pkg-config ignorent ce qu’ont installé Homebrew et MacPorts.',
    'ConanCenter publishes no binaries for these toolchains, so the first build of a package compiles it from source, slower in the android image, which runs emulated on Apple silicon. crossbind copies each package to `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, the layout of a prebuilt library, and links it like one. Built packages stay in `~/.crossbind/cache/conan/store`, shared by every project (`~/.crossbind/cache/conan-local/store` for iOS, macOS and `RUNNER=local`). A target installs again only when the packages declared to conan, the toolchain or `conan.lock` change. A debug build links the release archives. Where the headers of a package change with `NDEBUG`, as those of joltphysics do, that build compiles your code with `NDEBUG` too and says so. `assert()` is off then: a file that needs it puts `#undef NDEBUG` and `#include <cassert>` after the headers of the package.':
        'ConanCenter ne publie pas de binaires pour ces toolchains, donc le premier build d’un paquet le compile depuis les sources, plus lentement dans l’image android, qui s’exécute en émulation sur Apple silicon. crossbind copie chaque paquet dans `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, la structure d’une bibliothèque précompilée, et le lie comme tel. Les paquets compilés restent dans `~/.crossbind/cache/conan/store`, partagés par tous les projets (`~/.crossbind/cache/conan-local/store` pour iOS, macOS et `RUNNER=local`). Une cible ne réinstalle que lorsque changent les paquets déclarés à conan, la toolchain ou `conan.lock`. Un build de débogage lie les archives de production. Quand les en-têtes d’un paquet changent avec `NDEBUG`, comme ceux de joltphysics, ce build compile aussi votre code avec `NDEBUG` et le signale. `assert()` est alors désactivé\u00a0: un fichier qui en a besoin place `#undef NDEBUG` et `#include <cassert>` après les en-têtes du paquet.',
    "Each install writes Conan's whole log to `.crossbind/conan/logs/<target>.log`; a failed one also prints its end.":
        'Chaque installation écrit le journal complet de Conan dans `.crossbind/conan/logs/<target>.log`\u202f; en cas d’échec, elle en affiche aussi la fin.',
    'What a recipe can reach': 'Ce à quoi une recette a accès',
    "A recipe is Python that runs the package's own build system, so crossbind fences it in as far as the runner allows:":
        'Une recette est du code Python qui lance le système de build propre au paquet\u202f; crossbind la confine donc autant que le runner le permet\u00a0:',
    'Each `conan install` gets a work directory and a Conan home of its own, deleted when it ends: plugins, hooks, remotes or settings a recipe writes never reach the next install.':
        'Chaque `conan install` reçoit son propre dossier de travail et son propre Conan home, supprimés à la fin de l’installation\u00a0: les plugins, hooks, remotes ou paramètres qu’écrit une recette n’atteignent jamais l’installation suivante.',
    'In the default Docker runner the container sees the package store and that work directory, not your project, and every path it reports back is checked before anything is copied. A [remote runner](/guide/remote-builds/) sends back only the built packages.':
        'Dans le runner Docker par défaut, le conteneur voit le stockage des paquets et ce dossier de travail, pas votre projet, et chaque chemin qu’il renvoie est vérifié avant toute copie. Un [runner distant](/guide/remote-builds/) ne renvoie que les paquets compilés.',
    'The store is shared and writable, so a recipe built for one project can change what another later takes from it. Delete `~/.crossbind/cache/conan/store` to build every package again.':
        'Ce stockage est partagé et accessible en écriture\u00a0: une recette exécutée pour un projet peut donc modifier ce qu’un autre y prendra plus tard. Supprimez `~/.crossbind/cache/conan/store` pour recompiler tous les paquets.',
    'Under `RUNNER=local`, and for iOS and macOS on any runner, recipes run on your machine with your permissions.':
        'Avec `RUNNER=local`, et pour iOS et macOS quel que soit le runner, les recettes s’exécutent sur votre machine avec vos droits.',
    'The lockfile': 'Le fichier de verrouillage',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it; delete it to resolve every version again.':
        'La première installation écrit le fichier de verrouillage (lockfile) `conan.lock` à côté de `crossbind.config.js`. Il fixe la version et la révision de recette de chaque paquet\u00a0: commitez-le. Les installations suivantes le respectent\u202f; supprimez-le pour résoudre à nouveau toutes les versions.',
    TypeScript: 'TypeScript',
    'Each `conan:` import is typed by a declaration in `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes; a tsconfig with its own `include` needs `.crossbind/conan/types/**/*.d.ts` in it. The types list every function of the header, but only the ones you import are compiled in.':
        'Chaque import `conan:` est typé par une déclaration dans `.crossbind/conan/types/`, que `@crossbind/typescript-config` inclut\u202f; un tsconfig qui a son propre `include` doit y ajouter `.crossbind/conan/types/**/*.d.ts`. Les types listent toutes les fonctions du fichier d’en-tête, mais seules celles que vous importez sont compilées.',
    Licenses: 'Licences',
    '`crossbind licenses` lists every Conan package of the build with its license, source and license texts. It reads what the last build installed, so on a fresh checkout build first ([CLI](/reference/cli/licenses/)).':
        '`crossbind licenses` liste chaque paquet Conan du build avec sa licence, sa source et ses textes de licence. La commande lit ce qu’a installé le dernier build\u00a0: sur un dépôt fraîchement cloné, lancez donc d’abord un build ([CLI](/reference/cli/licenses/)).',
    Limits: 'Limites',
    'No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Pas de WASI\u00a0: Conan n’a pas de cible WASI, donc `crossbind build -p wasi` s’arrête tant que conan est listé.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails with Conan's own error; its options can often switch the failing part off.":
        'Une recette dont le build ne fonctionne pas pour Emscripten, le NDK, iOS, macOS, un sysroot Linux ou llvm-mingw échoue avec l’erreur propre à Conan\u202f; ses options permettent souvent de désactiver la partie qui échoue.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added.":
        'Les builds web et React Native ne lient que les bibliothèques statiques du paquet lui-même\u00a0: les bibliothèques système et les frameworks Apple que demande sa recette ne sont pas ajoutés.',
    "A header binds as far as a prebuilt library's does: C APIs bind, variadic functions when imported by name, templates do not.":
        'Un fichier d’en-tête est exposé à JavaScript dans les mêmes limites que celui d’une bibliothèque précompilée\u00a0: les API C le sont, les fonctions variadiques si elles sont importées par leur nom, les templates non.',
    'Packages come from ConanCenter only; another remote, or a login to one, is not supported.':
        'Les paquets proviennent uniquement de ConanCenter\u202f; un autre remote, ou la connexion à un remote, n’est pas pris en charge.',
};
