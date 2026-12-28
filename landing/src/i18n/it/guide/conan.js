// The guide's "ConanCenter" page (src/guide/pages/conan.js) in Italian, keyed by its English.
export default {
    ConanCenter: 'ConanCenter',
    'Import a C or C++ library from ConanCenter with the conan: scheme, built from source by crossbind.':
        'Importa una libreria C o C++ da ConanCenter con lo schema conan:, compilata dai sorgenti da crossbind.',
    "Declare a ConanCenter package in `conan({ … })` in `crossbind.config.js` and import its headers with the `conan:` prefix. crossbind builds the package from source, links it statically and binds the header like a prebuilt library's.":
        'Dichiara un pacchetto ConanCenter in `conan({ … })` in `crossbind.config.js` e importa i suoi file di intestazione con il prefisso `conan:`. crossbind compila il pacchetto dai sorgenti, lo collega staticamente ed espone il file di intestazione come quello di una libreria precompilata.',
    'What you need': 'Cosa ti serve',
    'With the default Docker runner, web, Android, Linux and Windows builds need nothing installed: the images carry Conan. iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH`. The first build of a package needs the network.':
        'Con il runner Docker predefinito, le build web, Android, Linux e Windows non richiedono nulla di installato: le immagini contengono Conan. I pacchetti iOS e macOS vengono compilati sul tuo Mac con Xcode con qualsiasi runner, quindi richiedono Conan 2.19 o versioni successive e CMake nel `PATH`. La prima build di un pacchetto richiede la rete.',
    'Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`; Android, Linux and Windows packages cannot build there.':
        'Con `RUNNER=local`, le build web richiedono Conan 2.19 o versioni successive, Emscripten e CMake nel `PATH`; lì i pacchetti Android, Linux e Windows non possono essere compilati.',
    'Declare the package': 'Dichiarare il pacchetto',
    "`crossbind add @crossbind/extension-conan` installs conan and lists it; its call holds what `conan:` imports. The key is the Conan package name; the value is a version, a Conan version range, or `{ version, options }` with the recipe's options as strings, numbers or booleans.":
        '`crossbind add @crossbind/extension-conan` installa conan e lo elenca; la sua chiamata contiene ciò che `conan:` importa. La chiave è il nome del pacchetto Conan; il valore è una versione, un intervallo di versioni Conan o `{ version, options }` con le opzioni della ricetta come stringhe, numeri o booleani.',
    '`shared` cannot be set: every package links statically.':
        '`shared` non può essere impostato: ogni pacchetto viene collegato staticamente.',
    'Import a header': 'Importare un file di intestazione',
    "`conan:<package>/<header>` names a header in the package's include folder, subfolders included: `conan:libxml2/libxml/parser.h`. Importing a package that `conan({ … })` does not declare fails the build. A package another one requires (zlib under libpng) is built and linked either way; declare it to import it too. A library your project lists may declare packages to conan as well: each builds once, as your project declares it, or else at the highest version where the options agree.":
        '`conan:<package>/<header>` indica un file di intestazione nella cartella include del pacchetto, sottocartelle comprese: `conan:libxml2/libxml/parser.h`. Importare un pacchetto che `conan({ … })` non dichiara fa fallire la build. Un pacchetto richiesto da un altro (zlib sotto libpng) viene comunque compilato e collegato; dichiaralo per importarlo a sua volta. Anche una libreria che il tuo progetto elenca può dichiarare pacchetti a conan: ognuno viene compilato una volta, come lo dichiara il tuo progetto, altrimenti alla versione più alta in cui le opzioni concordano.',
    'The header binds like any [library header](/guide/cpp/#imports). Without a bundler, Node.js resolves `conan:` imports through the hooks `crossbind build -o node` writes ([Node.js](/guide/node/)).':
        'Il file di intestazione viene esposto come qualsiasi [file di intestazione di una libreria](/guide/cpp/#imports). Senza un bundler, Node.js risolve gli import `conan:` tramite gli hook che scrive `crossbind build -o node` ([Node.js](/guide/node/)).',
    'Through your own header': 'Tramite un tuo file di intestazione',
    "Every package's headers are on your native include path, so your own header can use them. That is also how to reach what cannot bind directly, such as templates and header-only libraries:":
        'I file di intestazione di ogni pacchetto sono nel percorso include del tuo codice nativo, quindi un tuo file di intestazione può usarli. È anche il modo per raggiungere ciò che non può essere esposto direttamente, come i template e le librerie header-only:',
    "An exception thrown inside a package, such as libfmt's `fmt::format_error`, reaches your `catch`. Your sources compile with the defines a recipe declares for its users, such as libcurl's `CURL_STATICLIB` on Windows.":
        'Un’eccezione lanciata dentro un pacchetto, come `fmt::format_error` di libfmt, raggiunge il tuo `catch`. I tuoi sorgenti vengono compilati con le macro che una ricetta definisce per chi la usa, come `CURL_STATICLIB` di libcurl su Windows.',
    'React Native and Node.js': 'React Native e Node.js',
    "The same imports work in a React Native app on Android and iOS. Android packages build for API level 33: in an app with a lower `minSdkVersion`, a package that calls a newer libc function fails to link. iOS packages build for iOS 15.1, device and simulator, and the `react-native-crossbind` pod links their archives; Metro reads Android's headers for arm64-v8a, so those packages build even for an app that builds x86_64 alone. The native build installs the packages before Metro bundles the bridges, and a Metro server started before that first build picks them up once they are staged.":
        'Gli stessi import funzionano in un’app React Native su Android e iOS. I pacchetti Android vengono compilati per il livello API 33: in un’app con un `minSdkVersion` più basso, il linking di un pacchetto che chiama una funzione libc più recente non riesce. I pacchetti iOS vengono compilati per iOS 15.1, dispositivo e simulatore, e il pod `react-native-crossbind` ne collega gli archivi; Metro legge i file di intestazione di Android per arm64-v8a, così quei pacchetti si compilano anche per un’app che compila solo x86_64. La build nativa installa i pacchetti prima che Metro crei il bundle dei bridge, e un server Metro avviato prima di quella prima build li rileva una volta preparati.',
    'A [Node.js addon](/guide/node/#addon) for macOS, Linux or Windows links the packages for its target, with the system libraries their recipes ask for. Their symbols stay inside the addon, so they never clash with the zlib and OpenSSL that Node.js exports.':
        'Un [addon Node.js](/guide/node/#addon) per macOS, Linux o Windows collega i pacchetti per il suo target, con le librerie di sistema richieste dalle loro ricette. I loro simboli restano dentro l’addon, quindi non entrano mai in conflitto con zlib e OpenSSL esportati da Node.js.',
    'What a build does': 'Cosa fa una build',
    "Packages install as a build starts: Vite's and Rollup's `buildStart`, Webpack's and Rspack's `beforeRun` and `watchRun`, `crossbind build`, and a React Native app's Gradle or Xcode build each run `conan install` for every release target they need, with a profile crossbind writes from its own toolchain:":
        'I pacchetti si installano all’avvio di una build: `buildStart` di Vite e di Rollup, `beforeRun` e `watchRun` di Webpack e di Rspack, `crossbind build` e la build Gradle o Xcode di un’app React Native eseguono ciascuno `conan install` per ogni target di release di cui hanno bisogno, con un profilo che crossbind scrive dalla propria toolchain:',
    Target: 'Target',
    Built: 'Compilato',
    With: 'Con',
    wasm: 'wasm',
    'in the web image': 'nell’immagine web',
    "the image's `emcc`, `-fwasm-exceptions -msimd128`, `-pthread` on `mt`, `-sMEMORY64=1` on wasm64":
        '`emcc` dell’immagine, `-fwasm-exceptions -msimd128`, `-pthread` su `mt`, `-sMEMORY64=1` su wasm64',
    Android: 'Android',
    'in the android image': 'nell’immagine android',
    "its NDK through the NDK's own CMake toolchain, API level 33 and `c++_static`":
        'il suo NDK tramite la toolchain CMake dell’NDK stesso, livello API 33 e `c++_static`',
    iOS: 'iOS',
    'on your Mac': 'sul tuo Mac',
    'the clang and archive tools of `/Applications/Xcode.app`, arm64, iOS 15.1 and `libc++`':
        'gli strumenti clang e di archivio di `/Applications/Xcode.app`, arm64, iOS 15.1 e `libc++`',
    'Linux addons': 'Addon Linux',
    'in the linux image': 'nell’immagine linux',
    'clang against the glibc 2.28 or musl sysroot, with `libc++`, `-fPIC` and `-pthread`':
        'clang con il sysroot glibc 2.28 o musl, con `libc++`, `-fPIC` e `-pthread`',
    'macOS addons': 'Addon macOS',
    'the clang `xcode-select` picks, for macOS 11.0, with `libc++` and `-pthread`':
        'il clang scelto da `xcode-select`, per macOS 11.0, con `libc++` e `-pthread`',
    'Windows addons': 'Addon Windows',
    'in the windows image': 'nell’immagine windows',
    'llvm-mingw clang, with `libc++` and `-pthread`': 'clang di llvm-mingw, con `libc++` e `-pthread`',
    "Each matches the archives of crossbind's own libraries, and every package links in statically. On a Mac, Conan finds Xcode's `ar`, `nm`, `ranlib` and `strip` ahead of any on your `PATH`, such as Homebrew's binutils, whose archives Apple's linker cannot read, and CMake and pkg-config leave out what Homebrew and MacPorts installed.":
        'Ciascuno corrisponde agli archivi delle librerie di crossbind, e ogni pacchetto viene collegato staticamente. Su un Mac, Conan trova `ar`, `nm`, `ranlib` e `strip` di Xcode prima di quelli presenti nel tuo `PATH`, come i binutils di Homebrew, i cui archivi il linker di Apple non sa leggere, e CMake e pkg-config escludono ciò che hanno installato Homebrew e MacPorts.',
    'ConanCenter publishes no binaries for these toolchains, so the first build of a package compiles it from source, slower in the android image, which runs emulated on Apple silicon. crossbind copies each package to `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, the layout of a prebuilt library, and links it like one. Built packages stay in `~/.crossbind/cache/conan/store`, shared by every project (`~/.crossbind/cache/conan-local/store` for iOS, macOS and `RUNNER=local`). A target installs again only when the packages declared to conan, the toolchain or `conan.lock` change. A debug build links the release archives. Where the headers of a package change with `NDEBUG`, as those of joltphysics do, that build compiles your code with `NDEBUG` too and says so. `assert()` is off then: a file that needs it puts `#undef NDEBUG` and `#include <cassert>` after the headers of the package.':
        'ConanCenter non pubblica binari per queste toolchain, quindi la prima build di un pacchetto lo compila dai sorgenti, più lentamente nell’immagine android, che su Apple silicon viene eseguita in emulazione. crossbind copia ogni pacchetto in `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, la struttura di una libreria precompilata, e lo collega come tale. I pacchetti compilati restano in `~/.crossbind/cache/conan/store`, condivisi da tutti i progetti (`~/.crossbind/cache/conan-local/store` per iOS, macOS e `RUNNER=local`). Un target reinstalla solo quando cambiano i pacchetti dichiarati a conan, la toolchain o `conan.lock`. Una build di debug collega gli archivi di release. Quando gli header di un pacchetto cambiano con `NDEBUG`, come quelli di joltphysics, quella build compila anche il tuo codice con `NDEBUG` e lo segnala. In quel caso `assert()` è disattivato: un file che ne ha bisogno mette `#undef NDEBUG` e `#include <cassert>` dopo gli header del pacchetto.',
    "Each install writes Conan's whole log to `.crossbind/conan/logs/<target>.log`; a failed one also prints its end.":
        'Ogni installazione scrive l’intero log di Conan in `.crossbind/conan/logs/<target>.log`; una non riuscita ne stampa anche la parte finale.',
    'What a recipe can reach': 'Cosa può raggiungere una ricetta',
    "A recipe is Python that runs the package's own build system, so crossbind fences it in as far as the runner allows:":
        'Una ricetta è codice Python che esegue il sistema di build del pacchetto stesso, quindi crossbind la confina per quanto il runner lo consente:',
    'Each `conan install` gets a work directory and a Conan home of its own, deleted when it ends: plugins, hooks, remotes or settings a recipe writes never reach the next install.':
        'Ogni `conan install` riceve una propria cartella di lavoro e una propria home di Conan, eliminate al termine: plugin, hook, remote o impostazioni che una ricetta scrive non raggiungono mai l’installazione successiva.',
    'In the default Docker runner the container sees the package store and that work directory, not your project, and every path it reports back is checked before anything is copied. A [remote runner](/guide/remote-builds/) sends back only the built packages.':
        'Nel runner Docker predefinito il container vede la cartella dei pacchetti compilati e quella cartella di lavoro, non il tuo progetto, e ogni percorso che restituisce viene verificato prima di copiare qualsiasi cosa. Un [runner remoto](/guide/remote-builds/) restituisce solo i pacchetti compilati.',
    'The store is shared and writable, so a recipe built for one project can change what another later takes from it. Delete `~/.crossbind/cache/conan/store` to build every package again.':
        'La cartella dei pacchetti è condivisa e scrivibile, quindi una ricetta compilata per un progetto può cambiare ciò che un altro ne prenderà in seguito. Elimina `~/.crossbind/cache/conan/store` per ricompilare ogni pacchetto.',
    'Under `RUNNER=local`, and for iOS and macOS on any runner, recipes run on your machine with your permissions.':
        'Con `RUNNER=local`, e per iOS e macOS con qualsiasi runner, le ricette girano sulla tua macchina con i tuoi permessi.',
    'The lockfile': 'Il lockfile',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it; delete it to resolve every version again.':
        'La prima installazione scrive `conan.lock` accanto a `crossbind.config.js`. Fissa la versione e la revisione della ricetta di ogni pacchetto: esegui il commit del file. Le installazioni successive lo seguono; eliminalo per risolvere di nuovo ogni versione.',
    TypeScript: 'TypeScript',
    'Each `conan:` import is typed by a declaration in `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes; a tsconfig with its own `include` needs `.crossbind/conan/types/**/*.d.ts` in it. The types list every function of the header, but only the ones you import are compiled in.':
        'Ogni import `conan:` è tipizzato da una dichiarazione in `.crossbind/conan/types/`, che `@crossbind/typescript-config` include; un tsconfig con un proprio `include` deve contenere `.crossbind/conan/types/**/*.d.ts`. I tipi elencano ogni funzione del file di intestazione, ma vengono compilate solo quelle che importi.',
    Licenses: 'Licenze',
    '`crossbind licenses` lists every Conan package of the build with its license, source and license texts. It reads what the last build installed, so on a fresh checkout build first ([CLI](/reference/cli/licenses/)).':
        '`crossbind licenses` elenca ogni pacchetto Conan della build con la sua licenza, l’origine e i testi delle licenze. Legge ciò che l’ultima build ha installato, quindi su un checkout appena creato esegui prima la build ([CLI](/reference/cli/licenses/)).',
    Limits: 'Limiti',
    'No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Niente WASI: Conan non ha un target WASI, quindi `crossbind build -p wasi` si ferma finché conan è elencato.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails with Conan's own error; its options can often switch the failing part off.":
        'Una ricetta che non si compila per Emscripten, l’NDK, iOS, macOS, un sysroot Linux o llvm-mingw fallisce con l’errore di Conan stesso; spesso le sue opzioni possono disattivare la parte che non funziona.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added.":
        'Le build web e React Native collegano solo gli archivi propri di un pacchetto: le librerie di sistema e i framework Apple richiesti dalla sua ricetta non vengono aggiunti.',
    "A header binds as far as a prebuilt library's does: C APIs bind, variadic functions when imported by name, templates do not.":
        'Un file di intestazione viene esposto quanto quello di una libreria precompilata: le API C sì, le funzioni variadiche se importate per nome, i template no.',
    'Packages come from ConanCenter only; another remote, or a login to one, is not supported.':
        'I pacchetti vengono solo da ConanCenter; un altro remote, o l’accesso a uno di essi, non è supportato.',
};
