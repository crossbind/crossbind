// The guide's "Google Play" page (src/guide/pages/google-play.js) in Japanese, keyed by its English.
export default {
    'Google Play': 'Google Play',
    'Release an Android app on a Google Play track with one command, signed in with your Google account or a service account, with its listing kept in files.':
        '1 つのコマンドで Android アプリを Google Play のトラックにリリースします。Google アカウントかサービスアカウントでサインインし、掲載情報はファイルで管理します。',
    "`crossbind upload google-play` (or `crossbind upload -p android`) builds the Android app and puts it out to the testers of a Google Play testing track, the internal one unless you name another, with the release's notes; `crossbind release google-play` then puts it out on production. It signs in with your Google account on your machine, or with a service account in CI.":
        '`crossbind upload google-play`（または `crossbind upload -p android`）は、Android アプリをビルドし、リリースノートとともに Google Play のテストトラック（指定しなければ内部テスト）のテスターに配布します。続いて `crossbind release google-play` が製品版に公開します。手元のマシンでは Google アカウントで、CI ではサービスアカウントでサインインします。',
    'What it needs': '必要なもの',
    'Before the build, which takes minutes, the upload checks that it has:': '数分かかるビルドの前に、アップロードは次のものがあることを確認します：',
    "the store's extension, which `crossbind add @crossbind/extension-google-play` installs and lists;":
        'ストアの拡張機能。`crossbind add @crossbind/extension-google-play` がインストールして登録します。',
    '`app({ id })`, the package name, which Play keeps for good;': '`app({ id })`：パッケージ名。Play はこれを永久に保持します。',
    'an [upload key](#upload-key);': '[アップロード鍵](#upload-key)。',
    'credentials Play takes uploads with, from a [sign-in](#sign-in);':
        '[サインイン](#sign-in)によって得る、Play がアップロードを受け付ける認証情報。',
    'and the highest versionCode Play has seen.': 'Play がこれまでに受け取った最大の versionCode。',
    "The build's versionCode is one above that, or the version's own when higher, so one `package.json` version can upload as often as needed; `CROSSBIND_APP_BUILD_NUMBER` overrides both. The bundle carries the native debug symbols of its libraries, so a crash in Play Console shows function names, except in Hermes and fbjni, which ship stripped.":
        'ビルドの versionCode はそれより 1 大きい値か、それより大きければバージョン自身の値になるので、`package.json` の 1 つのバージョンで何度でもアップロードできます。`CROSSBIND_APP_BUILD_NUMBER` はどちらよりも優先されます。バンドルにはライブラリのネイティブのデバッグシンボルが含まれるので、Play Console のクラッシュには関数名が表示されます。ただし、シンボルを除去してリリースされている Hermes と fbjni は例外です。',
    'The upload key': 'アップロード鍵',
    '`crossbind key create android` makes one, with no JDK needed: an RSA 2048 key valid for 10,000 days, in `~/.crossbind/keys/android-upload.p12`. Its password is 24 random characters, shown once, or one you type of 15 characters or more. The system keychain keeps the password, so builds sign without asking. Keep a separate copy for CI.':
        '`crossbind key create android` で、JDK なしで鍵を作れます：`~/.crossbind/keys/android-upload.p12` にある、10,000 日間有効な RSA 2048 の鍵です。パスワードは、一度だけ表示されるランダムな 24 文字か、自分で入力する 15 文字以上のものです。システムのキーチェーンがパスワードを保持するので、ビルドは尋ねずに署名します。CI 用には別にコピーを保管してください。',
    "Keep a copy of the keystore and its password somewhere safe, such as a password manager. Google Play keeps only the upload key's certificate: a lost key needs an upload key reset in Play Console, which takes effect 72 hours later. The app's own signing key stays with Google, so its users see no change.":
        'キーストアとそのパスワードのコピーを、パスワードマネージャーのような安全な場所に保管してください。Google Play が保持するのはアップロード鍵の証明書だけです。鍵をなくした場合は Play Console でアップロード鍵のリセットが必要で、それが有効になるのは 72 時間後です。アプリ自身の署名鍵は Google が保持するので、ユーザーには何の変化もありません。',
    "A key you already have, from Android Studio or `keytool`, works too: `crossbind key import android <keystore>` checks it and keeps it the same way. Or name it in the environment, which wins over the machine's, as in CI:":
        'Android Studio や `keytool` で作った既存の鍵も使えます：`crossbind key import android <keystore>` が鍵を確認し、同じように保持します。または CI のように環境変数で指定します。環境変数はマシンのものより優先されます：',
    'The keystore that holds the upload key, or its base64 text, as a CI secret holds it.':
        'アップロード鍵を持つキーストア、または CI のシークレットに保存するようなその base64 のテキスト。',
    "The key's alias in it.": 'その中での鍵のエイリアス。',
    "The keystore's password.": 'キーストアのパスワード。',
    "The key's password, when it is not the keystore's.": '鍵のパスワード（キーストアのものと異なる場合）。',
    'Signing in': 'サインイン',
    'Google Play takes uploads from your Google account or from a service account. With no service account set, an upload in a terminal signs you in to Google in your browser, and the system keychain keeps the sign-in for later uploads. The browser has to run on the same machine.':
        'Google Play は、Google アカウントかサービスアカウントからのアップロードを受け付けます。サービスアカウントを設定していなければ、ターミナルでのアップロードはブラウザーで Google へのサインインを求め、システムのキーチェーンがそのサインインを以降のアップロードのために保持します。ブラウザーは同じマシンで動いている必要があります。',
    'Your account\'s rights in Play Console apply: it needs "Release apps to testing tracks" for the app, as its owner has, and for the production track and the listing the rights in [step 3](#setup). To sign out, remove crossbind in your Google account, under Security › Your connections to third-party apps & services.':
        'Play Console でのアカウントの権限が適用されます。アプリに対して、所有者が持つような「Release apps to testing tracks」が必要で、製品版トラックと掲載情報には[手順 3](#setup) の権限が必要です。サインアウトするには、Google アカウントの「Security › Your connections to third-party apps & services」で crossbind を削除します。',
    'A service account is for CI, where no one signs in, and wins over the sign-in when set: in the environment, or in `~/.crossbind/config.json` under the same name without `CROSSBIND_` (`crossbind config set GOOGLE_PLAY_SERVICE_ACCOUNT …`). Set only one of these:':
        'サービスアカウントは、誰もサインインしない CI のためのもので、設定するとサインインより優先されます。環境変数、または `~/.crossbind/config.json` の、`CROSSBIND_` を除いた同じ名前（`crossbind config set GOOGLE_PLAY_SERVICE_ACCOUNT …`）で設定します。次のうち 1 つだけを設定してください：',
    "The service account's e-mail. Your own gcloud login gets an hour-long token for it at each upload, so no key of it exists anywhere.":
        'サービスアカウントのメールアドレス。アップロードのたびに、自分の gcloud のログインがそのアカウントの 1 時間有効なトークンを取得するので、アカウントの鍵はどこにも存在しません。',
    "The service account's JSON key, where there is no gcloud, as in CI: its file, or its text from the environment.":
        'サービスアカウントの JSON キー（CI のように gcloud がない場合）：そのファイル、または環境変数からのその本文。',
    'An access token of the service account with the androidpublisher scope, from the environment only, as CI makes one with no key ([From CI](#ci)). It lasts an hour.':
        'androidpublisher スコープを持つサービスアカウントのアクセストークン。CI が鍵なしで作るように、環境変数からのみ指定します（[CI から](#ci)）。有効期間は 1 時間です。',
    'Once for each app': 'アプリごとに一度',
    "In Play Console, create the app with `app({ id })` as its package name; Play's API cannot.":
        'Play Console で、`app({ id })` をパッケージ名としてアプリを作成します。Play の API ではできません。',
    'For a service account, enable the Google Play Android Developer API in a Google Cloud project and create the account there. For `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`, also enable the IAM Service Account Credentials API and give your gcloud account the Service Account Token Creator role on the service account: `gcloud iam service-accounts add-iam-policy-binding <e-mail> --member="user:$(gcloud config get-value account)" --role=roles/iam.serviceAccountTokenCreator`. For `CROSSBIND_GOOGLE_PLAY_KEY`, make a JSON key of it; an organization may refuse keys (`iam.disableServiceAccountKeyCreation`), so use the first way there, or a project with no organization.':
        'サービスアカウントの場合は、Google Cloud のプロジェクトで Google Play Android Developer API を有効にし、そこでアカウントを作成します。`CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT` の場合は、さらに IAM Service Account Credentials API を有効にし、自分の gcloud アカウントにサービスアカウントの Service Account Token Creator ロールを付与します：`gcloud iam service-accounts add-iam-policy-binding <e-mail> --member="user:$(gcloud config get-value account)" --role=roles/iam.serviceAccountTokenCreator`。`CROSSBIND_GOOGLE_PLAY_KEY` の場合は、その JSON キーを作成します。組織が鍵を禁止していることがあるので（`iam.disableServiceAccountKeyCreation`）、その場合は最初の方法か、組織のないプロジェクトを使ってください。',
    'For a service account, invite its e-mail in Play Console, under Users and permissions, with "Release apps to testing tracks" for the app; for releases also "Release to production, exclude devices, and use Play App Signing", and for the listing "Manage store presence".':
        'サービスアカウントの場合は、Play Console の「Users and permissions」でそのメールアドレスを招待し、アプリに対する「Release apps to testing tracks」を与えます。リリースにはさらに「Release to production, exclude devices, and use Play App Signing」、掲載情報には「Manage store presence」も必要です。',
    "Until an app's first release is out, Play takes only drafts, so the first upload leaves a draft. Roll it out once in Play Console, under Test and release; later uploads go out to their testers by themselves.":
        'アプリの最初のリリースが公開されるまで、Play は下書きしか受け付けないので、最初のアップロードは下書きを残します。Play Console の「Test and release」で一度ロールアウトしてください。以降のアップロードは自動でテスターに配布されます。',
    'In a terminal, the upload asks for whatever is missing (the package name, the upload key, the Google sign-in) and sets it up before the build. When a step needs Play Console, such as creating the app or inviting a service account, the upload opens Play Console and checks again when you press Enter. In CI it asks nothing and lists everything missing.':
        'ターミナルでは、アップロードは足りないもの（パッケージ名、アップロード鍵、Google のサインイン）を尋ね、ビルドの前にそれを用意します。アプリの作成やサービスアカウントの招待のように Play Console が必要な手順では、アップロードは Play Console を開き、Enter キーを押すともう一度確認します。CI では何も尋ねず、足りないものをすべて一覧表示します。',
    'Tracks and rollouts': 'トラックとロールアウト',
    'The testing track an upload puts the bundle on, out to its testers at once: `alpha`, `beta` or one of your own. `production` is refused, as a release puts out on production what the testers have had.':
        'アップロードがバンドルを置き、すぐにテスターに配布するテストトラック：`alpha`、`beta`、または独自のもの。`production` は拒否されます。リリースは、テスターに配布済みのものを製品版で公開するからです。',
    "`crossbind release google-play` puts on the production track the newest release the testing tracks have out to testers, with no build, with its name and release notes, after the [listing](#listing). `--rollout 10` (or `10%`) makes it a staged rollout, which gives it to that share of the users first; raise it later in Play Console, under Test and release. `100` releases to every user, as no `--rollout` does. Play stages only updates, so an app's first release reaches all of its users.":
        '`crossbind release google-play` は、[掲載情報](#listing)の後で、テストトラックにある最新のリリースを、その名前とリリースノートとともに、ビルドを行わずに製品版トラックで公開します。`--rollout 10`（または `10%`）は段階的公開にし、まずその割合のユーザーに配布します。後で Play Console の「Test and release」で割合を上げてください。`100` は、`--rollout` を付けない場合と同じく、すべてのユーザーにリリースします。Play が段階的に公開するのはアップデートだけなので、アプリの最初のリリースはすべてのユーザーに届きます。',
    'The listing': '掲載情報',
    "A project's `store/google-play` folder holds its Google Play listing: a folder per language, named as Play names it (`en-US`, `tr-TR`), with these files:":
        'プロジェクトの `store/google-play` フォルダーには Google Play の掲載情報があります。言語ごとに 1 つのフォルダー（Play の名前のとおり `en-US`、`tr-TR`）があり、次のファイルを持ちます：',
    "`crossbind store google-play --send` sends what differs from Play's listing, its texts and images, with no build. The listing is the app's, not the track's, so it goes alone or with a release, and an upload sends only the release's notes from `changelogs/`. What the folder leaves out stays as Play has it. A language Play has no listing in yet needs `title` and `shortDescription` in `listing.json` and a `full_description.txt` file.":
        '`crossbind store google-play --send` は、Play の掲載情報と異なるもの、つまりテキストと画像を、ビルドを行わずに送ります。掲載情報はトラックではなくアプリのものなので、単独で、またはリリースとともに送られ、アップロードが送るのは `changelogs/` のリリースノートだけです。フォルダーにないものは Play にあるとおりに残ります。Play にまだ掲載情報がない言語には、`listing.json` の `title` と `shortDescription`、そして `full_description.txt` ファイルが必要です。',
    "Before anything goes, `--send` stops at anything Play would refuse: an empty or too long text (an empty `video` string removes the video), two files of one image, a file Play takes none of, an icon other than 512 × 512, a feature graphic other than 1024 × 500, a screenshot whose long side is more than twice its short one (as a 20:9 phone's is), and transparency in any image but the icon.":
        '何かを送る前に、`--send` は Play が拒否するものがあれば止まります：空のテキストや長すぎるテキスト（`video` を空の文字列にすると動画を削除します）、1 つの画像に 2 つのファイル、Play が受け付けないファイル、512 × 512 以外のアイコン、1024 × 500 以外のフィーチャーグラフィック、長辺が短辺の 2 倍を超えるスクリーンショット（20:9 のスマートフォンのもの）、アイコン以外の画像の透明度。',
    'Set `contactEmail`, `contactWebsite` and `contactPhone` in `store/google-play/store.json`. The `--send` command sends them along with the Data safety declaration in `data_safety.csv`. The guide displays `privacyUrl` and `category` from the same JSON file for entry in Play Console.':
        '`store/google-play/store.json` に `contactEmail`、`contactWebsite`、`contactPhone` を設定します。`--send` コマンドは、それらを `data_safety.csv` の「Data safety」の申告とともに送ります。ガイドは、Play Console で入力するために、同じ JSON ファイルの `privacyUrl` と `category` を表示します。',
    'From CI': 'CI から',
    "CI asks nothing, so upload once on your own machine first: it writes the app's settings into `crossbind.config.js`, which you commit. CI then needs the upload key as a base64 secret (`base64 < <keystore>`), its alias and its password, and a service account invited in Play Console, through Workload Identity Federation with no key, or its JSON key:":
        'CI は何も尋ねないので、まず自分のマシンで一度アップロードしてください。アプリの設定が `crossbind.config.js` に書き込まれるので、それをコミットします。その後、CI には、base64 のシークレットにしたアップロード鍵（`base64 < <keystore>`）、そのエイリアスとパスワード、そして Play Console に招待したサービスアカウントが必要です。サービスアカウントは、鍵なしの Workload Identity Federation か、その JSON キーで使います：',
    "Workload Identity Federation lets the repository's jobs act as the service account, with no key anywhere; [google-github-actions/auth](https://github.com/google-github-actions/auth) shows how to set it up, with `roles/iam.workloadIdentityUser` on the service account for the pool. The pool's provider trusts the tokens GitHub gives every repository's jobs, so give it an attribute condition that admits only yours, such as `assertion.repository_id == '<id>'` with the id `gh api repos/<owner>/<repo> --jq .id` prints.":
        "Workload Identity Federation を使うと、リポジトリのジョブが、どこにも鍵を置かずにサービスアカウントとして動作できます。設定方法は [google-github-actions/auth](https://github.com/google-github-actions/auth) にあり、プールのためにサービスアカウントに `roles/iam.workloadIdentityUser` を付与します。プールのプロバイダーは、GitHub があらゆるリポジトリのジョブに与えるトークンを信頼するので、`gh api repos/<owner>/<repo> --jq .id` が表示する ID を使った `assertion.repository_id == '<id>'` のように、自分のリポジトリだけを受け入れる属性条件を付けてください。",
    "The token lasts an hour, so the upload's own job makes it, with the androidpublisher scope: the action's default, cloud-platform, does not cover Google Play. With a JSON key instead, pass its text from a secret in `CROSSBIND_GOOGLE_PLAY_KEY`. Keys go in as secret text, the upload key's as base64, so no step writes them to a file; where a tool takes a file, crossbind writes one only the job's user can read and removes it when the upload ends.":
        'トークンの有効期間は 1 時間なので、アップロード自身のジョブが androidpublisher スコープでそれを作ります。アクションの既定の cloud-platform は Google Play を対象にしていません。代わりに JSON キーを使う場合は、シークレットからその本文を `CROSSBIND_GOOGLE_PLAY_KEY` に渡します。鍵はシークレットのテキストとして（アップロード鍵は base64 で）渡されるので、ファイルに書き出す手順はありません。ツールがファイルを受け取る場合は、crossbind がジョブのユーザーだけが読めるファイルを書き出し、アップロードの終了時に削除します。',
    'The [google-play](/extensions/google-play/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        '[google-play](/extensions/google-play/) の拡張機能がこのパブリッシャーです。同じ名前の独自の拡張機能がこれを置き換えます（[拡張機能](/guide/using-extensions/#replace)）。完全なリファレンス：[ストア](/reference/app/stores/)。',
};
