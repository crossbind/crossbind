// The rsbuild extension's page, its README (extensions/rsbuild/README.md), in Russian, keyed by its English.
export default {
    rsbuild: 'rsbuild',
    "`crossbind()` in Rsbuild's plugin list.": '`crossbind()` в списке плагинов Rsbuild.',
    npm: 'npm',
    Source: 'Исходный код',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'Оно входит в зависимости crossbind: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    "Rsbuild builds with Rspack, on which crossbind's webpack extension builds the page: it adds the rule for headers and `.rs` files and puts `crossbind.js` and `crossbind.wasm` beside the production build. Rsbuild's dev and preview servers send the headers that isolate the page, and the dev server gets the middleware that links and serves the glue the boot code asks for, and reloads the page after a native source changes.":
        'Rsbuild собирает через Rspack, на котором страницу собирает расширение webpack из crossbind: оно добавляет правило для заголовочных файлов и файлов `.rs` и кладёт `crossbind.js` и `crossbind.wasm` рядом с продакшен-сборкой. Серверы разработки и предпросмотра Rsbuild отправляют заголовки изоляции страницы, а сервер разработки получает middleware, которое линкует и отдаёт связующий код, запрошенный кодом запуска, и перезагружает страницу после изменения нативного исходника.',
    Replace: 'Замена',
    'An extension named `rsbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Его место занимает расширение с именем `rsbuild`, которое перечислено в `crossbind.config.js` и имеет собственную интеграцию.',
};
