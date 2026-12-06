// The activities extension's page, its README (extensions/activities/README.md), in Japanese, keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'ページが設定して引き継ぐユーザーアクティビティのための、iOS と macOS の Handoff。',
    npm: 'npm',
    Source: 'ソース',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the types of the user activities the app sets and continues:":
        'これはアプリのパッケージマネージャーでインストールし、アプリが設定して継続するユーザーアクティビティの種類とともに、アプリの `crossbind.config.js` に登録します：',
    Use: '使い方',
    Platforms: 'プラットフォーム',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.':
        'iOS と macOS。そのほかのプラットフォームでは `app.setUserActivity` は拒否されます。',
    'Its own types alone': '独自の種類だけ',
    'It declares the types its call lists and gets their activities. Another extension that declares types of its own gets theirs, and two that declare one type stop the build.':
        '呼び出しに並べた種類を宣言し、そのアクティビティを受け取ります。独自の種類を宣言する別の拡張機能は自分のものを受け取り、同じ種類を宣言する拡張機能が 2 つあるとビルドは停止します。',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        '種類のルールは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) にあります。',
};
