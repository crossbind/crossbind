// The app-store extension's page, its README (extensions/app-store/README.md), in Japanese, keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'iOS や macOS のアプリを、TestFlight と App Review のために App Store Connect にアップロードします。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    "An upload sends the iOS app, then the macOS one; `-p` sends one alone, and `crossbind app upload -p ios` with no store name comes here. `crossbind app store` lists what only Apple's sites take, and `crossbind app store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        'アップロードは iOS アプリを送り、次に macOS アプリを送ります。`-p` を付けると一方だけを送り、ストア名なしの `crossbind app upload -p ios` もこの拡張機能が担当します。`crossbind app store` は Apple のサイトでしか受け付けない項目を一覧表示し、`crossbind app store app-store --send` は、ビルドなしで `store/app-store` の掲載情報だけを、App Store Connect API キーを使って `package.json` の番号のバージョンに送ります。',
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        '**iOS：**アップロードは次のビルド番号でアプリをビルドし、アーカイブして App Store Connect にアップロードします。App Store Connect の TestFlight がテスターに配布します。',
    "**macOS:** the upload builds the app in the App Sandbox, without its updater and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        '**macOS：**アップロードは、App Sandbox の中で、アップデーターを除き、macOS 13 以降向けにアプリをビルドします。Xcode はそれをユニバーサル購入として iOS アプリのレコードにエクスポートします。アプリとそのインストーラーパッケージには、Xcode のアカウントか Admin キーでクラウド上で署名するので、証明書を手作業で作る必要はありません。',
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        'リリースは、ビルドを行わずに、TestFlight のテスターが持つそのバージョンの最新ビルドと `store/app-store` の掲載情報とともに、バージョンを App Review に渡します。`APP_DESKTOP` のスクリーンショットは macOS 版に、それ以外は iOS 版に使われます。`--rollout` を付けると、App Review で承認されたものを 7 日間かけて段階的にリリースします。',
    Platforms: 'プラットフォーム',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        'Mac 上の Xcode でビルドする iOS アプリと、macOS 上でビルドしてアップロードする macOS アプリ。',
    'Replace or leave out': '置き換えと除外',
    "An extension named `app-store` with a publisher takes its place, and `app: { without: ['app-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "パブリッシャーを持つ `app-store` という名前の拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['app-store'] }` で除外できます。パブリッシャーが提供するものは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) にあります。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) section what the App Sandbox changes.':
        'ビルド前に必要なものと、足りないものをどう尋ねるかは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) に、App Sandbox で何が変わるかはその [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) のセクションにあります。',
};
