// The reference's "conan()" page (src/reference/pages/extension-options/conan.js) in Italian, keyed by its English.
export default {
    'conan()': 'conan()',
    'The options of conan(), what a recipe can reach, conan.lock, types, licenses and limits.':
        'Le opzioni di conan(), cosa può raggiungere una ricetta, conan.lock, tipi, licenze e limiti.',
    '`conan()` gives a project the C and C++ packages of ConanCenter. This page lists what it needs, what a recipe can reach, its lock file, the types it binds, the licenses it reports and its limits.':
        '`conan()` fornisce a un progetto i pacchetti C e C++ di ConanCenter. Questa pagina elenca ciò che richiede, cosa può raggiungere una ricetta, il suo lockfile, i tipi che fornisce, le licenze che riporta e i suoi limiti.',
    Options: 'Opzioni',
    '`conan({ … })` takes the packages `conan:` imports, each by its Conan package name:':
        '`conan({ … })` accetta i pacchetti che importa `conan:`, ciascuno con il suo nome di pacchetto Conan:',
    'A value is a version, a Conan version range, or `{ version, options, cmake }`. `options` holds options the recipe defines. `cmake` holds CMake variables for what the recipe has no option for, as in `cmake: { HDF5_ENABLE_THREADS: false }`.':
        'Un valore è una versione, un intervallo di versioni Conan, oppure `{ version, options, cmake }`. `options` contiene opzioni definite dalla ricetta. `cmake` contiene variabili CMake per ciò che la ricetta non offre come opzione, come `cmake: { HDF5_ENABLE_THREADS: false }`.',
    "Where the project links the zlib port, as `gdal()` and `tiff()` do, packages that require zlib are built against it, at the port's version.":
        'Quando il progetto collega il port di zlib, come fanno `gdal()` e `tiff()`, i pacchetti che richiedono zlib vengono compilati con quello, nella versione del port.',
    "A library or an extension the project uses may declare packages of its own the same way, as gdal's `jpeg2000` feature declares openjpeg. Each package is installed once: the project's own declaration wins, else the highest version where their options agree, which a line says; options that differ stop the build until the project declares the package.":
        'Una libreria o un’estensione usata dal progetto può dichiarare pacchetti propri allo stesso modo, come la feature `jpeg2000` di gdal dichiara openjpeg. Ogni pacchetto viene installato una volta: vince la dichiarazione del progetto stesso, altrimenti la versione più alta dove le loro opzioni concordano, come segnala una riga; opzioni diverse fermano la build finché il progetto non dichiara il pacchetto.',
    'An option the recipe does not have stops the build after `conan install`. A default option the recipe drops for a target, as zlib drops `fPIC` on Windows, is skipped there.':
        'Un’opzione che la ricetta non ha ferma la build dopo `conan install`. Un’opzione predefinita che la ricetta elimina per un target, come zlib elimina `fPIC` su Windows, lì viene saltata.',
    "`conan:<package>/<header>` names a header under the package's include directory, subdirectories included: `conan:libxml2/libxml/parser.h`.":
        '`conan:<package>/<header>` indica un file di intestazione (header) nella cartella include del pacchetto, sottocartelle comprese: `conan:libxml2/libxml/parser.h`.',
    'Importing a package that `conan({ … })` does not declare fails the build. A package that another one requires, as zlib under libpng, is built and linked either way, and importable once it is declared.':
        'Importare un pacchetto che `conan({ … })` non dichiara fa fallire la build. Un pacchetto richiesto da un altro, come zlib sotto libpng, viene compilato e collegato comunque, ed è importabile una volta dichiarato.',
    'A `conan:` import in a project that does not list conan stops the build, naming `crossbind add @crossbind/extension-conan`.':
        'Un import `conan:` in un progetto che non elenca conan ferma la build, indicando `crossbind add @crossbind/extension-conan`.',
    '`shared` is not an option you can set: every package links statically into the module.':
        '`shared` non è un’opzione che puoi impostare: ogni pacchetto viene collegato staticamente nel modulo.',
    Requirement: 'Requisiti',
    'With the default Docker runner, web, Android, Linux addon and Windows addon builds need nothing installed: the toolchain images carry Conan (2.33, from image family 1.0.11). iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH` (`brew install conan`, or `pipx install conan`); a Conan release older than your Xcode still takes its clang. `crossbind doctor` says whether the `conan` on the `PATH` does. The first build of a package needs the network, for ConanCenter and the sources its recipe downloads.':
        'Con il runner Docker predefinito, le build web, Android, degli addon Linux e degli addon Windows non richiedono nulla di installato: le immagini della toolchain contengono Conan (2.33, dalla famiglia di immagini 1.0.11). I pacchetti iOS e macOS vengono compilati sul tuo Mac con Xcode con qualsiasi runner, quindi richiedono Conan 2.19 o versioni successive e CMake nel `PATH` (`brew install conan`, o `pipx install conan`); una release di Conan più vecchia del tuo Xcode accetta comunque il suo clang. `crossbind doctor` dice se il `conan` nel `PATH` è adatto. La prima build di un pacchetto richiede la rete, per ConanCenter e per i sorgenti che la sua ricetta scarica.',
    "Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`. Android, Linux and Windows packages are refused there: they need the images' NDK, sysroots and llvm-mingw.":
        'Con `RUNNER=local`, le build web richiedono Conan 2.19 o versioni successive, Emscripten e CMake nel `PATH`. Lì i pacchetti Android, Linux e Windows vengono rifiutati: richiedono l’NDK, i sysroot e llvm-mingw delle immagini.',
    'What a recipe can reach': 'Cosa può raggiungere una ricetta',
    "A recipe is Python, and it runs the package's own build system. crossbind keeps that away from everything else:":
        'Una ricetta è codice Python ed esegue il sistema di build del pacchetto stesso. crossbind lo tiene separato da tutto il resto:',
    "Every `conan install` gets a work directory and a Conan home of its own, both deleted when it ends. Plugins, hooks, remotes or settings a recipe writes there never reach the next install, and no remote login carries over: packages come from ConanCenter, Conan's default remote.":
        'Ogni `conan install` riceve una propria cartella di lavoro e una propria home di Conan, entrambe eliminate al termine. Plugin, hook, remote o impostazioni che una ricetta vi scrive non raggiungono mai l’installazione successiva, e nessun accesso a un remote si conserva: i pacchetti vengono da ConanCenter, il remote predefinito di Conan.',
    "With the default `RUNNER=docker`, the container sees the package store and that work directory, not your project. What it reports back is checked before anything is copied: names and library names must be plain names, and every path, links followed, must stay inside the package's own folder in the store.":
        'Con il `RUNNER=docker` predefinito, il container vede la cartella dei pacchetti compilati e quella cartella di lavoro, non il tuo progetto. Ciò che restituisce viene verificato prima di copiare qualsiasi cosa: i nomi e i nomi delle librerie devono essere nomi semplici, e ogni percorso, seguendo i link, deve restare dentro la cartella del pacchetto stesso, in quella dei pacchetti compilati.',
    'A define a recipe declares for the code that uses it reaches your compile as one argument, and only as a plain name with a plain value (letters, digits and `_`, and `. + - / , :` in the value); any other is left out, with a notice.':
        'Una macro che una ricetta dichiara per il codice che la usa raggiunge la tua compilazione come un unico argomento, e solo come nome semplice con un valore semplice (lettere, cifre e `_`, e `. + - / , :` nel valore); qualsiasi altra viene esclusa, con un avviso.',
    "The store itself is shared and writable: a recipe built for one project can change what another project later takes from it, as a crate's build script can change cargo's registry cache. Delete `~/.crossbind/cache/conan/store` to build every package again.":
        'La cartella dei pacchetti compilati stessa è condivisa e scrivibile: una ricetta compilata per un progetto può cambiare ciò che un altro progetto ne prenderà in seguito, come lo script di build di un crate può cambiare la cache del registro di cargo. Elimina `~/.crossbind/cache/conan/store` per ricompilare ogni pacchetto.',
    'With `CROSSBIND_RUNNER=docker-exec`, conan runs in the long-lived container the runner starts for the workspace.':
        'Con `CROSSBIND_RUNNER=docker-exec`, conan viene eseguito nel container di lunga durata che il runner avvia per il workspace.',
    "With `RUNNER=remote`, conan runs on the runner of the package's image: the work directory travels, sources and build folders stay on the runner, and the built packages come back into the local store ([Remote builds](/guide/remote-builds/)).":
        'Con `RUNNER=remote`, conan gira sul runner dell’immagine del pacchetto: la cartella di lavoro viaggia, i sorgenti e le cartelle di build restano sul runner, e i pacchetti compilati tornano nella cartella locale dei pacchetti compilati ([Build remote](/guide/remote-builds/)).',
    'With `RUNNER=local`, and for iOS and macOS whatever the runner, recipes run on your machine with your permissions, like any other host build.':
        'Con `RUNNER=local`, e per iOS e macOS con qualsiasi runner, le ricette girano sulla tua macchina con i tuoi permessi, come qualsiasi altra build sulla macchina host.',
    'conan.lock': 'conan.lock',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it and add requirements it does not list yet; delete it to resolve every version again.':
        'La prima installazione scrive `conan.lock` accanto a `crossbind.config.js`. Fissa la versione e la revisione della ricetta di ogni pacchetto: esegui il commit del file. Le installazioni successive lo seguono e aggiungono i requisiti che non elenca ancora; eliminalo per risolvere di nuovo ogni versione.',
    Types: 'Tipi',
    "Each `conan:` import is typed by an ambient module, `declare module 'conan:zlib/zlib.h'`, under `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes (see [TypeScript](/reference/js/typescript/)).":
        "Ogni import `conan:` è tipizzato da un modulo ambient, `declare module 'conan:zlib/zlib.h'`, in `.crossbind/conan/types/`, che `@crossbind/typescript-config` include (vedi [TypeScript](/reference/js/typescript/)).",
    "The declarations list every bindable function of the header, even before the app imports it; only the imported ones are compiled in. A package's `ignoredDeclarations` still apply.":
        'Le dichiarazioni elencano ogni funzione del file di intestazione che si può esporre a JavaScript, anche prima che l’app la importi; vengono compilate solo quelle importate. Gli `ignoredDeclarations` di un pacchetto valgono comunque.',
    Licenses: 'Licenze',
    "`crossbind licenses` lists every Conan package of the build with the license its recipe declares (a recipe's list as all of them, joined with `AND`), the source URL and SHA-256 the recipe downloads, and the license texts the package ships. The SBOM names it `pkg:conan/<package>@<version>`. It reads what the last build installed, so on a fresh checkout build first; until then it stops with an error instead of leaving the packages out.":
        '`crossbind licenses` elenca ogni pacchetto Conan della build con la licenza dichiarata dalla sua ricetta (l’elenco di una ricetta vale come tutte insieme, unite con `AND`), l’URL e lo SHA-256 del sorgente che la ricetta scarica, e i testi delle licenze che il pacchetto include. L’SBOM lo indica come `pkg:conan/<package>@<version>`. Legge ciò che l’ultima build ha installato, quindi su un checkout appena creato esegui prima la build; fino ad allora si ferma con un errore invece di escludere i pacchetti.',
    Limits: 'Limiti',
    'No WASI builds: Conan has no WASI target at all, so `-p wasi` stops while conan is listed.':
        'Nessuna build WASI: Conan non ha alcun target WASI, quindi `-p wasi` si ferma finché conan è elencato.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails the build with Conan's own error. The recipe's options can often switch the failing part off.":
        'Una ricetta che non si compila per Emscripten, l’NDK, iOS, macOS, un sysroot Linux o llvm-mingw fa fallire la build con l’errore di Conan stesso. Spesso le opzioni della ricetta possono disattivare la parte che non funziona.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added, so a package that needs one there stops the build at its symbols.":
        'Le build web e React Native collegano solo gli archivi propri di un pacchetto: le librerie di sistema e i framework Apple richiesti dalla sua ricetta non vengono aggiunti, quindi un pacchetto che ne ha bisogno lì ferma la build sui suoi simboli.',
    "A header binds as far as a prebuilt library's headers do ([C++ types](/reference/bindings/cpp/)): C APIs bind, and variadic functions such as `gzprintf` when imported by name; templates do not.":
        'Un file di intestazione viene esposto a JavaScript quanto quelli di una libreria precompilata ([Tipi C++](/reference/bindings/cpp/)): le API C sì, e le funzioni variadiche come `gzprintf` se importate per nome; i template no.',
    'Packages come from ConanCenter only; another remote or a login to one is not supported.':
        'I pacchetti vengono solo da ConanCenter; un altro remote, o l’accesso a uno di essi, non è supportato.',
};
