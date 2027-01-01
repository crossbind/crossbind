// The reference's "conan()" page (src/reference/pages/extension-options/conan.js) in German, keyed by its English.
export default {
    'conan()': 'conan()',
    'The options of conan(), what a recipe can reach, conan.lock, types, licenses and limits.':
        'Die Optionen von conan(), was ein Rezept erreichen kann, conan.lock, Typen, Lizenzen und Grenzen.',
    '`conan()` gives a project the C and C++ packages of ConanCenter. This page lists what it needs, what a recipe can reach, its lock file, the types it binds, the licenses it reports and its limits.':
        '`conan()` gibt einem Projekt die C- und C++-Pakete von ConanCenter. Diese Seite führt auf, was es braucht, was ein Rezept erreichen kann, sein Lockfile, die Typen, die es in JavaScript verfügbar macht, die Lizenzen, die es meldet, und seine Grenzen.',
    Options: 'Optionen',
    '`conan({ … })` takes the packages `conan:` imports, each by its Conan package name:':
        '`conan({ … })` nimmt die Pakete, die `conan:` importiert, jedes unter seinem Conan-Paketnamen:',
    'A value is a version, a Conan version range, or `{ version, options, cmake }`. `options` holds options the recipe defines. `cmake` holds CMake variables for what the recipe has no option for, as in `cmake: { HDF5_ENABLE_THREADS: false }`.':
        'Ein Wert ist eine Version, ein Conan-Versionsbereich oder `{ version, options, cmake }`. `options` enthält Optionen, die das Rezept definiert. `cmake` enthält CMake-Variablen für alles, wofür das Rezept keine Option hat, etwa `cmake: { HDF5_ENABLE_THREADS: false }`.',
    "Where the project links the zlib port, as `gdal()` and `tiff()` do, packages that require zlib are built against it, at the port's version.":
        'Linkt das Projekt den zlib-Port, wie es `gdal()` und `tiff()` tun, werden Pakete, die zlib brauchen, gegen ihn und in seiner Version gebaut.',
    "A library or an extension the project uses may declare packages of its own the same way, as gdal's `jpeg2000` feature declares openjpeg. Each package is installed once: the project's own declaration wins, else the highest version where their options agree, which a line says; options that differ stop the build until the project declares the package.":
        'Eine Bibliothek oder eine Erweiterung, die das Projekt verwendet, darf auf dieselbe Weise eigene Pakete deklarieren, so wie das Feature `jpeg2000` von gdal openjpeg deklariert. Jedes Paket wird einmal installiert: Die eigene Deklaration des Projekts gewinnt, sonst die höchste Version, bei der ihre Optionen übereinstimmen, was eine Zeile meldet; abweichende Optionen stoppen den Build, bis das Projekt das Paket deklariert.',
    'An option the recipe does not have stops the build after `conan install`. A default option the recipe drops for a target, as zlib drops `fPIC` on Windows, is skipped there.':
        'Eine Option, die das Rezept nicht hat, stoppt den Build nach `conan install`. Eine Standardoption, die das Rezept für ein Ziel weglässt, so wie zlib `fPIC` unter Windows weglässt, wird dort übersprungen.',
    "`conan:<package>/<header>` names a header under the package's include directory, subdirectories included: `conan:libxml2/libxml/parser.h`.":
        '`conan:<package>/<header>` nennt eine Header-Datei unter dem Include-Verzeichnis des Pakets, Unterverzeichnisse eingeschlossen: `conan:libxml2/libxml/parser.h`.',
    'Importing a package that `conan({ … })` does not declare fails the build. A package that another one requires, as zlib under libpng, is built and linked either way, and importable once it is declared.':
        'Das Importieren eines Pakets, das `conan({ … })` nicht deklariert, lässt den Build fehlschlagen. Ein Paket, das ein anderes benötigt, etwa zlib unter libpng, wird in jedem Fall gebaut und gelinkt und ist importierbar, sobald es deklariert ist.',
    'A `conan:` import in a project that does not list conan stops the build, naming `crossbind add @crossbind/extension-conan`.':
        'Ein `conan:`-Import in einem Projekt, das conan nicht aufführt, stoppt den Build und nennt `crossbind add @crossbind/extension-conan`.',
    '`shared` is not an option you can set: every package links statically into the module.':
        '`shared` ist keine Option, die du setzen kannst: Jedes Paket wird statisch in das Modul gelinkt.',
    Requirement: 'Voraussetzung',
    'With the default Docker runner, web, Android, Linux addon and Windows addon builds need nothing installed: the toolchain images carry Conan (2.33, from image family 1.0.11). iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH` (`brew install conan`, or `pipx install conan`); a Conan release older than your Xcode still takes its clang. `crossbind doctor` says whether the `conan` on the `PATH` does. The first build of a package needs the network, for ConanCenter and the sources its recipe downloads.':
        'Mit dem standardmäßigen Docker-Runner brauchen Web-, Android-, Linux-Add-on- und Windows-Add-on-Builds nichts Installiertes: Die Toolchain-Images enthalten Conan (2.33, ab der Image-Familie 1.0.11). iOS- und macOS-Pakete werden bei jedem Runner auf deinem Mac mit Xcode gebaut, daher brauchen sie Conan 2.19 oder neuer und CMake im `PATH` (`brew install conan` oder `pipx install conan`); eine Conan-Version, die älter als dein Xcode ist, nimmt dessen clang trotzdem an. `crossbind doctor` sagt, ob das `conan` im `PATH` das tut. Der erste Build eines Pakets braucht das Netzwerk, für ConanCenter und die Quellen, die sein Rezept herunterlädt.',
    "Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`. Android, Linux and Windows packages are refused there: they need the images' NDK, sysroots and llvm-mingw.":
        'Unter `RUNNER=local` brauchen Web-Builds Conan 2.19 oder neuer, Emscripten und CMake im `PATH`. Android-, Linux- und Windows-Pakete werden dort abgelehnt: Sie brauchen das NDK, die Sysroots und llvm-mingw der Images.',
    'What a recipe can reach': 'Was ein Rezept erreichen kann',
    "A recipe is Python, and it runs the package's own build system. crossbind keeps that away from everything else:":
        'Ein Rezept ist Python, und es führt das eigene Build-System des Pakets aus. crossbind hält das von allem anderen fern:',
    "Every `conan install` gets a work directory and a Conan home of its own, both deleted when it ends. Plugins, hooks, remotes or settings a recipe writes there never reach the next install, and no remote login carries over: packages come from ConanCenter, Conan's default remote.":
        'Jedes `conan install` erhält ein eigenes Arbeitsverzeichnis und ein eigenes Conan-Home, die beide gelöscht werden, wenn es endet. Plugins, Hooks, Remotes oder Einstellungen, die ein Rezept dort schreibt, erreichen nie die nächste Installation, und kein Remote-Login wird übernommen: Pakete kommen von ConanCenter, dem Standard-Remote von Conan.',
    "With the default `RUNNER=docker`, the container sees the package store and that work directory, not your project. What it reports back is checked before anything is copied: names and library names must be plain names, and every path, links followed, must stay inside the package's own folder in the store.":
        'Mit dem standardmäßigen `RUNNER=docker` sieht der Container den Paketspeicher und dieses Arbeitsverzeichnis, nicht dein Projekt. Was er zurückmeldet, wird geprüft, bevor etwas kopiert wird: Namen und Bibliotheksnamen müssen einfache Namen sein, und jeder Pfad muss, mit verfolgten Links, im eigenen Ordner des Pakets im Speicher bleiben.',
    'A define a recipe declares for the code that uses it reaches your compile as one argument, and only as a plain name with a plain value (letters, digits and `_`, and `. + - / , :` in the value); any other is left out, with a notice.':
        'Ein Define, das ein Rezept für den Code deklariert, der es verwendet, erreicht deine Kompilierung als ein Argument, und nur als einfacher Name mit einfachem Wert (Buchstaben, Ziffern und `_` sowie `. + - / , :` im Wert); jedes andere wird mit einem Hinweis weggelassen.',
    "The store itself is shared and writable: a recipe built for one project can change what another project later takes from it, as a crate's build script can change cargo's registry cache. Delete `~/.crossbind/cache/conan/store` to build every package again.":
        'Der Speicher selbst ist geteilt und beschreibbar: Ein Rezept, das für ein Projekt gebaut wird, kann ändern, was ein anderes Projekt später daraus nimmt, so wie das Build-Skript eines Crates den Registry-Cache von cargo ändern kann. Lösche `~/.crossbind/cache/conan/store`, um jedes Paket neu zu bauen.',
    'With `CROSSBIND_RUNNER=docker-exec`, conan runs in the long-lived container the runner starts for the workspace.':
        'Mit `CROSSBIND_RUNNER=docker-exec` läuft conan in dem langlebigen Container, den der Runner für den Workspace startet.',
    "With `RUNNER=remote`, conan runs on the runner of the package's image: the work directory travels, sources and build folders stay on the runner, and the built packages come back into the local store ([Remote builds](/guide/remote-builds/)).":
        'Mit `RUNNER=remote` läuft conan auf dem Runner des Images des Pakets: Das Arbeitsverzeichnis wird übertragen, Quellen und Build-Ordner bleiben auf dem Runner, und die gebauten Pakete kommen in den lokalen Speicher zurück ([Remote-Builds](/guide/remote-builds/)).',
    'With `RUNNER=local`, and for iOS and macOS whatever the runner, recipes run on your machine with your permissions, like any other host build.':
        'Mit `RUNNER=local` und für iOS und macOS bei jedem Runner laufen Rezepte auf deinem Rechner mit deinen Berechtigungen, wie jeder andere Build auf dem Rechner.',
    'conan.lock': 'conan.lock',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it and add requirements it does not list yet; delete it to resolve every version again.':
        'Die erste Installation schreibt `conan.lock` neben `crossbind.config.js`. Es legt die Version und die Rezeptrevision jedes Pakets fest: Committe es. Spätere Installationen folgen ihm und ergänzen Anforderungen, die es noch nicht aufführt; lösche es, um jede Version neu aufzulösen.',
    Types: 'Typen',
    "Each `conan:` import is typed by an ambient module, `declare module 'conan:zlib/zlib.h'`, under `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes (see [TypeScript](/reference/js/typescript/)).":
        "Jeder `conan:`-Import wird durch ein Ambient-Modul typisiert, `declare module 'conan:zlib/zlib.h'`, unter `.crossbind/conan/types/`, das `@crossbind/typescript-config` einbindet (siehe [TypeScript](/reference/js/typescript/)).",
    "The declarations list every bindable function of the header, even before the app imports it; only the imported ones are compiled in. A package's `ignoredDeclarations` still apply.":
        'Die Deklarationen führen jede Funktion der Header-Datei auf, die sich in JavaScript verfügbar machen lässt, auch bevor die App sie importiert; nur die importierten werden einkompiliert. `ignoredDeclarations` eines Pakets gelten weiterhin.',
    Licenses: 'Lizenzen',
    "`crossbind licenses` lists every Conan package of the build with the license its recipe declares (a recipe's list as all of them, joined with `AND`), the source URL and SHA-256 the recipe downloads, and the license texts the package ships. The SBOM names it `pkg:conan/<package>@<version>`. It reads what the last build installed, so on a fresh checkout build first; until then it stops with an error instead of leaving the packages out.":
        '`crossbind licenses` führt jedes Conan-Paket des Builds mit der Lizenz auf, die sein Rezept deklariert (die Liste eines Rezepts als alle davon, verbunden mit `AND`), mit der Quell-URL und SHA-256, die das Rezept herunterlädt, und den Lizenztexten, die das Paket mitliefert. Die SBOM nennt es `pkg:conan/<package>@<version>`. Es liest, was der letzte Build installiert hat, daher baue bei einem frischen Checkout zuerst; bis dahin stoppt es mit einem Fehler, statt die Pakete wegzulassen.',
    Limits: 'Grenzen',
    'No WASI builds: Conan has no WASI target at all, so `-p wasi` stops while conan is listed.':
        'Keine WASI-Builds: Conan hat überhaupt kein WASI-Ziel, daher stoppt `-p wasi`, solange conan aufgeführt ist.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails the build with Conan's own error. The recipe's options can often switch the failing part off.":
        'Ein Rezept, das nicht für Emscripten, das NDK, iOS, macOS, ein Linux-Sysroot oder llvm-mingw baut, lässt den Build mit dem eigenen Fehler von Conan fehlschlagen. Die Optionen des Rezepts können den fehlschlagenden Teil oft abschalten.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added, so a package that needs one there stops the build at its symbols.":
        'Web- und React-Native-Builds linken nur die eigenen Archive eines Pakets: Die Systembibliotheken und Apple-Frameworks, die sein Rezept verlangt, werden nicht hinzugefügt, daher stoppt ein Paket, das dort eines braucht, den Build an dessen Symbolen.',
    "A header binds as far as a prebuilt library's headers do ([C++ types](/reference/bindings/cpp/)): C APIs bind, and variadic functions such as `gzprintf` when imported by name; templates do not.":
        'Eine Header-Datei wird so weit in JavaScript verfügbar, wie es die Header-Dateien einer vorkompilierten Bibliothek werden ([C++-Typen](/reference/bindings/cpp/)): C-APIs werden verfügbar, ebenso variadische Funktionen wie `gzprintf`, wenn sie über ihren Namen importiert werden; Templates nicht.',
    'Packages come from ConanCenter only; another remote or a login to one is not supported.':
        'Pakete kommen nur von ConanCenter; ein anderes Remote oder ein Login dort wird nicht unterstützt.',
};
