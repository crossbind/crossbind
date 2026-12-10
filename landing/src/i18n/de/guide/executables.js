// The guide's "Executables" page (src/guide/pages/executables.js) in German, keyed by its English.
export default {
    Executables: 'Ausführbare Dateien',
    'Native executables, WASI commands, prebuilt command-line tools, and library archives in your own build.':
        'Native ausführbare Dateien, WASI-Befehle, vorkompilierte Kommandozeilen-Tools und Bibliotheksarchive in deinem eigenen Build.',
    "For programs with no JavaScript host, crossbind links your `main()` and the libraries it uses into a native executable for macOS, Linux and Windows, or a WASI command for wasmtime. You can also run the command-line tools of {count} libraries straight from npm, or link the libraries' archives into a build of your own.":
        'Für Programme ohne JavaScript-Host linkt crossbind dein `main()` und die Bibliotheken, die es nutzt, zu einer nativen ausführbaren Datei für macOS, Linux und Windows oder zu einem WASI-Befehl für wasmtime. Du kannst auch die Kommandozeilen-Tools von {count} Bibliotheken direkt von npm ausführen oder die Archive der Bibliotheken in einen eigenen Build linken.',
    '`-e native` links the `main(int, char**)` in `src/native` into an executable. A library joins through its desktop packages, which `crossbind add -p` installs for the platforms you build:':
        '`-e native` linkt das `main(int, char**)` in `src/native` zu einer ausführbaren Datei. Eine Bibliothek kommt über ihre Desktop-Pakete hinzu, die `crossbind add -p` für die Plattformen installiert, die du baust:',
    'Writes `dist/<name>.linux-<arch>`. Runs on glibc 2.28 or later and needs only libc, libm, libdl, libpthread and libgcc_s.':
        'Schreibt `dist/<name>.linux-<arch>`. Läuft ab glibc 2.28 und braucht nur libc, libm, libdl, libpthread und libgcc_s.',
    'Writes `dist/<name>.linuxmusl-<arch>`, fully static: it runs on any Linux, musl or glibc.':
        'Schreibt `dist/<name>.linuxmusl-<arch>`, vollständig statisch: Sie läuft auf jedem Linux, mit musl oder glibc.',
    'Writes `dist/<name>.darwin-<arch>`. Runs on macOS 11 or later.':
        'Schreibt `dist/<name>.darwin-<arch>`. Läuft ab macOS 11.',
    'Writes `dist/<name>.win32-<arch>.exe`, with the C++ runtime linked in. Runs on Windows 10 or later.':
        'Schreibt `dist/<name>.win32-<arch>.exe`, mit eingelinkter C++-Laufzeit. Läuft ab Windows 10.',
    "`<arch>` is `arm64` or `x64`; a debug build adds `.debug` before the extension. `-p host` builds this machine's platform for both; `-p linux,linuxmusl,darwin,win32` builds all four. Linux and Windows executables build in Docker, macOS ones only on a Mac with Xcode's command line tools.":
        '`<arch>` ist `arm64` oder `x64`; ein Debug-Build fügt `.debug` vor der Endung ein. `-p host` baut die Plattform dieses Rechners für beide; `-p linux,linuxmusl,darwin,win32` baut alle vier. Ausführbare Dateien für Linux und Windows werden in Docker gebaut, die für macOS nur auf einem Mac mit den Command Line Tools von Xcode.',
    "Your own archive links whole; a library's archive keeps only what `main` reaches.":
        'Dein eigenes Archiv wird vollständig gelinkt; vom Archiv einer Bibliothek bleibt nur, was `main` erreicht.',
    "A library's data, such as `GDAL_DATA` and `proj.db`, is copied to `dist/data`, but nothing points the executable at it: set `GDAL_DATA` and `PROJ_DATA` before running it.":
        'Die Daten einer Bibliothek, etwa `GDAL_DATA` und `proj.db`, werden nach `dist/data` kopiert, aber nichts verweist die ausführbare Datei darauf: Setze `GDAL_DATA` und `PROJ_DATA`, bevor du sie ausführst.',
    '`-e node,native` makes the addon and the executable from the same archives. A Rust package (`rust({ crate })`) makes no executable.':
        '`-e node,native` erzeugt das Add-on und die ausführbare Datei aus denselben Archiven. Ein Rust-Paket (`rust({ crate })`) erzeugt keine ausführbare Datei.',
    "An executable also carries toolchain code: LLVM's C++ runtime on Linux and Windows, parts of the mingw-w64 runtime on Windows and musl's C library in the musl build. `npx crossbind licenses --platform <platform> -e native --notices` writes their notices with the packages'.":
        'Eine ausführbare Datei enthält auch Code der Toolchain: die C++-Laufzeit von LLVM unter Linux und Windows, Teile der mingw-w64-Laufzeit unter Windows und die C-Bibliothek von musl im musl-Build. `npx crossbind licenses --platform <platform> -e native --notices` schreibt ihre Lizenzhinweise zusammen mit denen der Pakete.',
    'WASI commands': 'WASI-Befehle',
    '`-p wasi -e wasi` builds the same kind of program into a `wasm32-wasip3` command, with no JavaScript. It runs on a WASI 0.3 runtime with Wasm 3.0 exceptions, such as wasmtime 47 or newer. Libraries link from their `-wasi` packages, which `crossbind add -p wasi` installs; the `-wasm` ones do not link here.':
        '`-p wasi -e wasi` baut dieselbe Art Programm zu einem `wasm32-wasip3`-Befehl, ohne JavaScript. Es läuft auf einer WASI-0.3-Runtime mit Wasm-3.0-Exceptions, etwa wasmtime 47 oder neuer. Bibliotheken werden aus ihren `-wasi`-Paketen gelinkt, die `crossbind add -p wasi` installiert; die `-wasm`-Pakete werden hier nicht gelinkt.',
    "The command and its dependencies' `data/` folder land in `paths.output`. The program sees only the folders you preopen with `--dir` and the variables you pass with `--env`; sockets work once granted with `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [PROJ's page](/extensions/proj/#wasi-program) has the whole program, and every library page ends with one like it.":
        'Der Befehl und der Ordner `data/` seiner Abhängigkeiten landen in `paths.output`. Das Programm sieht nur die Ordner, die du mit `--dir` vorab öffnest, und die Variablen, die du mit `--env` übergibst; Sockets funktionieren, sobald sie mit `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y` freigegeben sind. [Die Seite zu PROJ](/extensions/proj/#wasi-program) zeigt das ganze Programm, und jede Bibliotheksseite endet mit einem ähnlichen.',
    "curl's `-wasi` package speaks the protocols of the other platforms over `wasi:sockets`, with TLS from OpenSSL's and no CA path built in: pass `CURLOPT_CAINFO`. OpenSSL's package ships one, `ssl/certs/cacert.pem`.":
        'Das `-wasi`-Paket von curl spricht über `wasi:sockets` dieselben Protokolle wie auf den anderen Plattformen, mit TLS aus dem Paket von OpenSSL und ohne eingebauten CA-Pfad: Übergib `CURLOPT_CAINFO`. Das Paket von OpenSSL liefert eine solche Datei mit, `ssl/certs/cacert.pem`.',
    'The build runs in the `web` Docker image, which ships the wasi-sdk. To build on the host instead, point crossbind at a wasi-sdk 34 or newer with the `wasm32-wasip3` sysroot:':
        'Der Build läuft im Docker-Image `web`, das das wasi-sdk mitbringt. Um stattdessen auf dem eigenen Rechner zu bauen, verweise crossbind auf ein wasi-sdk ab Version 34 mit dem Sysroot `wasm32-wasip3`:',
    'Single-threaded: the WASI threads ABI is still in flux.':
        'Nur ein Thread: Die Thread-ABI von WASI ist noch im Fluss.',
    'No processes and no dynamic loading. What crossbind stubs out, such as the `dlopen` family, fails at run time instead of at instantiation.':
        'Keine Prozesse und kein dynamisches Laden. Was crossbind durch Platzhalter ersetzt, etwa die `dlopen`-Familie, schlägt zur Laufzeit fehl statt bei der Instanziierung.',
    'No Rust: there is no `wasm32-wasip3` Rust target yet.': 'Kein Rust: Es gibt noch kein Rust-Ziel `wasm32-wasip3`.',
    'Prebuilt tools on npm': 'Vorkompilierte Tools auf npm',
    'Where an upstream project ships command-line tools, a `-standalone-wasi` package carries them prebuilt for `wasm32-wasip3`. Nothing compiles; wasmtime 47 or newer has to be on `PATH`:':
        'Wo ein Upstream-Projekt Kommandozeilen-Tools mitliefert, enthält ein `-standalone-wasi`-Paket sie vorkompiliert für `wasm32-wasip3`. Nichts wird kompiliert; wasmtime 47 oder neuer muss im `PATH` liegen:',
    "Each tool installs as `<tool>-wasi`, so it never shadows a native one. It sees only the current folder, so paths must be inside it. The data a package needs (such as GDAL's and PROJ's data and OpenSSL's CA bundle) and network access come set up. To run a tool without installing it: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.":
        'Jedes Tool wird als `<tool>-wasi` installiert, sodass es nie ein natives verdeckt. Es sieht nur den aktuellen Ordner, daher müssen Pfade darin liegen. Die Daten, die ein Paket braucht (etwa die Daten von GDAL und PROJ und das CA-Bundle von OpenSSL), und der Netzwerkzugriff sind bereits eingerichtet. Um ein Tool ohne Installation auszuführen: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.',
    Library: 'Bibliothek',
    Commands: 'Befehle',
    "A package's npm `license` field covers everything linked into it, and the package ships the license texts, an SBOM and a provenance record of its build.":
        'Das npm-Feld `license` eines Pakets deckt alles ab, was hineingelinkt ist, und das Paket liefert die Lizenztexte, eine SBOM und einen Herkunftsnachweis seines Builds mit.',
    'Your own command on npm': 'Dein eigener Befehl auf npm',
    "A `main()` of your own becomes an npm command as the libraries' tools do: name it in the config's `bin` map and give the package an output of its own.":
        'Ein eigenes `main()` wird wie die Tools der Bibliotheken zu einem npm-Befehl: Nenne es in der `bin`-Map der Konfiguration und gib dem Paket eine eigene Ausgabe.',
    'Install crossbind as a dependency, beside the libraries the config imports, since the command runs with them. `crossbind build -p wasi -e wasi -b release` then also writes `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` with its `crossbind-bin.json`, and `bin/wordfreq-wasi.mjs`, which runs the command through `crossbind/wasi-run` as the `-standalone-wasi` packages do: it mounts the working folder and the data of the libraries the config depends on. Whoever installs the package needs wasmtime 47 or newer on `PATH`:':
        'Installiere crossbind als Abhängigkeit, neben den Bibliotheken, die die Konfiguration importiert, da der Befehl mit ihnen läuft. `crossbind build -p wasi -e wasi -b release` schreibt dann außerdem `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` mit seiner `crossbind-bin.json` und `bin/wordfreq-wasi.mjs`, das den Befehl über `crossbind/wasi-run` ausführt, wie es die `-standalone-wasi`-Pakete tun: Es bindet den Arbeitsordner und die Daten der Bibliotheken ein, von denen die Konfiguration abhängt. Wer das Paket installiert, braucht wasmtime 47 oder neuer im `PATH`:',
    "The map names one command, of `kind: 'binary'`, and it becomes `<tool>-wasi`.":
        "Die Map nennt einen Befehl mit `kind: 'binary'`, und er wird zu `<tool>-wasi`.",
    "Beside the command the build writes the `sbom.cdx.json` and `THIRD-PARTY-LICENSES.md` of what it links, the libraries and the wasi-sdk runtime. Your `LICENSE` and `package.json`'s `license` stay yours.":
        'Neben den Befehl schreibt der Build `sbom.cdx.json` und `THIRD-PARTY-LICENSES.md` für das, was er linkt: die Bibliotheken und die Laufzeit von wasi-sdk. Deine `LICENSE` und das Feld `license` in `package.json` bleiben deine.',
    "The build stops, naming the line to add, when `paths.output` is the build folder or when `package.json`'s `bin` lacks the command; it never edits `package.json`.":
        'Der Build bricht ab und nennt die hinzuzufügende Zeile, wenn `paths.output` der Build-Ordner ist oder wenn dem `bin` in `package.json` der Befehl fehlt; er bearbeitet `package.json` nie.',
    "`files` names `dist/prebuilt/*/bin/*`: the folder's own pattern, `dist/prebuilt/*/bin/`, packs none of its files.":
        '`files` nennt `dist/prebuilt/*/bin/*`: Das Muster des Ordners selbst, `dist/prebuilt/*/bin/`, packt keine seiner Dateien.',
    'Prebuilt archives in your own build': 'Vorkompilierte Archive in deinem eigenen Build',
    'Each desktop package, `@crossbind/extension-<name>-<platform>` for `darwin`, `linux`, `linuxmusl` and `win32`, ships one install tree per architecture that a C or C++ build of your own can link:':
        'Jedes Desktop-Paket, `@crossbind/extension-<name>-<platform>` für `darwin`, `linux`, `linuxmusl` und `win32`, liefert je Architektur einen Installationsbaum aus, den ein eigener C- oder C++-Build linken kann:',
    'Built with': 'Gebaut mit',
    'Runs on': 'Läuft auf',
    'clang 19 and a static libc++ 19, against Debian 10 packages':
        'clang 19 und einer statischen libc++ 19, gegen Pakete von Debian 10',
    'glibc 2.28 or later': 'glibc 2.28 oder neuer',
    'clang 19 and a static libc++ 19, against Alpine packages':
        'clang 19 und einer statischen libc++ 19, gegen Pakete von Alpine',
    'musl 1.2.5 or later': 'musl 1.2.5 oder neuer',
    "Xcode's clang and the system libc++": 'dem clang von Xcode und der libc++ des Systems',
    'macOS 11 or later': 'macOS 11 oder neuer',
    'llvm-mingw': 'llvm-mingw',
    'Windows 10 or later, through the Universal C Runtime': 'Windows 10 oder neuer, über die Universal C Runtime',
    "**pkg-config and CMake.** The pkg-config files work wherever the tree lands, but a package names its dependencies by library name only (`-lproj`), so put every dependency's `lib/pkgconfig` on `PKG_CONFIG_PATH` too. Where upstream installs CMake configs, point `CMAKE_PREFIX_PATH` at the tree.":
        '**pkg-config und CMake.** Die pkg-config-Dateien funktionieren, wo auch immer der Baum landet, aber ein Paket nennt seine Abhängigkeiten nur mit dem Bibliotheksnamen (`-lproj`), daher nimm das `lib/pkgconfig` jeder Abhängigkeit ebenfalls in `PKG_CONFIG_PATH` auf. Wo der Upstream CMake-Konfigurationen installiert, richte `CMAKE_PREFIX_PATH` auf den Baum.',
    '**C++ means libc++.** A package with C++ code, or one that links such a package, needs clang with `-stdlib=libc++`, and libc++ 19 or later on Linux: GEOS, PROJ and Lerc, and what links them, such as libtiff, libgeotiff, SpatiaLite and GDAL. C packages such as zlib, zstd, SQLite and Expat link with any compiler.':
        '**C++ heißt libc++.** Ein Paket mit C++-Code oder eines, das ein solches Paket linkt, braucht clang mit `-stdlib=libc++` und unter Linux libc++ 19 oder neuer: GEOS, PROJ und Lerc sowie alles, was sie linkt, etwa libtiff, libgeotiff, SpatiaLite und GDAL. C-Pakete wie zlib, zstd, SQLite und Expat lassen sich mit jedem Compiler linken.',
    '**Data has to be pointed at.** Set `GDAL_DATA` and `PROJ_DATA` to the `share/gdal` and `share/proj` directories of their packages; the path compiled into the archives belongs to the machine that built them.':
        '**Auf Daten muss verwiesen werden.** Setze `GDAL_DATA` und `PROJ_DATA` auf die Verzeichnisse `share/gdal` und `share/proj` ihrer Pakete; der Pfad, der in die Archive kompiliert ist, gehört zu dem Rechner, der sie gebaut hat.',
    '[examples/native-executable]({repo}/tree/main/examples/native-executable) is a complete program, a `main()` with a library linked in for every desktop platform, and `{create} -- my-tool Native Executable` scaffolds it.':
        '[examples/native-executable]({repo}/tree/main/examples/native-executable) ist ein vollständiges Programm, ein `main()` mit einer eingelinkten Bibliothek für jede Desktop-Plattform, und `{create} -- my-tool Native Executable` legt es an.',
    '[{name}]({href})': '[{name}]({href})',
    '{count} commands': '{count} Befehle',
    'Native executables': 'Native ausführbare Dateien',
    Package: 'Paket',
    Platform: 'Plattform',
};
