// The activities extension's page, its README (extensions/activities/README.md), in Japanese, keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'ページが設定して引き継ぐユーザーアクティビティのための、iOS と macOS の Handoff。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    Options: 'オプション',
    "`app.activityTypes` lists the types of user activities the app sets and continues, as `['com.example.notes.edit']`. The app has this extension only where a type is listed.":
        "`app.activityTypes` には、アプリが設定して引き継ぐユーザーアクティビティの種類を `['com.example.notes.edit']` のように挙げます。種類が挙げられている場合にだけ、アプリにこの拡張機能が入ります。",
    Platforms: 'プラットフォーム',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.':
        'iOS と macOS。そのほかのプラットフォームでは `app.setUserActivity` は拒否されます。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `activities`. An extension with `replaces: 'activities'` takes it; `app: { without: ['activities'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.activityTypes` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "この拡張機能は `activities` の役割を担います。`replaces: 'activities'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['activities'] }` で除外できます。`app.activityTypes` を設定したまま除外すると、ビルドは停止します。方法は[ガイド](/guide/extensions/#replace)に、置き換える拡張機能が応えるべきことは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) にあります。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        '種類のルールは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) にあります。',
};
