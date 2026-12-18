// The guide's "Webpack and Rspack" page (src/guide/pages/webpack-rspack.js) in Russian, keyed by its English.
export default {
    'Webpack and Rspack': 'Webpack и Rspack',
    "Add crossbind to a Webpack or Rspack project: crossbind() in the plugins, with the loader's rule and the dev server's headers and middleware.":
        'Добавьте crossbind в проект Webpack или Rspack: crossbind() в плагинах, с правилом загрузчика, заголовками и middleware dev-сервера.',
    "Webpack and Rspack take the same `crossbind()` in their plugins: each calls a plugin's `apply(compiler)` first, and crossbind's webpack integration answers either. It makes headers and `.rs` files modules, serves the compiled module from the dev server with the isolation headers, and writes it beside the build.":
        'Webpack и Rspack принимают один и тот же `crossbind()` в своих плагинах: каждый сначала вызывает `apply(compiler)` плагина, и интеграция crossbind с webpack отвечает обоим. Она превращает заголовочные файлы и файлы `.rs` в модули, раздаёт скомпилированный модуль из dev-сервера с заголовками изоляции и записывает его рядом со сборкой.',
    'If both webpack and Rspack have configs, set `page` to the desired tool. Include the Rspack config when selecting `rspack`.':
        'Если конфигурации есть и у webpack, и у Rspack, задайте в `page` нужный инструмент. При выборе `rspack` добавьте конфигурацию Rspack.',
    'Set up': 'Настройка',
    'Add `crossbind()` to the plugins. In Rspack:': 'Добавьте `crossbind()` в плагины. В Rspack:',
    'In Webpack, the same:': 'В Webpack так же:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'Остальная часть проекта\u00a0— `crossbind.config.js`, C++ в `src/native` и заголовочный файл, который импортирует страница,\u00a0— одинакова для всех бандлеров: см. [Браузер](/guide/browser/#setup).',
    'What crossbind() adds': 'Что добавляет crossbind()',
    'As the compiler applies it, `crossbind()` adds:': 'Когда компилятор применяет его, `crossbind()` добавляет:',
    'the rule whose loader makes headers and `.rs` files modules, and resolves `cargo:` crate imports, `conan:` header imports and bare Rust package imports;':
        'правило, загрузчик которого превращает заголовочные файлы и файлы `.rs` в модули и разрешает импорты крейтов `cargo:`, импорты заголовочных файлов `conan:` и голые импорты пакетов Rust;',
    "the dev server's isolation headers and, in front of your own middleware, the one that links and serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt`, reloading the page after a change under `nativeDir`.":
        'заголовки изоляции dev-сервера и, перед вашими собственными middleware, тот, который линкует и раздаёт `/crossbind.js`, `/crossbind.wasm` и `/crossbind.data.txt` и перезагружает страницу после изменения в `nativeDir`.',
    "The runtime loads from `output.publicPath` as webpack resolves it, `auto` included, so an app served from `/app/` finds it there. A production build writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` beside webpack's output.":
        'Рантайм загружается из `output.publicPath` так, как его разрешает webpack, включая `auto`, поэтому приложение, раздаваемое из `/app/`, находит его там. Сборка для продакшена записывает `crossbind.js`, `crossbind.wasm` и, при наличии [файлов данных](/guide/data-files/), `crossbind.data.txt` рядом с выводом webpack.',
    'Your own devServer': 'Собственный devServer',
    'A `devServer` block of your own stays as it is: crossbind adds its headers to yours, and puts its middleware in front of those your `setupMiddlewares` gives.':
        'Ваш собственный блок `devServer` остаётся как есть: crossbind добавляет свои заголовки к вашим и ставит свой middleware перед теми, что задаёт ваш `setupMiddlewares`.',
    "A header of yours named `Cross-Origin-Opener-Policy` or `Cross-Origin-Embedder-Policy` takes the place of crossbind's, and a multithreaded build needs them to be `same-origin` and `require-corp`. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        'Ваш заголовок с именем `Cross-Origin-Opener-Policy` или `Cross-Origin-Embedder-Policy` заменяет заголовок crossbind, а многопоточной сборке нужно, чтобы они были `same-origin` и `require-corp`. В продакшене их отправляет хостинг: [Потоки и worker](/guide/threads/#coop-coep).',
    'Check it': 'Проверка',
    'The dev server starts, and the page loads with no 404 for `/crossbind.js` or `/crossbind.wasm`.':
        'Dev-сервер запускается, и страница загружается без 404 для `/crossbind.js` или `/crossbind.wasm`.',
    'Saving a `.cpp` or `.h` file under `src/native` rebuilds and reloads the page.':
        'Сохранение файла `.cpp` или `.h` в `src/native` пересобирает и перезагружает страницу.',
    'The production build writes `dist/` with `crossbind.js` and `crossbind.wasm`, and `crossbind.data.txt` when data files are preloaded.':
        'Сборка для продакшена записывает в `dist/` `crossbind.js` и `crossbind.wasm`, а также `crossbind.data.txt`, если файлы данных загружаются заранее.',
    'A call into the C++ returns after `await initNative()`, and a multithreaded page has `crossOriginIsolated === true`.':
        'Вызов C++ после `await initNative()` возвращает результат, а на многопоточной странице `crossOriginIsolated === true`.',
    Pitfalls: 'Подводные камни',
    '**A rule of your own for headers.** `crossbind()` adds the rule for `.h` files; another would hand them to Babel or SWC, which cannot parse C.':
        '**Собственное правило для заголовочных файлов.** `crossbind()` добавляет правило для файлов `.h`; другое правило отдало бы их Babel или SWC, которые не умеют разбирать C.',
    '**Other isolation headers.** Values other than `same-origin` and `require-corp` in `devServer.headers` stop a multithreaded build.':
        '**Другие заголовки изоляции.** Значения, отличные от `same-origin` и `require-corp`, в `devServer.headers` останавливают многопоточную сборку.',
    '**Next.js.** Its config takes `crossbind(nextConfig)` around it, not a plugin: see [Next.js](/guide/nextjs/).':
        '**Next.js.** Его конфигурация оборачивается в `crossbind(nextConfig)`, а не получает плагин: см. [Next.js](/guide/nextjs/).',
    'A complete project: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).':
        'Готовый проект: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).',
};
