// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Japanese, keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": 'スマートフォンアプリのアイコンのクイックアクション。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    Options: 'オプション',
    "`app.shortcutItems` lists the quick actions of the app's icon, as `[{ type: 'new-note', title: 'New note' }]`. The app has this extension only where one is listed.":
        "`app.shortcutItems` には、アプリのアイコンのクイックアクションを `[{ type: 'new-note', title: 'New note' }]` のように挙げます。1 つでも挙げられている場合にだけ、アプリにこの拡張機能が入ります。",
    Platforms: 'プラットフォーム',
    'iOS and Android.': 'iOS と Android。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `shortcuts`. An extension with `replaces: 'shortcuts'` takes it; `app: { without: ['shortcuts'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.shortcutItems` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "この拡張機能は `shortcuts` の役割を担います。`replaces: 'shortcuts'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['shortcuts'] }` で除外できます。`app.shortcutItems` を設定したまま除外すると、ビルドは停止します。方法は[ガイド](/guide/extensions/#replace)に、置き換える拡張機能が応えるべきことは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) にあります。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        '項目に指定できるものは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) にあります。',
};
