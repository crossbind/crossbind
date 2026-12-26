// The language extension's page, its README (extensions/language/README.md), in Japanese, keyed by its English.
export default {
    language: 'language',
    "The language of an app whose page has several: it follows its user's system, or the one they choose in the app or in the system's settings.":
        'ページが複数の言語に対応するアプリの言語です。ユーザーのシステムに従うか、アプリやシステムの設定で選ばれた言語に従います。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/extension-app`: there is nothing to install, and an app has it once its `crossbind.config.js` lists its languages, the default first:':
        '`@crossbind/extension-app` に含まれているので、インストールは要りません。アプリの `crossbind.config.js` に、既定の言語を先頭にして言語を列挙すると使えるようになります。',
    Use: '使い方',
    '[The guide](/guide/app-languages/) shows it in an app, and [the reference](/reference/js/app/#language) says how the language is chosen and kept.':
        'アプリでの使い方は[ガイド](/guide/app-languages/)に、言語の選択と保存のしくみは[リファレンス](/reference/js/app/#language)にあります。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `language`. An extension with `replaces: 'language'` takes it; `without: ['language']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "この拡張機能は `language` の役割を担います。`replaces: 'language'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `without: ['language']` で除外できます。方法は[ガイド](/guide/using-extensions/#replace)に、置き換える拡張機能が応えるべきことは[リファレンス](/reference/extension-api/host/#the-host-s-own-extensions)にあります。",
};
