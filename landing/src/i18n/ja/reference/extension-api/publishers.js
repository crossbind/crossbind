// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in Japanese, keyed by its English.
export default {
    'Publishers, packagers and commands': 'パブリッシャー、パッケージャー、コマンド',
    'A publisher declares the files it accepts.': 'パブリッシャーは、受け付けるファイルを宣言します。',
    'A publisher declares the files it accepts. Crossbind finds the path from each output through any packagers that can make the requested form.':
        'パブリッシャーは、受け付けるファイルを宣言します。crossbind は、各出力から、要求された形式を作れるパッケージャーを経由する経路を見つけます。',
    'What a store takes': 'ストアが受け取るもの',
    'Use platform names for one call per platform, `any` for a single call across platforms or `project` to receive the project itself.':
        'プラットフォームごとに 1 回呼び出すにはプラットフォーム名を、すべてのプラットフォームをまとめて 1 回呼び出すには `any` を、プロジェクトそのものを受け取るには `project` を使います。',
    'Request a form from one output. If two outputs qualify, use `-o` to select one. Omit the form to receive all matching files.':
        '1 つの出力に形式を要求します。2 つの出力が該当する場合は、`-o` で 1 つを選択します。一致するすべてのファイルを受け取るには、形式を省略します。',
    'Declare options for the upload command.': 'アップロードのコマンドのオプションを宣言します。',
    'Validate the request before building. A returned session is available to the upload.':
        'ビルドの前に要求を検証します。返されたセッションはアップロードで使えます。',
    'Send the selected files or the project.': '選択したファイルかプロジェクトを送ります。',
    'A project upload': 'プロジェクトのアップロード',
    'A call groups one version. Crossbind rejects different versions and conflicting filenames before sending files.':
        '1 回の呼び出しは 1 つのバージョンをまとめます。crossbind は、ファイルを送る前に、異なるバージョンと衝突するファイル名を拒否します。',
    '`files` contains each file’s path, form, architecture and product. `product` at the call level contains the facts shared by the whole group.':
        '`files` には、各ファイルのパス、形式、アーキテクチャ、プロダクトが含まれます。呼び出しのレベルの `product` には、グループ全体で共通の情報が含まれます。',
    'A packager': 'パッケージャー',
    'Declare `packager.from` as a map of platforms to input forms. `makes` names the resulting form. The `make` callback receives the file, platform, architecture, product and work directory and returns the files it produced. An installer is one use of a packager.':
        '`packager.from` を、プラットフォームから入力の形式への対応付けとして宣言します。`makes` は結果の形式を示します。`make` コールバックは、ファイル、プラットフォーム、アーキテクチャ、プロダクト、作業ディレクトリを受け取り、作ったファイルを返します。インストーラーはパッケージャーの使い方の 1 つです。',
    'Extension commands': '拡張機能のコマンド',
    'An extension named `notes` exposes that command as `crossbind notes open todo.md --theme dark`. Missing arguments, extra words and unknown options stop the command.':
        '`notes` という名前の拡張機能は、そのコマンドを `crossbind notes open todo.md --theme dark` として公開します。引数の不足、余分な語、不明なオプションがあると、コマンドは停止します。',
    "With `platform: true` the command works for one platform, which `-p` names. `run` also gets `output(name)`, a release of one of the project’s outputs: `await output('app')` gives its `product`, the facts a publisher gets, and `page()`, which builds its page and resolves to the folder.":
        "`platform: true` を指定すると、コマンドは `-p` が示す 1 つのプラットフォームに対して動作します。`run` は、プロジェクトの出力の 1 つのリリースビルドである `output(name)` も受け取ります。`await output('app')` は、パブリッシャーが受け取る情報である `product` と、ページをビルドしてそのフォルダーを返す `page()` を返します。",
    'Settings and keys': '設定と鍵',
    'A setting declares `help` and may supply a default or mark a path or secret. Use `keys` to describe how to create or import a key. The core saves declared settings and puts secrets in the system keychain when available. See [crossbind config](/reference/cli/config/).':
        '設定は `help` を宣言し、デフォルト値を与えたり、パスやシークレットであることを示したりできます。鍵の作成方法やインポート方法を記述するには `keys` を使います。コアは宣言された設定を保存し、使える場合はシークレットをシステムのキーチェーンに置きます。[crossbind config](/reference/cli/config/) を参照してください。',
    Installers: 'インストーラー',
};
