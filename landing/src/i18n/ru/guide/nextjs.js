// The guide's "Next.js" page (src/guide/pages/nextjs.js) in Russian, keyed by its English.
export default {
    'Next.js': 'Next.js',
    'Add crossbind to a Next.js app: crossbind(nextConfig) around its config, under Turbopack or webpack, with the C++ called from a client component.':
        'Добавьте crossbind в приложение Next.js: crossbind(nextConfig) вокруг его конфигурации, с Turbopack или webpack, а C++ вызывается из клиентского компонента.',
    'Next.js has no plugin list, so `crossbind()` wraps its config, from Next 16, under Turbopack, its default, or webpack (`--webpack`). The C++ runs in the browser, so a client component calls it.':
        'У Next.js нет списка плагинов, поэтому `crossbind()` оборачивает его конфигурацию, начиная с Next 16, с Turbopack, который используется по умолчанию, или с webpack (`--webpack`). C++ выполняется в браузере, поэтому его вызывает клиентский компонент.',
    'Set up': 'Настройка',
    'A CommonJS config takes it the same way, `module.exports = crossbind(nextConfig)`, and a config that is a function stays one: `crossbind((phase) => ({ ... }))`. The App Router and the Pages Router take it alike.':
        'Конфигурация CommonJS принимает его так же, `module.exports = crossbind(nextConfig)`, а конфигурация-функция остаётся функцией: `crossbind((phase) => ({ ... }))`. App Router и Pages Router принимают его одинаково.',
    'Call the C++ from a client component, `initNative()` in an effect:':
        'Вызывайте C++ из клиентского компонента, а `initNative()`\u00a0— в эффекте:',
    'What the wrapper adds': 'Что добавляет обёртка',
    '`next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, which `next start` serves.':
        '`next build` помещает `crossbind.js` и `crossbind.wasm` в `/_next/static/crossbind/`, откуда их раздаёт `next start`.',
    '`next dev` serves the debug glue under `/_crossbind/`, linked again after a C++ change as the page asks for it: reload the page.':
        '`next dev` раздаёт отладочный связующий код по пути `/_crossbind/` и заново линкует его после изменения C++, когда страница его запрашивает: перезагрузите страницу.',
    "A multithreaded page, with `target.runtime: 'mt'`, gets the isolation headers on every route, from `next dev` and `next start`. A static export (`output: 'export'`) has no server, so its host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        "Многопоточная страница с `target.runtime: 'mt'` получает заголовки изоляции на каждом маршруте от `next dev` и `next start`. У статического экспорта (`output: 'export'`) нет сервера, поэтому их отправляет хостинг: [Потоки и worker](/guide/threads/#coop-coep).",
    "Beside your own keys, the wrapper adds Turbopack's `rules` and `resolveAlias`, the `webpack` hook, under `next dev` a `rewrites` entry for `/_crossbind/:file`, the isolation `headers` for an `mt` build, and `compiler.runAfterProductionCompile`, which runs after yours.":
        'Помимо ваших собственных ключей обёртка добавляет `rules` и `resolveAlias` для Turbopack, хук `webpack`, при `next dev`\u00a0— запись `rewrites` для `/_crossbind/:file`, `headers` изоляции для сборки `mt` и `compiler.runAfterProductionCompile`, который выполняется после вашего.',
    'C++ on the server, and apps': 'C++ на сервере и приложения',
    "The wrapper builds the browser's wasm. A route handler or a server component that needs C++ on the server uses a Node build: see [Node.js](/guide/node/). `crossbind app build` makes a desktop or mobile app of the site's static export, its C++ running natively in the app: see [Apps](/guide/apps/), and [The tool](/reference/cli/app/#tool) for how it runs Next.":
        'Обёртка собирает wasm для браузера. Обработчик маршрута или серверный компонент, которому нужен C++ на сервере, использует сборку для Node: см. [Node.js](/guide/node/). `crossbind app build` делает из статического экспорта сайта десктопное или мобильное приложение, в котором C++ работает нативно: см. [Приложения](/guide/apps/), а о том, как он запускает Next,\u00a0— [Инструмент](/reference/cli/app/#tool).',
    'Check it': 'Проверка',
    '`npx next dev`: the C++ call returns, and the glue answers 200 at `/_crossbind/crossbind.js`.':
        '`npx next dev`: вызов C++ возвращает результат, а связующий код отвечает 200 по адресу `/_crossbind/crossbind.js`.',
    '`npx next build`: `.next/static/crossbind/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx next build`: в `.next/static/crossbind/` лежат `crossbind.js` и `crossbind.wasm`.',
    '`npx next start`: the same page works.': '`npx next start`: та же страница работает.',
    'Both again with `--webpack`, if the project builds with webpack.':
        'Обе команды ещё раз с `--webpack`, если проект собирается с webpack.',
    Pitfalls: 'Подводные камни',
    '**A server component calling C++.** Call it from a client component, `initNative()` in an effect.':
        '**Серверный компонент вызывает C++.** Вызывайте его из клиентского компонента, а `initNative()`\u00a0— в эффекте.',
    "**A new import under Turbopack.** Turbopack takes `cargo:` imports and dependencies' headers as the config loads: after adding one, restart `next dev`.":
        '**Новый импорт с Turbopack.** Turbopack учитывает импорты `cargo:` и заголовочные файлы зависимостей при загрузке конфигурации: после добавления нового перезапустите `next dev`.',
    '**Another host name.** Next refuses its `/_next/*` files to a dev server opened by a host name other than its own, as `127.0.0.1` for one on `localhost`: open the host it prints, or set `allowedDevOrigins`.':
        '**Другое имя хоста.** Next не отдаёт свои файлы `/_next/*` dev-серверу, открытому по другому имени хоста, например `127.0.0.1` для сервера на `localhost`: откройте хост, который он выводит, или задайте `allowedDevOrigins`.',
    '**Next 15 or older.** `crossbind(nextConfig)` needs Next 16: its build hook and its dev output folder.':
        '**Next 15 или более ранние версии.** `crossbind(nextConfig)` нужен Next 16: его хук сборки и его папка вывода для разработки.',
};
