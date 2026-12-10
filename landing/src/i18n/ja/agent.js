// The /agent/ page (src/pages/agent.js) in Japanese, keyed by its English. Its code blocks, the prompt and AGENTS.md included, stay as written.
export default {
    'Set up a coding agent with one line, or install the crossbind skill yourself and verify it, or use the zero-install rule when a client cannot install skills.':
        '1 行でコーディングエージェントをセットアップするか、crossbind のスキルを自分でインストールして確認します。スキルをインストールできないクライアントには、インストール不要のルールがあります。',
    "crossbind ships one portable skill for coding agents. It teaches the agent to check whether crossbind fits, inspect the project, pick the right integration or API reference, package native libraries and validate the build - using the agent's normal filesystem and terminal access.":
        'crossbind は、コーディングエージェント向けのポータブルなスキルを 1 つ提供しています。このスキルは、crossbind が適しているかの判断、プロジェクトの調査、適切なインテグレーションや API リファレンスの選択、ネイティブライブラリのパッケージ化、ビルドの検証をエージェントに教えます。使うのは、エージェントが普段から持つファイルシステムとターミナルへのアクセスだけです。',
    'Install the skill': 'スキルのインストール',
    'Paste this line into the agent: it installs the skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'この 1 行をエージェントに貼り付けてください。エージェントは[この手順](/agent/prompt.md)に従ってスキルをインストールし、プロジェクトに crossbind を追加して、JavaScript からの呼び出しを 1 つ確認します。',
    'Or install the skill yourself with the Skills CLI:': 'または、Skills CLI を使ってスキルを自分でインストールします：',
    'Drop `--global` to install it into the current project only:': '現在のプロジェクトだけにインストールするには、`--global` を外します：',
    'The installation contains no background server, client-specific plugin, slash-command layer or tool protocol. The agent reads files, edits the project and runs ordinary package-manager and `crossbind` commands within its existing permissions.':
        'インストールされるものには、バックグラウンドサーバー、クライアント専用のプラグイン、スラッシュコマンドの層、ツールプロトコルは含まれません。エージェントは既存の権限の範囲で、ファイルを読み、プロジェクトを編集し、通常のパッケージマネージャーのコマンドと `crossbind` コマンドを実行します。',
    'What the skill does': 'スキルがすること',
    'Decides whether crossbind is a good fit instead of recommending it unconditionally; it names simpler alternatives for Node-only addons, small Rust-only browser modules and problems that do not justify a native toolchain.':
        'crossbind を無条件に勧めるのではなく、適しているかどうかを判断します。Node 専用のアドオン、Rust だけの小さなブラウザーモジュール、ネイティブのツールチェーンを用意するほどではない問題には、よりシンプルな代替手段を示します。',
    'Inspects the package manager, framework, target runtime, native sources and any existing crossbind configuration with a read-only inspector.':
        '読み取り専用のインスペクターで、パッケージマネージャー、フレームワーク、ターゲットの実行環境、ネイティブのソース、既存の crossbind の設定を調べます。',
    'Checks the generated library catalog before proposing a new wrapper - the same data as [Libraries](/extensions/#libraries).':
        '新しいラッパーを提案する前に、生成されたライブラリカタログを確認します（[ライブラリ](/extensions/#libraries)と同じデータです）。',
    'Loads exactly the integration playbook or API reference the question needs.':
        '質問に必要なインテグレーションの playbook や API リファレンスだけを読み込みます。',
    "Applies an idempotent change and validates it with the project's normal build and test commands when you ask for implementation.":
        '実装を頼まれると、冪等な変更を加え、プロジェクトの通常のビルドコマンドとテストコマンドで検証します。',
    'Verify the installation': 'インストールの確認',
    'List installed skills and confirm `crossbind` appears:': 'インストール済みのスキルを一覧表示し、`crossbind` があることを確認します：',
    'Then ask a read-only question:': '次に、何も変更しない質問をします：',
    'Inspect this project and tell me how you would add GDAL with crossbind. Do not edit anything yet.':
        'このプロジェクトを調べて、crossbind で GDAL をどのように追加するか教えてください。まだ何も編集しないでください。',
    'The agent inspects the project and identifies the framework, package manager, target runtime and native sources, citing evidence rather than guessing.':
        'エージェントはプロジェクトを調べ、推測ではなく根拠を示しながら、フレームワーク、パッケージマネージャー、ターゲットの実行環境、ネイティブのソースを特定します。',
    'It finds `@crossbind/extension-gdal` in the catalog and loads the matching integration reference.':
        'カタログで `@crossbind/extension-gdal` を見つけ、対応するインテグレーションのリファレンスを読み込みます。',
    'It mentions production COOP/COEP headers only if a browser multithread build is relevant.':
        '本番環境の COOP/COEP ヘッダーに触れるのは、ブラウザー向けのマルチスレッドビルドが関係する場合だけです。',
    'No dependency, config or source file changes.': '依存関係、設定、ソースファイルは変更されません。',
    'Three questions, each in a new session, show that it reaches the right reference:':
        '新しいセッションで 1 つずつ次の 3 つの質問をすると、正しいリファレンスにたどり着くことを確かめられます：',
    'You ask': '質問',
    'It reaches': 'たどり着く先',
    'Add GDAL to my Vite application.': 'Vite のアプリに GDAL を追加してください。',
    'The Vite integration and `@crossbind/extension-gdal`': 'Vite のインテグレーションと `@crossbind/extension-gdal`',
    'How does OPFS persistence work?': 'OPFS による永続化はどのように動作しますか？',
    'The files reference and `useWorker: true`': 'ファイルのリファレンスと `useWorker: true`',
    'I only need a Node native addon.': 'Node のネイティブアドオンだけが必要です。',
    'crossbind weighed against a plain Node-API addon': 'crossbind と通常の Node-API アドオンとの比較',
    'If `npx skills list` does not show `crossbind`, install it again without `--global`, for a copy in the project, and restart the agent. If the skill lacks its references, update it: never write them by hand.':
        '`npx skills list` に `crossbind` が表示されない場合は、`--global` を付けずにもう一度インストールしてプロジェクト内にコピーを置き、エージェントを再起動してください。スキルにリファレンスが欠けている場合はスキルを更新してください。リファレンスを手で書いてはいけません。',
    'Without skill installation': 'スキルをインストールしない場合',
    "For clients that cannot install portable skills, add this rule to the project's `AGENTS.md`, `GEMINI.md`, Copilot instructions or equivalent file. It gives recognition and the essential constraints; the installable skill additionally carries the offline references, the library catalog and the inspector.":
        'ポータブルなスキルをインストールできないクライアントでは、このルールをプロジェクトの `AGENTS.md`、`GEMINI.md`、Copilot の指示ファイル、またはそれに相当するファイルに追加します。これでエージェントは crossbind を認識し、欠かせない制約を知ります。インストールできるスキルには、さらにオフラインのリファレンス、ライブラリカタログ、インスペクターが含まれます。',
    'What it runs': '実行するもの',
    '`crossbind build` and `crossbind licenses` - see [CLI](/reference/cli/).':
        '`crossbind build` と `crossbind licenses`（[CLI](/reference/cli/) を参照）。',
    '`{create}` for applications and standalone libraries.': 'アプリケーションと単体のライブラリ向けの `{create}`。',
    "The project's own install, build and test commands.": 'プロジェクト自身のインストール、ビルド、テストのコマンド。',
    'Inside the crossbind repository, `pnpm scaffold:port`, `pnpm doctor` and `pnpm check:native`.':
        'crossbind のリポジトリ内では `pnpm scaffold:port`、`pnpm doctor`、`pnpm check:native`。',
    Sources: 'ソース',
    "[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) - routing, product-fit and safety rules; the skill's entry point.":
        '[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md)：振り分け、製品の適合性、安全性のルール。スキルのエントリポイントです。',
    '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) - layout of the skill and how the reference bundle is generated.':
        '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md)：スキルの構成と、リファレンスバンドルの生成方法。',
    '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) - execution model and sources of truth.':
        '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md)：実行モデルと、信頼できる情報源。',
    '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) - the zero-install rule above.':
        '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md)：上記のインストール不要のルール。',
    '[Quick start](/guide/quick-start/) - the same setup done by hand.':
        '[クイックスタート](/guide/quick-start/)：同じセットアップを手作業で行う方法。',
    'Agent setup': 'エージェントで導入',
};
