// The page-navigation extension's page, its README (extensions/page-navigation/README.md), in Japanese, keyed by its English.
export default {
    'page-navigation': 'page-navigation',
    "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser.":
        'アプリのページと、アプリが挙げるオリジンを読み込み、ユーザーがたどるそのほかのリンクはブラウザーで開きます。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    'What it does': '動作',
    "The app's own pages load, and so do those of the origins `app.navigation.load` lists. A link to another origin that the user follows opens in the default browser; any other navigation loads nothing. It also holds `page-authentication` and answers nothing there, so the host cancels HTTP sign-ins and certificate errors; an extension that takes `page-authentication` can answer them.":
        'アプリ自身のページと、`app.navigation.load` が挙げるオリジンのページが読み込まれます。ユーザーがたどったほかのオリジンへのリンクは、既定のブラウザーで開きます。それ以外のナビゲーションでは何も読み込みません。この拡張機能は `page-authentication` も担いますが、そこでは何も応答しないため、ホストは HTTP のサインインと証明書エラーをキャンセルします。`page-authentication` を引き受ける拡張機能なら、それらに応答できます。',
    Options: 'オプション',
    "`app.navigation.load` lists the origins that load in the app, as `['https://login.example.com']`.":
        "`app.navigation.load` には、アプリ内で読み込むオリジンを `['https://login.example.com']` のように挙げます。",
    Platforms: 'プラットフォーム',
    'macOS, iOS, Linux, Windows and Android.': 'macOS、iOS、Linux、Windows、Android。',
    'Replace or leave out': '置き換えと除外',
    "It holds the roles `page-authentication` and `page-navigation`. An extension with `replaces: 'page-authentication'` takes that role alone, and this one keeps the rest; `app: { without: ['page-navigation'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.navigation` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "この拡張機能は `page-authentication` と `page-navigation` の役割を担います。`replaces: 'page-authentication'` を持つ拡張機能はその役割だけを置き換え、残りはこの拡張機能が担います。`crossbind.config.js` の `app: { without: ['page-navigation'] }` で除外できます。`app.navigation` を設定したまま除外すると、ビルドは停止します。方法は[ガイド](/guide/extensions/#replace)に、置き換える拡張機能が応えるべきことは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) にあります。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '置き換える拡張機能が応えるべきフックは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) にあります。',
};
