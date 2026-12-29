// The meta-horizon-store extension's page, its README (extensions/meta-horizon-store/README.md), in Japanese, keyed by its English.
export default {
    'meta-horizon-store': 'meta-horizon-store',
    'Sends an Android app to a testing channel of the Meta Horizon Store, and puts what the testers have out to everyone.':
        'Android アプリを Meta Horizon Store のテスト用チャンネルに送り、テスターが使っているものをすべての人に公開します。',
    npm: 'npm',
    Source: 'ソース',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'これはアプリのパッケージマネージャーでインストールし、アプリの `crossbind.config.js` に登録します：',
    "`appId` is the App ID that Meta's dashboard shows under Development › API. `ageGroup` is `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`.":
        '`appId` は、Meta のダッシュボードの Development › API に表示される App ID です。`ageGroup` は `TEENS_AND_ADULTS`、`MIXED_AGES`、`CHILDREN` のいずれかです。',
    Use: '使い方',
    "An upload builds the APK, signs it with the app's release key and puts it on a testing channel: `alpha` unless `--channel` names another. The text in `store/meta-horizon-store/release_notes.txt` goes with it as its release notes. A release copies the newest build of the testing channels to the store, with no build. Invite your own account to the testing channel in the dashboard: Meta shows its builds to members alone, and a release needs to see them.":
        'アップロードは、APK をビルドし、アプリのリリースキーで署名して、テスト用チャンネルに置きます。`--channel` で別のチャンネルを指定しない限り、チャンネルは `alpha` です。`store/meta-horizon-store/release_notes.txt` のテキストは、リリースノートとして一緒に送られます。リリースは、テスト用チャンネルにある最新のビルドを、ビルドを行わずにストアへコピーします。ダッシュボードで自分のアカウントもテスト用チャンネルに招待してください。Meta はチャンネルのビルドをメンバーにのみ表示し、リリースにはそれが見えている必要があります。',
    "A new app goes to Meta's review once you press Submit for Review in the dashboard. After Meta has approved it, a release goes out to everyone at once. The app's page, its pictures and a phased release are set in the dashboard alone. [The guide](/guide/meta-horizon-store/) goes through all of it, from your organization's verification to the review.":
        '新しいアプリは、ダッシュボードで Submit for Review を押すと Meta の審査に進みます。Meta の承認後は、リリースがすべての人に一度に届きます。アプリのページ、画像、段階的なリリースは、ダッシュボードでのみ設定します。組織の確認から審査までの全体は、[ガイド](/guide/meta-horizon-store/)で説明しています。',
    "An upload runs [Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), from the PATH or from where `crossbind config set OVR_PLATFORM_UTIL` says. On a terminal it asks for your account's token, which the dashboard makes under Account › Account settings, and keeps it in the system keychain. CI sets `CROSSBIND_META_HORIZON_STORE_TOKEN`. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'アップロードは [Meta の `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/) を、PATH から、または `crossbind config set OVR_PLATFORM_UTIL` で指定した場所から実行します。ターミナルでは、ダッシュボードの Account › Account settings で作成するアカウントのトークンを尋ね、システムのキーチェーンに保持します。CI では `CROSSBIND_META_HORIZON_STORE_TOKEN` を設定します。Meta のプログラムはトークンをコマンドラインで受け取るため、実行中は同じマシンのほかのユーザーに見える可能性があります。',
    Platforms: 'プラットフォーム',
    'An Android app, in a window with [`quest()`](/extensions/quest/) or with a VR scene.':
        '[`quest()`](/extensions/quest/) でウィンドウに表示する Android アプリ、または VR シーンを持つ Android アプリ。',
};
