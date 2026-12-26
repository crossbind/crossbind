// The language extension's page, its README (extensions/language/README.md), in Arabic, keyed by its English.
export default {
    language: 'language',
    "The language of an app whose page has several: it follows its user's system, or the one they choose in the app or in the system's settings.":
        'لغة تطبيق له صفحة بعدة لغات: تتبع نظام المستخدم، أو اللغة التي يختارها في التطبيق أو في إعدادات النظام.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/extension-app`: there is nothing to install, and an app has it once its `crossbind.config.js` lists its languages, the default first:':
        'يأتي مع `@crossbind/extension-app`: فلا حاجة إلى تثبيت أي شيء، ويتوفر في التطبيق بمجرد أن يسرد ملف `crossbind.config.js` لغاته، واللغة الافتراضية أولًا:',
    Use: 'الاستخدام',
    '[The guide](/guide/app-languages/) shows it in an app, and [the reference](/reference/js/app/#language) says how the language is chosen and kept.':
        'يعرضه [الدليل](/guide/app-languages/) في تطبيق، ويوضح [المرجع](/reference/js/app/#language) كيف تُختار اللغة وتُحفظ.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the role `language`. An extension with `replaces: 'language'` takes it; `without: ['language']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "يشغل الدور `language`. ويأخذه ملحق فيه `replaces: 'language'`؛ ويستبعده `without: ['language']` في `crossbind.config.js`. ويوضح [الدليل](/guide/using-extensions/#replace) الطريقة، و [المرجع](/reference/extension-api/host/#the-host-s-own-extensions) ما يجيب عنه البديل.",
};
