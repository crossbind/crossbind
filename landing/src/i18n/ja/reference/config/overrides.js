// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Japanese, keyed by its English.
export default {
    'Changing a build': 'ビルドの変更',
    'Use a command option for a single build, a project setting for a repeatable choice and a library override for a dependency.':
        '1 回のビルドにはコマンドのオプションを、繰り返す選択にはプロジェクトの設定を、依存関係にはライブラリの上書きを使います。',
    'Select targets': 'ターゲットを選択する',
    'Measure performance with `-b release`. Debug builds use `-O0` and skip optimization. Explicit selections must have a job to run. A default list can cover several platforms and outputs. See [configuration](/reference/config/crossbind-config/#target).':
        'パフォーマンスは `-b release` で測定します。デバッグビルドは `-O0` を使い、最適化を行いません。明示的な選択には、実行するジョブが必要です。デフォルトのリストは、複数のプラットフォームと出力にまたがることがあります。[設定](/reference/config/crossbind-config/#target)を参照してください。',
    'Choose flags per target': 'ターゲットごとにフラグを選ぶ',
    'Change a dependency': '依存関係を変更する',
    'Each key of `overrides` names an extension. Write the field directly under that key, even for a [recipe](/reference/config/crossbind-build/) field. A function receives the original value in `own` together with the recipe context.':
        '`overrides` の各キーは拡張機能を指定します。[レシピ](/reference/config/crossbind-build/)のフィールドであっても、フィールドはそのキーの直下に書きます。関数は、元の値を `own` で、レシピのコンテキストとともに受け取ります。',
    'Changing a recipe, version, native folder, archive type or dependencies requests a source build. Relative override paths start in the project. Relative paths from the original recipe stay relative to its package.':
        'レシピ、バージョン、ネイティブフォルダー、アーカイブの種類、依存関係を変えると、ソースからのビルドが必要になります。上書きの相対パスはプロジェクトから始まります。元のレシピの相対パスは、そのパッケージからの相対パスのままです。',
    Defaults: 'デフォルト',
    'Omit a setting to keep the extension’s default. In a function setting, return `null` to leave the target unchanged. Use [crossbind config](/reference/cli/config/) to set the runner for this machine.':
        '拡張機能のデフォルトを使うには、設定を省略します。関数の設定では、ターゲットを変えないなら `null` を返します。このマシンのランナーを設定するには [crossbind config](/reference/cli/config/) を使います。',
    Source: 'ソース',
};
