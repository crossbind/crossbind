// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Japanese, keyed by its English.
export default {
    'Library recipes': 'ライブラリのレシピ',
    'Describe how to build a library under library.recipe in the extension descriptor.':
        '拡張機能の記述子の library.recipe に、ライブラリのビルド方法を記述します。',
    'Describe how to build a library under `library.recipe` in the extension descriptor. Its paths start at the package root.':
        '拡張機能の記述子の `library.recipe` に、ライブラリのビルド方法を記述します。そのパスはパッケージのルートから始まります。',
    'A local CMake library': 'ローカルの CMake ライブラリ',
    'Source trees': 'ソースツリー',
    'A local directory or a download URL. A function can choose a source for a version or platform.':
        'ローカルのディレクトリかダウンロード URL。関数で、バージョンやプラットフォームごとにソースを選べます。',
    'Required for a download. Pin the source version and verify the digest when updating it.':
        'ダウンロードには必須です。ソースのバージョンを固定し、更新するときはダイジェストを検証してください。',
    'A local copy skips `.git`, `node_modules`, `.crossbind`, a `dist` next to a package.json, build, cache and output folders, the library’s own `outDir` and separate projects inside the package. A nested project has its own package.json and crossbind config. This also applies when the package is a subfolder of the source.':
        'ローカルのコピーは、`.git`、`node_modules`、`.crossbind`、package.json の隣にある `dist`、ビルド、キャッシュ、出力のフォルダー、ライブラリ自身の `outDir`、パッケージ内の別のプロジェクトを除外します。入れ子のプロジェクトは、独自の package.json と crossbind の設定を持ちます。これは、パッケージがソースのサブフォルダーである場合にも当てはまります。',
    'Prepare a copy': 'コピーを準備する',
    'Patch files applied to the prepared source.': '準備したソースに適用するパッチファイル。',
    'Text changes, each with `files`, `find` and a string `replace`.':
        'テキストの変更。それぞれ `files`、`find`、文字列の `replace` を持ちます。',
    'Map files from the package to paths inside the prepared source.': 'パッケージのファイルを、準備したソース内のパスに対応付けます。',
    'Map files to destinations in the package.': 'ファイルを、パッケージ内の配置先に対応付けます。',
    'Build the archive': 'アーカイブをビルドする',
    'Arguments for the build system. A function can inspect the platform and the paths in `deps`.':
        'ビルドシステムへの引数。関数で、プラットフォームと `deps` 内のパスを調べられます。',
    'Environment for the build tools.': 'ビルドツール用の環境変数。',
    'Use `cmake`, `configure` or `make` from `crossbind/kit`, or supply your own build function.':
        '`crossbind/kit` の `cmake`、`configure`、`make` を使うか、独自のビルド関数を指定します。',
    'The kit also provides `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` and `iconPng`.':
        'キットには `download`、`cacheDir`、`withLock`、`withLockSync`、`findFiles`、`writeIfChanged`、`copySource`、`joinPrograms`、`iconIco`、`iconPng` もあります。',
    'For page outputs, import `localPage` from `crossbind/kit`. Set `name` and `files`. Supply a `source` directory or let the project build the page. Use `prepare(directory, context)` to edit the staged copy.':
        'ページを出力するには `crossbind/kit` から `localPage` をインポートし、`name` と `files` を設定します。`source` にディレクトリを指定するか、プロジェクト側でページをビルドします。パッケージ用のコピーは `prepare(directory, context)` で編集できます。',
    '`checkProgram(source, { target, machine, loader })` checks an ELF64 executable from a file path or a `Buffer`. Optional settings include `abi`, `libraries` and `allowStatic`.':
        '`checkProgram(source, { target, machine, loader })` はファイルパスまたは `Buffer` を受け取り、ELF64 実行ファイルを検査します。`abi`、`libraries`、`allowStatic` は省略できます。',
    '`checkFiles(page, files)` rejects duplicate paths and symbolic links. `copyPage(page, directory, files)` checks and copies the listed files into a new or empty directory. `await embedWasm(file, bytes)` replaces one `/* crossbind.wasm */` marker with the validated Wasm bytes as a list of decimal numbers.':
        '`checkFiles(page, files)` は重複するパスとシンボリックリンクを拒否します。`copyPage(page, directory, files)` は指定されたファイルを確認し、新しいディレクトリまたは空のディレクトリにコピーします。`await embedWasm(file, bytes)` は 1 か所だけある `/* crossbind.wasm */` マーカーを、検証済みの Wasm バイト列を表す 10 進数のリストに置き換えます。',
    'Use `args` for project-specific configuration flags. Resolve dependency paths from `deps`, including packages supplied by package sources.':
        'プロジェクト固有の設定フラグには `args` を使います。依存関係のパスは、パッケージソースが提供するパッケージも含めて `deps` から解決します。',
    Reuse: '再利用',
    'Several targets may share one prepared tree. Changes to source or edits create a new tree. Once no target uses the old tree, the build can discard it.':
        '複数のターゲットが 1 つの準備済みツリーを共有できます。ソースやテキストの変更があると新しいツリーが作られます。古いツリーを使うターゲットがなくなると、ビルドはそれを破棄できます。',
    'Consumer builds': 'ライブラリを使うプロジェクトのビルド',
    '[Override a recipe](/reference/config/overrides/#dependencies) to try a patch before publishing a new version.':
        '新しいバージョンを公開する前にパッチを試すには、[レシピを上書き](/reference/config/overrides/#dependencies)します。',
    Source: 'ソース',
};
