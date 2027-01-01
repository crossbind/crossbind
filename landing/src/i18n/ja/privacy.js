// The /privacy/ page (src/pages/privacy.js) in Japanese, keyed by its English. The English text is the binding one.
export default {
    Privacy: 'プライバシー',
    'What crossbind.dev, the playground and crossbind cloud keep about you, for how long, how to delete it, and where a Google sign-in for publishing stays.':
        'crossbind.dev、プレイグラウンド、crossbind cloud が保存する利用者の情報、その保存期間と削除方法、そして公開用の Google サインインの保存場所。',
    "crossbind.dev has no analytics and sets no tracking cookies. The playground and crossbind cloud keep what they need to run and to stop abuse: your email address, your GitHub id and name, or Apple's or Google's id for you, once you sign in, how much you used, the apps you make with an assistant, and a project's web build that you upload as a snapshot. No GitHub or Google token, nothing to pay with. Apple's token is kept encrypted, only to end your Sign in with Apple. The CLI's Google sign-in for publishing to Google Play stays on your machine; an upload from a chat uses its own once, and crossbind cloud does not keep it. Last changed 29 December 2026.":
        'crossbind.dev はアクセス解析を使わず、トラッキング Cookie も設定しません。プレイグラウンドと crossbind cloud が保存するのは、動作と不正利用の防止に必要なものだけです。サインイン後のメールアドレス、GitHub の ID と名前、または Apple か Google が発行する ID、利用量、アシスタントで作成したアプリ、そしてスナップショットとしてアップロードされたプロジェクトの Web ビルドです。GitHub と Google のトークン、支払い情報は保存しません。Apple のトークンは暗号化して保存し、Apple でのサインインを終了するためだけに使います。CLI が Google Play への公開に使う Google サインインは、利用者のマシンに保存されます。チャットからのアップロードは専用のサインインを一度だけ使い、crossbind cloud はそれを保存しません。最終更新日：2026年12月29日。',
    'This site': 'このサイト',
    'The pages are static files served by Cloudflare. Your browser keeps your theme and your edits to the samples in the playground and the tutorial in its local storage; none of it leaves your browser.':
        'ページは Cloudflare が配信する静的ファイルです。テーマの設定と、プレイグラウンドやチュートリアルでのサンプルの編集内容は、ブラウザーのローカルストレージに保存され、ブラウザーの外には送られません。',
    'The playground': 'プレイグラウンド',
    'An unedited sample runs a module built along with this site and sends nothing. Once its native files, packages or imports change, Run sends the project to the playground compiler: `main.js`, the files under `native/` and the names of its packages. It builds them in a sandbox without network access, reads `main.js` only for its imports, and deletes them afterwards. The result, the module with its build log, is cached under a hash of the project for up to a week, or ten minutes when the build failed, so the same code compiles once.':
        '編集していないサンプルは、このサイトと一緒にビルドされたモジュールを実行し、何も送信しません。ネイティブのファイル、パッケージ、インポートのいずれかが変わると、「実行」はプロジェクト（`main.js`、`native/` 以下のファイル、パッケージの名前）をプレイグラウンドのコンパイラーに送ります。コンパイラーはネットワークに接続できないサンドボックスでそれらをビルドし、`main.js` はインポートを調べるためだけに読み、終わったら削除します。結果（モジュールとそのビルドログ）は、プロジェクトのハッシュをキーとして最大 1 週間、ビルドが失敗した場合は 10 分間キャッシュされるので、同じコードのコンパイルは 1 回で済みます。',
    'Compiles count per network (your IP address, or the /64 an IPv6 address belongs to) or per account, for the day. Without an account, Cloudflare Turnstile checks your browser before a compile.':
        'コンパイル回数は、ネットワーク（IP アドレス、または IPv6 アドレスが属する /64）ごと、あるいはアカウントごとに 1 日単位で数えます。アカウントがない場合は、コンパイルの前に Cloudflare Turnstile がブラウザーを確認します。',
    "Signing in, with Apple, Google or GitHub, asks for your email address alone. It records that address, your GitHub id and name, and when GitHub made a GitHub account younger than 30 days, or Apple's or Google's id for you, and sets a cookie that keeps you signed in for 30 days or until you sign out.":
        'Apple、Google、GitHub でのサインインで求めるのは、メールアドレスだけです。記録するのは、そのメールアドレスと、GitHub の ID と名前（作成から 30 日未満の GitHub アカウントの場合はその作成日時も）、または Apple か Google が発行する ID です。また、30 日間、またはサインアウトするまでサインイン状態を保つ Cookie を設定します。',
    'An account with no GitHub account linked, one made by signing in with Apple, Google or an email code, compiles 20 a day of its own, with no browser check, and has no cloud build minutes for its first 30 days, or until it links a GitHub account at least 30 days old. An account that a GitHub account younger than 30 days made, or was linked to, has the same until that GitHub account is 30 days old.':
        'GitHub アカウントがリンクされていないアカウント（Apple、Google、またはメールのコードでサインインして作成したもの）は、ブラウザーの確認なしで独自に 1 日 20 回コンパイルでき、最初の 30 日間、または作成から 30 日以上経った GitHub アカウントをリンクするまでは、クラウドビルドの利用時間がありません。作成から 30 日未満の GitHub アカウントで作成された、またはそれがリンクされたアカウントも、その GitHub アカウントが作成から 30 日経つまでは同じ扱いです。',
    '`main.js` runs only in your browser, in a sandboxed frame.': '`main.js` はブラウザーの中の、サンドボックス化されたフレームでのみ実行されます。',
    'crossbind cloud': 'crossbind cloud',
    "`crossbind login` signs in as a device does, below: with a code you approve on crossbind cloud's device page, signed in there with Apple, Google or GitHub. crossbind cloud gives your machine a token of its own, which it keeps only as a hash and your machine keeps in `~/.crossbind/credentials.json`.":
        '`crossbind login` は、後述のデバイスと同じ方法でサインインします。crossbind cloud のデバイスページに Apple、Google、GitHub のいずれかでサインインし、そこでコードを承認します。crossbind cloud はマシンに専用のトークンを発行し、自身はそれをハッシュとしてのみ保存します。マシン側は `~/.crossbind/credentials.json` に保存します。',
    'A cloud build sends your native sources and build files to a runner of your own, a virtual machine that only your builds use. It reaches crates.io, ConanCenter and GitHub, and only to download. It is stopped and wiped a minute after your last step; the files a step produces come back to your machine.':
        'クラウドビルドは、ネイティブのソースとビルドファイルを専用のランナー（自分のビルドだけが使う仮想マシン）に送ります。ランナーが接続するのは crates.io、ConanCenter、GitHub だけで、それもダウンロードのためだけです。ランナーは最後のステップの 1 分後に停止され、消去されます。各ステップが生成したファイルは、手元のマシンに戻ります。',
    'crossbind cloud records how long your runners were up, per month and toolchain image, against your monthly minutes; `crossbind usage` shows it.':
        'crossbind cloud は、ランナーの稼働時間を月とツールチェーンイメージごとに記録し、月ごとの利用時間から差し引きます。`crossbind usage` で確認できます。',
    "While `crossbind app preview` runs, crossbind cloud keeps its session on your account's list, for your own devices: the project's name, an id made from its name and folder, the dev server's address on your network, and the key that pairs a device with it. Only the crossbind app signed in to your account reads them. Stopping the preview deletes its session; one that ends without stopping, as when its machine sleeps, leaves your devices' list within ten minutes, and is deleted within a day.":
        '`crossbind app preview` の実行中、crossbind cloud は、自分のデバイスから使えるように、そのセッションをアカウントのリストに保存します。保存するのは、プロジェクトの名前、名前とフォルダーから作った ID、ネットワーク上の開発サーバーのアドレス、デバイスとペアリングするための鍵です。これらを読むのは、そのアカウントにサインインした crossbind アプリだけです。プレビューを停止するとセッションは削除されます。マシンのスリープなどで停止せずに終わったセッションは、10 分以内にデバイスのリストから消え、1 日以内に削除されます。',
    "`crossbind app preview --cloud` uploads your project's web build to crossbind cloud as a snapshot, which the crossbind app signed in to your account opens from anywhere: its files, kept at Cloudflare (R2), with the project's name, an id made from its name and folder, and the key that pairs a device with it. Only the crossbind app signed in to your account reads them. A snapshot is kept for 30 days after its last upload; a new upload replaces it, and removing it, in the crossbind app or with `crossbind app preview --cloud --remove`, or deleting your account, deletes it at once. Its files are looked at only to answer a report of abuse.":
        '`crossbind app preview --cloud` は、プロジェクトの Web ビルドをスナップショットとして crossbind cloud にアップロードします。スナップショットは、そのアカウントにサインインした crossbind アプリからどこでも開けます。保存されるのは、Cloudflare（R2）に置かれるファイルと、プロジェクトの名前、名前とフォルダーから作った ID、デバイスとペアリングするための鍵です。これらを読むのは、そのアカウントにサインインした crossbind アプリだけです。スナップショットは最後のアップロードから 30 日間保存されます。新しくアップロードすると置き換わり、crossbind アプリか `crossbind app preview --cloud --remove` で削除するか、アカウントを削除すると、すぐに削除されます。ファイルの中身を見るのは、不正利用の報告に対応するときだけです。',
    "Each time it starts, the crossbind app asks crossbind's server at Cloudflare whether there is an update of its page. The question names the platform and the app's build, not you or your account; as with any request, Cloudflare sees your IP address.":
        'crossbind アプリは起動するたびに、ページのアップデートがあるかどうかを Cloudflare にある crossbind のサーバーに問い合わせます。問い合わせに含まれるのはプラットフォームとアプリのビルドで、あなたやアカウントの情報は含まれません。ほかのリクエストと同じく、Cloudflare には IP アドレスが見えます。',
    "An app that you make with an assistant connected to crossbind cloud, or on crossbind cloud's own pages, is kept there: the source of every version you save, its name, its store texts and a note of what changed, with who saved each version and when. It is kept until the app, or the account that owns its workspace, is deleted. The members of that workspace can read it, and so can an assistant you let read it.":
        'crossbind cloud に接続したアシスタント、または crossbind cloud のページで作成したアプリは、crossbind cloud に保存されます。保存されるのは、保存した各バージョンのソースコード、アプリの名前、ストア用のテキスト、変更内容のメモ、そして各バージョンを誰がいつ保存したかです。これらは、アプリ、またはそのワークスペースを所有するアカウントが削除されるまで保存されます。読めるのは、そのワークスペースのメンバーと、閲覧を許可したアシスタントです。',
    "A connected assistant reads or changes only what you allow. crossbind cloud keeps which assistant it is, what you allowed and its tokens, as hashes, until you disconnect it or the connection ends, 30 days after you made it. What the assistant reads from your apps, their source included, also reaches the company that runs it, under that company's own privacy policy.":
        '接続したアシスタントが読み取りや変更を行えるのは、許可した範囲だけです。crossbind cloud は、どのアシスタントか、何を許可したか、そしてハッシュにしたトークンを、接続を解除するか、接続から 30 日が過ぎて接続が終了するまで保存します。アシスタントがアプリから読み取った内容は、ソースコードも含めて、アシスタントを運営する会社にも渡り、その会社のプライバシーポリシーに従って扱われます。',
    'No link opens the app to someone who is signed out. A version you open in the crossbind app is kept as a snapshot is, for your account alone, and deleting the app deletes it too.':
        'サインインしていない人がリンクからアプリを開くことはできません。crossbind アプリで開いたバージョンは、スナップショットと同じように、そのアカウントだけのために保存され、アプリを削除すると一緒に削除されます。',
    "Your account's sign-ins": 'アカウントのサインイン方法',
    "Your account is crossbind's own. You sign in to it, on its page at [api.crossbind.dev/login](https://api.crossbind.dev/login), with an Apple ID, a Google account, a GitHub account or more than one of them: one of each can be linked to it, and one unlinked as long as another is left. A passkey you add, or a code sent to your email address, signs in too.":
        'アカウントは crossbind 独自のものです。[api.crossbind.dev/login](https://api.crossbind.dev/login) のページで、Apple ID、Google アカウント、GitHub アカウントのいずれか、またはその複数でサインインします。それぞれ 1 つずつリンクでき、もう一方が残っていれば、片方のリンクを解除できます。追加したパスキーや、メールアドレスに送られるコードでもサインインできます。',
    'A first sign-in with an Apple ID, a Google account or a GitHub account that crossbind does not know makes no account until you say so on that page. What the sign-in confirmed waits in your browser alone, for ten minutes.':
        'crossbind が知らない Apple ID、Google アカウント、GitHub アカウントで初めてサインインしても、そのページで作成を指示するまでアカウントは作られません。サインインで確認された情報は、ブラウザーの中だけで 10 分間保持されます。',
    "Sign in with Apple asks Apple for your email address, and for no name. Hide My Email gives crossbind an address of Apple's that forwards to yours. crossbind keeps Apple's id for you, which Apple makes for crossbind alone, and the token of your last sign-in, encrypted, only to end crossbind's access at Apple. To end it, unlink the Apple ID on your account's page or delete the account: crossbind then revokes the token, and Apple may email you about it.":
        'Apple でサインインでは、Apple にメールアドレスを求め、名前は求めません。「メールを非公開」を選ぶと、crossbind には、利用者のアドレスに転送する Apple のアドレスが渡されます。crossbind が保存するのは、Apple が crossbind 専用に発行する ID とそのアドレス、そして最後のサインインのトークンです。トークンは暗号化して保存し、Apple での crossbind のアクセスを終了するためだけに使います。連携をやめるには、アカウントのページで Apple ID のリンクを解除するか、アカウントを削除します。その時点で crossbind がトークンを失効させ、Apple からメールで通知が届くことがあります。',
    "Sign in with Google asks Google for your email address, and for no name. crossbind keeps Google's id for you and no Google token: the one a sign-in gives goes unused and expires within the hour. To end it, unlink the Google account on your account's page or delete the account; to also remove crossbind from your Google Account, remove it under Your connections to third-party apps & services, on its Security page.":
        'Google でサインインでは、Google にメールアドレスを求め、名前は求めません。crossbind が保存するのは、Google が発行する ID とメールアドレスで、Google のトークンは保存しません。サインインで受け取ったトークンは使わず、1 時間以内に失効します。連携をやめるには、アカウントのページで Google アカウントのリンクを解除するか、アカウントを削除します。Google アカウントからも crossbind を削除するには、その Google アカウントの「Security」ページにある「Your connections to third-party apps & services」で crossbind を削除します。',
    'A sign-in unlinked from an account that has used cloud build minutes this month stays with that account until the month ends, so that it cannot start a fresh month of minutes elsewhere: until then it signs in to nothing, and can be linked back. Unlinked from an account without them, it is deleted at once.':
        '今月クラウドビルドの利用時間を使ったアカウントからリンクを解除したサインイン方法は、月末までそのアカウントに残ります。別の場所で新しい月の利用時間を始められないようにするためです。それまでは、どのアカウントにもサインインできず、元のアカウントに再びリンクできます。利用時間を使っていないアカウントからリンクを解除した場合は、すぐに削除されます。',
    "A device that runs `crossbind login` signs in with a code. You enter the code on [api.crossbind.dev/device](https://api.crossbind.dev/device), signed in there, and approve it. The page shows what asked (the CLI and its version) and the country it asked from, as Cloudflare reads it from the device's address, and once you approve, a number that you type on the device. The code works for ten minutes, and what it recorded, what asked and its country among it, is deleted within a day.":
        '`crossbind login` を実行するデバイスはコードでサインインします。[api.crossbind.dev/device](https://api.crossbind.dev/device) にサインインした状態でコードを入力し、承認します。ページには、要求元（CLI とそのバージョン）と、Cloudflare がデバイスのアドレスから判定した要求元の国が表示され、承認すると、デバイスに入力する番号が表示されます。コードの有効期間は 10 分で、記録された内容（要求元とその国を含む）は 1 日以内に削除されます。',
    "The crossbind app signs in through your system's browser: you sign in on crossbind cloud's page there, or continue as the account that browser is signed in to, and the browser hands the app a code that the app trades for a token of its own. What the app asked waits in your browser alone, for half an hour; the code works once and for two minutes, is kept only as a hash, and is deleted within a day.":
        'crossbind アプリは、システムのブラウザーでサインインします。そのブラウザーで crossbind cloud のページにサインインするか、そのブラウザーがサインインしているアカウントで続行すると、ブラウザーがアプリにコードを渡し、アプリはそれを自身のトークンと交換します。アプリが要求した内容は、30 分間、ブラウザーの中だけで待機します。コードは 1 回だけ、2 分間有効で、ハッシュとしてのみ保存され、1 日以内に削除されます。',
    'On a TV, which has no browser to sign in with, the crossbind app shows a code and its QR code. You approve it on your phone, in the crossbind app or on the page above, which show what asked and its country in the same way. Of the network the TV asked from, crossbind keeps only a keyed hash, never the address, so that a phone on the same network needs no number. It is deleted with the code, within a day.':
        'サインインに使うブラウザーがないテレビでは、crossbind アプリがコードとその QR コードを表示します。スマートフォンの crossbind アプリまたは上記のページで承認します。どちらにも、要求元とその国が同じように表示されます。テレビが要求を送ったネットワークについて crossbind が保存するのは鍵付きハッシュだけで、アドレスは保存しません。これにより、同じネットワーク上のスマートフォンでは番号が不要になります。このハッシュはコードとともに 1 日以内に削除されます。',
    "Your account's page lists the devices signed in to it, each machine of `crossbind login` and each crossbind app, by what asked and when each signed in and was last used: Sign out ends one, and Sign out everywhere ends them all, every browser included.":
        'アカウントのページには、サインインしているデバイス（`crossbind login` を実行した各マシンと各 crossbind アプリ）が、要求元、サインインした日時、最後に使われた日時とともに一覧表示されます。「Sign out」で 1 つを、「Sign out everywhere」でブラウザーも含めてすべてを終了します。',
    'Publishing to the app stores': 'アプリストアでの公開',
    '`crossbind upload` and `crossbind release` send your app from your machine, or from your CI, straight to Google Play, App Store Connect, the Microsoft Store, the Meta Horizon Store, the Snap Store or GitHub Releases, with your own accounts. None of it passes through crossbind.dev or crossbind cloud, and crossbind runs no server for it.':
        '`crossbind upload` と `crossbind release` は、利用者自身のアカウントで、手元のマシンや CI からアプリを直接 Google Play、App Store Connect、Microsoft Store、Meta Horizon Store、Snap Store、GitHub Releases に送ります。crossbind.dev や crossbind cloud を経由するものは何もなく、crossbind はそのためのサーバーを運用していません。',
    "To publish to Google Play, the CLI can sign in with your Google account, in your browser, on Google's own page. It asks for one permission alone, to view and manage your Google Play Developer account (`androidpublisher`): not your email, your profile or anything else. Google sends your browser back to your own machine, and the CLI takes its tokens from Google directly.":
        'Google Play に公開するため、CLI はブラウザーで開く Google 自身のページから、Google アカウントでサインインできます。求める権限は、Google Play デベロッパーアカウントの表示と管理（`androidpublisher`）の 1 つだけで、メールアドレスやプロフィールなどは求めません。Google はブラウザーを手元のマシンに戻し、CLI は Google から直接トークンを受け取ります。',
    'Your machine keeps that sign-in in its own keychain: the macOS Keychain, a file only your Windows account can decrypt, or the Secret Service on Linux. An upload keeps the short-lived token it makes from it in memory alone.':
        'そのサインインは、マシン自身のキーチェーン（macOS のキーチェーン、自分の Windows アカウントだけが復号できるファイル、Linux の Secret Service）に保存されます。アップロード時にそこから作る短時間だけ有効なトークンは、メモリにのみ保持されます。',
    "The CLI uses the sign-in only for an upload you run: to read the version codes your app's tracks hold, upload the bundle and its native debug symbols, put the release on the track you name, and update your app's store listing from the files your project holds for it. It shares it with no one and uses it for nothing else.":
        'CLI がこのサインインを使うのは、利用者が実行するアップロードのときだけです。アプリの各トラックにあるバージョンコードの読み取り、バンドルとそのネイティブデバッグシンボルのアップロード、指定したトラックへのリリースの配置、プロジェクトにあるファイルからのストアの掲載情報の更新に使います。誰とも共有せず、ほかの目的には使いません。',
    'To end it, remove crossbind under Your connections to third-party apps & services, on the Security page of your Google Account, or run `crossbind config delete GOOGLE_PLAY_SIGN_IN` in a project that uses Google Play to remove the stored sign-in from this machine. Earlier versions used the keychain entries `crossbind google-play` and `crossbind google play`. Delete those entries too if you have them.':
        '連携をやめるには、Google アカウントの「Security」ページにある「Your connections to third-party apps & services」で crossbind を削除するか、Google Play を使うプロジェクトで `crossbind config delete GOOGLE_PLAY_SIGN_IN` を実行して、保存されたサインインをこのマシンから削除します。以前のバージョンは、キーチェーンのエントリ `crossbind google-play` と `crossbind google play` を使っていました。これらのエントリがある場合は、それも削除してください。',
    'To publish to App Store Connect, the CLI uses the account Xcode is signed in to, or an App Store Connect API key you give it, which stays on your machine.':
        'App Store Connect に公開する場合、CLI は Xcode がサインインしているアカウント、または指定された App Store Connect API キーを使います。キーは手元のマシンから出ません。',
    "To publish to the Microsoft Store, the CLI uses the Microsoft Entra ID application you give it. The application's key stays in your machine's keychain, and its tenant and client ids in crossbind's settings on your machine: `crossbind config delete MICROSOFT_STORE_CLIENT_SECRET` in a project that uses the Microsoft Store removes the key. With the key the CLI takes a short-lived token from Microsoft, which it keeps in memory alone.":
        'Microsoft Store に公開する場合、CLI は指定された Microsoft Entra ID アプリケーションを使います。アプリケーションのキーはマシンのキーチェーンに、テナント ID とクライアント ID はマシン上の crossbind の設定に保存されます。Microsoft Store を使うプロジェクトで `crossbind config delete MICROSOFT_STORE_CLIENT_SECRET` を実行すると、キーは削除されます。CLI はこのキーで Microsoft から短時間だけ有効なトークンを取得し、メモリ内にのみ保持します。',
    "To publish to the Meta Horizon Store, the CLI uses the token you make in Meta's dashboard, and keeps it in your machine's keychain: `crossbind config delete META_HORIZON_STORE_TOKEN` in a project that uses the Meta Horizon Store removes it. It gives the token to Meta's own upload program on its command line, where other users of your machine can see it while the program runs.":
        'Meta Horizon Store に公開する場合、CLI は Meta のダッシュボードで作成されたトークンを使い、マシンのキーチェーンに保存します。Meta Horizon Store を使うプロジェクトで `crossbind config delete META_HORIZON_STORE_TOKEN` を実行すると削除されます。CLI はトークンを Meta 自身のアップロード用プログラムにコマンドラインで渡すため、プログラムの実行中は同じマシンのほかのユーザーに見える可能性があります。',
    "To publish to the Snap Store, the CLI signs in with your Ubuntu One account, in your browser, on Ubuntu One's own page, and never sees your password. The sign-in it gets carries your account's name and e-mail address, lasts a year and stays in your machine's keychain, as Google's does: `crossbind config delete SNAP_STORE_CREDENTIALS` in a project that uses the Snap Store removes it.":
        'Snap Store に公開するとき、CLI はブラウザーで Ubuntu One 自身のページを開き、Ubuntu One アカウントでサインインします。パスワードを目にすることはありません。得られたサインインにはアカウントの名前とメールアドレスが含まれ、1 年間有効で、Google のものと同じくマシンのキーチェーンに保存されます。Snap Store を使うプロジェクトで `crossbind config delete SNAP_STORE_CREDENTIALS` を実行すると削除されます。',
    "To publish to GitHub Releases, the CLI uses the token you give it in `GH_TOKEN` or `GITHUB_TOKEN`, or the sign-in of the GitHub CLI, only for a release you publish: to find or make the release of your app's version, upload its files and put it out. It keeps no token of its own and passes none to your app's build.":
        'GitHub Releases に公開する場合、CLI は `GH_TOKEN` か `GITHUB_TOKEN` で渡されたトークン、または GitHub CLI のサインインを、利用者が公開するリリースのためだけに使います。アプリのバージョンのリリースを探すか作成し、ファイルをアップロードして公開します。独自のトークンは保存せず、アプリのビルドにも渡しません。',
    "You can also send an app that you made with an assistant connected to crossbind cloud to Google Play from the chat, through crossbind cloud. You sign in with your Google account on Google's own page, which asks for the same one permission. crossbind cloud uses the token it gets for that upload alone, to put the bundle on your app's internal testing track. It never stores the token and asks for no lasting access; the token expires within the hour.":
        'crossbind cloud に接続したアシスタントで作成したアプリは、チャットから crossbind cloud を通して Google Play に送ることもできます。Google 自身のページで Google アカウントにサインインし、求められる権限は同じ 1 つだけです。crossbind cloud は受け取ったトークンをそのアップロードにのみ使い、アプリの内部テストトラックにバンドルを配置します。トークンを保存することも、継続的なアクセスを求めることもなく、トークンは 1 時間以内に失効します。',
    "crossbind cloud makes such an app's upload key and signs with it. It keeps the key encrypted, to sign the next versions you send. You can download the key or remove it on the app's Publish page, and deleting the app or your account deletes it.":
        'crossbind cloud は、そのアプリのアップロード鍵を作成し、その鍵で署名します。以後に送るバージョンにも署名できるよう、鍵を暗号化して保存します。鍵はアプリの Publish ページでダウンロードまたは削除でき、アプリまたはアカウントを削除すると鍵も削除されます。',
    'How long it stays': '情報の保存期間',
    What: '対象',
    Kept: '保存期間',
    'Playground sources': 'プレイグラウンドのソース',
    'Until the compile ends': 'コンパイルが終わるまで',
    'Compile results and build logs': 'コンパイル結果とビルドログ',
    'Up to a week, under a hash of the sources': '最大 1 週間（ソースのハッシュをキーとして）',
    'Compile counts per network and per account': 'ネットワークごと、アカウントごとのコンパイル回数',
    'A day or two': '1～2 日',
    'Your GitHub id, name and sign-in times, and when GitHub made a GitHub account younger than 30 days':
        'GitHub の ID、名前、サインイン日時（作成から 30 日未満の GitHub アカウントの場合はその作成日時も）',
    'Until you delete your account': 'アカウントを削除するまで',
    "Apple's id for you": 'Apple が発行する ID',
    'Until you unlink it or delete your account': 'リンクを解除するか、アカウントを削除するまで',
    "Google's id for you": 'Google が発行する ID',
    'A sign-in unlinked from an account with build minutes this month': '今月ビルドの利用時間があるアカウントからリンクを解除したサインイン方法',
    'Until the month ends': '月末まで',
    'A first sign-in waiting for your answer': '返答を待っている初回のサインイン',
    'Ten minutes, in your browser alone': '10 分間、ブラウザーの中だけ',
    "Apple's token of your last sign-in, encrypted": '最後のサインインの Apple のトークン（暗号化）',
    "Google's tokens": 'Google のトークン',
    'None: each expires within the hour': '保存しません（1 時間以内に失効します）',
    "A device's sign-in code, with what asked and its country": 'デバイスのサインインコードと、要求元とその国',
    'It works ten minutes, and is deleted within a day': '有効期間は 10 分で、1 日以内に削除',
    'What the crossbind app asked, while you sign it in': 'サインイン中に crossbind アプリが要求した内容',
    'Half an hour, in your browser alone': '30 分間、ブラウザーの中だけ',
    "The crossbind app's sign-in code, as a hash": 'crossbind アプリのサインインコード（ハッシュとして）',
    'It works two minutes and once, and is deleted within a day': '有効期間は 2 分で 1 回だけ、1 日以内に削除',
    'Tokens of the CLI and the crossbind app, as hashes': 'CLI と crossbind アプリのトークン（ハッシュとして）',
    'Until you sign out, or 90 days unused': 'サインアウトするまで、または 90 日間使われなかったとき',
    "A preview's session: the project's name and id, the dev server's address, the key that pairs a device":
        'プレビューのセッション：プロジェクトの名前と ID、開発サーバーのアドレス、デバイスとペアリングするための鍵',
    'Until the preview stops; within ten minutes if it ends without stopping, and deleted within a day':
        'プレビューが停止するまで。停止せずに終わった場合は 10 分以内に一覧から消え、1 日以内に削除',
    "A snapshot: your project's web build, its name and id, the key that pairs a device":
        'スナップショット：プロジェクトの Web ビルド、その名前と ID、デバイスとペアリングするための鍵',
    'An app you make with an assistant: the source of each version, its name, store texts and notes':
        'アシスタントで作成したアプリ：各バージョンのソースコード、名前、ストア用のテキスト、メモ',
    'Until the app, or the account that owns its workspace, is deleted': 'アプリ、またはそのワークスペースを所有するアカウントが削除されるまで',
    'An assistant you connect: which one, what you allowed, and its tokens as hashes': '接続したアシスタント：どのアシスタントか、許可した内容、トークン（ハッシュとして）',
    'Until you disconnect it, or 30 days': '接続を解除するまで、または 30 日間',
    "A workspace's activity: who did what, and when": 'ワークスペースのアクティビティ：誰が、いつ、何をしたか',
    '90 days': '90 日間',
    '30 days after its last upload, or until a new upload replaces it or you remove it':
        '最後のアップロードから 30 日間、または新しいアップロードで置き換わるか、削除するまで',
    "The CLI's Google sign-in for Google Play": 'CLI が Google Play に使う Google サインイン',
    "In your machine's keychain alone, until you end it": '連携をやめるまで、マシンのキーチェーンにのみ',
    'The upload key of an app you send to Google Play from a chat, encrypted': 'チャットから Google Play に送るアプリのアップロード鍵（暗号化）',
    'Until you remove it, or delete the app or your account': '鍵を削除するか、アプリまたはアカウントを削除するまで',
    "What you sent to Google Play from a chat: the app's ID and version, when, and how it ended":
        'チャットから Google Play に送った内容：アプリの ID とバージョン、日時、結果',
    'Until you delete the app or your account': 'アプリまたはアカウントを削除するまで',
    'Cloud build minutes per month and image': '月とイメージごとのクラウドビルドの利用時間',
    'The current month and the three before it': '当月とその前の 3 か月',
    'Files on your cloud runner': 'クラウドランナー上のファイル',
    'Until it stops, a minute after your last step': 'ランナーが停止するまで（最後のステップの 1 分後）',
    'Service logs: what happened, with your account id or network': 'サービスのログ：何が起きたかと、アカウントの ID またはネットワーク',
    'Seven days, at Cloudflare': '7 日間（Cloudflare 上）',
    'Totals for everyone together, which name no one, are kept to cap what a day and a month may cost.':
        '1 日と 1 か月の費用に上限を設けるため、全利用者の合計値を保存します。合計値から個人は特定されません。',
    'Delete your account': 'アカウントの削除',
    "Sign in on [your account's page](https://api.crossbind.dev/login) and choose Delete account. In the crossbind app, open Settings, press Delete account… and type `delete`. From a machine signed in with `crossbind login`, run:":
        '[アカウントのページ](https://api.crossbind.dev/login)にサインインして「Delete account」を選びます。crossbind アプリでは、「Settings」を開いて「Delete account…」を押し、`delete` と入力します。`crossbind login` でサインインしているマシンでは、次を実行します：',
    "Each of these deletes your account, with the sessions of its previews and its snapshots, and signs out every machine at once. Two things stay after it, under your account's id with its email address and the Apple ID, Google account or GitHub account it signed in with: this month's build minutes, until the month ends, so that signing in again does not bring a fresh month; and, for an account blocked for abuse, the block. To also remove crossbind from your GitHub account, revoke it under Settings, Applications, Authorized OAuth Apps.":
        'どの方法でも、アカウントはプレビューのセッションやスナップショットとともに削除され、すべてのマシンですぐにサインアウトされます。削除後も、アカウントの ID と、そのメールアドレス、サインインに使った Apple ID、Google アカウント、または GitHub アカウントのもとに、2 つのものが残ります。1 つは今月のビルドの利用時間で、再びサインインしても新しい月にならないよう、月末まで残ります。もう 1 つは、不正利用でブロックされたアカウントの場合のブロックです。GitHub アカウントからも crossbind を削除するには、GitHub の Settings、Applications、Authorized OAuth Apps の順に開き、アクセスを取り消します。',
    'Who runs it': '運営者',
    'crossbind and crossbind cloud are run by the crossbind open-source project, on Cloudflare (hosting, the compiler and the runners, email, Turnstile, logs) with Apple, Google and GitHub for signing in; each handles what passes through it under its own privacy policy. For anything about your data, write to [privacy@crossbind.dev](mailto:privacy@crossbind.dev). General questions go to [GitHub Discussions](https://github.com/crossbind/crossbind/discussions), without personal details there.':
        'crossbind と crossbind cloud は、crossbind オープンソースプロジェクトが運営しています。Cloudflare（ホスティング、コンパイラーとランナー、メール、Turnstile、ログ）を使い、サインインには Apple、Google、GitHub を使います。各社は、自社を経由する情報をそれぞれのプライバシーポリシーに従って扱います。データに関することは [privacy@crossbind.dev](mailto:privacy@crossbind.dev) へご連絡ください。一般的な質問は [GitHub Discussions](https://github.com/crossbind/crossbind/discussions) へお寄せください。その際、個人情報は書かないでください。',
    "Every account has one email address, which has to be verified: the one Apple, Google or GitHub gives when you sign in, or one you verify with a code. An account made without one takes it at its next sign-in with one of them. crossbind uses it to sign you in with a code and to write to you about your account, so whoever reads its mail can sign in to the account. You can change it on your account's page, not remove it; the one it replaces is handled as an unlinked sign-in is, below.":
        'どのアカウントにも、確認済みのメールアドレスが 1 つあります。サインイン時に Apple、Google、GitHub から渡されるアドレスか、コードで確認したアドレスです。アドレスなしで作られたアカウントは、次にこれらのいずれかでサインインしたときにアドレスを受け取ります。crossbind はこのアドレスを、コードでのサインインと、アカウントに関する連絡に使います。そのため、このアドレスのメールを読める人は、アカウントにサインインできます。アドレスはアカウントのページで変更できますが、削除はできません。置き換えられたアドレスは、後述のリンクを解除したサインイン方法と同じように扱われます。',
    "No sign-in asks for a name; you can give your account one on its page. The members of an organization you join see your email address, and that name once you give it, and so does a person you invite. Anyone else, such as a person you share a preview with, sees that name, or without one your GitHub name or the last four digits of your account's id, and never your email address.":
        'どのサインインでも名前は求めません。名前は、アカウントのページで付けられます。参加した組織のメンバーには、メールアドレスと、付けている場合はその名前が表示されます。招待した相手にも同じように表示されます。プレビューを共有した相手など、それ以外の人に表示されるのは、その名前、なければ GitHub の名前かアカウントの ID の下 4 桁で、メールアドレスが表示されることはありません。',
    "Sign in with GitHub asks GitHub for permission to read your email addresses. crossbind keeps the primary one alone, beside your GitHub id and name, and no GitHub token: the one a sign-in gives is used for that sign-in alone. To end it, unlink the GitHub account on your account's page or delete the account.":
        'GitHub でのサインインでは、GitHub にメールアドレスを読み取る権限を求めます。crossbind が保存するのは、GitHub の ID と名前のほかには、メインのアドレスだけで、GitHub のトークンは保存しません。サインインで受け取ったトークンは、そのサインインにだけ使います。連携をやめるには、アカウントのページで GitHub アカウントのリンクを解除するか、アカウントを削除します。',
    'A passkey you add to your account is a key pair that stays on your device or in your password manager. crossbind keeps its public key, its name and when you added and last used it, and nothing that could sign in as you.':
        'アカウントに追加するパスキーは、デバイスまたはパスワードマネージャーに残る鍵のペアです。crossbind が保存するのは、その公開鍵、名前、追加した日時と最後に使った日時で、本人に代わってサインインできる情報は保存しません。',
    'Your email address': 'メールアドレス',
    'The name you give your account': 'アカウントに付けた名前',
    'A code sent to your email address, as a hash, with the address': 'メールアドレスに送られたコード（ハッシュとして、アドレスとともに）',
    'How many emails an address got and a network asked for, under a hash': 'アドレスが受け取ったメールとネットワークが要求したメールの数（ハッシュで記録）',
    'Up to 31 days': '最長 31 日',
    "A passkey's public key, name and times": 'パスキーの公開鍵、名前、日時',
    'Until you change it or delete your account': '変更するか、アカウントを削除するまで',
    'Until you remove it or delete your account': 'パスキーを削除するか、アカウントを削除するまで',
    'An email address that a team invites': 'チームが招待したメールアドレス',
    'Up to two days; if the invitation is accepted, until a day after the member leaves the team':
        '最長 2 日間。招待が承諾された場合は、メンバーがチームを離れてから 1 日後まで',
};
