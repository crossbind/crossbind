// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Japanese, keyed by its English.
export default {
    'Save a release in a new directory without uploading. Set `CROSSBIND_BUILD_NUMBER` and choose `-p android` or `-p ios`.':
        'アップロードせずにリリースを新しいディレクトリに保存します。`CROSSBIND_BUILD_NUMBER` を設定し、`-p android` または `-p ios` を選びます。',
    'crossbind build': 'crossbind build',
    build: 'build',
    'Build the outputs and platforms selected by the command or the project.': 'コマンドまたはプロジェクトが選択した出力とプラットフォームをビルドします。',
    'Build the outputs and platforms selected by the command or the project. The [configuration](/reference/config/crossbind-config/) sets the output folder and the project defaults.':
        'コマンドまたはプロジェクトが選択した出力とプラットフォームをビルドします。出力フォルダーとプロジェクトのデフォルトは[設定](/reference/config/crossbind-config/)で決まります。',
    'Choose platforms, separated by commas. `host` selects this machine.': 'プラットフォームをコンマ区切りで選択します。`host` はこのマシンを選択します。',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        '出力を 1 つ以上選択します。別の出力が同じ形式を作る場合は、`-o app` でアプリを選択します。',
    'Choose architectures, such as `arm64` or `x64`.': 'アーキテクチャを選択します（例：`arm64`、`x64`）。',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        '出力が両方に対応している場合、シングルスレッドのコードには `st` を、マルチスレッドのコードには `mt` を選択します。',
    'Select `debug` or `release`.': '`debug` か `release` を選択します。',
    'Build dependencies from source. [Clear these builds](/reference/cli/clean-deps/) to use prebuilt archives again.':
        '依存関係をソースからビルドします。ビルド済みのアーカイブに戻すには、[これらのビルドを消去](/reference/cli/clean-deps/)します。',
    'Include JavaScript imports in a browser build when the page resolves them itself. Node always includes imports.':
        'ページがインポートを自分で解決する場合に、ブラウザー向けのビルドに JavaScript のインポートを含めます。Node は常にインポートを含めます。',
    'For an output with a page, put the bundler’s arguments after `--`. The bundler builds the page first. The output then assembles the application.':
        'ページを持つ出力では、バンドラーの引数を `--` の後に置きます。バンドラーが先にページをビルドし、その後で出力がアプリケーションを組み立てます。',
};
