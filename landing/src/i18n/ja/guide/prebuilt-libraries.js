// The guide's "Prebuilt libraries" page (src/guide/pages/prebuilt-libraries.js) in Japanese, keyed by its English.
export default {
    'Prebuilt libraries': 'ビルド済みライブラリ',
    'Use a prebuilt C or C++ library from npm: add it, import its headers.':
        'npm のビルド済み C / C++ ライブラリを使います：追加して、そのヘッダーファイルをインポートします。',
    "17 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. `crossbind add` installs one with its package for each platform you build and lists it in `crossbind.config.js`; then import the library's own headers.":
        '17 個のネイティブライブラリが、ビルド済みの npm パッケージとして公開されています：GDAL、OpenSSL、SQLite、GEOS、PROJ、libTIFF など。`crossbind add` はビルドするプラットフォームごとのパッケージとともにライブラリをインストールし、`crossbind.config.js` に登録します。あとはライブラリ自身のヘッダーファイルをインポートします。',
    'Add, import': '追加とインポート',
    '`crossbind add` installs the library with its packages for the platforms the project builds, the web, Android and iOS unless `-p` names others, and lists it in `extensions`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        '`crossbind add` は、プロジェクトがビルドするプラットフォーム（`-p` で別のものを指定しない限り Web、Android、iOS）向けのパッケージとともにライブラリをインストールし、`extensions` に登録します。ビルドでは、インポートしたヘッダーファイルのバインディングだけをコンパイルし、ビルド済みライブラリをリンクします。',
    "The path after `@crossbind/extension-gdal/` is relative to the library's include folder: `@crossbind/extension-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/cpp/#imports).":
        '`@crossbind/extension-gdal/` の後のパスは、ライブラリの include フォルダーからの相対パスです。`@crossbind/extension-gdal/gdal.h` は GDAL 自身の `gdal.h` です。バインドされるのはインポートしたものだけです。[ライブラリのヘッダーファイルがバインドするもの](/guide/cpp/#imports)を参照してください。',
    'Meta package and platform variants': 'メタパッケージとプラットフォームのバリアント',
    'Each library is a family. The meta package, `@crossbind/extension-gdal`, holds the recipe and the license metadata, gives the name you import headers by and is what your config lists; every platform package depends on it. Each build links the platform package of its target: `-p` installs those of other platforms, and a build for a platform whose package is missing stops, naming it.':
        '各ライブラリはファミリです。メタパッケージ `@crossbind/extension-gdal` はレシピとライセンスのメタデータを持ち、ヘッダーファイルをインポートするときの名前を与え、設定に登録するのもこのパッケージです。各プラットフォームのパッケージはこれに依存します。各ビルドはターゲットのプラットフォームのパッケージをリンクします。`-p` は他のプラットフォームのパッケージをインストールし、パッケージがないプラットフォームのビルドは、その名前を示して停止します。',
    'The recipe, the license metadata, the header name and what your config lists. Installed with every variant.':
        'レシピ、ライセンスのメタデータ、ヘッダーファイルの名前、設定に登録するもの。すべてのバリアントとともにインストールされます。',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'wasm32 のライブラリ（`st` と `mt`）。ブラウザー、Node.js、エッジ向け。',
    'arm64-v8a and x86_64 libraries, and armeabi-v7a ones for TVs, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'arm64-v8a と x86_64 のライブラリ、およびテレビ向けの armeabi-v7a のライブラリ。[アプリ](/guide/apps/)と [React Native](/guide/react-native/) 向け。',
    'Device and simulator libraries, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'デバイスとシミュレーターのライブラリ。[アプリ](/guide/apps/)と [React Native](/guide/react-native/) 向け。',
    'arm64 and x64 libraries, for [Apps](/guide/apps/) (all but `-linuxmusl`), [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'arm64 と x64 のライブラリ。[アプリ](/guide/apps/)（`-linuxmusl` を除く）、[Node.js のアドオン](/guide/node/#addon)、[Electron](/guide/electron/)、[ネイティブの実行可能ファイル](/guide/executables/#native)向け。',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        '`wasm32-wasip3` のライブラリ。[WASI](/guide/executables/#wasi) のコマンドとコンポーネント向け。',
    'Prebuilt Node-API addons: Node.js with nothing to build.': 'ビルド済みの Node-API アドオン。ビルドせずに Node.js から使えます。',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'アップストリームのコマンドラインツールを、wasmtime で動く npm コマンドにしたもの。',
    Licenses: 'ライセンス',
    "A library's npm `license` field is its upstream license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/reference/cli/licenses/)).":
        'ライブラリの npm の `license` フィールドはそのアップストリームのライセンスで、各プラットフォームパッケージはライセンスの本文を `LICENSE` として同梱します（GDAL のパッケージは、組み込んでコンパイルしたライブラリのものも `dist/licenses/` に同梱します）。パッケージには通知ファイルも SBOM も含まれません。ビルドがリンクするものについて `crossbind licenses --notices --sbom` で書き出してください。このコマンドは、GEOS や libiconv の LGPL のようなコピーレフトのライセンスも指摘します（[CLI](/reference/cli/licenses/)）。',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing-a-library/).':
        '独自のライブラリも同じ方法でリリースできます。[パッケージの公開](/guide/publishing-a-library/)を参照してください。',
    'The catalog': 'カタログ',
    "[The catalog](/extensions/#libraries) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[カタログ](/extensions/#libraries)には、すべてのライブラリが、アップストリームのバージョンとライセンスとともに載っています。各ライブラリのページには、すべてのプラットフォーム向けのインストールコマンドと、ある場合は、ブラウザーで動くアプリ、使用例、コマンドラインツールがあります。',
    'Nothing to build': 'ビルド不要',
    'Two kinds of package need no crossbind build. Every library but Apache Arrow has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} libraries, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'crossbind のビルドを必要としないパッケージが 2 種類あります。Apache Arrow を除くすべてのライブラリには Node.js 向けの `-standalone-napi` パッケージがあり、npm がお使いのマシン向けのビルド済みアドオンをインストールし、パッケージは公開ヘッダーファイルのすべての関数、クラス、定数をエクスポートします（[Node.js](/guide/node/#addon)）。{count} 個のライブラリには、アップストリームのコマンドラインツールを wasmtime で動く npm コマンド（`gdalinfo-wasi`、`ogr2ogr-wasi`、`sqlite3-wasi`）として公開する `-standalone-wasi` パッケージがあります（[実行可能ファイル](/guide/executables/#tools)）。どちらも、リンクされたすべてのものを対象とする SBOM と `license` フィールドを同梱しています。',
    'Rebuilding from source': 'ソースからの再ビルド',
    "A library's features turn on what its prebuilt leaves out, or off what it has: `gdal({ features: { jpeg2000: true, curl: false } })`. A library asked for features other than its prebuilt's, or named in `overrides` to change its version, a flag or a patch, is rebuilt from source into `.crossbind/deps/` for each platform you build, and linked instead.":
        'ライブラリの feature は、ビルド済み版が省いているものを有効にしたり、含んでいるものを無効にしたりします：`gdal({ features: { jpeg2000: true, curl: false } })`。ビルド済み版と異なる feature を求められたライブラリや、バージョン、フラグ、パッチを変えるために `overrides` に挙げたライブラリは、ビルドするプラットフォームごとにソースから `.crossbind/deps/` に再ビルドされ、代わりにリンクされます。',
    "A feature can bring a library of its own, whose platform packages your project installs: GDAL's `parquet` takes `@crossbind/extension-arrow-wasm` on the web. A build that misses one stops and names it.":
        'feature は独自のライブラリを必要とすることがあり、そのプラットフォーム別パッケージはプロジェクトにインストールします：GDAL の `parquet` は Web では `@crossbind/extension-arrow-wasm` を使います。足りないパッケージがあると、ビルドはその名前を示して停止します。',
    '`without` leaves a library out wherever the graph links it. `overrides` and `without` are read in the project being built alone, and stop the publish of a library that has them. `crossbind build --rebuild-deps <names>` rebuilds once without an override. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`without` は、グラフがライブラリをリンクするあらゆる場所からそれを除外します。`overrides` と `without` はビルド中のプロジェクトでのみ読み込まれ、これらを持つライブラリの公開は停止します。`crossbind build --rebuild-deps <names>` は、上書きなしで 1 回だけ再ビルドします。iOS は `pod install` の時点で上書きを取り込むので、変更したら再実行してください。',
};
