// The guide's "Rsbuild" page (src/guide/pages/rsbuild.js) in Russian, keyed by its English.
export default {
    Rsbuild: 'Rsbuild',
    "Add crossbind to an Rsbuild project: crossbind() in Rsbuild's plugins, built on its Rspack, with the dev and preview servers' headers.":
        'Добавьте crossbind в проект Rsbuild: crossbind() в плагинах Rsbuild, сборка на его Rspack и заголовки серверов разработки и предпросмотра.',
    "`crossbind()` in Rsbuild's plugins builds the page on Rsbuild's Rspack, in each web environment, and gives Rsbuild's dev and preview servers what the page needs. It takes Rsbuild 2, with any of its framework plugins.":
        '`crossbind()` в плагинах Rsbuild собирает страницу на Rspack из Rsbuild в каждом веб-окружении и даёт серверам разработки и предпросмотра Rsbuild то, что нужно странице. Он работает с Rsbuild 2 и любым из его плагинов фреймворков.',
    'Set up': 'Настройка',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`. Rspack without Rsbuild takes it as Webpack does: see [Webpack and Rspack](/guide/webpack-rspack/). The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'Он указывается в собственных `plugins` Rsbuild, а не в `tools.rspack`. Rspack без Rsbuild принимает его так же, как Webpack: см. [Webpack и Rspack](/guide/webpack-rspack/). Остальная часть проекта одинакова для всех бандлеров: [Браузер](/guide/browser/#setup).',
    'What crossbind() adds': 'Что добавляет crossbind()',
    'Header and `.rs` imports become modules in every web environment.':
        'Импорты заголовочных файлов и `.rs` становятся модулями в каждом веб-окружении.',
    '`rsbuild build` puts `crossbind.js` and `crossbind.wasm` beside the build.':
        '`rsbuild build` помещает `crossbind.js` и `crossbind.wasm` рядом со сборкой.',
    '`rsbuild dev` serves the glue, links it again and reloads the page after a C++ change, and sends the isolation headers; `rsbuild preview` sends them too. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).':
        '`rsbuild dev` раздаёт связующий код, заново линкует его и перезагружает страницу после изменения C++ и отправляет заголовки изоляции; `rsbuild preview` тоже их отправляет. В продакшене их отправляет хостинг: [Потоки и worker](/guide/threads/#coop-coep).',
    'Check it': 'Проверка',
    "`npx rsbuild dev`: the page's C++ call returns, with no 404 for `/crossbind.js` or `/crossbind.wasm`.":
        '`npx rsbuild dev`: вызов C++ на странице возвращает результат, без 404 для `/crossbind.js` или `/crossbind.wasm`.',
    '`npx rsbuild build`: `dist/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx rsbuild build`: в `dist/` лежат `crossbind.js` и `crossbind.wasm`.',
    '`npx rsbuild preview`: the same page works from the build.':
        '`npx rsbuild preview`: та же страница работает из сборки.',
    Pitfalls: 'Подводные камни',
    "**The plugin among Rspack's tools.** In `tools.rspack.plugins` it builds, as Webpack's integration, but Rsbuild's servers get neither the glue's middleware nor the headers: put it in `plugins`.":
        '**Плагин среди инструментов Rspack.** В `tools.rspack.plugins` он собирает, как интеграция с Webpack, но серверы Rsbuild не получают ни middleware связующего кода, ни заголовков: укажите его в `plugins`.',
    '**A server environment.** crossbind adds its part to web environments only: the C++ runs in the browser.':
        '**Серверное окружение.** crossbind добавляет свою часть только в веб-окружения: C++ выполняется в браузере.',
};
