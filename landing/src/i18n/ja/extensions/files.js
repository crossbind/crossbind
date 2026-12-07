// The files extension's page, its README (extensions/files/README.md), in Japanese, keyed by its English.
export default {
    files: 'files',
    'The files the system opens the app with.': 'システムがアプリで開くファイル。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    Options: 'オプション',
    "`app({ fileTypes })` lists the types of files the app opens, as `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. The page gets those no extension's type takes. The app has this extension only where a type is listed.":
        "`app({ fileTypes })` には、アプリが開くファイルの種類を `[{ name: 'GeoJSON', extensions: ['geojson'] }]` のように挙げます。どの拡張機能の種類にも当てはまらないファイルは、ページが受け取ります。種類が挙げられている場合にだけ、アプリにこの拡張機能が入ります。",
    Platforms: 'プラットフォーム',
    'macOS, Linux, Windows, iOS and Android.': 'macOS、Linux、Windows、iOS、Android。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `files`. An extension with `replaces: 'files'` takes it; `without: ['files']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ fileTypes })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "この拡張機能は `files` の役割を担います。`replaces: 'files'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `without: ['files']` で除外できます。`app({ fileTypes })` を設定したまま除外すると、ビルドは停止します。方法は[ガイド](/guide/extensions/#replace)に、置き換える拡張機能が応えるべきことは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) にあります。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) has each platform's rules.":
        '各プラットフォームのルールは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) にあります。',
};
