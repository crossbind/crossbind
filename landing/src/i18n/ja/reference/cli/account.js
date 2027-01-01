// The reference's "login, logout, usage and account" page (src/reference/pages/cli/account.js) in Japanese, keyed by its English.
export default {
    'login, logout, usage and account': 'login、logout、usage、account',
    account: 'account',
    'The commands of your crossbind cloud account.': 'crossbind cloud のアカウントのコマンド。',
    'Sign in to crossbind cloud, see what you used, sign out, and delete the account.':
        'crossbind cloud へのサインイン、使用量の確認、サインアウト、アカウントの削除。',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'crossbind cloud にサインインします：表示されたコードを、Apple、Google、GitHub のいずれかでサインインした crossbind.dev/device で入力し、ページに表示される番号をターミナルで入力するので、ターミナルが必要です。トークンは `~/.crossbind/credentials.json` に保存されます。',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'このマシンのトークンを削除し、無効にします。`--all` は、アカウントにサインインしているすべてのマシンのトークンを無効にします。',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        '今月のイメージごとのクラウドビルドの利用時間と残り、そして今日のプレイグラウンドのコンパイルの残り回数。',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'アカウントを削除し、すべてのマシンをサインアウトします。`--yes` がなければ何も削除しません。',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'これらは `CLOUD_URL` と通信します：`~/.crossbind/config.json` や `CROSSBIND_CLOUD_URL` が別のものを指定しない限り `https://api.crossbind.dev` です。上限と、クラウドが保存するもの：[リモートビルド](/guide/remote-builds/#cloud)。',
    "List workspaces, view usage and list or create projects.":
        "ワークスペースと使用量を確認し、プロジェクトを一覧表示または作成します。",
    "Build a Playground JSON file, list builds and read logs or results. Reuse the same key for retries.":
        "Playground の JSON をビルドし、一覧とログや結果を確認します。再試行には同じキーを使います。",
    "List shared previews or upload a web build for project members.":
        "共有プレビューの一覧を表示するか、プロジェクトのメンバー向けにウェブビルドをアップロードします。",
    "Select the workspace and project. For CI, set `CROSSBIND_API_KEY` or grant a GitHub Actions workflow `id-token: write` and set `CROSSBIND_OIDC_GRANT`.":
        "ワークスペースとプロジェクトを選びます。CI では `CROSSBIND_API_KEY` を設定するか、GitHub Actions に `id-token: write` を許可して `CROSSBIND_OIDC_GRANT` を設定します。",
    'Limits of an upload': 'アップロードの制限',
    'At most 50 MB and 500 files, with `index.html` at the root.': '最大 50 MB、500 ファイルで、ルートに `index.html` が必要です。',
    'Each upload stays for 30 days. Your next upload to the same project replaces it.':
        'アップロードは 30 日間保存されます。同じプロジェクトに次のアップロードをすると置き換わります。',
    'An account keeps ten uploads at a time, those of `crossbind app preview --cloud` included.':
        '1 つのアカウントで同時に保存できるアップロードは 10 件で、`crossbind app preview --cloud` によるものも含みます。',
    'Every member of the workspace can open them. A viewer cannot upload.':
        'ワークスペースのメンバーなら誰でも開けます。閲覧のみのメンバー（viewer）はアップロードできません。',
};
