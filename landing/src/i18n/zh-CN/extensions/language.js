// The language extension's page, its README (extensions/language/README.md), in Chinese (China), keyed by its English.
export default {
    language: 'language',
    "The language of an app whose page has several: it follows its user's system, or the one they choose in the app or in the system's settings.":
        '页面支持多种语言的应用所用的语言：跟随用户的系统，或跟随用户在应用中或系统设置中选择的语言。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/extension-app`: there is nothing to install, and an app has it once its `crossbind.config.js` lists its languages, the default first:':
        '它随 `@crossbind/extension-app` 一起提供：无需安装，只要应用的 `crossbind.config.js` 列出各语言（默认语言在最前面）即可使用：',
    Use: '用法',
    '[The guide](/guide/app-languages/) shows it in an app, and [the reference](/reference/js/app/#language) says how the language is chosen and kept.':
        '[指南](/guide/app-languages/)展示了它在应用中的用法，[参考文档](/reference/js/app/#language)说明了如何选择和保存语言。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `language`. An extension with `replaces: 'language'` takes it; `without: ['language']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "它承担 `language` 角色。带有 `replaces: 'language'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `without: ['language']` 会去掉它。[指南](/guide/using-extensions/#replace)介绍了具体做法，[参考文档](/reference/extension-api/host/#the-host-s-own-extensions)说明了替代扩展需要响应什么。",
};
