// The app-store extension's page, its README (extensions/app-store/README.md), in Japanese, keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'iOS や macOS のアプリを、TestFlight と App Review のために App Store Connect にアップロードします。',
    npm: 'npm',
    Source: 'ソース',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'これはアプリのパッケージマネージャーでインストールし、アプリの `crossbind.config.js` に登録します：',
    Use: '使い方',
    "`-p` names the platforms an upload sends: `ios`, `macos`, or `ios,macos` for both. Without `-p` go those `crossbind.config.js` names, where `host` on a Mac is macOS alone. `crossbind store` lists what only Apple's sites take, and `crossbind store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        'アップロードで送るプラットフォームは `-p` で指定します。`ios`、`macos`、または両方を送る `ios,macos` です。`-p` を付けない場合は `crossbind.config.js` で指定したプラットフォームを送り、そこでの `host` は Mac では macOS だけを指します。`crossbind store` は Apple のサイトでしか受け付けない項目を一覧表示し、`crossbind store app-store --send` は、ビルドなしで `store/app-store` の掲載情報だけを、App Store Connect API キーを使って `package.json` の番号のバージョンに送ります。',
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        '**iOS：**アップロードは次のビルド番号でアプリをビルドし、アーカイブして App Store Connect にアップロードします。App Store Connect の TestFlight がテスターに配布します。',
    "**macOS:** the upload builds the app in the App Sandbox, with an updater for the page alone and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        '**macOS：**アップロードは、App Sandbox の中で、ページ専用のアップデーター付きで、macOS 13 以降向けにアプリをビルドします。Xcode はそれをユニバーサル購入として iOS アプリのレコードにエクスポートします。アプリとそのインストーラーパッケージには、Xcode のアカウントか Admin キーでクラウド上で署名するので、証明書を手作業で作る必要はありません。',
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        'リリースは、ビルドを行わずに、TestFlight のテスターが持つそのバージョンの最新ビルドと `store/app-store` の掲載情報とともに、バージョンを App Review に渡します。`APP_DESKTOP` のスクリーンショットは macOS 版に、それ以外は iOS 版に使われます。`--rollout` を付けると、App Review で承認されたものを 7 日間かけて段階的にリリースします。',
    Platforms: 'プラットフォーム',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        'Mac 上の Xcode でビルドする iOS アプリと、macOS 上でビルドしてアップロードする macOS アプリ。',
    '[The guide](/guide/app-store/#needs) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](/guide/app-store/#mac-app-store) section what the App Sandbox changes.':
        'ビルド前に必要なものと、足りないものをどう尋ねるかは[ガイド](/guide/app-store/#needs)に、App Sandbox で何が変わるかはその [Mac App Store](/guide/app-store/#mac-app-store) のセクションにあります。',
};
