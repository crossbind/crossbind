// The page-files extension's page, its README (extensions/page-files/README.md), in Japanese, keyed by its English.
export default {
    'page-files': 'page-files',
    "The system's picker for a page's file input, on macOS and Android.": 'macOS と Android での、ページのファイル入力に使うシステムのピッカー。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    'What it does': '動作',
    "A page's file input opens the system's picker, with the types and the multiple choice the input asks for. The picker closes as its page goes before its user picks: as another page replaces it, its origin ends or its window closes.":
        'ページのファイル入力は、入力が求める種類と複数選択の指定に従って、システムのピッカーを開きます。ユーザーが選ぶ前にページが去ると（別のページに置き換わる、オリジンが終わる、ウィンドウが閉じるなど）、ピッカーは閉じます。',
    Platforms: 'プラットフォーム',
    'macOS and Android; the other webviews show their own picker.': 'macOS と Android。ほかの WebView は独自のピッカーを表示します。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `page-files`. An extension with `replaces: 'page-files'` takes it; `app: { without: ['page-files'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "この拡張機能は `page-files` の役割を担います。`replaces: 'page-files'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['page-files'] }` で除外できます。方法は[ガイド](/guide/extensions/#replace)に、置き換える拡張機能が応えるべきことは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) にあります。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '置き換える拡張機能が応えるべきフックは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) にあります。',
};
