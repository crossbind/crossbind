// The instance extension's page, its README (extensions/instance/README.md), in Japanese, keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.':
        'デスクトップアプリのインスタンスを 1 つに保ち、後からの起動は実行中のインスタンスに渡します。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        '後からの起動は、実行中のアプリのウィンドウを前面に出し、その起動の引数を渡します。',
    Options: 'オプション',
    '`app.singleInstance: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `false` turns that off.':
        '`app.singleInstance: true` でアプリのインスタンスを 1 つに保ちます。Windows と Linux では、リンクやファイルでアプリがもう一度起動されるため、URL スキームやファイルの種類を持つアプリでは、指定しなくてもこれが有効になります。`false` で無効にできます。',
    Platforms: 'プラットフォーム',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS、Linux、Windows。スマートフォンは、すべてのアプリのインスタンスを自ら 1 つに保ちます。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `app: { without: ['instance'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.singleInstance` is true stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "この拡張機能は `instance` の役割を担います。`replaces: 'instance'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['instance'] }` で除外できます。`app.singleInstance` が true のまま除外すると、ビルドは停止します。方法は[ガイド](/guide/extensions/#replace)に、置き換える拡張機能が応えるべきことは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) にあります。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) has how a launch is handed over.':
        '起動がどのように引き渡されるかは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) にあります。',
};
