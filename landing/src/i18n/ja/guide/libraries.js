// The guide's "crossbind ports" page (src/guide/pages/libraries.js) in Japanese, keyed by its English.
export default {
    'crossbind ports': 'crossbind のポート',
    'Use a prebuilt C or C++ library from npm: install it per platform, list it, import its headers.':
        'npm からビルド済みの C や C++ のライブラリを使います。プラットフォームごとにインストールし、設定に登録して、ヘッダーファイルをインポートします。',
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. Install the package for each platform you target, list it in `crossbind.config.js` and import the library's own headers.":
        '16 個のネイティブライブラリが、ビルド済みの npm パッケージとして公開されています：GDAL、OpenSSL、SQLite、GEOS、PROJ、libTIFF など。ターゲットとするプラットフォームごとにパッケージをインストールし、`crossbind.config.js` に登録して、ライブラリ自身のヘッダーファイルをインポートします。',
    'Install, list, import': 'インストール、登録、インポート',
    'Install the package for your platform and list its config in `dependencies`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        'お使いのプラットフォーム向けのパッケージをインストールし、その設定を `dependencies` に登録します。ビルドがコンパイルするのはインポートしたヘッダーファイルのバインディングだけで、ビルド済みのライブラリをリンクします。',
    "The path after `@crossbind/port-gdal/` is relative to the library's include folder: `@crossbind/port-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/bindings/#imports).":
        '`@crossbind/port-gdal/` の後のパスは、ライブラリの include フォルダーからの相対パスです。`@crossbind/port-gdal/gdal.h` は GDAL 自身の `gdal.h` です。バインドされるのはインポートしたものだけです。[ライブラリのヘッダーファイルがバインドするもの](/guide/bindings/#imports)を参照してください。',
    'Meta package and platform variants': 'メタパッケージとプラットフォームのバリアント',
    'Each library is a family. The meta package, `@crossbind/port-gdal`, holds the recipe and the license metadata and gives the name you import headers by; every platform package depends on it. Install and list the platform packages you build for: each build links the one for its target. A React Native app lists two:':
        '各ライブラリはファミリーです。メタパッケージ `@crossbind/port-gdal` は、レシピとライセンスのメタデータを持ち、ヘッダーファイルをインポートするときの名前になります。すべてのプラットフォームパッケージがこれに依存します。ビルドするプラットフォームのパッケージをインストールして登録してください。各ビルドは自分のターゲット向けのものをリンクします。React Native のアプリは 2 つを登録します：',
    'The recipe, the license metadata and the header name. Installed with every variant.':
        'レシピ、ライセンスのメタデータ、ヘッダーの名前。どのバリアントとも一緒にインストールされます。',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'wasm32 のライブラリ（`st` と `mt`）。ブラウザー、Node.js、エッジ向け。',
    'arm64-v8a and x86_64 libraries, for [React Native](/guide/react-native/).':
        'arm64-v8a と x86_64 のライブラリ。[React Native](/guide/react-native/) 向け。',
    'Device and simulator libraries as an xcframework, for [React Native](/guide/react-native/).':
        'デバイスとシミュレーターのライブラリを xcframework にしたもの。[React Native](/guide/react-native/) 向け。',
    'arm64 and x64 libraries, for [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'arm64 と x64 のライブラリ。[Node.js のアドオン](/guide/node/#addon)、[Electron](/guide/electron/)、[ネイティブの実行可能ファイル](/guide/executables/#native)向け。',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        '`wasm32-wasip3` のライブラリ。[WASI](/guide/executables/#wasi) のコマンドとコンポーネント向け。',
    'Prebuilt Node-API addons: Node.js with nothing to build.': 'ビルド済みの Node-API アドオン。ビルドせずに Node.js から使えます。',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'アップストリームのコマンドラインツールを、wasmtime で動く npm コマンドにしたもの。',
    Licenses: 'ライセンス',
    "A port's npm `license` field is the wrapped library's license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/guide/cli/#licenses)).":
        'ポートの npm の `license` フィールドはラップしたライブラリのライセンスで、各プラットフォームパッケージはライセンスの本文を `LICENSE` として同梱します（GDAL のパッケージは、組み込んでコンパイルしたライブラリのものも `dist/licenses/` に同梱します）。パッケージには通知ファイルも SBOM も含まれません。ビルドがリンクするものについて `crossbind licenses --notices --sbom` で書き出してください。このコマンドは、GEOS や libiconv の LGPL のようなコピーレフトのライセンスも指摘します（[CLI](/guide/cli/#licenses)）。',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing/).':
        '独自のライブラリも同じ方法でリリースできます。[パッケージの公開](/guide/publishing/)を参照してください。',
    'The catalog': 'カタログ',
    "[The catalog](/ports/) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[カタログ](/ports/)には、すべてのライブラリが、アップストリームのバージョンとライセンスとともに載っています。各ライブラリのページには、すべてのプラットフォーム向けのインストールコマンドと、ある場合は、ブラウザーで動くアプリ、使用例、コマンドラインツールがあります。',
    'Nothing to build': 'ビルド不要',
    'Two kinds of package need no crossbind build. Every port has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} ports, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'crossbind のビルドを必要としないパッケージが 2 種類あります。すべてのポートには Node.js 向けの `-standalone-napi` パッケージがあり、npm がお使いのマシン向けのビルド済みアドオンをインストールし、パッケージは公開ヘッダーファイルのすべての関数、クラス、定数をエクスポートします（[Node.js](/guide/node/#addon)）。{count} 個のポートには、アップストリームのコマンドラインツールを wasmtime で動く npm コマンド（`gdalinfo-wasi`、`ogr2ogr-wasi`、`sqlite3-wasi`）として公開する `-standalone-wasi` パッケージがあります（[実行可能ファイル](/guide/executables/#tools)）。どちらも、リンクされたすべてのものを対象とする SBOM と `license` フィールドを同梱しています。',
    'Rebuilding from source': 'ソースからの再ビルド',
    "To change a port's version, a flag or a patch, add `crossbind.overrides.js` next to your config. crossbind then rebuilds that dependency from source into `.crossbind/deps/` for each platform you build, and links it instead.":
        'ポートのバージョン、フラグ、パッチを変更するには、設定ファイルの隣に `crossbind.overrides.js` を追加します。すると crossbind は、ビルドする各プラットフォーム向けにその依存関係をソースから `.crossbind/deps/` に再ビルドし、代わりにそれをリンクします。',
    '`crossbind build --rebuild-deps <names>` rebuilds once without the file. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`crossbind build --rebuild-deps <names>` は、ファイルなしで 1 回だけ再ビルドします。iOS は `pod install` の時点でオーバーライドを読み込むので、変更した後はもう一度実行してください。',
};
