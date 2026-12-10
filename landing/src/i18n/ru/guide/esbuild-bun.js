// The guide's "esbuild and Bun" page (src/guide/pages/esbuild-bun.js) in Russian, keyed by its English.
export default {
    'esbuild and Bun': 'esbuild и Bun',
    "Add crossbind to a build script of esbuild's JS API or of Bun.build: crossbind() in the plugins, and the glue written beside the output.":
        'Добавьте crossbind в скрипт сборки на JS API esbuild или Bun.build: crossbind() в плагинах, а связующий код записывается рядом с результатом сборки.',
    "esbuild's JS API and `Bun.build` take `crossbind()` in their plugins. Header and `.rs` imports become modules, a `cargo:` import or a dependency's header resolves to its file, and each build writes `crossbind.js` and `crossbind.wasm` beside its output.":
        'JS API esbuild и `Bun.build` принимают `crossbind()` в своих плагинах. Импорты заголовочных файлов и `.rs` становятся модулями, импорт `cargo:` или заголовочный файл зависимости разрешается в свой файл, и каждая сборка записывает `crossbind.js` и `crossbind.wasm` рядом со своим результатом.',
    'Set up': 'Настройка',
    'esbuild 0.17 or later takes it through its JS API (`esbuild.build`, `esbuild.context`), with `bundle: true`; its command line alone takes no plugins:':
        'esbuild 0.17 или новее принимает его через JS API (`esbuild.build`, `esbuild.context`) с `bundle: true`; одна только его командная строка плагинов не принимает:',
    'Bun 1.2.22 or later, through `Bun.build`:': 'Bun 1.2.22 или новее, через `Bun.build`:',
    "The page loads the glue from the build's `publicPath`, or from the site root: set `publicPath` when `outdir` is served from a subfolder. The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'Страница загружает связующий код из `publicPath` сборки или из корня сайта: задайте `publicPath`, когда `outdir` раздаётся из подпапки. Остальная часть проекта одинакова для всех бандлеров: [Браузер](/guide/browser/#setup).',
    "As an app's page": 'Как страница приложения',
    "No config file shows crossbind which script builds the page, so `crossbind.config.js` names it, as `app({ build: ['node', 'build.mjs'] })` or `['bun', 'build.bun.mjs']` ([Apps](/guide/apps/)). The script runs with the app's platform in `CROSSBIND_APP_PLATFORM`, and `crossbind()` builds the app's host and puts the page into the app once the build has written it, beside the build's `outdir`. `crossbind app dev` runs the script anew at each edit and serves the page itself: [The tool](/reference/cli/app/#tool).":
        "Ни один файл конфигурации не показывает crossbind, какой скрипт собирает страницу, поэтому его называет `crossbind.config.js`, например `app({ build: ['node', 'build.mjs'] })` или `['bun', 'build.bun.mjs']` ([Приложения](/guide/apps/)). Скрипт запускается с платформой приложения в `CROSSBIND_APP_PLATFORM`, а `crossbind()` собирает хост приложения и помещает страницу в приложение, как только сборка её запишет, рядом с `outdir` сборки. `crossbind app dev` заново запускает скрипт при каждой правке и сам раздаёт страницу: [Инструмент](/reference/cli/app/#tool).",
    Threads: 'Потоки',
    "esbuild's `serve` sends no headers of yours, so a multithreaded page needs another server in development, any static server that sends the two, as `serve` with a `serve.json`, and the host's headers in production: [Threads and workers](/guide/threads/#coop-coep).":
        '`serve` из esbuild не отправляет ваши заголовки, поэтому многопоточной странице при разработке нужен другой сервер, любой статический сервер, который отправляет оба заголовка, например `serve` с `serve.json`, а в продакшене\u00a0— заголовки хостинга: [Потоки и worker](/guide/threads/#coop-coep).',
    'Check it': 'Проверка',
    'The build exits 0, and `dist/` holds the bundle, `crossbind.js` and `crossbind.wasm`.':
        'Сборка завершается с кодом 0, а в `dist/` лежат бандл, `crossbind.js` и `crossbind.wasm`.',
    "Served with the page's `index.html`, the C++ call returns.":
        'Если раздать её вместе с `index.html` страницы, вызов C++ возвращает результат.',
    Pitfalls: 'Подводные камни',
    '**No bundling.** With `bundle: false`, esbuild leaves the header import as it is, and the browser cannot load a header.':
        '**Без бандлинга.** С `bundle: false` esbuild оставляет импорт заголовочного файла как есть, а браузер не может загрузить заголовочный файл.',
    '**Bun before 1.2.22.** The plugin links in `onEnd`, which Bun added in 1.2.22: an older Bun stops the build.':
        '**Bun до 1.2.22.** Плагин линкует в `onEnd`, который появился в Bun 1.2.22: более старый Bun останавливает сборку.',
    '**Watch mode.** `context.watch()` builds again and relinks after a C++ edit; reload the page for the new wasm.':
        '**Режим наблюдения.** `context.watch()` пересобирает и заново линкует после правки C++; перезагрузите страницу, чтобы получить новый wasm.',
};
