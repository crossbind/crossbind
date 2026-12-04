// The esbuild extension's page, its README (extensions/esbuild/README.md), in Russian, keyed by its English.
export default {
    esbuild: 'esbuild',
    "`crossbind()` in esbuild's plugin list, and Bun's.": '`crossbind()` в списке плагинов esbuild и Bun.',
    npm: 'npm',
    Source: 'Исходный код',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'Оно входит в зависимости crossbind: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    "The plugin turns header and `.rs` imports into modules and a `cargo:` import or a dependency's header into its file. After each build it puts `crossbind.js` and `crossbind.wasm` beside the build's output, or where `crossbind.config.js` names, and the page loads them from `publicPath`, or from the root. esbuild's own server sends no headers, so a multithreaded page needs a server that isolates it.":
        'Плагин превращает импорты заголовочных файлов и `.rs` в модули, а импорт `cargo:` или заголовочный файл зависимости\u00a0— в его файл. После каждой сборки он кладёт `crossbind.js` и `crossbind.wasm` рядом с результатом сборки или туда, куда указывает `crossbind.config.js`, а страница загружает их из `publicPath` или из корня. Собственный сервер esbuild не отправляет заголовков, поэтому многопоточной странице нужен сервер, который отправляет заголовки изоляции.',
    Replace: 'Замена',
    'An extension named `esbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Его место занимает расширение с именем `esbuild`, которое перечислено в `crossbind.config.js` и имеет собственную интеграцию.',
};
