// The guide's "Executables" page (src/guide/pages/executables.js) in Korean, keyed by its English.
export default {
    Executables: '실행 파일',
    'Native executables, WASI commands, prebuilt command-line tools, and library archives in your own build.':
        '네이티브 실행 파일, WASI 명령, 미리 빌드된 명령줄 도구, 그리고 내 빌드에서 쓰는 라이브러리 아카이브.',
    "For programs with no JavaScript host, crossbind links your `main()` and the libraries it uses into a native executable for macOS, Linux and Windows, or a WASI command for wasmtime. You can also run the command-line tools of {count} libraries straight from npm, or link the libraries' archives into a build of your own.":
        'JavaScript 호스트가 없는 프로그램을 위해 crossbind는 `main()`과 그것이 쓰는 라이브러리를 macOS, Linux, Windows용 네이티브 실행 파일이나 wasmtime용 WASI 명령으로 링크합니다. 라이브러리 {count}개의 명령줄 도구를 npm에서 바로 실행하거나, 라이브러리의 아카이브를 내 빌드에 링크할 수도 있습니다.',
    '`-e native` links the `main(int, char**)` in `src/native` into an executable. A library joins through its desktop packages, which `crossbind add -p` installs for the platforms you build:':
        '`-e native`는 `src/native`의 `main(int, char**)`을 실행 파일로 링크합니다. 라이브러리는 데스크톱 패키지를 통해 들어오며, 이 패키지는 `crossbind add -p`가 빌드하는 플랫폼용으로 설치합니다.',
    'Writes `dist/<name>.linux-<arch>`. Runs on glibc 2.28 or later and needs only libc, libm, libdl, libpthread and libgcc_s.':
        '`dist/<name>.linux-<arch>`를 작성합니다. glibc 2.28 이상에서 실행되며 libc, libm, libdl, libpthread, libgcc_s만 있으면 됩니다.',
    'Writes `dist/<name>.linuxmusl-<arch>`, fully static: it runs on any Linux, musl or glibc.':
        '완전히 정적인 `dist/<name>.linuxmusl-<arch>`를 작성합니다. musl이든 glibc든 모든 Linux에서 실행됩니다.',
    'Writes `dist/<name>.darwin-<arch>`. Runs on macOS 11 or later.':
        '`dist/<name>.darwin-<arch>`를 작성합니다. macOS 11 이상에서 실행됩니다.',
    'Writes `dist/<name>.win32-<arch>.exe`, with the C++ runtime linked in. Runs on Windows 10 or later.':
        'C++ 런타임이 링크된 `dist/<name>.win32-<arch>.exe`를 작성합니다. Windows 10 이상에서 실행됩니다.',
    "`<arch>` is `arm64` or `x64`; a debug build adds `.debug` before the extension. `-p host` builds this machine's platform for both; `-p linux,linuxmusl,darwin,win32` builds all four. Linux and Windows executables build in Docker, macOS ones only on a Mac with Xcode's command line tools.":
        '`<arch>`는 `arm64` 또는 `x64`이며, 디버그 빌드는 확장자 앞에 `.debug`를 붙입니다. `-p host`는 이 컴퓨터의 플랫폼을 두 아키텍처용으로 빌드하고, `-p linux,linuxmusl,darwin,win32`는 네 플랫폼을 모두 빌드합니다. Linux와 Windows 실행 파일은 Docker에서, macOS 실행 파일은 Xcode 명령줄 도구가 있는 Mac에서만 빌드됩니다.',
    "Your own archive links whole; a library's archive keeps only what `main` reaches.":
        '내 아카이브는 전체가 링크되고, 라이브러리의 아카이브는 `main`이 닿는 부분만 남습니다.',
    "A library's data, such as `GDAL_DATA` and `proj.db`, is copied to `dist/data`, but nothing points the executable at it: set `GDAL_DATA` and `PROJ_DATA` before running it.":
        '`GDAL_DATA`나 `proj.db` 같은 라이브러리의 데이터는 `dist/data`에 복사되지만, 실행 파일이 그곳을 가리키도록 해 주는 것은 없습니다. 실행하기 전에 `GDAL_DATA`와 `PROJ_DATA`를 설정하세요.',
    '`-e node,native` makes the addon and the executable from the same archives. A Rust package (`rust({ crate })`) makes no executable.':
        '`-e node,native`는 같은 아카이브로 애드온과 실행 파일을 만듭니다. Rust 패키지(`rust({ crate })`)는 실행 파일을 만들지 않습니다.',
    "An executable also carries toolchain code: LLVM's C++ runtime on Linux and Windows, parts of the mingw-w64 runtime on Windows and musl's C library in the musl build. `npx crossbind licenses --platform <platform> -e native --notices` writes their notices with the packages'.":
        '실행 파일에는 툴체인 코드도 들어갑니다. Linux와 Windows에서는 LLVM의 C++ 런타임, Windows에서는 mingw-w64 런타임의 일부, musl 빌드에서는 musl의 C 라이브러리입니다. `npx crossbind licenses --platform <platform> -e native --notices`는 이들의 고지를 패키지의 고지와 함께 작성합니다.',
    'WASI commands': 'WASI 명령',
    '`-p wasi -e wasi` builds the same kind of program into a `wasm32-wasip3` command, with no JavaScript. It runs on a WASI 0.3 runtime with Wasm 3.0 exceptions, such as wasmtime 47 or newer. Libraries link from their `-wasi` packages, which `crossbind add -p wasi` installs; the `-wasm` ones do not link here.':
        '`-p wasi -e wasi`는 같은 종류의 프로그램을 JavaScript 없는 `wasm32-wasip3` 명령으로 빌드합니다. wasmtime 47 이상처럼 Wasm 3.0 예외를 지원하는 WASI 0.3 런타임에서 실행됩니다. 라이브러리는 `-wasi` 패키지에서 링크되며, 이 패키지는 `crossbind add -p wasi`가 설치합니다. `-wasm` 패키지는 여기서 링크되지 않습니다.',
    "The command and its dependencies' `data/` folder land in `paths.output`. The program sees only the folders you preopen with `--dir` and the variables you pass with `--env`; sockets work once granted with `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [PROJ's page](/extensions/proj/#wasi-program) has the whole program, and every library page ends with one like it.":
        '명령과 의존성의 `data/` 폴더는 `paths.output`에 들어갑니다. 프로그램은 `--dir`로 미리 연 폴더와 `--env`로 넘긴 변수만 볼 수 있습니다. 소켓은 `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`로 허용하면 동작합니다. 전체 프로그램은 [PROJ 페이지](/extensions/proj/#wasi-program)에 있고, 모든 라이브러리 페이지 끝에 비슷한 프로그램이 있습니다.',
    "curl's `-wasi` package speaks the protocols of the other platforms over `wasi:sockets`, with TLS from OpenSSL's and no CA path built in: pass `CURLOPT_CAINFO`. OpenSSL's package ships one, `ssl/certs/cacert.pem`.":
        'curl의 `-wasi` 패키지는 `wasi:sockets`를 통해 다른 플랫폼과 같은 프로토콜을 사용하며, TLS는 OpenSSL 패키지의 것을 쓰고 기본 CA 경로는 없습니다. `CURLOPT_CAINFO`를 넘기세요. OpenSSL 패키지에 `ssl/certs/cacert.pem`이 포함되어 있습니다.',
    'The build runs in the `web` Docker image, which ships the wasi-sdk. To build on the host instead, point crossbind at a wasi-sdk 34 or newer with the `wasm32-wasip3` sysroot:':
        '빌드는 wasi-sdk가 들어 있는 `web` Docker 이미지에서 실행됩니다. 대신 호스트에서 빌드하려면 crossbind가 `wasm32-wasip3` sysroot가 있는 wasi-sdk 34 이상을 가리키게 하세요.',
    'Single-threaded: the WASI threads ABI is still in flux.': '싱글 스레드만 지원: WASI 스레드 ABI가 아직 확정되지 않았습니다.',
    'No processes and no dynamic loading. What crossbind stubs out, such as the `dlopen` family, fails at run time instead of at instantiation.':
        '프로세스와 동적 로딩이 없습니다. `dlopen` 계열처럼 crossbind가 스텁으로 대체한 것은 인스턴스화할 때가 아니라 실행 시점에 실패합니다.',
    'No Rust: there is no `wasm32-wasip3` Rust target yet.': 'Rust 없음: 아직 `wasm32-wasip3` Rust 타깃이 없습니다.',
    'Prebuilt tools on npm': 'npm의 미리 빌드된 도구',
    'Where an upstream project ships command-line tools, a `-standalone-wasi` package carries them prebuilt for `wasm32-wasip3`. Nothing compiles; wasmtime 47 or newer has to be on `PATH`:':
        '업스트림 프로젝트가 명령줄 도구를 제공하는 경우, `-standalone-wasi` 패키지가 이를 `wasm32-wasip3`용으로 미리 빌드해 담고 있습니다. 컴파일할 것은 없으며, `PATH`에 wasmtime 47 이상이 있어야 합니다.',
    "Each tool installs as `<tool>-wasi`, so it never shadows a native one. It sees only the current folder, so paths must be inside it. The data a package needs (such as GDAL's and PROJ's data and OpenSSL's CA bundle) and network access come set up. To run a tool without installing it: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.":
        '각 도구는 `<tool>-wasi`로 설치되므로 네이티브 도구를 가리지 않습니다. 도구는 현재 폴더만 볼 수 있으므로 경로가 그 안에 있어야 합니다. 패키지에 필요한 데이터(GDAL과 PROJ의 데이터, OpenSSL의 CA 번들 등)와 네트워크 접근은 미리 설정되어 있습니다. 설치하지 않고 도구를 실행하려면: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.',
    Library: '라이브러리',
    Commands: '명령',
    "A package's npm `license` field covers everything linked into it, and the package ships the license texts, an SBOM and a provenance record of its build.":
        '패키지의 npm `license` 필드는 패키지에 링크된 모든 것을 다루며, 패키지에는 라이선스 텍스트, SBOM, 빌드의 출처 증명 기록이 들어 있습니다.',
    'Your own command on npm': 'npm에 올리는 내 명령',
    "A `main()` of your own becomes an npm command as the libraries' tools do: name it in the config's `bin` map and give the package an output of its own.":
        '라이브러리의 도구처럼 직접 작성한 `main()`도 npm 명령이 됩니다. 설정의 `bin` 맵에 이름을 지정하고 패키지에 별도의 출력 위치를 지정하세요.',
    'Install crossbind as a dependency, beside the libraries the config imports, since the command runs with them. `crossbind build -p wasi -e wasi -b release` then also writes `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` with its `crossbind-bin.json`, and `bin/wordfreq-wasi.mjs`, which runs the command through `crossbind/wasi-run` as the `-standalone-wasi` packages do: it mounts the working folder and the data of the libraries the config depends on. Whoever installs the package needs wasmtime 47 or newer on `PATH`:':
        '명령이 설정에서 가져오는 라이브러리와 함께 실행되므로, crossbind를 그 라이브러리와 함께 의존성으로 설치하세요. 그러면 `crossbind build -p wasi -e wasi -b release`가 `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` 파일과 그 `crossbind-bin.json`, 그리고 `bin/wordfreq-wasi.mjs`도 작성합니다. 이 파일은 `-standalone-wasi` 패키지처럼 `crossbind/wasi-run`을 통해 명령을 실행하며, 작업 폴더와 설정이 의존하는 라이브러리의 데이터를 마운트합니다. 패키지를 설치하는 사람은 `PATH`에 wasmtime 47 이상이 있어야 합니다.',
    "The map names one command, of `kind: 'binary'`, and it becomes `<tool>-wasi`.":
        "맵은 `kind: 'binary'`인 명령 하나를 지정하며, 그 명령은 `<tool>-wasi`가 됩니다.",
    "Beside the command the build writes the `sbom.cdx.json` and `THIRD-PARTY-LICENSES.md` of what it links, the libraries and the wasi-sdk runtime. Your `LICENSE` and `package.json`'s `license` stay yours.":
        '빌드는 명령 옆에 링크한 것, 즉 라이브러리와 wasi-sdk 런타임의 `sbom.cdx.json`과 `THIRD-PARTY-LICENSES.md`를 작성합니다. 내 `LICENSE`와 `package.json`의 `license`는 그대로 내 것입니다.',
    "The build stops, naming the line to add, when `paths.output` is the build folder or when `package.json`'s `bin` lacks the command; it never edits `package.json`.":
        '`paths.output`이 빌드 폴더이거나 `package.json`의 `bin`에 명령이 없으면, 빌드는 추가할 줄을 알려 주며 멈춥니다. 빌드는 `package.json`을 절대 수정하지 않습니다.',
    "`files` names `dist/prebuilt/*/bin/*`: the folder's own pattern, `dist/prebuilt/*/bin/`, packs none of its files.":
        '`files`에는 `dist/prebuilt/*/bin/*` 패턴을 지정하세요. 폴더 자체의 패턴인 `dist/prebuilt/*/bin/` 패턴으로는 그 안의 파일이 하나도 패키징되지 않습니다.',
    'Prebuilt archives in your own build': '내 빌드에서 쓰는 미리 빌드된 아카이브',
    'Each desktop package, `@crossbind/extension-<name>-<platform>` for `darwin`, `linux`, `linuxmusl` and `win32`, ships one install tree per architecture that a C or C++ build of your own can link:':
        '`darwin`, `linux`, `linuxmusl`, `win32`용 각 데스크톱 패키지 `@crossbind/extension-<name>-<platform>`에는 내 C 또는 C++ 빌드가 링크할 수 있는 설치 트리가 아키텍처마다 하나씩 들어 있습니다.',
    'Built with': '빌드 도구',
    'Runs on': '실행 환경',
    'clang 19 and a static libc++ 19, against Debian 10 packages': 'clang 19와 정적 libc++ 19, Debian 10 패키지 기준',
    'glibc 2.28 or later': 'glibc 2.28 이상',
    'clang 19 and a static libc++ 19, against Alpine packages': 'clang 19와 정적 libc++ 19, Alpine 패키지 기준',
    'musl 1.2.5 or later': 'musl 1.2.5 이상',
    "Xcode's clang and the system libc++": 'Xcode의 clang과 시스템 libc++',
    'macOS 11 or later': 'macOS 11 이상',
    'llvm-mingw': 'llvm-mingw',
    'Windows 10 or later, through the Universal C Runtime': 'Universal C Runtime을 통한 Windows 10 이상',
    "**pkg-config and CMake.** The pkg-config files work wherever the tree lands, but a package names its dependencies by library name only (`-lproj`), so put every dependency's `lib/pkgconfig` on `PKG_CONFIG_PATH` too. Where upstream installs CMake configs, point `CMAKE_PREFIX_PATH` at the tree.":
        '**pkg-config와 CMake.** pkg-config 파일은 트리가 어디에 있든 동작하지만, 패키지는 의존성을 라이브러리 이름(`-lproj`)으로만 지정하므로 모든 의존성의 `lib/pkgconfig`도 `PKG_CONFIG_PATH`에 넣으세요. 업스트림이 CMake 설정을 설치하는 경우 `CMAKE_PREFIX_PATH`가 트리를 가리키게 하세요.',
    '**C++ means libc++.** A package with C++ code, or one that links such a package, needs clang with `-stdlib=libc++`, and libc++ 19 or later on Linux: GEOS, PROJ and Lerc, and what links them, such as libtiff, libgeotiff, SpatiaLite and GDAL. C packages such as zlib, zstd, SQLite and Expat link with any compiler.':
        '**C++는 libc++를 뜻합니다.** C++ 코드가 있는 패키지나 그런 패키지를 링크하는 패키지에는 `-stdlib=libc++`를 쓰는 clang이 필요하고, Linux에서는 libc++ 19 이상이 필요합니다. GEOS, PROJ, Lerc와 이를 링크하는 libtiff, libgeotiff, SpatiaLite, GDAL 등이 해당합니다. zlib, zstd, SQLite, Expat 같은 C 패키지는 어떤 컴파일러로도 링크됩니다.',
    '**Data has to be pointed at.** Set `GDAL_DATA` and `PROJ_DATA` to the `share/gdal` and `share/proj` directories of their packages; the path compiled into the archives belongs to the machine that built them.':
        '**데이터 위치를 지정해야 합니다.** `GDAL_DATA`와 `PROJ_DATA`를 각 패키지의 `share/gdal`과 `share/proj` 디렉터리로 설정하세요. 아카이브에 컴파일된 경로는 아카이브를 빌드한 컴퓨터의 경로입니다.',
    '[examples/native-executable]({repo}/tree/main/examples/native-executable) is a complete program, a `main()` with a library linked in for every desktop platform, and `{create} -- my-tool Native Executable` scaffolds it.':
        '[examples/native-executable]({repo}/tree/main/examples/native-executable)은 모든 데스크톱 플랫폼용으로 라이브러리를 링크한 `main()`을 담은 완성된 프로그램이며, `{create} -- my-tool Native Executable`로 스캐폴딩할 수 있습니다.',
    '[{name}]({href})': '[{name}]({href})',
    '{count} commands': '명령 {count}개',
    'Native executables': '네이티브 실행 파일',
    Package: '패키지',
    Platform: '플랫폼',
};
