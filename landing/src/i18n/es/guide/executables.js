// The guide's "Executables" page (src/guide/pages/executables.js) in Spanish, keyed by its English.
export default {
    Executables: 'Ejecutables',
    'Native executables, WASI commands, prebuilt command-line tools, and library archives in your own build.':
        'Ejecutables nativos, comandos WASI, herramientas de línea de comandos precompiladas y las bibliotecas estáticas de crossbind en tu propia compilación.',
    "For programs with no JavaScript host, crossbind links your `main()` and the libraries it uses into a native executable for macOS, Linux and Windows, or a WASI command for wasmtime. You can also run the command-line tools of {count} libraries straight from npm, or link the libraries' archives into a build of your own.":
        'Para programas sin host de JavaScript, crossbind enlaza tu `main()` y las bibliotecas que usa en un ejecutable nativo para macOS, Linux y Windows, o en un comando WASI para wasmtime. También puedes ejecutar las herramientas de línea de comandos de {count} bibliotecas directamente desde npm, o enlazar sus bibliotecas estáticas en una compilación propia.',
    '`-e native` links the `main(int, char**)` in `src/native` into an executable. A library joins through its desktop packages, which `crossbind add -p` installs for the platforms you build:':
        '`-e native` enlaza el `main(int, char**)` de `src/native` en un ejecutable. Una biblioteca se suma mediante sus paquetes de escritorio, que `crossbind add -p` instala para las plataformas que compilas:',
    'Writes `dist/<name>.linux-<arch>`. Runs on glibc 2.28 or later and needs only libc, libm, libdl, libpthread and libgcc_s.':
        'Escribe `dist/<name>.linux-<arch>`. Se ejecuta en glibc 2.28 o posterior y solo necesita libc, libm, libdl, libpthread y libgcc_s.',
    'Writes `dist/<name>.linuxmusl-<arch>`, fully static: it runs on any Linux, musl or glibc.':
        'Escribe `dist/<name>.linuxmusl-<arch>`, totalmente estático: se ejecuta en cualquier Linux, con musl o glibc.',
    'Writes `dist/<name>.darwin-<arch>`. Runs on macOS 11 or later.':
        'Escribe `dist/<name>.darwin-<arch>`. Se ejecuta en macOS 11 o posterior.',
    'Writes `dist/<name>.win32-<arch>.exe`, with the C++ runtime linked in. Runs on Windows 10 or later.':
        'Escribe `dist/<name>.win32-<arch>.exe`, con el tiempo de ejecución de C++ enlazado. Se ejecuta en Windows 10 o posterior.',
    "`<arch>` is `arm64` or `x64`; a debug build adds `.debug` before the extension. `-p host` builds this machine's platform for both; `-p linux,linuxmusl,darwin,win32` builds all four. Linux and Windows executables build in Docker, macOS ones only on a Mac with Xcode's command line tools.":
        '`<arch>` es `arm64` o `x64`; una compilación de depuración añade `.debug` antes de la extensión. `-p host` compila la plataforma de este equipo para ambas; `-p linux,linuxmusl,darwin,win32` compila las cuatro. Los ejecutables de Linux y Windows se compilan en Docker, y los de macOS solo en macOS con las herramientas de línea de comandos de Xcode.',
    "Your own archive links whole; a library's archive keeps only what `main` reaches.":
        'Tu propia biblioteca estática se enlaza completa; la de una biblioteca solo conserva lo que alcanza `main`.',
    "A library's data, such as `GDAL_DATA` and `proj.db`, is copied to `dist/data`, but nothing points the executable at it: set `GDAL_DATA` and `PROJ_DATA` before running it.":
        'Los datos de una biblioteca, como `GDAL_DATA` y `proj.db`, se copian en `dist/data`, pero nada apunta el ejecutable hacia ellos: define `GDAL_DATA` y `PROJ_DATA` antes de ejecutarlo.',
    '`-e node,native` makes the addon and the executable from the same archives. A Rust package (`rust({ crate })`) makes no executable.':
        '`-e node,native` genera el complemento y el ejecutable a partir de las mismas bibliotecas estáticas. Un paquete de Rust (`rust({ crate })`) no genera ejecutable.',
    "An executable also carries toolchain code: LLVM's C++ runtime on Linux and Windows, parts of the mingw-w64 runtime on Windows and musl's C library in the musl build. `npx crossbind licenses --platform <platform> -e native --notices` writes their notices with the packages'.":
        'Un ejecutable también lleva código de la cadena de herramientas: el tiempo de ejecución de C++ de LLVM en Linux y Windows, partes del tiempo de ejecución de mingw-w64 en Windows y la biblioteca de C de musl en la compilación musl. `npx crossbind licenses --platform <platform> -e native --notices` escribe sus avisos junto con los de los paquetes.',
    'WASI commands': 'Comandos WASI',
    '`-p wasi -e wasi` builds the same kind of program into a `wasm32-wasip3` command, with no JavaScript. It runs on a WASI 0.3 runtime with Wasm 3.0 exceptions, such as wasmtime 47 or newer. Libraries link from their `-wasi` packages, which `crossbind add -p wasi` installs; the `-wasm` ones do not link here.':
        '`-p wasi -e wasi` compila el mismo tipo de programa en un comando `wasm32-wasip3`, sin JavaScript. Se ejecuta en un runtime WASI 0.3 con excepciones de Wasm 3.0, como wasmtime 47 o posterior. Las bibliotecas se enlazan desde sus paquetes `-wasi`, que instala `crossbind add -p wasi`; los `-wasm` no se enlazan aquí.',
    "The command and its dependencies' `data/` folder land in `paths.output`. The program sees only the folders you preopen with `--dir` and the variables you pass with `--env`; sockets work once granted with `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [PROJ's page](/extensions/proj/#wasi-program) has the whole program, and every library page ends with one like it.":
        'El comando y la carpeta `data/` de sus dependencias terminan en `paths.output`. El programa solo ve las carpetas que abres de antemano con `--dir` y las variables que pasas con `--env`; los sockets funcionan una vez concedidos con `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [La página de PROJ](/extensions/proj/#wasi-program) tiene el programa completo, y la página de cada biblioteca termina con uno similar.',
    "curl's `-wasi` package speaks the protocols of the other platforms over `wasi:sockets`, with TLS from OpenSSL's and no CA path built in: pass `CURLOPT_CAINFO`. OpenSSL's package ships one, `ssl/certs/cacert.pem`.":
        'El paquete `-wasi` de curl habla sobre `wasi:sockets` los mismos protocolos que en las demás plataformas, con TLS del de OpenSSL y sin ninguna ruta de CA integrada: pasa `CURLOPT_CAINFO`. El paquete de OpenSSL incluye una, `ssl/certs/cacert.pem`.',
    'The build runs in the `web` Docker image, which ships the wasi-sdk. To build on the host instead, point crossbind at a wasi-sdk 34 or newer with the `wasm32-wasip3` sysroot:':
        'La compilación se ejecuta en la imagen de Docker `web`, que incluye el wasi-sdk. Para compilar en el propio equipo, apunta crossbind a un wasi-sdk 34 o posterior con el sysroot `wasm32-wasip3`:',
    'Single-threaded: the WASI threads ABI is still in flux.':
        'De un solo hilo: la ABI de hilos de WASI todavía está cambiando.',
    'No processes and no dynamic loading. What crossbind stubs out, such as the `dlopen` family, fails at run time instead of at instantiation.':
        'Sin procesos ni carga dinámica. Lo que crossbind sustituye por stubs, como la familia `dlopen`, falla en tiempo de ejecución en lugar de al instanciar.',
    'No Rust: there is no `wasm32-wasip3` Rust target yet.':
        'Sin Rust: todavía no hay un destino `wasm32-wasip3` de Rust.',
    'Prebuilt tools on npm': 'Herramientas precompiladas en npm',
    'Where an upstream project ships command-line tools, a `-standalone-wasi` package carries them prebuilt for `wasm32-wasip3`. Nothing compiles; wasmtime 47 or newer has to be on `PATH`:':
        'Donde un proyecto upstream publica herramientas de línea de comandos, un paquete `-standalone-wasi` las trae precompiladas para `wasm32-wasip3`. No se compila nada; wasmtime 47 o posterior tiene que estar en el `PATH`:',
    "Each tool installs as `<tool>-wasi`, so it never shadows a native one. It sees only the current folder, so paths must be inside it. The data a package needs (such as GDAL's and PROJ's data and OpenSSL's CA bundle) and network access come set up. To run a tool without installing it: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.":
        'Cada herramienta se instala como `<tool>-wasi`, así que nunca oculta una nativa. Solo ve la carpeta actual, así que las rutas deben estar dentro de ella. Los datos que necesita un paquete (como los de GDAL y PROJ y el paquete de certificados de CA de OpenSSL) y el acceso a la red vienen configurados. Para ejecutar una herramienta sin instalarla: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.',
    Library: 'Biblioteca',
    Commands: 'Comandos',
    "A package's npm `license` field covers everything linked into it, and the package ships the license texts, an SBOM and a provenance record of its build.":
        'El campo `license` de npm de un paquete cubre todo lo que tiene enlazado, y el paquete incluye los textos de las licencias, un SBOM y un registro de procedencia de su compilación.',
    'Your own command on npm': 'Tu propio comando en npm',
    "A `main()` of your own becomes an npm command as the libraries' tools do: name it in the config's `bin` map and give the package an output of its own.":
        'Un `main()` propio se convierte en un comando de npm igual que las herramientas de las bibliotecas: nómbralo en el mapa `bin` de la configuración y dale al paquete una salida propia.',
    'Install crossbind as a dependency, beside the libraries the config imports, since the command runs with them. `crossbind build -p wasi -e wasi -b release` then also writes `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` with its `crossbind-bin.json`, and `bin/wordfreq-wasi.mjs`, which runs the command through `crossbind/wasi-run` as the `-standalone-wasi` packages do: it mounts the working folder and the data of the libraries the config depends on. Whoever installs the package needs wasmtime 47 or newer on `PATH`:':
        'Instala crossbind como dependencia, junto a las bibliotecas que importa la configuración, ya que el comando se ejecuta con ellas. `crossbind build -p wasi -e wasi -b release` escribe entonces también `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` con su `crossbind-bin.json`, y `bin/wordfreq-wasi.mjs`, que ejecuta el comando mediante `crossbind/wasi-run` como hacen los paquetes `-standalone-wasi`: monta la carpeta de trabajo y los datos de las bibliotecas de las que depende la configuración. Quien instala el paquete necesita wasmtime 47 o posterior en el `PATH`:',
    "The map names one command, of `kind: 'binary'`, and it becomes `<tool>-wasi`.":
        "El mapa nombra un comando, de `kind: 'binary'`, y se convierte en `<tool>-wasi`.",
    "Beside the command the build writes the `sbom.cdx.json` and `THIRD-PARTY-LICENSES.md` of what it links, the libraries and the wasi-sdk runtime. Your `LICENSE` and `package.json`'s `license` stay yours.":
        'Junto al comando, la compilación escribe el `sbom.cdx.json` y el `THIRD-PARTY-LICENSES.md` de lo que enlaza, las bibliotecas y el tiempo de ejecución de wasi-sdk. Tu `LICENSE` y el `license` de `package.json` siguen siendo tuyos.',
    "The build stops, naming the line to add, when `paths.output` is the build folder or when `package.json`'s `bin` lacks the command; it never edits `package.json`.":
        'La compilación se detiene, indicando la línea que hay que añadir, cuando `paths.output` es la carpeta de compilación o cuando al `bin` de `package.json` le falta el comando; nunca edita `package.json`.',
    "`files` names `dist/prebuilt/*/bin/*`: the folder's own pattern, `dist/prebuilt/*/bin/`, packs none of its files.":
        '`files` nombra `dist/prebuilt/*/bin/*`: el patrón de la propia carpeta, `dist/prebuilt/*/bin/`, no empaqueta ninguno de sus archivos.',
    'Prebuilt archives in your own build': 'Bibliotecas estáticas precompiladas en tu propia compilación',
    'Each desktop package, `@crossbind/extension-<name>-<platform>` for `darwin`, `linux`, `linuxmusl` and `win32`, ships one install tree per architecture that a C or C++ build of your own can link:':
        'Cada paquete de escritorio, `@crossbind/extension-<name>-<platform>` para `darwin`, `linux`, `linuxmusl` y `win32`, incluye un árbol de instalación por arquitectura que una compilación propia de C o C++ puede enlazar:',
    'Built with': 'Compilado con',
    'Runs on': 'Se ejecuta en',
    'clang 19 and a static libc++ 19, against Debian 10 packages':
        'clang 19 y una libc++ 19 estática, con paquetes de Debian 10',
    'glibc 2.28 or later': 'glibc 2.28 o posterior',
    'clang 19 and a static libc++ 19, against Alpine packages':
        'clang 19 y una libc++ 19 estática, con paquetes de Alpine',
    'musl 1.2.5 or later': 'musl 1.2.5 o posterior',
    "Xcode's clang and the system libc++": 'el clang de Xcode y la libc++ del sistema',
    'macOS 11 or later': 'macOS 11 o posterior',
    'llvm-mingw': 'llvm-mingw',
    'Windows 10 or later, through the Universal C Runtime': 'Windows 10 o posterior, a través del Universal C Runtime',
    "**pkg-config and CMake.** The pkg-config files work wherever the tree lands, but a package names its dependencies by library name only (`-lproj`), so put every dependency's `lib/pkgconfig` on `PKG_CONFIG_PATH` too. Where upstream installs CMake configs, point `CMAKE_PREFIX_PATH` at the tree.":
        '**pkg-config y CMake.** Los archivos de pkg-config funcionan dondequiera que termine el árbol, pero un paquete nombra sus dependencias solo por el nombre de la biblioteca (`-lproj`), así que pon también el `lib/pkgconfig` de cada dependencia en `PKG_CONFIG_PATH`. Donde upstream instala configuraciones de CMake, apunta `CMAKE_PREFIX_PATH` al árbol.',
    '**C++ means libc++.** A package with C++ code, or one that links such a package, needs clang with `-stdlib=libc++`, and libc++ 19 or later on Linux: GEOS, PROJ and Lerc, and what links them, such as libtiff, libgeotiff, SpatiaLite and GDAL. C packages such as zlib, zstd, SQLite and Expat link with any compiler.':
        '**C++ significa libc++.** Un paquete con código C++, o uno que enlaza un paquete así, necesita clang con `-stdlib=libc++`, y libc++ 19 o posterior en Linux: GEOS, PROJ y Lerc, y lo que los enlaza, como libtiff, libgeotiff, SpatiaLite y GDAL. Los paquetes de C como zlib, zstd, SQLite y Expat se enlazan con cualquier compilador.',
    '**Data has to be pointed at.** Set `GDAL_DATA` and `PROJ_DATA` to the `share/gdal` and `share/proj` directories of their packages; the path compiled into the archives belongs to the machine that built them.':
        '**Hay que indicar dónde están los datos.** Define `GDAL_DATA` y `PROJ_DATA` con los directorios `share/gdal` y `share/proj` de sus paquetes; la ruta compilada en las bibliotecas estáticas pertenece al equipo que las compiló.',
    '[examples/native-executable]({repo}/tree/main/examples/native-executable) is a complete program, a `main()` with a library linked in for every desktop platform, and `{create} -- my-tool Native Executable` scaffolds it.':
        '[examples/native-executable]({repo}/tree/main/examples/native-executable) es un programa completo, un `main()` con una biblioteca enlazada para cada plataforma de escritorio, y `{create} -- my-tool Native Executable` lo crea.',
    '[{name}]({href})': '[{name}]({href})',
    '{count} commands': '{count} comandos',
    'Native executables': 'Ejecutables nativos',
    Package: 'Paquete',
    Platform: 'Plataforma',
};
