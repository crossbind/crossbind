// The guide's "Executables" page (src/guide/pages/executables.js) in Japanese, keyed by its English.
export default {
    Executables: '実行可能ファイル',
    'Native executables, WASI commands, prebuilt command-line tools, and library archives in your own build.':
        'ネイティブの実行可能ファイル、WASI コマンド、ビルド済みのコマンドラインツール、独自のビルドでのライブラリのアーカイブ。',
    "For programs with no JavaScript host, crossbind links your `main()` and the libraries it uses into a native executable for macOS, Linux and Windows, or a WASI command for wasmtime. You can also run the command-line tools of {count} libraries straight from npm, or link the libraries' archives into a build of your own.":
        'JavaScript のホストを持たないプログラム向けに、crossbind は `main()` とそれが使うライブラリを、macOS、Linux、Windows のネイティブの実行可能ファイル、または wasmtime 向けの WASI コマンドにリンクします。{count} 個のライブラリのコマンドラインツールを npm から直接実行したり、ライブラリのアーカイブを独自のビルドにリンクしたりすることもできます。',
    '`-e native` links the `main(int, char**)` in `src/native` into an executable. A library joins through its desktop packages, which `crossbind add -p` installs for the platforms you build:':
        '`-e native` は `src/native` の `main(int, char**)` を実行可能ファイルにリンクします。ライブラリはデスクトップ向けパッケージを通じて加わり、それらは `crossbind add -p` がビルドするプラットフォーム向けにインストールします：',
    'Writes `dist/<name>.linux-<arch>`. Runs on glibc 2.28 or later and needs only libc, libm, libdl, libpthread and libgcc_s.':
        '`dist/<name>.linux-<arch>` を書き出します。glibc 2.28 以降で動き、必要なのは libc、libm、libdl、libpthread、libgcc_s だけです。',
    'Writes `dist/<name>.linuxmusl-<arch>`, fully static: it runs on any Linux, musl or glibc.':
        '`dist/<name>.linuxmusl-<arch>` を書き出します。完全に静的で、musl でも glibc でも、どの Linux でも動きます。',
    'Writes `dist/<name>.darwin-<arch>`. Runs on macOS 11 or later.':
        '`dist/<name>.darwin-<arch>` を書き出します。macOS 11 以降で動きます。',
    'Writes `dist/<name>.win32-<arch>.exe`, with the C++ runtime linked in. Runs on Windows 10 or later.':
        'C++ ランタイムをリンクした `dist/<name>.win32-<arch>.exe` を書き出します。Windows 10 以降で動きます。',
    "`<arch>` is `arm64` or `x64`; a debug build adds `.debug` before the extension. `-p host` builds this machine's platform for both; `-p linux,linuxmusl,darwin,win32` builds all four. Linux and Windows executables build in Docker, macOS ones only on a Mac with Xcode's command line tools.":
        '`<arch>` は `arm64` か `x64` です。デバッグビルドでは拡張子の前に `.debug` が付きます。`-p host` はこのマシンのプラットフォームを両方のアーキテクチャ向けにビルドし、`-p linux,linuxmusl,darwin,win32` は 4 つすべてをビルドします。Linux と Windows の実行可能ファイルは Docker でビルドし、macOS のものは Xcode のコマンドラインツールがある Mac でしかビルドできません。',
    "Your own archive links whole; a library's archive keeps only what `main` reaches.":
        '独自のアーカイブは全体がリンクされ、ライブラリのアーカイブは `main` が到達するものだけが残ります。',
    "A library's data, such as `GDAL_DATA` and `proj.db`, is copied to `dist/data`, but nothing points the executable at it: set `GDAL_DATA` and `PROJ_DATA` before running it.":
        '`GDAL_DATA` や `proj.db` のようなライブラリのデータは `dist/data` にコピーされますが、実行可能ファイルにその場所を伝えるものはありません。実行する前に `GDAL_DATA` と `PROJ_DATA` を設定してください。',
    '`-e node,native` makes the addon and the executable from the same archives. A Rust package (`rust({ crate })`) makes no executable.':
        '`-e node,native` は、同じアーカイブからアドオンと実行可能ファイルを作ります。Rust のパッケージ（`rust({ crate })`）は実行可能ファイルを作りません。',
    "An executable also carries toolchain code: LLVM's C++ runtime on Linux and Windows, parts of the mingw-w64 runtime on Windows and musl's C library in the musl build. `npx crossbind licenses --platform <platform> -e native --notices` writes their notices with the packages'.":
        '実行可能ファイルにはツールチェーンのコードも含まれます：Linux と Windows では LLVM の C++ ランタイム、Windows では mingw-w64 ランタイムの一部、musl のビルドでは musl の C ライブラリ。`npx crossbind licenses --platform <platform> -e native --notices` は、パッケージのものと一緒にそれらの通知を書き出します。',
    'WASI commands': 'WASI コマンド',
    '`-p wasi -e wasi` builds the same kind of program into a `wasm32-wasip3` command, with no JavaScript. It runs on a WASI 0.3 runtime with Wasm 3.0 exceptions, such as wasmtime 47 or newer. Libraries link from their `-wasi` packages, which `crossbind add -p wasi` installs; the `-wasm` ones do not link here.':
        '`-p wasi -e wasi` は同じ種類のプログラムを、JavaScript なしの `wasm32-wasip3` コマンドとしてビルドします。wasmtime 47 以降のような、Wasm 3.0 の例外をサポートする WASI 0.3 ランタイムで動きます。ライブラリは `-wasi` パッケージからリンクされ、それらは `crossbind add -p wasi` がインストールします。`-wasm` パッケージはここではリンクされません。',
    "The command and its dependencies' `data/` folder land in `paths.output`. The program sees only the folders you preopen with `--dir` and the variables you pass with `--env`; sockets work once granted with `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y`. [PROJ's page](/extensions/proj/#wasi-program) has the whole program, and every library page ends with one like it.":
        'コマンドとその依存関係の `data/` フォルダーは `paths.output` に置かれます。プログラムに見えるのは `--dir` で事前に開いたフォルダーと `--env` で渡した変数だけで、ソケットは `-S inherit-network=y -S allow-ip-name-lookup=y -S tcp=y` で許可すれば使えます。[PROJ のページ](/extensions/proj/#wasi-program)にプログラム全体があり、どのライブラリのページにも最後に同様のプログラムがあります。',
    "curl's `-wasi` package speaks the protocols of the other platforms over `wasi:sockets`, with TLS from OpenSSL's and no CA path built in: pass `CURLOPT_CAINFO`. OpenSSL's package ships one, `ssl/certs/cacert.pem`.":
        'curl の `-wasi` パッケージは `wasi:sockets` 上で他のプラットフォームと同じプロトコルを扱い、TLS は OpenSSL のパッケージのものを使い、CA のパスは組み込まれていません：`CURLOPT_CAINFO` を渡してください。OpenSSL のパッケージは `ssl/certs/cacert.pem` を同梱しています。',
    'The build runs in the `web` Docker image, which ships the wasi-sdk. To build on the host instead, point crossbind at a wasi-sdk 34 or newer with the `wasm32-wasip3` sysroot:':
        'ビルドは、wasi-sdk を同梱する `web` の Docker イメージで実行されます。代わりにホストでビルドするには、crossbind に `wasm32-wasip3` の sysroot を持つ wasi-sdk 34 以降を指定します：',
    'Single-threaded: the WASI threads ABI is still in flux.': 'シングルスレッドのみ。WASI のスレッドの ABI はまだ流動的です。',
    'No processes and no dynamic loading. What crossbind stubs out, such as the `dlopen` family, fails at run time instead of at instantiation.':
        'プロセスも動的読み込みもありません。`dlopen` 系のように crossbind がスタブにしたものは、インスタンス化の時点ではなく実行時に失敗します。',
    'No Rust: there is no `wasm32-wasip3` Rust target yet.': 'Rust はありません。`wasm32-wasip3` の Rust ターゲットがまだないからです。',
    'Prebuilt tools on npm': 'npm のビルド済みツール',
    'Where an upstream project ships command-line tools, a `-standalone-wasi` package carries them prebuilt for `wasm32-wasip3`. Nothing compiles; wasmtime 47 or newer has to be on `PATH`:':
        'アップストリームのプロジェクトがコマンドラインツールをリリースしている場合、`-standalone-wasi` パッケージがそれを `wasm32-wasip3` 向けにビルド済みで同梱しています。コンパイルは不要ですが、`PATH` 上に wasmtime 47 以降が必要です：',
    "Each tool installs as `<tool>-wasi`, so it never shadows a native one. It sees only the current folder, so paths must be inside it. The data a package needs (such as GDAL's and PROJ's data and OpenSSL's CA bundle) and network access come set up. To run a tool without installing it: `npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`.":
        '各ツールは `<tool>-wasi` としてインストールされるので、ネイティブのツールを隠すことはありません。ツールに見えるのは現在のフォルダーだけなので、パスはその中になければなりません。パッケージが必要とするデータ（GDAL と PROJ のデータ、OpenSSL の CA バンドルなど）とネットワークアクセスは、設定済みです。インストールせずにツールを実行するには：`npx -p @crossbind/extension-gdal-standalone-wasi{suffix} gdal-wasi --version`。',
    Library: 'ライブラリ',
    Commands: 'コマンド',
    "A package's npm `license` field covers everything linked into it, and the package ships the license texts, an SBOM and a provenance record of its build.":
        'パッケージの npm の `license` フィールドは、そこにリンクされたすべてのものを対象とし、パッケージはライセンスの本文、SBOM、ビルドの来歴の記録を同梱します。',
    'Your own command on npm': 'npm で公開する独自のコマンド',
    "A `main()` of your own becomes an npm command as the libraries' tools do: name it in the config's `bin` map and give the package an output of its own.":
        '独自の `main()` は、ライブラリのツールと同じように npm のコマンドになります：設定の `bin` マップで名前を付け、パッケージに専用の出力先を与えます。',
    'Install crossbind as a dependency, beside the libraries the config imports, since the command runs with them. `crossbind build -p wasi -e wasi -b release` then also writes `dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` with its `crossbind-bin.json`, and `bin/wordfreq-wasi.mjs`, which runs the command through `crossbind/wasi-run` as the `-standalone-wasi` packages do: it mounts the working folder and the data of the libraries the config depends on. Whoever installs the package needs wasmtime 47 or newer on `PATH`:':
        'コマンドはライブラリと一緒に実行されるので、crossbind を、設定がインポートするライブラリと並べて依存関係としてインストールします。すると `crossbind build -p wasi -e wasi -b release` は、`dist/prebuilt/wasi-wasm32-st-release/bin/wordfreq` とその `crossbind-bin.json`、そして `-standalone-wasi` パッケージと同じように `crossbind/wasi-run` を通じてコマンドを実行する `bin/wordfreq-wasi.mjs` も書き出します。これは作業フォルダーと、設定が依存するライブラリのデータをマウントします。パッケージをインストールする人は、`PATH` 上に wasmtime 47 以降が必要です：',
    "The map names one command, of `kind: 'binary'`, and it becomes `<tool>-wasi`.":
        "マップは `kind: 'binary'` のコマンドを 1 つ指定し、それが `<tool>-wasi` になります。",
    "Beside the command the build writes the `sbom.cdx.json` and `THIRD-PARTY-LICENSES.md` of what it links, the libraries and the wasi-sdk runtime. Your `LICENSE` and `package.json`'s `license` stay yours.":
        'ビルドはコマンドの隣に、リンクするもの（ライブラリと wasi-sdk のランタイム）の `sbom.cdx.json` と `THIRD-PARTY-LICENSES.md` を書き出します。`LICENSE` と `package.json` の `license` は独自のものがそのまま使われます。',
    "The build stops, naming the line to add, when `paths.output` is the build folder or when `package.json`'s `bin` lacks the command; it never edits `package.json`.":
        '`paths.output` がビルドフォルダーの場合や、`package.json` の `bin` にコマンドがない場合、ビルドは追加すべき行を示して停止します。`package.json` を編集することはありません。',
    "`files` names `dist/prebuilt/*/bin/*`: the folder's own pattern, `dist/prebuilt/*/bin/`, packs none of its files.":
        '`files` には `dist/prebuilt/*/bin/*` を指定します：フォルダー自体のパターン `dist/prebuilt/*/bin/` では、中のファイルは 1 つもパックされません。',
    'Prebuilt archives in your own build': '独自のビルドでのビルド済みアーカイブ',
    'Each desktop package, `@crossbind/extension-<name>-<platform>` for `darwin`, `linux`, `linuxmusl` and `win32`, ships one install tree per architecture that a C or C++ build of your own can link:':
        '各デスクトップ向けパッケージ（`darwin`、`linux`、`linuxmusl`、`win32` 向けの `@crossbind/extension-<name>-<platform>`）は、独自の C や C++ のビルドがリンクできるインストールツリーを、アーキテクチャごとに 1 つ同梱しています：',
    'Built with': 'ビルドに使うもの',
    'Runs on': '動作環境',
    'clang 19 and a static libc++ 19, against Debian 10 packages': 'clang 19 と静的な libc++ 19。Debian 10 のパッケージに対してビルド',
    'glibc 2.28 or later': 'glibc 2.28 以降',
    'clang 19 and a static libc++ 19, against Alpine packages': 'clang 19 と静的な libc++ 19。Alpine のパッケージに対してビルド',
    'musl 1.2.5 or later': 'musl 1.2.5 以降',
    "Xcode's clang and the system libc++": 'Xcode の clang とシステムの libc++',
    'macOS 11 or later': 'macOS 11 以降',
    'llvm-mingw': 'llvm-mingw',
    'Windows 10 or later, through the Universal C Runtime': 'Windows 10 以降（Universal C Runtime 経由）',
    "**pkg-config and CMake.** The pkg-config files work wherever the tree lands, but a package names its dependencies by library name only (`-lproj`), so put every dependency's `lib/pkgconfig` on `PKG_CONFIG_PATH` too. Where upstream installs CMake configs, point `CMAKE_PREFIX_PATH` at the tree.":
        '**pkg-config と CMake。** pkg-config のファイルはツリーをどこに置いても動きますが、パッケージは依存関係をライブラリ名だけ（`-lproj`）で指定するので、すべての依存関係の `lib/pkgconfig` も `PKG_CONFIG_PATH` に入れてください。アップストリームが CMake の設定ファイルをインストールする場合は、`CMAKE_PREFIX_PATH` をツリーに向けます。',
    '**C++ means libc++.** A package with C++ code, or one that links such a package, needs clang with `-stdlib=libc++`, and libc++ 19 or later on Linux: GEOS, PROJ and Lerc, and what links them, such as libtiff, libgeotiff, SpatiaLite and GDAL. C packages such as zlib, zstd, SQLite and Expat link with any compiler.':
        '**C++ には libc++ が必要。** C++ のコードを持つパッケージや、そうしたパッケージをリンクするパッケージには、`-stdlib=libc++` 付きの clang と、Linux では libc++ 19 以降が必要です：GEOS、PROJ、Lerc と、libtiff、libgeotiff、SpatiaLite、GDAL のようにそれらをリンクするもの。zlib、zstd、SQLite、Expat のような C のパッケージは、どのコンパイラーでもリンクできます。',
    '**Data has to be pointed at.** Set `GDAL_DATA` and `PROJ_DATA` to the `share/gdal` and `share/proj` directories of their packages; the path compiled into the archives belongs to the machine that built them.':
        '**データの場所は指定が必要。** `GDAL_DATA` と `PROJ_DATA` を、それぞれのパッケージの `share/gdal` と `share/proj` のディレクトリに設定してください。アーカイブに組み込まれたパスは、それをビルドしたマシンのものです。',
    '[examples/native-executable]({repo}/tree/main/examples/native-executable) is a complete program, a `main()` with a library linked in for every desktop platform, and `{create} -- my-tool Native Executable` scaffolds it.':
        '[examples/native-executable]({repo}/tree/main/examples/native-executable) は、すべてのデスクトッププラットフォーム向けにライブラリをリンクした `main()` を持つ完全なプログラムで、`{create} -- my-tool Native Executable` で作成できます。',
    '[{name}]({href})': '[{name}]({href})',
    '{count} commands': '{count} 個のコマンド',
    'Native executables': 'ネイティブの実行可能ファイル',
    Package: 'パッケージ',
    Platform: 'プラットフォーム',
};
