// The reference's "Libraries and package sources" page (src/reference/pages/extension-api/libraries.js) in Japanese, keyed by its English.
export default {
    'Libraries and package sources': 'ライブラリとパッケージソース',
    'A library extension describes the native archive, the files consumed with it and how to build it.':
        'ライブラリの拡張機能は、ネイティブのアーカイブ、それと一緒に使われるファイル、そのビルド方法を記述します。',
    'A library extension describes the native archive, the files consumed with it and how to build it. A project lists the library once in `extensions`.':
        'ライブラリの拡張機能は、ネイティブのアーカイブ、それと一緒に使われるファイル、そのビルド方法を記述します。プロジェクトはライブラリを `extensions` に一度だけ挙げます。',
    'Map platform names to the packages that supply their archives. A single package can serve all of its own platforms.':
        'プラットフォーム名を、そのアーカイブを提供するパッケージに対応付けます。1 つのパッケージで、自身のすべてのプラットフォームに対応できます。',
    'Use `false` to compile from source in the consuming project.': 'ライブラリを使うプロジェクトでソースからコンパイルするには `false` を使います。',
    'A source directory or list of directories. Mutually exclusive with `recipe`.':
        'ソースのディレクトリ、またはディレクトリのリスト。`recipe` とは同時に使えません。',
    '[Prepare and build a source tree](/reference/config/crossbind-build/).':
        '[ソースツリーを準備してビルドします](/reference/config/crossbind-build/)。',
    'The library’s output folder, relative to its package.': 'ライブラリの出力フォルダー。パッケージからの相対パスです。',
    'Library name or names in link order. A function can choose them per target.': 'リンクする順のライブラリ名。関数でターゲットごとに選べます。',
    'Choose `static` or `shared` where supported.': '対応している場合に、`static` か `shared` を選択します。',
    'Require a threading mode, for example `mt`.': 'スレッドのモードを要求します（例：`mt`）。',
    'Compiler arguments required by consumers.': 'ライブラリを使うプロジェクトが必要とするコンパイラー引数。',
    'Linker arguments required by consumers.': 'ライブラリを使うプロジェクトが必要とするリンカー引数。',
    'Default environment for consumers.': 'ライブラリを使うプロジェクト向けのデフォルトの環境。',
    'Data files from the library’s built files.': 'ライブラリのビルド成果物に含まれるデータファイル。',
    'The library’s own environment names or prefixes. A library cannot request every variable with `*`.':
        'ライブラリ自身の環境変数の名前またはプレフィックス。ライブラリは `*` ですべての変数を要求することはできません。',
    'Commands the recipe can build from the library’s source.': 'レシピがライブラリのソースからビルドできるコマンド。',
    'License information for code bundled with the library.': 'ライブラリに同梱されたコードのライセンス情報。',
    'Dependency graph': '依存関係のグラフ',
    'List other libraries in `extensions` and declare their packages in package.json. Use `features` for optional components. The recipe’s `deps` includes the dependencies it uses. A project can [override fields](/reference/config/overrides/) without editing an installed library.':
        'ほかのライブラリを `extensions` に挙げ、そのパッケージを package.json で宣言します。省略可能なコンポーネントには `features` を使います。レシピの `deps` には、レシピが使う依存関係が含まれます。プロジェクトは、インストール済みのライブラリを編集せずに[フィールドを上書き](/reference/config/overrides/)できます。',
    "A Rust library declares `rust({ crate: '.' })` in its descriptor’s `extensions`. A consumer then sees the crate’s bindings while retaining its own language and build options.":
        "Rust のライブラリは、記述子の `extensions` に `rust({ crate: '.' })` を宣言します。すると、ライブラリを使うプロジェクトは、自身の言語とビルドのオプションを保ったまま、クレートのバインディングを参照できます。",
    'Package sources': 'パッケージソース',
    'Choose one source for each library in a link. The rule includes indirect dependencies. For example, `gdal()` brings the expat port. Conan’s `libkml` also brings expat, even when you omit `expat` from `conan({ … })`. zlib is the exception: Conan’s packages [use the port](/reference/extension-options/conan/#options).':
        '1 回のリンクでは、各ライブラリの取得元を 1 つにします。この規則は間接的な依存関係にも適用されます。たとえば、`gdal()` は expat の移植版を持ち込みます。Conan の `libkml` も、`conan({ … })` から `expat` を省いても expat を持ち込みます。zlib は例外で、Conan のパッケージは[移植版を使います](/reference/extension-options/conan/#options)。',
    'Crossbind checks declared names first. After resolving packages, it checks the package and library names for each target before compiling your code. For example, `tiff()` and Conan’s `libtiff` both provide `tiff`. The error names both sources. Keep the port or get the libraries that need to share a dependency from the same package manager. Changing their order cannot select a version.':
        'crossbind はまず宣言された名前を確認します。パッケージを解決した後、コードをコンパイルする前に、ターゲットごとにパッケージ名とライブラリ名を確認します。たとえば、`tiff()` と Conan の `libtiff` はどちらも `tiff` を提供します。エラーは両方の取得元を示します。移植版を使い続けるか、依存関係を共有する必要のあるライブラリを同じパッケージマネージャーから取得してください。順序を変えてもバージョンは選べません。',
    'A package source resolves named packages from another package manager. For example, [Conan](/reference/extension-options/conan/) supplies C and C++ libraries. List the source in `extensions` where it is needed. Its package names also appear in the recipe’s `deps`.':
        'パッケージソースは、名前を指定したパッケージを別のパッケージマネージャーから解決します。たとえば、[Conan](/reference/extension-options/conan/) は C と C++ のライブラリを提供します。パッケージソースは、それが必要な場所の `extensions` に挙げます。そのパッケージ名はレシピの `deps` にも現れます。',
};
