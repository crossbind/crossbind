// The guide's "Publishing packages" page (src/guide/pages/publishing.js) in Japanese, keyed by its English.
export default {
    'Publishing packages': 'パッケージの公開',
    "Ship your own C, C++ or Rust to npm as prebuilt packages for every platform, the way crossbind's libraries are built.":
        '独自の C、C++、Rust を、crossbind のライブラリと同じ方法で、すべてのプラットフォーム向けのビルド済みパッケージとして npm でリリースします。',
    'A crossbind package is an npm package that apps list in their `extensions`, by the function its `crossbind.extension.js` exports. You build it once per platform and publish the libraries; apps link them without compiling your code. Every `@crossbind/extension-<name>` package is made this way.':
        'crossbind パッケージとは、アプリが `crossbind.extension.js` のエクスポートする関数を通じて `extensions` に登録する npm パッケージです。プラットフォームごとに 1 回ビルドしてライブラリを公開すれば、アプリはあなたのコードをコンパイルせずにそれらをリンクします。`@crossbind/extension-<name>` パッケージはすべてこの方法で作られています。',
    'Package types': 'パッケージの種類',
    "The default. Compiled libraries per platform under `dist/prebuilt/`, so the app compiles nothing of yours. crossbind's libraries are prebuilt, and so is what the rest of this page builds.":
        '既定の種類です。プラットフォームごとのコンパイル済みライブラリが `dist/prebuilt/` に入るので、アプリはパッケージのコードを何もコンパイルしません。crossbind のライブラリはビルド済みで、このページの残りの部分でビルドするものもビルド済みです。',
    "Your headers and sources, compiled in the app's own build.": 'ヘッダーファイルとソース。アプリ自身のビルドでコンパイルされます。',
    "Your own `CMakeLists.txt`, with `paths.output: '.'`: the app adds it with `add_subdirectory` and builds it. Name the library target after the `CROSSBIND_LIB_NAME` the app's build passes in, since only that target's `PUBLIC` include directories reach the app.":
        "`paths.output: '.'` を指定した独自の `CMakeLists.txt`：アプリが `add_subdirectory` でそれを追加してビルドします。ライブラリのターゲットには、アプリのビルドが渡す `CROSSBIND_LIB_NAME` の名前を付けてください。アプリに届くのは、そのターゲットの `PUBLIC` のインクルードディレクトリだけだからです。",
    'A Rust crate built per platform; see [Rust crates](#rust).':
        'プラットフォームごとにビルドする Rust クレート。[Rust クレート](#rust)を参照してください。',
    'Each C++ type has a template: `{create} -- my-lib Library Prebuilt`, with `Source` or `CMake` in place of `Prebuilt`.':
        'C++ の各種類にはテンプレートがあります：`{create} -- my-lib Library Prebuilt`。`Prebuilt` の代わりに `Source` か `CMake` を使います。',
    'The package config': 'パッケージの設定',
    "`export.libName` lists the archives the package ships, one per library (`['ssl', 'crypto']` for OpenSSL); it defaults to `general.name`. `paths.output` is the folder you publish. `cpp()` installs the package's headers beside them, and `cpp({ types: true })` writes one declaration file for them and points `package.json`'s `types` at it, so imports of `mylib/<header>.h` get types. The other `export` fields are in [Configuration](/guide/configuration/#export).":
        "`export.libName` は、パッケージが同梱するアーカイブをライブラリごとに 1 つずつ並べます（OpenSSL なら `['ssl', 'crypto']`）。既定値は `general.name` です。`paths.output` は公開するフォルダーです。`cpp()` はパッケージのヘッダーファイルをその横にインストールし、`cpp({ types: true })` はそれらの宣言ファイルを 1 つ書き出して `package.json` の `types` をそれに向けるので、`mylib/<header>.h` のインポートに型が付きます。ほかの `export` のフィールドは[設定](/guide/configuration/#export)にあります。",
    "A package's `targetSpecs` reach every app that depends on it: the `data` and `env` it declares ([Data files](/guide/assets/#packages)), and flags such as `binary.addonFlags` for a system library a Node.js addon must link, or `cmake.compileOptions` for a define your headers expect.":
        'パッケージの `targetSpecs` は、それに依存するすべてのアプリに届きます：パッケージが宣言する `data` と `env`（[データファイル](/guide/assets/#packages)）、そして Node.js のアドオンがリンクすべきシステムライブラリのための `binary.addonFlags` や、ヘッダーファイルが必要とするマクロ定義のための `cmake.compileOptions` のようなフラグです。',
    'Beside it, `crossbind.extension.js` makes the package a library apps list: its name, the contract it is written for, the package each platform links, here the package itself, and cpp, which its headers need in the apps that list it.':
        'その横の `crossbind.extension.js` が、パッケージをアプリの登録するライブラリにします：その名前、対象の契約、各プラットフォームがリンクするパッケージ（ここではパッケージ自身）、そしてそれを登録するアプリでヘッダーファイルが必要とする cpp。',
    'Point `package.json`\'s `crossbind.extension` at it, as `"crossbind": { "extension": "./crossbind.extension.js" }`, so `crossbind add mylib` finds it, and give the package the npm keyword `crossbind-extension`.':
        '`package.json` の `crossbind.extension` を `"crossbind": { "extension": "./crossbind.extension.js" }` のようにこのファイルに向けて `crossbind add mylib` が見つけられるようにし、パッケージに npm キーワード `crossbind-extension` を付けます。',
    'Build once per platform': 'プラットフォームごとに一度ビルドする',
    'Without `-e`, `crossbind build` makes only the libraries, which is what a package publishes: static archives, and shared libraries on Android. Run it for each platform you support; iOS and macOS build on a Mac, the rest in the toolchain images:':
        '`-e` を付けない `crossbind build` は、パッケージが公開するもの、つまりライブラリだけを作ります：静的アーカイブと、Android では共有ライブラリ。サポートする各プラットフォームで実行してください。iOS と macOS は Mac で、それ以外はツールチェーンのイメージでビルドします：',
    'Each target gets a folder named `<platform>-<arch>-<runtime>-<buildType>`:':
        '各ターゲットには `<platform>-<arch>-<runtime>-<buildType>` という名前のフォルダーができます：',
    "`dist/prebuilt/CMakeLists.txt` is how an app's build finds your libraries, and an import path after your package name resolves in the target's `include/`. An iOS build also writes `<libName>.xcframework` at the package root, and a `.podspec` beside it when the package has none.":
        'アプリのビルドは `dist/prebuilt/CMakeLists.txt` でライブラリを見つけ、パッケージ名に続くインポートパスはターゲットの `include/` で解決されます。iOS のビルドは、パッケージのルートに `<libName>.xcframework` も書き出し、パッケージに `.podspec` がなければその隣に書き出します。',
    "Publish `dist/`, the xcframework and the podspec, and keep `.crossbind/` out, as the `.npmignore` of crossbind's libraries does. A `prepublishOnly` script that runs the build keeps `npm publish` from shipping stale libraries.":
        '`dist/`、xcframework、podspec を公開し、crossbind のライブラリの `.npmignore` と同じように `.crossbind/` は除外します。ビルドを実行する `prepublishOnly` スクリプトがあれば、`npm publish` が古いライブラリをリリースすることはありません。',
    'One package, or a family': '1 つのパッケージか、ファミリか',
    'One package can carry every platform, as [lib-prebuilt-matrix](https://github.com/crossbind/crossbind/tree/main/examples/lib-prebuilt-matrix) does, but then every app downloads all of them. crossbind splits each of its libraries into a family instead: a meta package, `@crossbind/extension-zlib`, with the shared recipe and config and the `crossbind.extension.js` apps list, whose `library.platforms` names one package per platform (`-wasm`, `-android`, `-ios`, `-darwin`, `-linux`, `-linuxmusl`, `-win32`, `-wasi`), each depending on the meta package and built with its own `crossbind build -p <platform>`.':
        '[lib-prebuilt-matrix](https://github.com/crossbind/crossbind/tree/main/examples/lib-prebuilt-matrix) のように 1 つのパッケージにすべてのプラットフォームを入れることもできますが、その場合すべてのアプリがすべてをダウンロードします。crossbind は代わりに各ライブラリをファミリーに分けます：共有のレシピと設定、そしてアプリが登録する `crossbind.extension.js` を持つメタパッケージ `@crossbind/extension-zlib` があり、その `library.platforms` がプラットフォームごとに 1 つのパッケージ（`-wasm`、`-android`、`-ios`、`-darwin`、`-linux`、`-linuxmusl`、`-win32`、`-wasi`）を挙げます。各パッケージはメタパッケージに依存し、それぞれの `crossbind build -p <platform>` でビルドされます。',
    "`general.alias` makes the variants one library to an app: every variant names the meta package there, so `@crossbind/extension-zlib/zlib.h` resolves to the variant the target links. The config of zlib's wasm variant comes down to:":
        '`general.alias` は、アプリから見てバリアントを 1 つのライブラリにします。各バリアントはそこにメタパッケージ名を書くので、`@crossbind/extension-zlib/zlib.h` はターゲットがリンクするバリアントに解決されます。zlib の wasm バリアントの設定は、要するに次のとおりです：',
    "zlib writes the shared part once, in the meta package's `mergeConfig.mjs`, and each variant's config calls it; each variant's `crossbind.build.js` is one line, `export { default } from '@crossbind/extension-zlib/build.mjs';`, re-exporting the recipe.":
        "zlib は共有の部分をメタパッケージの `mergeConfig.mjs` に一度だけ書き、各バリアントの設定がそれを呼び出します。各バリアントの `crossbind.build.js` は、レシピを再エクスポートする 1 行 `export { default } from '@crossbind/extension-zlib/build.mjs';` です。",
    "The meta package's `crossbind.extension.js` brings cpp with what SWIG needs to read zlib's headers: the public ones an app binds whole, and for a library whose headers are not self-contained the headers each needs first. They reach zlib's own headers alone ([C and C++ headers](/guide/configuration/#cpp)).":
        'メタパッケージの `crossbind.extension.js` は、SWIG が zlib のヘッダーファイルを読むのに必要なものと一緒に cpp を持ち込みます：アプリがまるごと公開する公開ヘッダーファイルと、ヘッダーファイルが自己完結していないライブラリなら、それぞれが先に必要とするヘッダーファイル。これらは zlib 自身のヘッダーファイルにだけ適用されます（[C・C++ ヘッダーファイル](/guide/configuration/#cpp)）。',
    'Wrapping an upstream project': 'アップストリームのプロジェクトをラップする',
    "To package a library you do not maintain, put a `crossbind.build.js` next to the config. `crossbind build` then downloads the tarball of the `nativeVersion` in `package.json`, checks its SHA-256, applies your patches and builds it with the upstream's own build system for each target. zlib's recipe, shortened:":
        '自分が保守していないライブラリをパッケージにするには、設定の隣に `crossbind.build.js` を置きます。すると `crossbind build` は、`package.json` の `nativeVersion` の tarball をダウンロードし、その SHA-256 を確認し、パッチを適用して、各ターゲット向けにアップストリーム自身のビルドシステムでビルドします。zlib のレシピ（抜粋）：',
    'Name the upstream tarball and pin it; a different download refuses to build.':
        'アップストリームの tarball を指定して固定します。異なるものがダウンロードされると、ビルドは拒否されます。',
    "`'cmake'` (the default) or `'configure'` for autotools; `configureProgram` and `makePhases` adjust the two steps.":
        "`'cmake'`（既定）か、autotools 向けの `'configure'`。`configureProgram` と `makePhases` が 2 つの手順を調整します。",
    '`-D` flags or configure arguments, per target.': 'ターゲットごとの `-D` フラグや configure の引数。',
    '`CFLAGS`, `LDFLAGS` and the like for the upstream build, as a list or a function of the target.':
        'アップストリームのビルドのための `CFLAGS`、`LDFLAGS` など。リストか、ターゲットの関数で指定します。',
    'Upstream fixes the pinned release lacks, as the diffs upstream published; one that no longer applies stops the build.':
        '固定したリリースにないアップストリームの修正。アップストリームが公開した差分として指定します。適用できなくなったものがあると、ビルドは止まります。',
    "Patch the extracted source once, or each target's copy.": '展開したソースに一度だけ、または各ターゲットのコピーにパッチを当てます。',
    "Add a file to the source before the build, or ship one in each target's folder.":
        'ビルドの前にソースにファイルを追加するか、各ターゲットのフォルダーにファイルを同梱します。',
    'Commands to run first, such as `autoreconf -fi`.': '`autoreconf -fi` のような、最初に実行するコマンド。',
    'Link libraries the dependencies do not bring.': '依存関係がもたらさないライブラリをリンクします。',
    'Third-party code the upstream compiles in, per platform, so its license is listed and shipped.':
        'アップストリームが組み込んでコンパイルするサードパーティのコード（プラットフォームごと）。そのライセンスが一覧に載り、同梱されるようにします。',
    "The build already puts your native dependencies' include and library folders on `CFLAGS` and `LDFLAGS`; `depPaths.<libName>.header` and `.lib` name them per target for flags like GDAL's `-DZLIB_INCLUDE_DIR`. When a recipe builds a static library on Android, say so in the config with `targetSpecs: [{ platform: 'android', specs: { libType: 'static' } }]`, as zlib does, so apps link the archive instead of looking for a `.so`. Every argument: [crossbind-build.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-build.md).":
        "ビルドは、ネイティブの依存関係のインクルードフォルダーとライブラリフォルダーを、すでに `CFLAGS` と `LDFLAGS` に入れています。GDAL の `-DZLIB_INCLUDE_DIR` のようなフラグには、`depPaths.<libName>.header` と `.lib` がターゲットごとにそれらを示します。レシピが Android で静的ライブラリをビルドする場合は、zlib と同じように、設定で `targetSpecs: [{ platform: 'android', specs: { libType: 'static' } }]` と指定してください。そうすれば、アプリは `.so` を探さずにアーカイブをリンクします。すべての引数：[crossbind-build.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-build.md)。",
    'Native dependencies': 'ネイティブの依存関係',
    'A package that links another names it once, in the `dependencies` of its `package.json`, with the variant that matches its own (a `-wasm` package depends on `-wasm` packages). That installs it with your package, builds it before yours in a workspace, and is what crossbind links and puts on the include path: a dependency with a `crossbind.config.js` is a library it links. Its config names none.':
        '別のパッケージをリンクするパッケージは、自分の `package.json` の `dependencies` に、自分に合ったバリアントで一度だけ挙げます（`-wasm` パッケージは `-wasm` パッケージに依存します）。これでそのパッケージがあなたのパッケージとともにインストールされ、ワークスペースではあなたのパッケージより先にビルドされます。crossbind がリンクし include パスに加えるのもこれです：`crossbind.config.js` を持つ依存関係は、crossbind がリンクするライブラリです。その設定はライブラリを何も挙げません。',
    'Rust crates': 'Rust クレート',
    "A Rust crate ships as one package for every platform. List `rust({ crate: '.' })` in its config's `extensions`, with the folder holding `Cargo.toml`, and `rust()` in its `crossbind.extension.js`'s `extensions`, so the apps that link it bind Rust. The crate stays plain Rust: crossbind generates the bindings from the public items of its `src/lib.rs`.":
        "Rust のクレートは、すべてのプラットフォーム向けに 1 つのパッケージとして配布します。設定の `extensions` に `Cargo.toml` のあるフォルダーを指定した `rust({ crate: '.' })` を、`crossbind.extension.js` の `extensions` に `rust()` を登録して、クレートをリンクするアプリが Rust をバインドするようにします。クレートは普通の Rust のままです：crossbind は `src/lib.rs` の公開アイテムからバインディングを生成します。",
    "`crossbind build -p <platform>` builds the crate for each target and puts the static library in `dist/prebuilt/<target>/lib/`, like any prebuilt; `-p wasi` stops, as Rust has no WASI target yet. `crossbind add @crossbind/extension-rust` installs Rust's extension. `vectors` declares standalone `Vec<T>` classes of `i32`, `f64` or `bool`.":
        '`crossbind build -p <platform>` はターゲットごとにクレートをビルドし、静的ライブラリを他のビルド済みライブラリと同じく `dist/prebuilt/<target>/lib/` に置きます。Rust にはまだ WASI ターゲットがないため、`-p wasi` は停止します。`crossbind add @crossbind/extension-rust` は Rust の拡張機能をインストールします。`vectors` は `i32`、`f64`、`bool` の単独の `Vec<T>` クラスを宣言します。',
    "Apps import the package by name, as in `import { initNative, RustyCounter } from '@crossbind/embind-rust-demo'`, with types mapped as on the [Rust](/guide/rust/#mapping) page. An app that finds no prebuilt for its target, or one built against another embind-rs, builds it first, with the toolchain any Rust build needs ([Rust](/guide/rust/#setup)).":
        "アプリは、`import { initNative, RustyCounter } from '@crossbind/embind-rust-demo'` のように名前でパッケージをインポートし、型は [Rust](/guide/rust/#mapping) のページのとおりに対応付けられます。ターゲット向けのビルド済みのものがないアプリや、別の embind-rs でビルドされたものしかないアプリは、Rust のビルドに必要なツールチェーンを使って、先にそれをビルドします（[Rust](/guide/rust/#setup)）。",
    Licenses: 'ライセンス',
    "An app that ships your package takes on its license and those of everything linked in, so make that checkable, as crossbind's libraries do:":
        'パッケージを含めてリリースするアプリは、そのライセンスと、リンクするすべてのもののライセンスを負うので、crossbind のライブラリと同じように、それを確認できるようにしてください：',
    'Pin the upstream source with `sha256` in the recipe. A mismatch refuses the build; without a pin the download is not checked.':
        'レシピの `sha256` でアップストリームのソースを固定します。一致しなければビルドは拒否され、固定しなければダウンロードは確認されません。',
    "Ship the upstream license text as `LICENSE` in every package that carries binaries, and set the npm `license` field to the wrapped library's license as an SPDX expression.":
        'バイナリを持つすべてのパッケージに、アップストリームのライセンスの本文を `LICENSE` として同梱し、npm の `license` フィールドには、ラップしたライブラリのライセンスを SPDX 式で設定します。',
    "In a family, record the upstream license once, in the meta package's `package.json` under `crossbind.upstream.license`: `declared`, `selected` for your pick of an `OR` expression, `files` and `copyright`. `crossbind licenses` reads it there; a package outside a family it lists from its `license` field and `LICENSE` file.":
        'ファミリでは、アップストリームのライセンスを一度だけ、メタパッケージの `package.json` の `crossbind.upstream.license` に記録します：`declared`、`OR` 式から選んだものを示す `selected`、`files`、`copyright`。`crossbind licenses` はそこからそれを読み、ファミリに属さないパッケージについては、その `license` フィールドと `LICENSE` ファイルから一覧表示します。',
    'Declare third-party code the upstream compiles in under `bundled` in the recipe. The build copies its license texts to `dist/licenses/<name>/`, and `crossbind licenses --platform <platform>` lists it.':
        'アップストリームが組み込んでコンパイルするサードパーティのコードは、レシピの `bundled` で宣言します。ビルドはそのライセンスの本文を `dist/licenses/<name>/` にコピーし、`crossbind licenses --platform <platform>` がそれを一覧表示します。',
    'Run `crossbind licenses --check` in each platform package before you publish. Apps then write notices and an SBOM for everything they link with `--notices` and `--sbom` ([CLI](/guide/cli/#licenses)).':
        '公開する前に、各プラットフォームのパッケージで `crossbind licenses --check` を実行します。そうすれば、アプリは `--notices` と `--sbom` で、リンクするすべてのもののライセンス表示と SBOM を書き出せます（[CLI](/guide/cli/#licenses)）。',
};
