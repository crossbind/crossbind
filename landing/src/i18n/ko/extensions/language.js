// The language extension's page, its README (extensions/language/README.md), in Korean, keyed by its English.
export default {
    language: 'language',
    "The language of an app whose page has several: it follows its user's system, or the one they choose in the app or in the system's settings.":
        '페이지가 여러 언어를 지원하는 앱의 언어입니다. 사용자의 시스템을 따르거나, 앱 또는 시스템 설정에서 고른 언어를 따릅니다.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/extension-app`: there is nothing to install, and an app has it once its `crossbind.config.js` lists its languages, the default first:':
        '`@crossbind/extension-app`에 함께 들어 있으므로 따로 설치할 것이 없습니다. 앱의 `crossbind.config.js`에 기본 언어를 맨 앞에 두고 언어를 나열하면 사용할 수 있습니다.',
    Use: '사용',
    '[The guide](/guide/app-languages/) shows it in an app, and [the reference](/reference/js/app/#language) says how the language is chosen and kept.':
        '[가이드](/guide/app-languages/)에서 앱에 쓰는 방법을, [레퍼런스](/reference/js/app/#language)에서 언어를 고르고 저장하는 방식을 볼 수 있습니다.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `language`. An extension with `replaces: 'language'` takes it; `without: ['language']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "`language` 역할을 맡습니다. `replaces: 'language'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `without: ['language']` 설정으로 이 확장을 뺄 수 있습니다. 방법은 [가이드](/guide/using-extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [레퍼런스](/reference/extension-api/host/#the-host-s-own-extensions)에 있습니다.",
};
