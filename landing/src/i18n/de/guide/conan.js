// The guide's "ConanCenter" page (src/guide/pages/conan.js) in German, keyed by its English.
export default {
    ConanCenter: 'ConanCenter',
    'Import a C or C++ library from ConanCenter with the conan: scheme, built from source by crossbind.':
        'Importiere eine C- oder C++-Bibliothek aus ConanCenter mit dem Schema conan:, von crossbind aus dem Quellcode gebaut.',
    "Declare a ConanCenter package in `conan({ … })` in `crossbind.config.js` and import its headers with the `conan:` prefix. crossbind builds the package from source, links it statically and binds the header like a prebuilt library's.":
        'Deklariere ein ConanCenter-Paket in `conan({ … })` in `crossbind.config.js` und importiere seine Header-Dateien mit dem Präfix `conan:`. crossbind baut das Paket aus dem Quellcode, linkt es statisch und macht die Header-Datei wie die einer vorkompilierten Bibliothek in JavaScript verfügbar.',
    'What you need': 'Was du brauchst',
    'With the default Docker runner, web, Android, Linux and Windows builds need nothing installed: the images carry Conan. iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH`. The first build of a package needs the network.':
        'Mit dem standardmäßigen Docker-Runner brauchen Builds für Web, Android, Linux und Windows keine Installation: Die Images bringen Conan mit. Pakete für iOS und macOS werden mit jedem Runner auf deinem Mac mit Xcode gebaut, daher brauchen sie Conan 2.19 oder neuer und CMake im `PATH`. Der erste Build eines Pakets braucht das Netzwerk.',
    'Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`; Android, Linux and Windows packages cannot build there.':
        'Unter `RUNNER=local` brauchen Web-Builds Conan 2.19 oder neuer, Emscripten und CMake im `PATH`; Pakete für Android, Linux und Windows lassen sich dort nicht bauen.',
    'Declare the package': 'Das Paket deklarieren',
    "`crossbind add @crossbind/extension-conan` installs conan and lists it; its call holds what `conan:` imports. The key is the Conan package name; the value is a version, a Conan version range, or `{ version, options }` with the recipe's options as strings, numbers or booleans.":
        '`crossbind add @crossbind/extension-conan` installiert conan und listet es; sein Aufruf enthält, was `conan:` importiert. Der Schlüssel ist der Name des Conan-Pakets; der Wert ist eine Version, ein Conan-Versionsbereich oder `{ version, options }` mit den Optionen des Rezepts als Strings, Zahlen oder Booleans.',
    '`shared` cannot be set: every package links statically.':
        '`shared` lässt sich nicht setzen: Jedes Paket wird statisch gelinkt.',
    'Import a header': 'Eine Header-Datei importieren',
    "`conan:<package>/<header>` names a header in the package's include folder, subfolders included: `conan:libxml2/libxml/parser.h`. Importing a package that `conan({ … })` does not declare fails the build. A package another one requires (zlib under libpng) is built and linked either way; declare it to import it too. A library your project lists may declare packages to conan as well: each builds once, as your project declares it, or else at the highest version where the options agree.":
        '`conan:<package>/<header>` benennt eine Header-Datei im include-Ordner des Pakets, Unterordner eingeschlossen: `conan:libxml2/libxml/parser.h`. Ein Paket zu importieren, das `conan({ … })` nicht deklariert, lässt den Build fehlschlagen. Ein Paket, das ein anderes benötigt (zlib unter libpng), wird ohnehin gebaut und gelinkt; deklariere es, um es auch zu importieren. Auch eine Bibliothek, die dein Projekt listet, kann Pakete bei conan deklarieren: Jedes wird einmal gebaut, so wie dein Projekt es deklariert, sonst in der höchsten Version, bei der die Optionen übereinstimmen.',
    'The header binds like any [library header](/guide/cpp/#imports). Without a bundler, Node.js resolves `conan:` imports through the hooks `crossbind build -o node` writes ([Node.js](/guide/node/)).':
        'Die Header-Datei wird wie jede [Header-Datei einer Bibliothek](/guide/cpp/#imports) verfügbar. Ohne Bundler löst Node.js `conan:`-Importe über die Hooks auf, die `crossbind build -o node` schreibt ([Node.js](/guide/node/)).',
    'Through your own header': 'Über eine eigene Header-Datei',
    "Every package's headers are on your native include path, so your own header can use them. That is also how to reach what cannot bind directly, such as templates and header-only libraries:":
        'Die Header-Dateien jedes Pakets liegen in deinem nativen Include-Pfad, daher kann deine eigene Header-Datei sie nutzen. So erreichst du auch, was nicht direkt verfügbar werden kann, etwa Templates und reine Header-Bibliotheken:',
    "An exception thrown inside a package, such as libfmt's `fmt::format_error`, reaches your `catch`. Your sources compile with the defines a recipe declares for its users, such as libcurl's `CURL_STATICLIB` on Windows.":
        'Eine Ausnahme, die in einem Paket geworfen wird, etwa `fmt::format_error` von libfmt, erreicht dein `catch`. Dein Quellcode wird mit den Defines kompiliert, die ein Rezept für seine Nutzer deklariert, etwa `CURL_STATICLIB` von libcurl unter Windows.',
    'React Native and Node.js': 'React Native und Node.js',
    "The same imports work in a React Native app on Android and iOS. Android packages build for API level 33: in an app with a lower `minSdkVersion`, a package that calls a newer libc function fails to link. iOS packages build for iOS 15.1, device and simulator, and the `react-native-crossbind` pod links their archives; Metro reads Android's headers for arm64-v8a, so those packages build even for an app that builds x86_64 alone. The native build installs the packages before Metro bundles the bridges, and a Metro server started before that first build picks them up once they are staged.":
        'Dieselben Importe funktionieren in einer React-Native-App unter Android und iOS. Android-Pakete werden für API-Level 33 gebaut: In einer App mit niedrigerer `minSdkVersion` lässt sich ein Paket, das eine neuere libc-Funktion aufruft, nicht linken. iOS-Pakete werden für iOS 15.1 gebaut, für Gerät und Simulator, und der Pod `react-native-crossbind` linkt ihre Archive; Metro liest die Header-Dateien von Android für arm64-v8a, daher werden diese Pakete selbst für eine App gebaut, die nur x86_64 baut. Der native Build installiert die Pakete, bevor Metro die Bridges bündelt, und ein Metro-Server, der vor diesem ersten Build gestartet wurde, übernimmt sie, sobald sie bereitstehen.',
    'A [Node.js addon](/guide/node/#addon) for macOS, Linux or Windows links the packages for its target, with the system libraries their recipes ask for. Their symbols stay inside the addon, so they never clash with the zlib and OpenSSL that Node.js exports.':
        'Ein [Node.js-Add-on](/guide/node/#addon) für macOS, Linux oder Windows linkt die Pakete für sein Ziel, mit den Systembibliotheken, die ihre Rezepte verlangen. Ihre Symbole bleiben im Add-on, daher kollidieren sie nie mit dem zlib und OpenSSL, die Node.js exportiert.',
    'What a build does': 'Was ein Build tut',
    "Packages install as a build starts: Vite's and Rollup's `buildStart`, Webpack's and Rspack's `beforeRun` and `watchRun`, `crossbind build`, and a React Native app's Gradle or Xcode build each run `conan install` for every release target they need, with a profile crossbind writes from its own toolchain:":
        'Pakete werden installiert, wenn ein Build startet: `buildStart` von Vite und Rollup, `beforeRun` und `watchRun` von Webpack und Rspack, `crossbind build` sowie der Gradle- oder Xcode-Build einer React-Native-App führen jeweils `conan install` für jedes benötigte Release-Ziel aus, mit einem Profil, das crossbind aus seiner eigenen Toolchain schreibt:',
    Target: 'Ziel',
    Built: 'Gebaut',
    With: 'Mit',
    wasm: 'wasm',
    'in the web image': 'im Web-Image',
    "the image's `emcc`, `-fwasm-exceptions -msimd128`, `-pthread` on `mt`, `-sMEMORY64=1` on wasm64":
        '`emcc` des Images, `-fwasm-exceptions -msimd128`, `-pthread` bei `mt`, `-sMEMORY64=1` bei wasm64',
    Android: 'Android',
    'in the android image': 'im Android-Image',
    "its NDK through the NDK's own CMake toolchain, API level 33 and `c++_static`":
        'sein NDK über die eigene CMake-Toolchain des NDK, API-Level 33 und `c++_static`',
    iOS: 'iOS',
    'on your Mac': 'auf deinem Mac',
    'the clang and archive tools of `/Applications/Xcode.app`, arm64, iOS 15.1 and `libc++`':
        'clang und die Archiv-Tools von `/Applications/Xcode.app`, arm64, iOS 15.1 und `libc++`',
    'Linux addons': 'Linux-Add-ons',
    'in the linux image': 'im Linux-Image',
    'clang against the glibc 2.28 or musl sysroot, with `libc++`, `-fPIC` and `-pthread`':
        'clang gegen den Sysroot mit glibc 2.28 oder musl, mit `libc++`, `-fPIC` und `-pthread`',
    'macOS addons': 'macOS-Add-ons',
    'the clang `xcode-select` picks, for macOS 11.0, with `libc++` and `-pthread`':
        'das clang, das `xcode-select` wählt, für macOS 11.0, mit `libc++` und `-pthread`',
    'Windows addons': 'Windows-Add-ons',
    'in the windows image': 'im Windows-Image',
    'llvm-mingw clang, with `libc++` and `-pthread`': 'clang von llvm-mingw, mit `libc++` und `-pthread`',
    "Each matches the archives of crossbind's own libraries, and every package links in statically. On a Mac, Conan finds Xcode's `ar`, `nm`, `ranlib` and `strip` ahead of any on your `PATH`, such as Homebrew's binutils, whose archives Apple's linker cannot read, and CMake and pkg-config leave out what Homebrew and MacPorts installed.":
        'Jedes passt zu den Archiven der eigenen Bibliotheken von crossbind, und jedes Paket wird statisch gelinkt. Auf einem Mac findet Conan `ar`, `nm`, `ranlib` und `strip` von Xcode vor allen anderen in deinem `PATH`, etwa den binutils von Homebrew, deren Archive Apples Linker nicht lesen kann, und CMake und pkg-config lassen weg, was Homebrew und MacPorts installiert haben.',
    'ConanCenter publishes no binaries for these toolchains, so the first build of a package compiles it from source, slower in the android image, which runs emulated on Apple silicon. crossbind copies each package to `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, the layout of a prebuilt library, and links it like one. Built packages stay in `~/.crossbind/cache/conan/store`, shared by every project (`~/.crossbind/cache/conan-local/store` for iOS, macOS and `RUNNER=local`). A target installs again only when the packages declared to conan, the toolchain or `conan.lock` change. A debug build links the release archives. Where the headers of a package change with `NDEBUG`, as those of joltphysics do, that build compiles your code with `NDEBUG` too and says so. `assert()` is off then: a file that needs it puts `#undef NDEBUG` and `#include <cassert>` after the headers of the package.':
        'ConanCenter veröffentlicht keine Binärdateien für diese Toolchains, daher kompiliert der erste Build eines Pakets es aus dem Quellcode, langsamer im Android-Image, das auf Apple Silicon emuliert läuft. crossbind kopiert jedes Paket nach `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, in das Layout einer vorkompilierten Bibliothek, und linkt es wie eine solche. Gebaute Pakete bleiben in `~/.crossbind/cache/conan/store`, das alle Projekte teilen (`~/.crossbind/cache/conan-local/store` für iOS, macOS und `RUNNER=local`). Ein Ziel wird nur dann erneut installiert, wenn sich die für conan deklarierten Pakete, die Toolchain oder `conan.lock` ändern. Ein Debug-Build linkt die Release-Archive. Wenn sich die Header eines Pakets mit `NDEBUG` ändern, wie die von joltphysics, kompiliert dieser Build auch deinen Code mit `NDEBUG` und sagt es. `assert()` ist dann aus: Eine Datei, die es braucht, setzt `#undef NDEBUG` und `#include <cassert>` nach den Headern des Pakets.',
    "Each install writes Conan's whole log to `.crossbind/conan/logs/<target>.log`; a failed one also prints its end.":
        'Jede Installation schreibt das vollständige Log von Conan nach `.crossbind/conan/logs/<target>.log`; eine fehlgeschlagene gibt zusätzlich sein Ende aus.',
    'What a recipe can reach': 'Was ein Rezept erreichen kann',
    "A recipe is Python that runs the package's own build system, so crossbind fences it in as far as the runner allows:":
        'Ein Rezept ist Python-Code, der das eigene Build-System des Pakets ausführt, daher grenzt crossbind es ein, so weit der Runner es erlaubt:',
    'Each `conan install` gets a work directory and a Conan home of its own, deleted when it ends: plugins, hooks, remotes or settings a recipe writes never reach the next install.':
        'Jedes `conan install` bekommt ein eigenes Arbeitsverzeichnis und ein eigenes Conan-Home, die am Ende gelöscht werden: Plugins, Hooks, Remotes oder Einstellungen, die ein Rezept schreibt, erreichen nie die nächste Installation.',
    'In the default Docker runner the container sees the package store and that work directory, not your project, and every path it reports back is checked before anything is copied. A [remote runner](/guide/remote-builds/) sends back only the built packages.':
        'Im standardmäßigen Docker-Runner sieht der Container den Paketspeicher und dieses Arbeitsverzeichnis, nicht dein Projekt, und jeder Pfad, den er zurückmeldet, wird geprüft, bevor etwas kopiert wird. Ein [Remote-Runner](/guide/remote-builds/) schickt nur die gebauten Pakete zurück.',
    'The store is shared and writable, so a recipe built for one project can change what another later takes from it. Delete `~/.crossbind/cache/conan/store` to build every package again.':
        'Der Speicher ist gemeinsam genutzt und beschreibbar, daher kann ein Rezept, das für ein Projekt gebaut wurde, ändern, was ein anderes später daraus nimmt. Lösche `~/.crossbind/cache/conan/store`, um jedes Paket neu zu bauen.',
    'Under `RUNNER=local`, and for iOS and macOS on any runner, recipes run on your machine with your permissions.':
        'Unter `RUNNER=local` und für iOS und macOS mit jedem Runner laufen Rezepte auf deinem Rechner mit deinen Berechtigungen.',
    'The lockfile': 'Das Lockfile',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it; delete it to resolve every version again.':
        'Die erste Installation schreibt `conan.lock` neben `crossbind.config.js`. Es legt die Version und die Rezeptrevision jedes Pakets fest: Committe es. Spätere Installationen folgen ihm; lösche es, um jede Version neu aufzulösen.',
    TypeScript: 'TypeScript',
    'Each `conan:` import is typed by a declaration in `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes; a tsconfig with its own `include` needs `.crossbind/conan/types/**/*.d.ts` in it. The types list every function of the header, but only the ones you import are compiled in.':
        'Jeder `conan:`-Import wird durch eine Deklaration in `.crossbind/conan/types/` typisiert, die `@crossbind/typescript-config` einbindet; eine tsconfig mit eigenem `include` braucht darin `.crossbind/conan/types/**/*.d.ts`. Die Typen listen jede Funktion der Header-Datei auf, einkompiliert werden aber nur die, die du importierst.',
    Licenses: 'Lizenzen',
    '`crossbind licenses` lists every Conan package of the build with its license, source and license texts. It reads what the last build installed, so on a fresh checkout build first ([CLI](/reference/cli/licenses/)).':
        '`crossbind licenses` listet jedes Conan-Paket des Builds mit seiner Lizenz, seiner Quelle und seinen Lizenztexten auf. Es liest, was der letzte Build installiert hat, daher baue bei einem frischen Checkout zuerst ([CLI](/reference/cli/licenses/)).',
    Limits: 'Grenzen',
    'No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Kein WASI: Conan hat kein WASI-Ziel, daher stoppt `crossbind build -p wasi`, solange conan gelistet ist.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails with Conan's own error; its options can often switch the failing part off.":
        'Ein Rezept, das sich nicht für Emscripten, das NDK, iOS, macOS, ein Linux-Sysroot oder llvm-mingw bauen lässt, schlägt mit dem eigenen Fehler von Conan fehl; seine Optionen können den fehlschlagenden Teil oft abschalten.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added.":
        'Builds für Web und React Native linken nur die eigenen Archive eines Pakets: Die Systembibliotheken und Apple-Frameworks, die sein Rezept verlangt, werden nicht hinzugefügt.',
    "A header binds as far as a prebuilt library's does: C APIs bind, variadic functions when imported by name, templates do not.":
        'Eine Header-Datei wird so weit verfügbar wie die einer vorkompilierten Bibliothek: C-APIs ja, variadische Funktionen beim Import mit Namen, Templates nicht.',
    'Packages come from ConanCenter only; another remote, or a login to one, is not supported.':
        'Pakete kommen nur aus ConanCenter; ein anderes Remote oder eine Anmeldung bei einem wird nicht unterstützt.',
};
