// The guide's "Executables" page (src/guide/pages/executables.js) in Italian, keyed by its English.
export default {
    Executables: 'Eseguibili',
    'Native executables, WASI commands, prebuilt command-line tools, and library archives in your own build.':
        'Eseguibili nativi, comandi WASI, strumenti da riga di comando precompilati e archivi delle librerie nella tua build.',
    "For programs with no JavaScript host, crossbind links your `main()` and the libraries it uses into a native executable for macOS, Linux and Windows, or a WASI command for wasmtime. You can also run the command-line tools of {count} libraries straight from npm, or link the libraries' archives into a build of your own.":
        'Per i programmi senza un host JavaScript, crossbind collega il tuo `main()` e le librerie che usa in un eseguibile nativo per macOS, Linux e Windows, o in un comando WASI per wasmtime. Puoi anche eseguire gli strumenti da riga di comando di {count} librerie direttamente da npm, o collegare gli archivi delle librerie in una tua build.',
    '`-e native` links the `main(int, char**)` in `src/native` into an executable. A library joins through its desktop packages, which `crossbind add -p` installs for the platforms you build:':
        '`-e native` collega il `main(int, char**)` in `src/native` in un eseguibile. Una libreria si aggiunge tramite i suoi pacchetti desktop, che `crossbind add -p` installa per le piattaforme che compili:',
    'Writes `dist/<name>.linux-<arch>`. Runs on glibc 2.28 or later and needs only libc, libm, libdl, libpthread and libgcc_s.':
        'Scrive `dist/<name>.linux-<arch>`. Gira su glibc 2.28 o versioni successive e richiede solo libc, libm, libdl, libpthread e libgcc_s.',
    'Writes `dist/<name>.linuxmusl-<arch>`, fully static: it runs on any Linux, musl or glibc.':
        'Scrive `dist/<name>.linuxmusl-<arch>`, completamente statico: gira su qualsiasi Linux, musl o glibc.',
    'Writes `dist/<name>.darwin-<arch>`. Runs on macOS 11 or later.':
        'Scrive `dist/<name>.darwin-<arch>`. Gira su macOS 11 o versioni successive.',
    'Writes `dist/<name>.win32-<arch>.exe`, with the C++ runtime linked in. Runs on Windows 10 or later.':
        'Scrive `dist/<name>.win32-<arch>.exe`, con il runtime C++ incorporato. Gira su Windows 10 o versioni successive.',
    "`<arch>` is `arm64` or `x64`; a debug build adds `.debug` before the extension. `-p host` builds this machine's platform for both; `-p linux,linuxmusl,darwin,win32` builds all four. Linux and Windows executables build in Docker, macOS ones only on a Mac with Xcode's command line tools.":
        '`<arch>` è `arm64` o `x64`; una build di debug aggiunge `.debug` prima dell’estensione. `-p host` compila la piattaforma di questa macchina per entrambe; `-p linux,linuxmusl,darwin,win32` le compila tutte e quattro. Gli eseguibili Linux e Windows si compilano in Docker, quelli macOS solo su un Mac con gli strumenti da riga di comando di Xcode.',
    "Your own archive links whole; a library's archive keeps only what `main` reaches.":
        'Il tuo archivio viene collegato per intero; l’archivio di una libreria mantiene solo ciò che `main` raggiunge.',
    "A library's data, such as `GDAL_DATA` and `proj.db`, is copied to `dist/data`, but nothing points the executable at it: set `GDAL_DATA` and `PROJ_DATA` before running it.":
        'I dati di una libreria, come `GDAL_DATA` e `proj.db`, vengono copiati in `dist/data`, ma nulla indica all’eseguibile dove trovarli: imposta `GDAL_DATA` e `PROJ_DATA` prima di eseguirlo.',
    '`-e node,native` makes the addon and the executable from the same archives. A Rust package (`rust({ crate })`) makes no executable.':
        '`-e node,native` crea l’addon e l’eseguibile dagli stessi archivi. Un pacchetto Rust (`rust({ crate })`) non crea eseguibili.',
    "An executable also carries toolchain code: LLVM's C++ runtime on Linux and Windows, parts of the mingw-w64 runtime on Windows and musl's C library in the musl build. `npx crossbind licenses --platform <platform> -e native --notices` writes their notices with the packages'.":
        'Un eseguibile contiene anche codice della toolchain: il runtime C++ di LLVM su Linux e Windows, parti del runtime mingw-w64 su Windows e la libreria C di musl nella build musl. `npx crossbind licenses --platform <platform> -e native --notices` scrive i loro avvisi insieme a quelli dei pacchetti.',
    'WASI commands': 'Comandi WASI',
    '`-p wasi -e wasi` builds the same kind of program into a `wasm32-wasip3` command, with no JavaScript. It runs on a WASI 0.3 runtime with Wasm 3.0 exceptions, such as wasmtime 47 or newer. Libraries link from their `-wasi` packages, which `crossbind add -p wasi` installs; the `-wasm` ones do not link here.':
        '`-p wasi -e wasi` compila lo stesso tipo di programma in un comando `wasm32-wasip3`, senza JavaScript. Gira su un runtime WASI 0.3 con le eccezioni di Wasm 3.0, come wasmtime 47 o successivo. Le librerie si collegano dai loro pacchetti `-wasi`, che `crossbind add -p wasi` installa; quelli `-wasm` qui non si collegano.',
    "The command and its dependencies' `data/` folder land in `paths.output`. The program sees only the folders you preopen with `--dir` and the variables you pass with `--env`; sockets work once granted with `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [PROJ's page](/extensions/proj/#wasi-program) has the whole program, and every library page ends with one like it.":
        'Il comando e la cartella `data/` delle sue dipendenze finiscono in `paths.output`. Il programma vede solo le cartelle che rendi accessibili con `--dir` e le variabili che passi con `--env`; i socket funzionano una volta concessi con `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [La pagina di PROJ](/extensions/proj/#wasi-program) contiene il programma completo, e ogni pagina di libreria termina con uno simile.',
    "curl's `-wasi` package speaks the protocols of the other platforms over `wasi:sockets`, with TLS from OpenSSL's and no CA path built in: pass `CURLOPT_CAINFO`. OpenSSL's package ships one, `ssl/certs/cacert.pem`.":
        'Il pacchetto `-wasi` di curl parla su `wasi:sockets` gli stessi protocolli delle altre piattaforme, con TLS da quello di OpenSSL e nessun percorso CA incorporato: passa `CURLOPT_CAINFO`. Il pacchetto di OpenSSL ne fornisce uno, `ssl/certs/cacert.pem`.',
    'The build runs in the `web` Docker image, which ships the wasi-sdk. To build on the host instead, point crossbind at a wasi-sdk 34 or newer with the `wasm32-wasip3` sysroot:':
        'La build gira nell’immagine Docker `web`, che include il wasi-sdk. Per compilare invece sulla macchina locale, indica a crossbind un wasi-sdk 34 o successivo con il sysroot `wasm32-wasip3`:',
    'Single-threaded: the WASI threads ABI is still in flux.':
        'Single-thread: l’ABI dei thread WASI è ancora in evoluzione.',
    'No processes and no dynamic loading. What crossbind stubs out, such as the `dlopen` family, fails at run time instead of at instantiation.':
        'Niente processi e niente caricamento dinamico. Ciò che crossbind sostituisce con stub, come la famiglia `dlopen`, fallisce in fase di esecuzione invece che all’istanziazione.',
    'No Rust: there is no `wasm32-wasip3` Rust target yet.':
        'Niente Rust: non esiste ancora un target Rust `wasm32-wasip3`.',
    'Prebuilt tools on npm': 'Strumenti precompilati su npm',
    'Where an upstream project ships command-line tools, a `-standalone-wasi` package carries them prebuilt for `wasm32-wasip3`. Nothing compiles; wasmtime 47 or newer has to be on `PATH`:':
        'Dove un progetto upstream distribuisce strumenti da riga di comando, un pacchetto `-standalone-wasi` li contiene precompilati per `wasm32-wasip3`. Non si compila nulla; wasmtime 47 o versioni successive deve essere nel `PATH`:',
    "Each tool installs as `<tool>-wasi`, so it never shadows a native one. It sees only the current folder, so paths must be inside it. The data a package needs (such as GDAL's and PROJ's data and OpenSSL's CA bundle) and network access come set up. To run a tool without installing it: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.":
        'Ogni strumento si installa come `<tool>-wasi`, così non nasconde mai uno strumento nativo. Vede solo la cartella corrente, quindi i percorsi devono stare al suo interno. I dati di cui un pacchetto ha bisogno (come i dati di GDAL e PROJ e il bundle di CA di OpenSSL) e l’accesso alla rete sono già configurati. Per eseguire uno strumento senza installarlo: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.',
    Library: 'Libreria',
    Commands: 'Comandi',
    "A package's npm `license` field covers everything linked into it, and the package ships the license texts, an SBOM and a provenance record of its build.":
        'Il campo npm `license` di un pacchetto copre tutto ciò che vi è collegato, e il pacchetto include i testi delle licenze, un SBOM e un registro di provenienza della sua build.',
    'Your own command on npm': 'Il tuo comando su npm',
    "A `main()` of your own becomes an npm command as the libraries' tools do: name it in the config's `bin` map and give the package an output of its own.":
        'Un tuo `main()` diventa un comando npm come fanno gli strumenti delle librerie: indicalo nella mappa `bin` della configurazione e dai al pacchetto un output proprio.',
    'Install crossbind as a dependency, beside the libraries the config imports, since the command runs with them. `crossbind build -p wasi -e wasi -b release` then also writes `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` with its `crossbind-bin.json`, and `bin/wordfreq-wasi.mjs`, which runs the command through `crossbind/wasi-run` as the `-standalone-wasi` packages do: it mounts the working folder and the data of the libraries the config depends on. Whoever installs the package needs wasmtime 47 or newer on `PATH`:':
        'Installa crossbind come dipendenza, accanto alle librerie che la configurazione importa, poiché il comando viene eseguito con esse. `crossbind build -p wasi -e wasi -b release` scrive allora anche `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` con il suo `crossbind-bin.json`, e `bin/wordfreq-wasi.mjs`, che esegue il comando tramite `crossbind/wasi-run` come fanno i pacchetti `-standalone-wasi`: monta la cartella di lavoro e i dati delle librerie da cui dipende la configurazione. Chi installa il pacchetto ha bisogno di wasmtime 47 o successivo nel `PATH`:',
    "The map names one command, of `kind: 'binary'`, and it becomes `<tool>-wasi`.":
        "La mappa indica un solo comando, di `kind: 'binary'`, che diventa `<tool>-wasi`.",
    "Beside the command the build writes the `sbom.cdx.json` and `THIRD-PARTY-LICENSES.md` of what it links, the libraries and the wasi-sdk runtime. Your `LICENSE` and `package.json`'s `license` stay yours.":
        'Accanto al comando la build scrive `sbom.cdx.json` e `THIRD-PARTY-LICENSES.md` di ciò che collega, le librerie e il runtime di wasi-sdk. Il tuo `LICENSE` e il campo `license` di `package.json` restano tuoi.',
    "The build stops, naming the line to add, when `paths.output` is the build folder or when `package.json`'s `bin` lacks the command; it never edits `package.json`.":
        'La build si ferma, indicando la riga da aggiungere, quando `paths.output` è la cartella di build o quando a `bin` di `package.json` manca il comando; non modifica mai `package.json`.',
    "`files` names `dist/prebuilt/*/bin/*`: the folder's own pattern, `dist/prebuilt/*/bin/`, packs none of its files.":
        '`files` indica `dist/prebuilt/*/bin/*`: il pattern della cartella stessa, `dist/prebuilt/*/bin/`, non include nel pacchetto nessuno dei suoi file.',
    'Prebuilt archives in your own build': 'Archivi precompilati nella tua build',
    'Each desktop package, `@crossbind/extension-<name>-<platform>` for `darwin`, `linux`, `linuxmusl` and `win32`, ships one install tree per architecture that a C or C++ build of your own can link:':
        'Ogni pacchetto desktop, `@crossbind/extension-<name>-<platform>` per `darwin`, `linux`, `linuxmusl` e `win32`, include per ogni architettura un albero di installazione che una tua build C o C++ può collegare:',
    'Built with': 'Compilato con',
    'Runs on': 'Gira su',
    'clang 19 and a static libc++ 19, against Debian 10 packages':
        'clang 19 e una libc++ 19 statica, sui pacchetti di Debian 10',
    'glibc 2.28 or later': 'glibc 2.28 o versioni successive',
    'clang 19 and a static libc++ 19, against Alpine packages':
        'clang 19 e una libc++ 19 statica, sui pacchetti di Alpine',
    'musl 1.2.5 or later': 'musl 1.2.5 o versioni successive',
    "Xcode's clang and the system libc++": 'il clang di Xcode e la libc++ di sistema',
    'macOS 11 or later': 'macOS 11 o versioni successive',
    'llvm-mingw': 'llvm-mingw',
    'Windows 10 or later, through the Universal C Runtime':
        'Windows 10 o versioni successive, tramite l’Universal C Runtime',
    "**pkg-config and CMake.** The pkg-config files work wherever the tree lands, but a package names its dependencies by library name only (`-lproj`), so put every dependency's `lib/pkgconfig` on `PKG_CONFIG_PATH` too. Where upstream installs CMake configs, point `CMAKE_PREFIX_PATH` at the tree.":
        '**pkg-config e CMake.** I file pkg-config funzionano ovunque finisca l’albero, ma un pacchetto nomina le sue dipendenze solo per nome di libreria (`-lproj`), quindi aggiungi a `PKG_CONFIG_PATH` anche il `lib/pkgconfig` di ogni dipendenza. Dove upstream installa le configurazioni CMake, fai puntare `CMAKE_PREFIX_PATH` all’albero.',
    '**C++ means libc++.** A package with C++ code, or one that links such a package, needs clang with `-stdlib=libc++`, and libc++ 19 or later on Linux: GEOS, PROJ and Lerc, and what links them, such as libtiff, libgeotiff, SpatiaLite and GDAL. C packages such as zlib, zstd, SQLite and Expat link with any compiler.':
        '**C++ significa libc++.** Un pacchetto con codice C++, o uno che collega un pacchetto del genere, richiede clang con `-stdlib=libc++`, e libc++ 19 o successiva su Linux: GEOS, PROJ e Lerc, e ciò che li collega, come libtiff, libgeotiff, SpatiaLite e GDAL. I pacchetti C come zlib, zstd, SQLite ed Expat si collegano con qualsiasi compilatore.',
    '**Data has to be pointed at.** Set `GDAL_DATA` and `PROJ_DATA` to the `share/gdal` and `share/proj` directories of their packages; the path compiled into the archives belongs to the machine that built them.':
        '**I dati vanno indicati.** Imposta `GDAL_DATA` e `PROJ_DATA` sulle cartelle `share/gdal` e `share/proj` dei rispettivi pacchetti; il percorso compilato negli archivi appartiene alla macchina che li ha compilati.',
    '[examples/native-executable]({repo}/tree/main/examples/native-executable) is a complete program, a `main()` with a library linked in for every desktop platform, and `{create} -- my-tool Native Executable` scaffolds it.':
        '[examples/native-executable]({repo}/tree/main/examples/native-executable) è un programma completo, un `main()` con una libreria collegata per ogni piattaforma desktop, e `{create} -- my-tool Native Executable` lo crea da zero.',
    '[{name}]({href})': '[{name}]({href})',
    '{count} commands': '{count} comandi',
    'Native executables': 'Eseguibili nativi',
    Package: 'Pacchetto',
    Platform: 'Piattaforma',
};
