// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Japanese, keyed by its English.
export default {
    'Use HTTPS for `CROSSBIND_REMOTE_URL`. HTTP is allowed only on `localhost`, `127.0.0.1` and `[::1]`.':
        '`CROSSBIND_REMOTE_URL` には HTTPS を使います。HTTP を使えるのは `localhost`、`127.0.0.1`、`[::1]` のみです。',
    'Remote builds': 'リモートビルド',
    'Run toolchain commands on crossbind cloud or on a server you operate.':
        'ツールチェーンのコマンドを crossbind cloud か、自分で運用するサーバーで実行します。',
    'Run toolchain commands on crossbind cloud or on a server you operate. Crossbind cloud includes 60 build minutes a month per account. Select a runner in the environment or in [machine settings](/reference/cli/config/).':
        'ツールチェーンのコマンドを crossbind cloud か、自分で運用するサーバーで実行します。crossbind cloud には、アカウントごとに月 60 分のビルド時間が含まれます。ランナーは環境変数か[マシンの設定](/reference/cli/config/)で選択します。',
    'Where compilation runs': 'コンパイルの実行場所',
    'Docker runs container steps by default. macOS and iOS steps that use Xcode still run on your Mac. A runner changes where a tool runs and leaves the project’s outputs in the usual folder.':
        'Docker はデフォルトでコンテナーのステップを実行します。Xcode を使う macOS と iOS のステップは、引き続きお使いの Mac で実行されます。ランナーはツールの実行場所を変えるだけで、プロジェクトの出力はいつものフォルダーに置かれます。',
    'Crossbind cloud': 'Crossbind cloud',
    'Use `CROSSBIND_CLOUD_TOKEN` for a cloud token in CI. Keep it in the job’s secret settings.':
        'CI でのクラウドトークンには `CROSSBIND_CLOUD_TOKEN` を使います。ジョブのシークレットの設定に保管してください。',
    'Your own server': '自分のサーバー',
    'Keep the token generated at startup. For a hosted service, [crossbind remote init](/reference/cli/runner/) writes deployment files. Set `CROSSBIND_REMOTE_URL` to the server address and `CROSSBIND_REMOTE_TOKEN` to its token. For several servers, supply comma-separated addresses and tokens in matching order. Give each server its own token.':
        '起動時に生成されたトークンを保管してください。ホスティングサービス向けには、[crossbind remote init](/reference/cli/runner/) がデプロイ用のファイルを書き出します。`CROSSBIND_REMOTE_URL` にサーバーのアドレスを、`CROSSBIND_REMOTE_TOKEN` にそのトークンを設定します。複数のサーバーには、アドレスとトークンを同じ順序でコンマ区切りで指定します。サーバーごとに別のトークンを与えてください。',
    'Reuse a local container': 'ローカルのコンテナーを再利用する',
    '[docker-exec](/reference/cli/docker/) reuses a container in the workspace. Deleting it also interrupts any other projects currently using it.':
        '[docker-exec](/reference/cli/docker/) はワークスペースのコンテナーを再利用します。削除すると、そのコンテナーを使っているほかのプロジェクトも中断されます。',
    'What travels': '送受信されるもの',
    'A remote build sends what its steps read: from the workspace, the source, header, build and output folders of the project and its dependencies, and the package that holds each file a command names; from outside the workspace, each package linked in, whole. JavaScript and TypeScript files, `node_modules`, `.git` and credential files such as `.env`, `.npmrc` and `.netrc` stay on the machine. Keep other private files out of those folders, and use a runner you trust.':
        'リモートビルドは、そのステップが読むものを送ります：ワークスペースからは、プロジェクトとその依存関係のソース、ヘッダー、ビルド、出力の各フォルダーと、コマンドが名前を挙げる各ファイルを含むパッケージ。ワークスペースの外からは、リンクした各パッケージの全体。JavaScript と TypeScript のファイル、`node_modules`、`.git`、そして `.env`、`.npmrc`、`.netrc` のような認証情報ファイルは、マシンに残ります。ほかの非公開ファイルはそれらのフォルダーの外に置き、信頼できるランナーを使ってください。',
    'See [runner limits](/reference/cli/runner/#limits) for image versions, concurrency and file transfers.':
        'イメージのバージョン、同時実行数、ファイル転送については[ランナーの制限](/reference/cli/runner/#limits)を参照してください。',
};
