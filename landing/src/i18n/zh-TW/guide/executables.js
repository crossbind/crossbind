// The guide's "Executables" page (src/guide/pages/executables.js) in Chinese (Taiwan), keyed by its English.
export default {
    Executables: '執行檔',
    'Native executables, WASI commands, prebuilt command-line tools, and library archives in your own build.':
        '原生執行檔、WASI 指令、預編譯的命令列工具，以及在你自己的建置中使用函式庫封存檔。',
    "For programs with no JavaScript host, crossbind links your `main()` and the libraries it uses into a native executable for macOS, Linux and Windows, or a WASI command for wasmtime. You can also run the command-line tools of {count} libraries straight from npm, or link the libraries' archives into a build of your own.":
        '對於沒有 JavaScript 宿主的程式，crossbind 會把你的 `main()` 及其用到的函式庫連結成適用於 macOS、Linux 和 Windows 的原生執行檔，或適用於 wasmtime 的 WASI 指令。你也可以直接從 npm 執行 {count} 個函式庫的命令列工具，或把函式庫的封存檔連結到你自己的建置中。',
    '`-e native` links the `main(int, char**)` in `src/native` into an executable. A library joins through its desktop packages, which `crossbind add -p` installs for the platforms you build:':
        '`-e native` 會把 `src/native` 中的 `main(int, char**)` 連結成執行檔。函式庫透過其桌面套件加入，這些套件由 `crossbind add -p` 為你建置的平台安裝：',
    'Writes `dist/<name>.linux-<arch>`. Runs on glibc 2.28 or later and needs only libc, libm, libdl, libpthread and libgcc_s.':
        '寫出 `dist/<name>.linux-<arch>`。可在 glibc 2.28 或更新版本上執行，只需要 libc、libm、libdl、libpthread 和 libgcc_s。',
    'Writes `dist/<name>.linuxmusl-<arch>`, fully static: it runs on any Linux, musl or glibc.':
        '寫出完全靜態連結的 `dist/<name>.linuxmusl-<arch>`：它可以在任何 Linux 上執行，不論是 musl 還是 glibc。',
    'Writes `dist/<name>.darwin-<arch>`. Runs on macOS 11 or later.':
        '寫出 `dist/<name>.darwin-<arch>`。可在 macOS 11 或更新版本上執行。',
    'Writes `dist/<name>.win32-<arch>.exe`, with the C++ runtime linked in. Runs on Windows 10 or later.':
        '寫出連結了 C++ 執行階段的 `dist/<name>.win32-<arch>.exe`。可在 Windows 10 或更新版本上執行。',
    "`<arch>` is `arm64` or `x64`; a debug build adds `.debug` before the extension. `-p host` builds this machine's platform for both; `-p linux,linuxmusl,darwin,win32` builds all four. Linux and Windows executables build in Docker, macOS ones only on a Mac with Xcode's command line tools.":
        '`<arch>` 為 `arm64` 或 `x64`；除錯建置會在副檔名之前加上 `.debug`。`-p host` 會為這台機器的平台建置這兩種架構；`-p linux,linuxmusl,darwin,win32` 會建置全部四個平台。Linux 和 Windows 執行檔在 Docker 中建置，macOS 執行檔則只能在裝有 Xcode 命令列工具的 Mac 上建置。',
    "Your own archive links whole; a library's archive keeps only what `main` reaches.":
        '你自己的封存檔會整個連結進來；函式庫的封存檔只保留 `main` 用到的部分。',
    "A library's data, such as `GDAL_DATA` and `proj.db`, is copied to `dist/data`, but nothing points the executable at it: set `GDAL_DATA` and `PROJ_DATA` before running it.":
        '函式庫的資料（例如 `GDAL_DATA` 和 `proj.db`）會複製到 `dist/data`，但沒有任何東西會讓執行檔指向它：執行之前請設定 `GDAL_DATA` 和 `PROJ_DATA`。',
    '`-e node,native` makes the addon and the executable from the same archives. A Rust package (`rust({ crate })`) makes no executable.':
        '`-e node,native` 會用同一批封存檔產生附加元件和執行檔。Rust 套件（`rust({ crate })`）不會產生執行檔。',
    "An executable also carries toolchain code: LLVM's C++ runtime on Linux and Windows, parts of the mingw-w64 runtime on Windows and musl's C library in the musl build. `npx crossbind licenses --platform <platform> -e native --notices` writes their notices with the packages'.":
        '執行檔中還包含工具鏈的程式碼：Linux 和 Windows 上的 LLVM C++ 執行階段、Windows 上 mingw-w64 執行階段的一部分，以及 musl 建置中的 musl C 函式庫。`npx crossbind licenses --platform <platform> -e native --notices` 會把它們的聲明和各套件的聲明一起寫出。',
    'WASI commands': 'WASI 指令',
    '`-p wasi -e wasi` builds the same kind of program into a `wasm32-wasip3` command, with no JavaScript. It runs on a WASI 0.3 runtime with Wasm 3.0 exceptions, such as wasmtime 47 or newer. Libraries link from their `-wasi` packages, which `crossbind add -p wasi` installs; the `-wasm` ones do not link here.':
        '`-p wasi -e wasi` 會把同類程式建置成一個 `wasm32-wasip3` 命令，不含 JavaScript。它在支援 Wasm 3.0 例外的 WASI 0.3 執行環境上執行，例如 wasmtime 47 或更新版本。函式庫從其 `-wasi` 套件連結，這些套件由 `crossbind add -p wasi` 安裝；`-wasm` 套件不會在這裡連結。',
    "The command and its dependencies' `data/` folder land in `paths.output`. The program sees only the folders you preopen with `--dir` and the variables you pass with `--env`; sockets work once granted with `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [PROJ's page](/extensions/proj/#wasi-program) has the whole program, and every library page ends with one like it.":
        '指令及其依賴的 `data/` 資料夾會放在 `paths.output` 中。程式只看得到你用 `--dir` 預先開啟的資料夾，以及你用 `--env` 傳入的變數；用 `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y` 授權之後，就可以使用 socket。[PROJ 的頁面](/extensions/proj/#wasi-program)中有完整的程式，每個函式庫頁面的結尾也都有一個類似的程式。',
    "curl's `-wasi` package speaks the protocols of the other platforms over `wasi:sockets`, with TLS from OpenSSL's and no CA path built in: pass `CURLOPT_CAINFO`. OpenSSL's package ships one, `ssl/certs/cacert.pem`.":
        'curl 的 `-wasi` 套件透過 `wasi:sockets` 支援與其他平台相同的通訊協定，TLS 來自 OpenSSL 的套件，而且沒有內建 CA 路徑：請傳入 `CURLOPT_CAINFO`。OpenSSL 的套件附帶了一個：`ssl/certs/cacert.pem`。',
    'The build runs in the `web` Docker image, which ships the wasi-sdk. To build on the host instead, point crossbind at a wasi-sdk 34 or newer with the `wasm32-wasip3` sysroot:':
        '建置會在附有 wasi-sdk 的 `web` Docker 映像檔中執行。若要改在主機上建置，請讓 crossbind 指向帶有 `wasm32-wasip3` sysroot 的 wasi-sdk 34 或更新版本：',
    'Single-threaded: the WASI threads ABI is still in flux.': '僅支援單執行緒：WASI 執行緒 ABI 仍在變動中。',
    'No processes and no dynamic loading. What crossbind stubs out, such as the `dlopen` family, fails at run time instead of at instantiation.':
        '不支援行程，也不支援動態載入。crossbind 以 stub 取代的部分（例如 `dlopen` 系列函式），會在執行時失敗，而不是在實例化時失敗。',
    'No Rust: there is no `wasm32-wasip3` Rust target yet.': '不支援 Rust：目前還沒有 `wasm32-wasip3` 的 Rust target。',
    'Prebuilt tools on npm': 'npm 上的預編譯工具',
    'Where an upstream project ships command-line tools, a `-standalone-wasi` package carries them prebuilt for `wasm32-wasip3`. Nothing compiles; wasmtime 47 or newer has to be on `PATH`:':
        '如果上游專案提供命令列工具，`-standalone-wasi` 套件會附上為 `wasm32-wasip3` 預編譯的版本。不需要任何編譯；`PATH` 中需要有 wasmtime 47 或更新版本：',
    "Each tool installs as `<tool>-wasi`, so it never shadows a native one. It sees only the current folder, so paths must be inside it. The data a package needs (such as GDAL's and PROJ's data and OpenSSL's CA bundle) and network access come set up. To run a tool without installing it: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.":
        '每個工具都以 `<tool>-wasi` 的名稱安裝，因此永遠不會遮蔽同名的原生工具。它只看得到目前的資料夾，所以路徑必須在其中。套件所需的資料（例如 GDAL 和 PROJ 的資料，以及 OpenSSL 的 CA 憑證包）和網路存取都已設定好。不安裝就直接執行工具：`npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`。',
    Library: '函式庫',
    Commands: '指令',
    "A package's npm `license` field covers everything linked into it, and the package ships the license texts, an SBOM and a provenance record of its build.":
        '套件在 npm 上的 `license` 欄位涵蓋連結進其中的所有內容，而且套件中附有授權條款全文、SBOM，以及其建置的出處證明紀錄。',
    'Your own command on npm': '在 npm 上發布你自己的指令',
    "A `main()` of your own becomes an npm command as the libraries' tools do: name it in the config's `bin` map and give the package an output of its own.":
        '你自己的 `main()` 可以像函式庫的工具一樣成為 npm 指令：在設定的 `bin` 對應表中指定它，並為套件指定它自己的輸出位置。',
    'Install crossbind as a dependency, beside the libraries the config imports, since the command runs with them. `crossbind build -p wasi -e wasi -b release` then also writes `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` with its `crossbind-bin.json`, and `bin/wordfreq-wasi.mjs`, which runs the command through `crossbind/wasi-run` as the `-standalone-wasi` packages do: it mounts the working folder and the data of the libraries the config depends on. Whoever installs the package needs wasmtime 47 or newer on `PATH`:':
        '把 crossbind 和設定匯入的函式庫一起安裝為依賴套件，因為指令要和它們一起執行。這樣 `crossbind build -p wasi -e wasi -b release` 還會寫出 `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` 及其 `crossbind-bin.json`，以及 `bin/wordfreq-wasi.mjs`；後者會像 `-standalone-wasi` 套件一樣透過 `crossbind/wasi-run` 執行指令：它會掛載工作資料夾和設定所依賴的函式庫的資料。安裝該套件的人需要在 `PATH` 中有 wasmtime 47 或更新版本：',
    "The map names one command, of `kind: 'binary'`, and it becomes `<tool>-wasi`.":
        "這個對應表指定一個 `kind: 'binary'` 的指令，它會變成 `<tool>-wasi`。",
    "Beside the command the build writes the `sbom.cdx.json` and `THIRD-PARTY-LICENSES.md` of what it links, the libraries and the wasi-sdk runtime. Your `LICENSE` and `package.json`'s `license` stay yours.":
        '建置會在指令旁寫出它所連結內容（函式庫和 wasi-sdk 執行階段）的 `sbom.cdx.json` 和 `THIRD-PARTY-LICENSES.md`。你的 `LICENSE` 和 `package.json` 的 `license` 維持不變。',
    "The build stops, naming the line to add, when `paths.output` is the build folder or when `package.json`'s `bin` lacks the command; it never edits `package.json`.":
        '當 `paths.output` 是建置資料夾，或 `package.json` 的 `bin` 中缺少該指令時，建置會停止，並指出需要加入的那一行；它從不修改 `package.json`。',
    "`files` names `dist/prebuilt/*/bin/*`: the folder's own pattern, `dist/prebuilt/*/bin/`, packs none of its files.":
        '`files` 中要寫 `dist/prebuilt/*/bin/*`：只寫資料夾本身的模式 `dist/prebuilt/*/bin/` 不會打包其中任何檔案。',
    'Prebuilt archives in your own build': '在你自己的建置中使用預編譯封存檔',
    'Each desktop package, `@crossbind/extension-<name>-<platform>` for `darwin`, `linux`, `linuxmusl` and `win32`, ships one install tree per architecture that a C or C++ build of your own can link:':
        '每個桌面平台套件（`darwin`、`linux`、`linuxmusl` 和 `win32` 的 `@crossbind/extension-<name>-<platform>`）都會為每個架構附上一個安裝目錄樹，你自己的 C 或 C++ 建置可以連結它：',
    'Built with': '建置工具',
    'Runs on': '執行環境',
    'clang 19 and a static libc++ 19, against Debian 10 packages': 'clang 19 和靜態 libc++ 19，以 Debian 10 的套件為基礎',
    'glibc 2.28 or later': 'glibc 2.28 或更新版本',
    'clang 19 and a static libc++ 19, against Alpine packages': 'clang 19 和靜態 libc++ 19，以 Alpine 的套件為基礎',
    'musl 1.2.5 or later': 'musl 1.2.5 或更新版本',
    "Xcode's clang and the system libc++": 'Xcode 的 clang 和系統的 libc++',
    'macOS 11 or later': 'macOS 11 或更新版本',
    'llvm-mingw': 'llvm-mingw',
    'Windows 10 or later, through the Universal C Runtime': 'Windows 10 或更新版本，透過 Universal C Runtime',
    "**pkg-config and CMake.** The pkg-config files work wherever the tree lands, but a package names its dependencies by library name only (`-lproj`), so put every dependency's `lib/pkgconfig` on `PKG_CONFIG_PATH` too. Where upstream installs CMake configs, point `CMAKE_PREFIX_PATH` at the tree.":
        '**pkg-config 和 CMake。**不論目錄樹放在哪裡，pkg-config 檔案都能正常運作，但套件只用函式庫名稱指稱它的依賴（`-lproj`），所以也要把每個依賴的 `lib/pkgconfig` 加入 `PKG_CONFIG_PATH`。如果上游安裝了 CMake 設定檔，請把 `CMAKE_PREFIX_PATH` 指向這個目錄樹。',
    '**C++ means libc++.** A package with C++ code, or one that links such a package, needs clang with `-stdlib=libc++`, and libc++ 19 or later on Linux: GEOS, PROJ and Lerc, and what links them, such as libtiff, libgeotiff, SpatiaLite and GDAL. C packages such as zlib, zstd, SQLite and Expat link with any compiler.':
        '**C++ 就代表 libc++。**含有 C++ 程式碼的套件，或連結了這類套件的套件，需要使用帶 `-stdlib=libc++` 的 clang，在 Linux 上還需要 libc++ 19 或更新版本：GEOS、PROJ 和 Lerc，以及連結它們的函式庫，例如 libtiff、libgeotiff、SpatiaLite 和 GDAL。zlib、zstd、SQLite 和 Expat 等 C 套件可以用任何編譯器連結。',
    '**Data has to be pointed at.** Set `GDAL_DATA` and `PROJ_DATA` to the `share/gdal` and `share/proj` directories of their packages; the path compiled into the archives belongs to the machine that built them.':
        '**需要指出資料的位置。**把 `GDAL_DATA` 和 `PROJ_DATA` 設為對應套件中的 `share/gdal` 和 `share/proj` 目錄；編譯進封存檔的路徑屬於建置它們的那台機器。',
    '[examples/native-executable]({repo}/tree/main/examples/native-executable) is a complete program, a `main()` with a library linked in for every desktop platform, and `{create} -- my-tool Native Executable` scaffolds it.':
        '[examples/native-executable]({repo}/tree/main/examples/native-executable) 是一個完整的程式：一個為每個桌面平台連結了函式庫的 `main()`；用 `{create} -- my-tool Native Executable` 即可建立它。',
    '[{name}]({href})': '[{name}]({href})',
    '{count} commands': '{count} 個指令',
    'Native executables': '原生執行檔',
    Package: '套件',
    Platform: '平台',
};
