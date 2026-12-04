// The metro extension's page, its README (extensions/metro/README.md), in Russian, keyed by its English.
export default {
    metro: 'metro',
    "`crossbind(config)` around Metro's config, for React Native and Expo apps and Expo's web.":
        '`crossbind(config)` вокруг конфигурации Metro для приложений React Native и Expo и веб-версии Expo.',
    npm: 'npm',
    Source: 'Исходный код',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'Оно входит в зависимости crossbind: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for, so it wraps the others: a wrapper that adds to the config, as one for styles does, goes inside it.':
        '`crossbind(config)` отдаёт Metro промис конфигурации, который Metro и Expo дожидаются, поэтому он оборачивает остальные: обёртка, которая дополняет конфигурацию, например для стилей, ставится внутрь него.',
    "Expo's web": 'Веб-версия Expo',
    "`expo start --web` and `expo export --platform web` run as they are. In an app with `react-native-web`, the config stages the web build's dependencies before Metro starts, the dev server serves the glue the page asks for, and an export puts `crossbind.js` and `crossbind.wasm` beside the page.":
        '`expo start --web` и `expo export --platform web` работают как есть. В приложении с `react-native-web` конфигурация готовит зависимости веб-сборки до запуска Metro, сервер разработки отдаёт связующий код, который запрашивает страница, а экспорт кладёт `crossbind.js` и `crossbind.wasm` рядом со страницей.',
    Replace: 'Замена',
    'An extension named `metro` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Его место занимает расширение с именем `metro`, которое перечислено в `crossbind.config.js` и имеет собственную интеграцию.',
};
