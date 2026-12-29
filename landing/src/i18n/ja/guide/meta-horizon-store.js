// The guide's "Meta Horizon Store" page (src/guide/pages/meta-horizon-store.js) in Japanese, keyed by its English.
export default {
    'Meta Horizon Store': 'Meta Horizon Store',
    "Release a Quest app in the Meta Horizon Store, from your organization's verification and a private testing channel to Meta's review.":
        'Quest アプリを Meta Horizon Store で公開します。組織の確認と非公開のテスト用チャンネルから、Meta の審査までを説明します。',
    "`crossbind upload meta-horizon-store -p android` builds the app's APK and puts it on a private testing channel of the Meta Horizon Store. `crossbind release meta-horizon-store -p android` copies the tested build to the store's own channel, with no build. Meta reviews a new app before it goes out to everyone.":
        '`crossbind upload meta-horizon-store -p android` は、アプリの APK をビルドし、Meta Horizon Store の非公開のテスト用チャンネルに置きます。`crossbind release meta-horizon-store -p android` は、テスト済みのビルドを、ビルドし直さずにストア自身のチャンネルへコピーします。新しいアプリは、すべての人に公開される前に Meta が審査します。',
    'What it needs': '必要なもの',
    "The store's extension: `crossbind add @crossbind/extension-meta-horizon-store` installs and lists it. An app in a window also takes [`quest()`](/guide/virtual-reality/#quest).":
        'ストアの拡張機能：`crossbind add @crossbind/extension-meta-horizon-store` でインストールされ、一覧に追加されます。ウィンドウで開くアプリには [`quest()`](/guide/virtual-reality/#quest) も必要です。',
    "An app in [Meta's dashboard](https://developers.meta.com/vr/manage/). Its App ID is under **Development › API**.":
        '[Meta のダッシュボード](https://developers.meta.com/vr/manage/)にあるアプリ。App ID は **Development › API** にあります。',
    "[Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), the program that sends the build.":
        'ビルドを送るプログラム、[Meta の `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/)。',
    'A [release key](/guide/google-play/#upload-key). Keep a copy of it and its password: Meta takes each update [signed with the key of the first build](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) alone.':
        '[リリースキー](/guide/google-play/#upload-key)。パスワードとともにコピーを保管してください：Meta が受け付けるアップデートは、[最初のビルドのキーで署名したもの](https://developers.meta.com/vr/resources/publish-mobile-app-signing/)だけです。',
    '`ageGroup` says who the app is for: `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`. Unless the program is on the `PATH`, say where it is:':
        '`ageGroup` は、アプリの対象者を示します：`TEENS_AND_ADULTS`、`MIXED_AGES`、`CHILDREN` のいずれかです。プログラムが `PATH` にない場合は、その場所を指定します：',
    '`crossbind store meta-horizon-store` lists what is left to do at any time, with what each channel has now.':
        '`crossbind store meta-horizon-store` は、残っている作業を、各チャンネルの現在の内容とともにいつでも一覧表示します。',
    'Verifying your organization': '組織の確認',
    "Meta publishes no app of [an organization it has not verified](https://developers.meta.com/vr/resources/publish-organization-verification/), so start with this. If you have no registered business, answer **No / I'm not sure** when the dashboard asks. [Admin verification](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) then checks your own photo ID:":
        "Meta は、[確認していない組織](https://developers.meta.com/vr/resources/publish-organization-verification/)のアプリを公開しません。そのため、ここから始めます。登録済みの事業者でない場合は、ダッシュボードの質問に **No / I'm not sure** と答えます。続く[管理者の確認](https://developers.meta.com/vr/resources/publish-organization-verification-admin/)では、自分の写真付き身分証明書が調べられます：",
    'The name and the date of birth of your Meta account have to match the ID. Correct them first: the date can change four times in all, a week apart.':
        'Meta アカウントの名前と生年月日は、身分証明書と一致している必要があります。先に直しておいてください：生年月日を変更できるのは全部で 4 回までで、変更の間は 1 週間空ける必要があります。',
    "Have the ID itself at hand, a passport, a driver's license or an identity card, and a phone with a camera.":
        'パスポート、運転免許証、身分証明書のいずれかの原本と、カメラ付きのスマートフォンを手元に用意します。',
    'The token': 'トークン',
    "Meta takes builds with your account's token. Make one in the dashboard under **Account › Account settings › Get Oculus platform utility token**. The first upload in a terminal asks for it, and the system keychain keeps it; `crossbind config delete META_HORIZON_STORE_TOKEN` removes it. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Meta は、アカウントのトークンでビルドを受け付けます。ダッシュボードの **Account › Account settings › Get Oculus platform utility token** で作成します。ターミナルでの最初のアップロードがトークンを尋ね、システムのキーチェーンが保持します。`crossbind config delete META_HORIZON_STORE_TOKEN` で削除できます。Meta のプログラムはトークンをコマンドラインで受け取るため、実行中は同じマシンのほかのユーザーに見える可能性があります。',
    'Testing on a headset': 'ヘッドセットでのテスト',
    'The testing channel an upload puts the build on: `alpha`, `beta`, `rc` or one of your own.':
        'アップロードがビルドを置くテスト用チャンネル：`alpha`、`beta`、`rc`、または独自のチャンネル。',
    'The text of `store/meta-horizon-store/release_notes.txt` goes with the build as its release notes. Then:':
        '`store/meta-horizon-store/release_notes.txt` のテキストは、リリースノートとしてビルドと一緒に送られます。その後の手順は次のとおりです：',
    'Under **Release Channels** in the dashboard, invite your testers by email. Invite your own account too, and accept the invitation: Meta lists a channel to its members alone, even where you own the app, and a release needs to see its builds.':
        'ダッシュボードの **Release Channels** で、テスターをメールで招待します。自分のアカウントも招待し、招待を承諾してください：アプリの所有者であっても、Meta はチャンネルをそのメンバーにしか表示せず、リリースにはチャンネルのビルドが見えている必要があります。',
    "Wait until Meta has checked the build. Its results are on the build's page in the dashboard.":
        'Meta がビルドを確認し終えるまで待ちます。結果は、ダッシュボードのビルドのページにあります。',
    'Remove the app from the headset if `crossbind app open` put it there. That build has another key, so the one from the store does not install over it. Its data goes with it.':
        '`crossbind app open` でヘッドセットに入れたアプリがあれば、削除します。そのビルドはキーが異なるため、ストアのビルドを上書きインストールできません。アプリのデータも一緒に消えます。',
    'Install the app from the store with the invited account, and try all of it, with the controllers and with your hands.':
        '招待したアカウントでストアからアプリをインストールし、コントローラーと手の両方で、すべてを試します。',
    "The app's page": 'アプリのページ',
    "Meta takes the page in its dashboard alone, under the app's submission, so crossbind sends none of it. The name takes 40 characters, the short description 500 and the long one 1500. Prepare these pictures as PNG ([Meta's rules](https://developers.meta.com/vr/resources/asset-guidelines/)):":
        'Meta がページを受け付けるのは自身のダッシュボードの、アプリの申請の中だけなので、crossbind はページの内容を何も送りません。名前は 40 文字、短い説明は 500 文字、長い説明は 1500 文字までです。次の画像を PNG で用意します（[Meta の規則](https://developers.meta.com/vr/resources/asset-guidelines/)）：',
    'Store image': 'ストアの画像',
    Pixels: 'ピクセル',
    'Hero cover': 'ヒーローカバー',
    '3000 × 900': '3000 × 900',
    'Landscape cover': '横長のカバー',
    '2560 × 1440': '2560 × 1440',
    'Square cover': '正方形のカバー',
    '1440 × 1440': '1440 × 1440',
    'Portrait cover': '縦長のカバー',
    '1008 × 1440': '1008 × 1440',
    Icon: 'アイコン',
    '512 × 512': '512 × 512',
    'Logo, transparent': 'ロゴ（透過）',
    'at most 9000 × 1440': '最大 9000 × 1440',
    'Five screenshots': 'スクリーンショット 5 枚',
    "The covers carry the app's title, away from the edges. The screenshots show five different scenes of the app as it is, with no text or frame added. Two more parts of the submission:":
        'カバーには、アプリのタイトルを端から離して入れます。スクリーンショットは、文字や枠を加えずに、アプリのありのままの異なる 5 つの場面を見せます。申請にはあと 2 つの項目があります：',
    "**Age rating**: An app that another store has rated can [use the same IARC certificate](https://developers.meta.com/vr/policy/app-policies/), if its content and features are the same. Play Console shows its number under **App content › Content rating**. Without one, the dashboard opens IARC's questionnaire, which is free.":
        '**年齢区分**：ほかのストアで区分を受けたアプリは、内容と機能が同じであれば[同じ IARC 証明書を使えます](https://developers.meta.com/vr/policy/app-policies/)。番号は Play Console の **App content › Content rating** にあります。証明書がない場合は、ダッシュボードが IARC の無料の質問票を開きます。',
    "**Data use**: Only an app that takes user data through Meta's Platform SDK needs a [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).":
        '**データの使用**：[Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/) が必要なのは、Meta の Platform SDK でユーザーデータを取得するアプリだけです。',
    "Meta's review": 'Meta の審査',
    '**Submit for Review** stays off until the Production channel has a build. Copy the one your testers have there:':
        '**Submit for Review** は、Production チャンネルにビルドが入るまで押せません。テスターが使っているビルドをそこへコピーします：',
    'For a new app, [nothing goes out yet](https://developers.meta.com/vr/resources/publish-release-channels/). Fill in the rest of the submission first:':
        '新しいアプリの場合、[この時点ではまだ何も公開されません](https://developers.meta.com/vr/resources/publish-release-channels/)。先に申請の残りを入力します：',
    'Why the app needs each permission the dashboard lists, such as the camera, the microphone or the location. Name the feature that uses it.':
        'カメラ、マイク、位置情報など、ダッシュボードが挙げる各権限がアプリに必要な理由。その権限を使う機能の名前を書きます。',
    'Whether the app shows ads.': 'アプリが広告を表示するかどうか。',
    'For an app with a sign-in, a test account with something in it to look at. Make one for the review alone, as the reviewer may delete it.':
        'サインインのあるアプリでは、見るものが入ったテスト用アカウント。審査担当者が削除することもあるため、審査専用に作成します。',
    "A contact address you read: Meta's questions go there.": '実際に読んでいる連絡先：Meta からの質問はそこに届きます。',
    'Then press **Submit for Review**, [at least two weeks](https://developers.meta.com/vr/resources/publish-submit/) before the day the app is to be out. You set the release date once Meta has approved the app.':
        'その後、アプリを公開したい日の[少なくとも 2 週間前](https://developers.meta.com/vr/resources/publish-submit/)に **Submit for Review** を押します。公開日は、Meta がアプリを承認した後に設定します。',
    Updates: 'アップデート',
    'Once Meta has approved the app, `crossbind release meta-horizon-store` gives the newest tested build to everyone at once. To start with a share of the users, set up a [phased release](https://developers.meta.com/vr/resources/publish-phased-releases/) in the dashboard: the command takes no `--rollout`.':
        'Meta がアプリを承認した後は、`crossbind release meta-horizon-store` がテスト済みの最新ビルドをすべての人に一度に届けます。一部のユーザーから始めるには、ダッシュボードで[段階的なリリース](https://developers.meta.com/vr/resources/publish-phased-releases/)を設定します：このコマンドは `--rollout` を受け付けません。',
    'From CI': 'CI から',
    "CI asks nothing, so it takes the token from `CROSSBIND_META_HORIZON_STORE_TOKEN`, a secret. Meta's program has to be on the `PATH` there. The release key goes in as it does for [Google Play](/guide/google-play/#ci). Meta calls its Linux program experimental.":
        'CI は何も尋ねないため、トークンをシークレットの `CROSSBIND_META_HORIZON_STORE_TOKEN` から取得します。Meta のプログラムは、CI の `PATH` にある必要があります。リリースキーの渡し方は [Google Play](/guide/google-play/#ci) と同じです。Meta は Linux 版のプログラムを実験的なものとしています。',
    'The [meta-horizon-store](/extensions/meta-horizon-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        '[meta-horizon-store](/extensions/meta-horizon-store/) の拡張機能がこのパブリッシャーです。同じ名前の独自の拡張機能がこれを置き換えます（[拡張機能](/guide/using-extensions/#replace)）。完全なリファレンス：[ストア](/reference/app/stores/)。',
};
