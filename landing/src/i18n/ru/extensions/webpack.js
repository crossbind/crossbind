// The webpack extension's page, its README (extensions/webpack/README.md), in Russian, keyed by its English.
export default {
    webpack: 'webpack',
    "`crossbind()` in webpack's plugin list, and Rspack's, with the loader and the dev server's part it needs.":
        '`crossbind()` в списке плагинов webpack и Rspack вместе с нужным ему загрузчиком и частью сервера разработки.',
    npm: 'npm',
    Source: 'Исходный код',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'Оно входит в зависимости crossbind: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    "The plugin adds the rule for headers and `.rs` files, and gives the dev server the headers that isolate the page and the middleware that links and serves the glue the boot code asks for, under the public path. A production build puts `crossbind.js` and `crossbind.wasm` beside webpack's output, or where `crossbind.config.js` names.":
        'Плагин добавляет правило для заголовочных файлов и файлов `.rs`, а серверу разработки даёт заголовки изоляции страницы и middleware, которое линкует и отдаёт по публичному пути связующий код, запрошенный кодом запуска. Продакшен-сборка кладёт `crossbind.js` и `crossbind.wasm` рядом с результатом webpack или туда, куда указывает `crossbind.config.js`.',
    Replace: 'Замена',
    'An extension named `webpack` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Его место занимает расширение с именем `webpack`, которое перечислено в `crossbind.config.js` и имеет собственную интеграцию.',
};
