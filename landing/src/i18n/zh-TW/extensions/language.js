// The language extension's page, its README (extensions/language/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    language: 'language',
    "The language of an app whose page has several: it follows its user's system, or the one they choose in the app or in the system's settings.":
        '頁面支援多種語言的應用程式所用的語言：跟隨使用者的系統，或跟隨使用者在應用程式中或系統設定中選擇的語言。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/extension-app`: there is nothing to install, and an app has it once its `crossbind.config.js` lists its languages, the default first:':
        '它隨 `@crossbind/extension-app` 一起提供：不需要安裝，只要應用程式的 `crossbind.config.js` 列出各語言（預設語言在最前面）即可使用：',
    Use: '用法',
    '[The guide](/guide/app-languages/) shows it in an app, and [the reference](/reference/js/app/#language) says how the language is chosen and kept.':
        '[指南](/guide/app-languages/)展示了它在應用程式中的用法，[參考文件](/reference/js/app/#language)說明了如何選擇和保存語言。',
    'Replace or leave out': '取代或移除',
    "It holds the role `language`. An extension with `replaces: 'language'` takes it; `without: ['language']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "它擔任 `language` 角色。帶有 `replaces: 'language'` 的擴充功能會接手這個角色；`crossbind.config.js` 中的 `without: ['language']` 則會移除它。[指南](/guide/using-extensions/#replace)說明了做法，[參考文件](/reference/extension-api/host/#the-host-s-own-extensions)則說明了替代者需要回應什麼。",
};
