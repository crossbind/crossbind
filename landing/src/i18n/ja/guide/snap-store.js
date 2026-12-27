// The guide's "Snap Store" page (src/guide/pages/snap-store.js) in Japanese, keyed by its English.
export default {
    'Snap Store': 'Snap Store',
    'Release a Linux app in the Snap Store with one command, to its testers first and then to everyone, with its page kept in files.':
        '1 つのコマンドで Linux アプリを Snap Store にリリースします。まずテスターに、その後すべての人に公開し、ページはファイルで管理します。',
    "`crossbind upload snap-store -p linux` builds the Linux app's snaps, x64 and arm64, and puts them out to the testers of a Snap Store channel, `edge` unless you name another; `crossbind release snap-store -p linux` then puts them out to everyone.":
        '`crossbind upload snap-store -p linux` は、Linux アプリの snap を x64 と arm64 向けにビルドし、Snap Store のチャンネルのテスターに公開します。別のチャンネルを指定しない限り、チャンネルは `edge` です。その後、`crossbind release snap-store -p linux` がすべての人に公開します。',
    'What it needs': '必要なもの',
    'Both extensions: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` installs and lists them.':
        '両方の拡張機能。`crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` がインストールして登録します。',
    "The snap's name, registered to your account on [the Store's page](https://dashboard.snapcraft.io/register-snap/). It is the `name` in `crossbind.config.js`, in lower case with a hyphen for each underscore and dot.":
        '[Store のページ](https://dashboard.snapcraft.io/register-snap/)で自分のアカウントに登録した snap の名前。`crossbind.config.js` の `name` を小文字にし、アンダースコアとドットをそれぞれハイフンに置き換えたものです。',
    'A [sign-in](#sign-in) to that account.': 'そのアカウントへの[サインイン](#sign-in)。',
    'The upload checks all of it before the build, and `crossbind store snap-store` lists it at any time, with what each channel has now.':
        'アップロードはビルドの前にこれらをすべて確認します。`crossbind store snap-store` を使えば、各チャンネルの現在の内容とともに、いつでも一覧表示できます。',
    'Signing in': 'サインイン',
    "The Snap Store takes uploads from an Ubuntu One account. The first upload in a terminal signs you in to it in your browser, on Ubuntu One's own page, so crossbind never sees your password. The browser has to run on the same machine. The system keychain keeps the sign-in, which lasts a year; `crossbind config delete SNAP_STORE_CREDENTIALS` removes it.":
        'Snap Store は、Ubuntu One アカウントからのアップロードを受け付けます。ターミナルでの最初のアップロードは、ブラウザーで Ubuntu One 自身のページを開いてサインインを求めるため、crossbind がパスワードを目にすることはありません。ブラウザーは同じマシンで動いている必要があります。サインインは 1 年間有効で、システムのキーチェーンが保持します。`crossbind config delete SNAP_STORE_CREDENTIALS` で削除できます。',
    'Channels and rollouts': 'チャンネルと段階的な公開',
    'The testing channel an upload puts the snaps on: `edge`, `beta` or `candidate`. A prerelease version, such as `1.2.3-beta.1`, goes to `edge` and `beta` alone.':
        'アップロードが snap を置くテスト用チャンネル：`edge`、`beta`、`candidate`。`1.2.3-beta.1` のようなプレリリースは、`edge` と `beta` にだけ公開できます。',
    'Testers get the app with `sudo snap install <name> --edge`. The Store checks each snap, and a person may look at the first one and at one with a new permission: the upload says so, and the snap goes out to its channel once it is let through.':
        'テスターは `sudo snap install <name> --edge` でアプリを入手します。Store はすべての snap を検査し、最初の snap や新しい権限を使う snap は人が確認することもあります。その場合はアップロードがそれを知らせ、承認されると snap がチャンネルに公開されます。',
    '`crossbind release snap-store` puts the newest snaps the testing channels have on `stable`, with no build, after the [page](#page). `--rollout 10` gives them to that percent of the devices first, and a release with a higher `--rollout`, or none, raises it.':
        '`crossbind release snap-store` は、まず[ページ](#page)を送り、次にテスト用チャンネルにある最新の snap を、ビルドを行わずに `stable` に置きます。`--rollout 10` を付けると、まずその割合（%）のデバイスに配信します。より大きい `--rollout` を付けるか、付けずにリリースすると、割合が上がります。',
    "The app's page": 'アプリのページ',
    "The first snap brings its title, summary and description to the page. A release or `crossbind store snap-store --send` adds the app's icon where the page has none. `store/snap-store` holds the rest, in one language, as the Snap Store shows a page in one:":
        '最初の snap は、タイトル、概要、説明をページに反映します。ページにアイコンがなければ、リリースまたは `crossbind store snap-store --send` がアプリのアイコンを追加します。残りは `store/snap-store` に置きます。Snap Store はページを 1 つの言語で表示するので、言語は 1 つです：',
    '`crossbind store snap-store --send` sends what differs from the page the Store has, and a release sends it too. What the folder leaves out stays as the Store has it. Images are PNG or JPEG, and one the Store would refuse stops the command before anything goes.':
        '`crossbind store snap-store --send` は、Store にあるページと異なるものを送ります。リリースでも送られます。フォルダーにないものは Store にあるとおりに残ります。画像は PNG か JPEG です。Store が拒否する画像があると、何も送らずにコマンドが止まります。',
    Permissions: '権限',
    "The user turns on the camera and the microphone of a snap, as [`snap()`](/extensions/snap/#permissions) says. The Store's reviewers can turn one on from the start for an app that needs it: ask in [the Store's forum](https://forum.snapcraft.io/c/store-requests/19).":
        '[`snap()`](/extensions/snap/#permissions) で説明しているように、snap のカメラとマイクはユーザーがオンにします。必要とするアプリについては、Store の審査担当者が最初からオンにできます。[Store のフォーラム](https://forum.snapcraft.io/c/store-requests/19)で依頼してください。',
    'From CI': 'CI から',
    "CI asks nothing, so it takes the sign-in from `CROSSBIND_SNAP_STORE_CREDENTIALS`, a secret that holds what this command of Canonical's snapcraft prints:":
        'CI は何も尋ねないので、サインインを `CROSSBIND_SNAP_STORE_CREDENTIALS` から受け取ります。これは、Canonical の snapcraft の次のコマンドが出力する内容を入れたシークレットです：',
    "The snaps build in crossbind's linux image, so any Linux runner with Docker uploads them. A release builds nothing and runs anywhere.":
        'snap は crossbind の linux イメージの中でビルドされるので、Docker のある Linux ランナーならどれでもアップロードできます。リリースは何もビルドせず、どこでも実行できます。',
    'The [snap-store](/extensions/snap-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        '[snap-store](/extensions/snap-store/) の拡張機能がこのパブリッシャーです。同じ名前の独自の拡張機能がこれを置き換えます（[拡張機能](/guide/using-extensions/#replace)）。完全なリファレンス：[ストア](/reference/app/stores/)。',
};
