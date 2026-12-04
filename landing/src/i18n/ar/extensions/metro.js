// The metro extension's page, its README (extensions/metro/README.md), in Arabic, keyed by its English.
export default {
    metro: 'metro',
    "`crossbind(config)` around Metro's config, for React Native and Expo apps and Expo's web.":
        '`crossbind(config)` حول إعدادات Metro، لتطبيقات React Native و Expo ولنسخة الويب في Expo.',
    npm: 'npm',
    Source: 'المصدر',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'هو من تبعيات crossbind: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for, so it wraps the others: a wrapper that adds to the config, as one for styles does, goes inside it.':
        'يعطي `crossbind(config)` أداة Metro وعدًا (Promise) بالإعدادات، ينتظره Metro و Expo، لذا يغلّف الأغلفة الأخرى: فالغلاف الذي يضيف إلى الإعدادات، كغلاف الأنماط، يوضع داخله.',
    "Expo's web": 'الويب في Expo',
    "`expo start --web` and `expo export --platform web` run as they are. In an app with `react-native-web`, the config stages the web build's dependencies before Metro starts, the dev server serves the glue the page asks for, and an export puts `crossbind.js` and `crossbind.wasm` beside the page.":
        'يعمل `expo start --web` و `expo export --platform web` كما هما. وفي تطبيق فيه `react-native-web`، تجهّز الإعدادات تبعيات بناء الويب قبل بدء Metro، ويخدم خادم التطوير الكود اللاصق (glue code) الذي تطلبه الصفحة، ويضع التصدير `crossbind.js` و `crossbind.wasm` بجوار الصفحة.',
    Replace: 'الاستبدال',
    'An extension named `metro` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'ويحل محله ملحق اسمه `metro` يدرجه `crossbind.config.js`، وله تكامل خاص به.',
};
