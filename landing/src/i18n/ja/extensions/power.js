// The power extension's page, its README (extensions/power/README.md), in Japanese, keyed by its English.
export default {
    power: 'power',
    'Tells a desktop page when the system sleeps and wakes.': 'システムのスリープと復帰をデスクトップのページに通知します。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    Platforms: 'プラットフォーム',
    "macOS, Linux and Windows, from the time the app's first window opens.":
        'macOS、Linux、Windows。アプリの最初のウィンドウが開いた時点から使えます。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `power`. An extension with `replaces: 'power'` takes it; `app: { without: ['power'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "この拡張機能は `power` の役割を担います。`replaces: 'power'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['power'] }` で除外できます。方法は[ガイド](/guide/extensions/#replace)に、置き換える拡張機能が応えるべきことは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) にあります。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) has the app's other events.":
        'アプリのほかのイベントは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) にあります。',
};
