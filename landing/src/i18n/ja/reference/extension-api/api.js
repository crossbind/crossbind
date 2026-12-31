// The reference's "The api and doctor" page (src/reference/pages/extension-api/api.js) in Japanese, keyed by its English.
export default {
    'Outputs and build services': '出力とビルドのサービス',
    'An output declares how to make its files and what kind of file each one is.': '出力は、ファイルの作り方と、それぞれのファイルの種類を宣言します。',
    'An output declares how to make its files and what kind of file each one is. An extension uses the services passed into its callbacks.':
        '出力は、ファイルの作り方と、それぞれのファイルの種類を宣言します。拡張機能は、コールバックに渡されるサービスを使います。',
    'Output callbacks': '出力のコールバック',
    'The `outputs` map keys are the names selected by `-o`. An output that needs a web page sets `page: true`. The core asks the selected tool for the page before calling `assemble`. A development session serves the page separately.':
        '`outputs` の対応付けのキーは、`-o` で選択する名前です。Web ページを必要とする出力は `page: true` を設定します。コアは、`assemble` を呼び出す前に、選択されたツールにページを要求します。開発セッションでは、ページは別に配信されます。',
    'Return `true` from `optIn(target)` to require an explicit `arch` selection. Set `optIn: false` to also build by default the machines that their platform leaves to an explicit selection, as Android’s 32-bit `arm`. Set `native: false` on an output that handles its own native inputs. This requires `product` and excludes `binding` and `compiles`.':
        '`optIn(target)` から `true` を返すと `arch` の明示的な選択が必要になります。`optIn: false` を設定すると、Android の 32 ビットの `arm` のように、プラットフォームが明示的な選択に委ねているマシンも既定でビルドします。ネイティブ入力を独自に処理する出力には `native: false` を設定します。この設定には `product` が必要で、`binding` や `compiles` とは併用できません。',
    '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.':
        '`build` と `assemble` は、作ったファイルからその公開名への対応付けを返します。単なる名前は、ファイルを 1 つずつ出力ディレクトリにコピーします。Xcode や Gradle がファイルを追加する、編集可能なプロジェクトにはこれを使います。このモードではシンボリックリンクを公開できません。',
    'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.':
        '`{ name, form, arch }` のようなオブジェクトは、項目を 1 つのまとまりとして公開します。シンボリックリンクは保たれます。既存のディレクトリに無関係なファイルがあると、置き換えはできません。macOS アプリのような自己完結したバンドルにはこれを選びます。',
    'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.':
        '出力の `product` は、アプリの ID などのプロパティを記述します。[パブリッシャー](/reference/extension-api/publishers/)は、共通のプロパティを一度だけ、プラットフォーム固有の値をファイルごとに受け取ります。',
    'An output with a `product` or a `page` can write a folder of the project, such as a game engine’s plugin folder. `into.folder` names it relative to the project. It lies outside `node_modules`, `.git`, `.crossbind` and the output directory, and no symbolic link leads to it.':
        '`product` または `page` を持つ出力は、プロジェクトのフォルダー、たとえばゲームエンジンのプラグインフォルダーを書き込めます。`into.folder` は、そのフォルダーをプロジェクトからの相対パスで指定します。フォルダーは `node_modules`、`.git`、`.crossbind`、出力ディレクトリの外にあり、そこへ至るシンボリックリンクはありません。',
    'The core calls `into.files` once, after all of a run’s builds and before `assemble`. The call receives every target of the config as `targets`, each with the files of its latest build: from this run, from an earlier one, or none. `into.files` returns a map from files to their paths in the folder. The core writes them in that order and skips those already in place. It removes a file it wrote earlier, unchanged since, that the map no longer names.':
        'コアは、1 回の実行のすべてのビルドが終わった後、`assemble` の前に `into.files` を 1 度だけ呼び出します。この呼び出しは、設定のすべてのターゲットを `targets` として受け取ります。各ターゲットには、今回または以前の実行による最新のビルドのファイルが付き、一度もビルドしていないターゲットにはファイルがありません。`into.files` は、ファイルからフォルダー内のパスへの対応付けを返します。コアはそれらをその順に書き込み、すでに配置済みのものは飛ばします。以前に書き込み、その後変更されていないファイルは、対応付けがもう指定していなければ削除します。',
    Diagnostics: '診断',
    'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).':
        'プロジェクトの確認には `crossbind doctor` を使います。独自のコマンドは、宣言した引数とオプションを受け取ります。プログラムには提供される `run` サービスを、マシンの設定には `settings` を使います。共通のビルドユーティリティは [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) から使えます。',
};
