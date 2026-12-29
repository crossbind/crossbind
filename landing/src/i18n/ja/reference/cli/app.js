// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in Japanese, keyed by its English.
export default {
    "VR previews in crossbind Lab":
        "crossbind Lab での VR プレビュー",
    "In hybrid builds, **Open in window** blocks `openxr.*` calls. **Open with VR** allows only the verified project to make those calls while its preview is open. After `session.end()` the project can start another session. After pressing Back in VR, reopen the project from Lab to grant access again.":
        "ハイブリッドビルドでは、**ウィンドウで開く** を選ぶと `openxr.*` の呼び出しがブロックされます。**VR を有効にして開く** を選ぶと、検証済みのプロジェクトだけがプレビューを開いている間に呼び出せます。`session.end()` の後はプロジェクトから新しいセッションを開始できます。VR で「戻る」を押した場合は、Lab からプロジェクトを開き直してアクセスを再度許可してください。",
    "Override Lab detection with `window`, `vr` or `hybrid`.":
        "`window`、`vr`、`hybrid` で Lab の自動判定を上書きします。",
    'Add this option to `app preview --web --snapshot <id>` to print a private browser link. The recipient needs their own project key with `snapshots:read` permission. The browser displays the offline web build in a sandbox. For the local simulator, omit `--link`.':
        '`app preview --web --snapshot <id>` にこのオプションを追加すると、非公開リンクが表示されます。受信者には `snapshots:read` 権限を持つ自分のプロジェクトキーが必要です。ブラウザーはオフライン用のウェブビルドをサンドボックスで表示します。ローカルシミュレーターを使う場合は `--link` を省略してください。',
    'Use `crossbind app preview --web` or `crossbind app dev --web` to simulate native controls in a browser without signing in. It uses the web build on 127.0.0.1 and excludes `--cloud` and `--remove`. Check appearance and system features with `app dev`.':
        '`crossbind app preview --web` または `crossbind app dev --web` を使うと、サインインせずにブラウザーでネイティブコントロールをシミュレートできます。ウェブビルドを 127.0.0.1 で配信します。`--cloud` や `--remove` は併用できません。外観とシステム機能は `app dev` で確認してください。',
    'With `app preview --web`, open a trusted build from `crossbind cloud previews`. You need `snapshots:read` access. The build must work offline with `index.html` at the root. The CLI serves it from memory on a fresh local port. Omit `--host` and `--port`.':
        '`app preview --web` で `crossbind cloud previews` の一覧から信頼できるビルドを開きます。`snapshots:read` 権限が必要です。ビルドはオフラインで動作し、ルートに `index.html` が必要です。CLI はメモリ上のビルドを新しいローカルポートで配信します。`--host` と `--port` は省略してください。',
    'For `--snapshot`, supply both IDs or set `CROSSBIND_WORKSPACE` and `CROSSBIND_PROJECT`.':
        '`--snapshot` には両方の ID を指定するか、`CROSSBIND_WORKSPACE` と `CROSSBIND_PROJECT` を設定してください。',
    'Upload the directory saved by `--stage-package` without rebuilding. Specify one store and platform.':
        '`--stage-package` で保存したディレクトリを再ビルドせずにアップロードします。ストアとプラットフォームを 1 つずつ指定します。',
    'Stop `release` if the latest tested build has a different number. Send Google Play listing changes separately with `store --send`.':
        '最後にテストしたビルドの番号が異なる場合、`release` は停止します。Google Play の掲載情報の変更は `store --send` で別途送信します。',
    'Use `store` to check this build in Google Play production or App Store review.':
        '`store` でこのビルドの Google Play 製品版トラックでの状態または App Store の審査状況を確認します。',
    'crossbind app': 'crossbind app',
    app: 'app',
    'Run an app during development or share a preview.': '開発中にアプリを実行するか、プレビューを共有します。',
    "Run an app during development or share a preview. Install [the app extension](/guide/apps/) and select `output: 'app'`. Linux, Windows and Android builds use Docker by default. Build a distributable app with [crossbind build](/reference/cli/build/).":
        "開発中にアプリを実行するか、プレビューを共有します。[アプリの拡張機能](/guide/apps/)をインストールし、`output: 'app'` を選択します。Linux、Windows、Android のビルドはデフォルトで Docker を使います。配布用のアプリは [crossbind build](/reference/cli/build/) でビルドします。",
    Commands: 'コマンド',
    'Serve the page, open the app and watch for changes. A failed rebuild keeps the last working version open.':
        'ページを配信し、アプリを開き、変更を監視します。再ビルドが失敗しても、最後に動作したバージョンを開いたままにします。',
    'Build the project that `crossbind build -p ios` or `-p android` wrote and open the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page console appears in the terminal, and the command ends when the app ends.':
        '`crossbind build -p ios` または `-p android` が書き出したプロジェクトをビルドし、アプリを iOS シミュレーター、iPhone や iPad（`-a device` を指定）、または接続した Android デバイスで、開発サーバーなしにアプリ自身のページで開きます。ページのコンソールはターミナルに表示され、アプリが終了するとコマンドも終了します。',
    'Run `crossbind app preview` to open a preview in the crossbind app. Use `--cloud` for a cloud preview.':
        '`crossbind app preview` を実行すると、crossbind アプリでプレビューが開きます。クラウドのプレビューには `--cloud` を使います。',
    'List the key types. Use `crossbind key create <name>` to generate a key.':
        '鍵の種類を一覧表示します。鍵を生成するには `crossbind key create <name>` を使います。',
    'Build, package and send files to the selected stores. List store names separated by commas. A store receives each group of files in one call with a single version.':
        'ファイルをビルドしてパッケージ化し、選択したストアに送ります。ストア名はコンマで区切って挙げます。ストアは、ファイルの各グループを 1 つのバージョンで 1 回の呼び出しで受け取ります。',
    'Release the pending version in the selected stores. A store must provide a release action. `crossbind release app-store` sends the newest TestFlight build to App Review. `crossbind release microsoft-store` sends the submission to certification.':
        '選択したストアで保留中のバージョンをリリースします。ストアがリリースのアクションを提供している必要があります。`crossbind release app-store` は最新の TestFlight ビルドを App Review に提出します。`crossbind release microsoft-store` は申請を認定に提出します。',
    "Build and sign an update of the app's page for one platform. Installed apps get it from the `pageUrl` of `updater()`.":
        'アプリのページのアップデートを 1 つのプラットフォーム向けにビルドし、署名します。インストール済みのアプリは `updater()` の `pageUrl` から取得します。',
    'Upload the updates that `updater build` made to the bucket that `uploadTo` of `updater()` names.':
        '`updater build` が作成したアップデートを、`updater()` の `uploadTo` が指すバケットにアップロードします。',
    'Prepare a store page. Use `--send` to submit it.': 'ストアのページを準備します。提出するには `--send` を使います。',
    Options: 'オプション',
    'Choose platforms, separated by commas. `host` selects this machine.': 'プラットフォームをコンマ区切りで選択します。`host` はこのマシンを選択します。',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        '出力を 1 つ以上選択します。別の出力が同じ形式を作る場合は、`-o app` でアプリを選択します。',
    'Choose architectures, such as `arm64` or `x64`.': 'アーキテクチャを選択します（例：`arm64`、`x64`）。',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        '出力が両方に対応している場合、シングルスレッドのコードには `st` を、マルチスレッドのコードには `mt` を選択します。',
    'Choose a connected iPhone or iPad by name when several are connected. Use `-a device` for a physical iOS device.':
        '複数接続されている場合に、接続中の iPhone か iPad を名前で選択します。実機の iOS デバイスには `-a device` を使います。',
    'Choose the host for the development or preview server.': '開発サーバーまたはプレビューサーバーのホストを選択します。',
    'Choose its port.': 'そのポートを選択します。',
    'Remove a preview.': 'プレビューを削除します。',
    'Use crossbind cloud for a preview.': 'プレビューに crossbind cloud を使います。',
    'Select the Google Play track on upload, for example `internal`.':
        'アップロード時の Google Play のトラックを選択します（例：`internal`）。',
    'Select the testing channel on upload: `edge`, `beta` or `candidate` in the Snap Store, `alpha`, `beta`, `rc` or one of your own in the Meta Horizon Store.':
        'アップロード時のテスト用チャンネルを選択します：Snap Store では `edge`、`beta`、`candidate`、Meta Horizon Store では `alpha`、`beta`、`rc`、または独自のチャンネル。',
    'Limit the release where the store supports a staged rollout. For example, `--rollout 10%` requests ten percent.':
        'ストアが段階的公開に対応している場合に、リリースを制限します。たとえば `--rollout 10%` は 10% を要求します。',
    'Send the store page.': 'ストアのページを提出します。',
    'Open an app that `app open` built earlier instead of building it again.':
        '`app open` が以前にビルドしたアプリを、ビルドし直さずに開きます。',
    'Require this app id. If the app has another, nothing is installed or removed.':
        'このアプリ ID を必須にします。アプリの ID が異なる場合は、何もインストールも削除もしません。',
    'Remove the app and its data before installing it.':
        'インストールする前に、アプリをそのデータごと削除します。',
    "Write the app's id, the device and the app's path to this file once the app is open.":
        'アプリが開いたら、アプリの ID、デバイス、アプリのパスをこのファイルに書き出します。',
    'Page tool': 'ページのツール',
    "crossbind chooses the page tool from the config files in the project root. If it finds more than one, set `page` to the tool name, for example `page: 'webpack'`. To select Rspack or Rolldown, include its config file.":
        "crossbind は、プロジェクトのルートにある設定ファイルからページのツールを選びます。複数見つかった場合は、`page` にツール名を設定します（例：`page: 'webpack'`）。Rspack か Rolldown を選ぶには、その設定ファイルを含めます。",
    Tool: 'ツール',
    Rolldown: 'Rolldown',
    "For a custom script, set `page` to the command and its arguments, for example `page: ['node', 'build.mjs']` for esbuild or `page: ['bun', 'build.ts']` for Bun. For scripts, Rollup and Rolldown, crossbind serves the page itself and reruns the command on edits.":
        "独自のスクリプトでは、`page` にコマンドとその引数を設定します。たとえば esbuild なら `page: ['node', 'build.mjs']`、Bun なら `page: ['bun', 'build.ts']` です。スクリプト、Rollup、Rolldown では、crossbind 自身がページを配信し、編集のたびにコマンドを再実行します。",
    "Pass page arguments after `--`. If the page and app folders overlap, set `outDir: 'release'` in crossbind.config.js and keep the page in `dist`.":
        "ページの引数は `--` の後に渡します。ページとアプリのフォルダーが重なる場合は、crossbind.config.js で `outDir: 'release'` を設定し、ページは `dist` に置きます。",
};
