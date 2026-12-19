// The reference's "cpp()" page (src/reference/pages/extension-options/cpp.js) in Japanese, keyed by its English.
export default {
    'cpp()': 'cpp()',
    'Every option of cpp(), the extension that binds C and C++ headers.':
        'C と C++ のヘッダーファイルをバインドする拡張機能、cpp() のすべてのオプション。',
    '`cpp()` of `@crossbind/extension-cpp` builds C and C++ sources and binds their headers. Its options say where the headers and sources are.':
        '`@crossbind/extension-cpp` の `cpp()` は、C と C++ のソースをビルドし、そのヘッダーファイルをバインドします。そのオプションは、ヘッダーファイルとソースの場所を示します。',
    "`cpp({ … })`, from `@crossbind/extension-cpp`, binds C and C++ headers through SWIG. A project with headers of its own lists it, with where they are and what it binds; a library that ships headers brings it from its descriptor, with what SWIG needs to read them. What a library gives reaches its own headers alone: a project never reads the `extensions` a dependency's own config lists.":
        '`@crossbind/extension-cpp` の `cpp({ … })` は、SWIG を通じて C と C++ のヘッダーファイルをバインドします。独自のヘッダーファイルを持つプロジェクトは、その場所とバインドするものとともにこれを挙げます。ヘッダーファイルを同梱するライブラリは、SWIG がそれを読むのに必要なものとともに、記述子からこれを持ち込みます。ライブラリが指定するものは、そのライブラリ自身のヘッダーファイルにだけ及びます：プロジェクトが、依存関係自身の設定が挙げる `extensions` を読むことはありません。',
    'Every option, with its default:': 'すべてのオプションと、その既定値：',
    "The project's headers": 'プロジェクトのヘッダーファイル',
    "The folders of the project's headers, relative to `crossbind.config.js`. A library gives its own, relative to its descriptor's package.":
        'プロジェクトのヘッダーファイルのフォルダー。`crossbind.config.js` からの相対パスです。ライブラリは、記述子のパッケージからの相対パスで自身のものを指定します。',
    'The folders of its SWIG modules, the `.i` files of [Custom bindings](/guide/custom-bindings/).':
        'SWIG モジュール（[カスタムバインディング](/guide/custom-bindings/)の `.i` ファイル）のフォルダー。',
    "The path to the project's `CMakeLists.txt`, relative to `crossbind.config.js`. For example, `cpp({ paths: { cmake: 'code/CMakeLists.txt' } })` selects the file in `code`. By default crossbind checks only the root of the project.":
        "プロジェクトの `CMakeLists.txt` へのパス。`crossbind.config.js` からの相対パスです。たとえば `cpp({ paths: { cmake: 'code/CMakeLists.txt' } })` は `code` 内のファイルを選びます。デフォルトでは、crossbind はプロジェクトのルートだけを確認します。",
    '`CMakeLists.txt` if present': '`CMakeLists.txt`（ある場合）',
    'The endings of C and C++ source files.': 'C と C++ のソースファイルの拡張子。',
    'The endings of header files.': 'ヘッダーファイルの拡張子。',
    'The endings of SWIG modules.': 'SWIG モジュールの拡張子。',
    "Publishes the package's types: one `.d.ts` over every public header, in `<output>/types/index.d.ts`, with `types` and a `typesVersions` map of `*.h` in `package.json`, so an app that imports `<package>/<any>.h` gets full types. A package meant for worker mode adds `dts: 'promise'`.":
        "パッケージの型を公開します：すべての公開ヘッダーを対象とする 1 つの `.d.ts` を `<output>/types/index.d.ts` に置き、`package.json` に `types` と `*.h` の `typesVersions` マップを書くので、`<package>/<any>.h` をインポートするアプリは完全な型を得られます。ワーカーモード向けのパッケージは `dts: 'promise'` を追加します。",
    "Headers of dependencies bound into the package's Node.js addons with every function and constant, as `import * as` binds them in an app: a header's path, as `'@crossbind/extension-zlib/zlib.h'`, or a package's name, for the headers its library gives as `publicHeaders`. Their names join the project's own in `<output>/node/napi.mjs`, which exports each once `initNative()` resolves, with its declarations in `napi.d.mts`; the `@crossbind/extension-<name>-standalone-napi` packages export it as their root. Addons in `<package>-<platform>-<arch>` packages listed as `optionalDependencies` are found there.":
        "アプリで `import * as` がバインドするのと同じく、すべての関数と定数とともにパッケージの Node.js アドオンにバインドされる依存関係のヘッダーファイル：`'@crossbind/extension-zlib/zlib.h'` のようなヘッダーファイルのパス、またはライブラリが `publicHeaders` として指定するヘッダーファイルについてはパッケージの名前です。それらの名前は `<output>/node/napi.mjs` でプロジェクト自身のものに加わり、このファイルは `initNative()` が解決されると各名前をエクスポートし、その宣言は `napi.d.mts` にあります。`@crossbind/extension-<name>-standalone-napi` パッケージは、これをルートとしてエクスポートします。`optionalDependencies` として挙げられた `<package>-<platform>-<arch>` パッケージ内のアドオンは、そこで見つかります。",
    'Public headers': '公開ヘッダー',
    'A library sets these for its own headers, and a project for its own.':
        'ライブラリは自身のヘッダーファイルについてこれらを設定し、プロジェクトも自身のヘッダーファイルについて設定します。',
    "The headers of the library's public API, by include path, as `['zlib.h']`. A project that names the library's package in `bindings.headers` binds these.":
        "ライブラリの公開 API のヘッダーファイル。`['zlib.h']` のように、インクルードパスで指定します。`bindings.headers` でライブラリのパッケージを指定するプロジェクトは、これらをバインドします。",
    "Headers included ahead of a public header of the library when JavaScript imports it, for a library whose headers are not self-contained: spatialite needs `sqlite3.h` first. An array applies to every header; an object lists them by include path, `'*'` for all: `{ '*': ['cpl_port.h'], 'gdal_multidim.h': ['gdal_rat.h'] }`. SWIG still wraps only the imported header. The headers that define the classes it holds in `std::unique_ptr` are found in the package and included after it, and the headers that define the classes and enums the imported names reach are bound into the same module.":
        "ヘッダーが自己完結していないライブラリのために、JavaScript がライブラリの公開ヘッダーをインポートするとき、その前にインクルードされるヘッダー：spatialite は先に `sqlite3.h` を必要とします。配列はすべてのヘッダーに適用され、オブジェクトはインクルードパスごとに挙げ、`'*'` はすべてを表します：`{ '*': ['cpl_port.h'], 'gdal_multidim.h': ['gdal_rat.h'] }`。それでも SWIG がラップするのは、インポートしたヘッダーだけです。そのヘッダーが `std::unique_ptr` で保持するクラスを定義するヘッダーは、パッケージ内で見つけられてその後にインクルードされ、インポートした名前が到達するクラスと列挙型を定義するヘッダーは、同じモジュールにバインドされます。",
    "Declarations of the library's public headers that its bindings leave out, for those the library never defines: GDAL declares `VRTAverageFilteredSource` but never implements it, so its bindings could not link. Entries are SWIG `%ignore` names, in the forms of `headerPrelude`: `{ 'vrtdataset.h': ['VRTAverageFilteredSource'] }`.":
        "ライブラリが定義しない宣言のために、バインディングが除外する、ライブラリの公開ヘッダーの宣言：GDAL は `VRTAverageFilteredSource` を宣言していますが実装していないので、除外しなければそのバインディングはリンクできなくなります。エントリは SWIG の `%ignore` の名前で、`headerPrelude` と同じ形式です：`{ 'vrtdataset.h': ['VRTAverageFilteredSource'] }`。",
    "SWIG preprocessor lines put right before a public header of the library, in the forms of `headerPrelude`. GDAL keeps its C SRS API behind `#ifndef SWIG` for its own bindings (`'ogr_srs_api.h': ['#undef SWIG']`), and makes `VSIStatBufL` a typedef or a macro by whether the platform defines `VSI_STAT64_T`: defining it as itself (`'cpl_vsi.h': ['#define VSI_STAT64_T VSI_STAT64_T']`) keeps the name, so each platform's compiler resolves it.":
        "ライブラリの公開ヘッダーの直前に置く SWIG のプリプロセッサー行で、`headerPrelude` と同じ形式です。GDAL は自身のバインディングのために C の SRS API を `#ifndef SWIG` の内側に置き（`'ogr_srs_api.h': ['#undef SWIG']`）、プラットフォームが `VSI_STAT64_T` を定義するかどうかによって `VSIStatBufL` を typedef かマクロにします：それを自分自身として定義すると（`'cpl_vsi.h': ['#define VSI_STAT64_T VSI_STAT64_T']`）名前が保たれ、各プラットフォームのコンパイラーがそれを解決します。",
    "Files SWIG reads inline in a public header of the library, by the header's include path. SWIG follows no `#include`, so libgeotiff, which fills its key and code enums from `.inc` files included inside the enum bodies, lists `{ 'geokeys.h': ['geokeys.inc', 'geokeys_v1_1.inc'] }`. SWIG reads a copy with each listed `#include` line replaced by that file's text, so its warnings give the copy's line numbers; the compiler still includes the real header. A listed file the header does not include fails the build.":
        "SWIG がライブラリの公開ヘッダーの中にインラインで読み込むファイル。ヘッダーのインクルードパスごとに指定します。SWIG は `#include` をたどらないので、列挙型の本体の中でインクルードされる `.inc` ファイルからキーとコードの列挙型を埋める libgeotiff は、`{ 'geokeys.h': ['geokeys.inc', 'geokeys_v1_1.inc'] }` を挙げます。SWIG は、挙げられた各 `#include` 行をそのファイルのテキストで置き換えたコピーを読むので、その警告はコピーの行番号を示します。コンパイラーは引き続き実際のヘッダーをインクルードします。ヘッダーがインクルードしないファイルを挙げると、ビルドは失敗します。",
};
