// The links extension's page, its README (extensions/links/README.md), in Japanese, keyed by its English.
export default {
    links: 'links',
    'URL schemes and, on a phone, the https links of your sites.': 'URL スキームと、スマートフォンでは自分のサイトの https リンク。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    'Listening first, then asking, misses no link, the one the app was launched with among them.':
        '先にリッスンしてから問い合わせれば、アプリの起動に使われたリンクも含め、どのリンクも取りこぼしません。',
    Options: 'オプション',
    "`app({ urlSchemes })` names the schemes whose links open the app, as `['myapp']`, and on iOS and Android `app({ links })` the https links of your sites, as `['example.com/invite']`. The app has this extension only where one of them is set.":
        "`app({ urlSchemes })` には、リンクでアプリを開くスキームを `['myapp']` のように指定し、iOS と Android では `app({ links })` に、自分のサイトの https リンクを `['example.com/invite']` のように指定します。どちらかが設定されている場合にだけ、アプリにこの拡張機能が入ります。",
    Platforms: 'プラットフォーム',
    'URL schemes on macOS, Linux, Windows, iOS and Android; https links on iOS and Android.':
        'URL スキームは macOS、Linux、Windows、iOS、Android で、https リンクは iOS と Android で使えます。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `links`. An extension with `replaces: 'links'` takes it; `without: ['links']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ urlSchemes })` or `app({ links })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "この拡張機能は `links` の役割を担います。`replaces: 'links'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `without: ['links']` で除外できます。`app({ urlSchemes })` か `app({ links })` を設定したまま除外すると、ビルドは停止します。方法は[ガイド](/guide/extensions/#replace)に、置き換える拡張機能が応えるべきことは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) にあります。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) has the rules of each.':
        'それぞれのルールは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) にあります。',
};
