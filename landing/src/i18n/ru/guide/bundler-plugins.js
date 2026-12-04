// The guide's "Bundler plugins" page (src/guide/pages/bundler-plugins.js) in Russian, keyed by its English.
export default {
    'Bundler plugins': 'Плагины бандлеров',
    "One plugin for every tool, crossbind(): in the plugin lists of Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild and Bun, around Metro's and Next.js's configs, and how another tool joins.":
        'Один плагин для всех инструментов, crossbind(): в списках плагинов Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild и Bun, вокруг конфигураций Metro и Next.js, и как подключается другой инструмент.',
    "One plugin serves every tool: `crossbind()`. It turns each header and `.rs` file you import into a JavaScript module. For the web it also compiles the wasm while you develop and emits it with your bundle; in a React Native app, the app's Xcode and Gradle builds compile the native code.":
        'Один плагин обслуживает все инструменты: `crossbind()`. Он превращает каждый импортируемый заголовочный файл и файл `.rs` в модуль JavaScript. Для веба он также компилирует wasm во время разработки и выпускает его вместе с бандлом; в приложении React Native нативный код компилируют сборки Xcode и Gradle самого приложения.',
    'What each tool takes': 'Что принимает каждый инструмент',
    Tool: 'Инструмент',
    'Where `crossbind()` goes': 'Куда ставится `crossbind()`',
    'Builds for': 'Для чего собирает',
    '[Vite](#vite)': '[Vite](#vite)',
    '[Browser](/guide/browser/) and [Apps](/guide/apps/)': '[Браузер](/guide/browser/) и [Приложения](/guide/apps/)',
    '[Webpack](#webpack)': '[Webpack](#webpack)',
    Browser: 'Браузер',
    '[Rspack](#rspack)': '[Rspack](#rspack)',
    '[Rsbuild](#rsbuild)': '[Rsbuild](#rsbuild)',
    '[Rollup](#rollup) and Rolldown': '[Rollup](#rollup) и Rolldown',
    '[esbuild](#esbuild) and Bun': '[esbuild](#esbuild) и Bun',
    '[Metro](#metro)': '[Metro](#metro)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'вокруг конфигурации: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/) и веб-сборка Expo',
    '[Next.js](#nextjs)': '[Next.js](#nextjs)',
    'around the config: `crossbind(nextConfig)`': 'вокруг конфигурации: `crossbind(nextConfig)`',
    'Browser, under Turbopack or webpack': 'Браузер, под Turbopack или webpack',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in. A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'Первое использование `crossbind()` инструментом решает, какая интеграция ему отвечает: crossbind приносит интеграции Vite, Rollup, Webpack, Rsbuild, esbuild, Metro и Next.js, а [другой инструмент](#own-plugin) подключается через расширение. Каждая читает `crossbind.config.js` или `crossbind.config.mjs` проекта из папки, в которой запущен инструмент. Страница без бандлера собирается через CLI: см. [Без бандлера](/guide/browser/#no-bundler).',
    Vite: 'Vite',
    "It sits next to your framework's plugin; React, Vue and Svelte need nothing more.":
        'Он стоит рядом с плагином вашего фреймворка; React, Vue и Svelte больше ничего не нужно.',
    Webpack: 'Webpack',
    "As the compiler applies it, `crossbind()` adds the rule that makes headers and `.rs` files modules, and the dev server's COOP/COEP headers and the middleware that serves the compiled module. A `devServer` block of your own stays as it is: crossbind's headers join its `headers`, and its middleware goes in front of your `setupMiddlewares`.":
        'Когда компилятор применяет `crossbind()`, тот добавляет правило, которое делает заголовочные файлы и файлы `.rs` модулями, заголовки COOP/COEP dev-сервера и middleware, которое отдаёт скомпилированный модуль. Ваш собственный блок `devServer` остаётся как есть: заголовки crossbind добавляются к его `headers`, а его middleware ставится перед вашим `setupMiddlewares`.',
    Rspack: 'Rspack',
    'Rspack takes the same plugin through its Webpack-compatible API.':
        'Rspack принимает тот же плагин через свой совместимый с Webpack API.',
    Rsbuild: 'Rsbuild',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`: from there it builds the page on Rsbuild's Rspack, gives the dev and preview servers COOP/COEP, and the dev server the middleware that serves the compiled module.":
        'Он ставится в собственные `plugins` Rsbuild, а не в `tools.rspack`: оттуда он собирает страницу на Rspack внутри Rsbuild, даёт dev- и preview-серверам COOP/COEP, а dev-серверу\u00a0— middleware, которое отдаёт скомпилированный модуль.',
    Rollup: 'Rollup',
    'For a plain Rollup or Rolldown build. Rollup has no dev server: `rollup -c -w` rebuilds the wasm when a native file changes, and nothing reloads a page.':
        'Для обычной сборки Rollup или Rolldown. У Rollup нет dev-сервера: `rollup -c -w` пересобирает wasm при изменении нативного файла, но страницу ничто не перезагружает.',
    'The bundle step writes `crossbind.js` and `crossbind.wasm` into the output directory. Plain Rollup has no base path, so the generated code loads them from the site root.':
        'Шаг бандлинга записывает `crossbind.js` и `crossbind.wasm` в папку результатов. У обычного Rollup нет базового пути, поэтому сгенерированный код загружает их из корня сайта.',
    'esbuild and Bun': 'esbuild и Bun',
    'Bun, from 1.2.22, takes the same plugin in `Bun.build`:':
        'Bun начиная с 1.2.22 принимает тот же плагин в `Bun.build`:',
    "Each build writes `crossbind.js` and `crossbind.wasm` beside its output, and the page loads them from `publicPath`, or from the site root. esbuild's own server sends no headers, so a multithreaded page needs a server that does.":
        'Каждая сборка записывает `crossbind.js` и `crossbind.wasm` рядом со своим результатом, а страница загружает их из `publicPath` или из корня сайта. Собственный сервер esbuild не отправляет заголовков, поэтому многопоточной странице нужен сервер, который их отправляет.',
    Metro: 'Metro',
    'Metro has no plugin list, so `crossbind()` wraps its config, as the outermost wrapper. It is set up with the rest of a React Native app: see [React Native](/guide/react-native/#metro), and [Expo](/guide/react-native/#expo) for the web build it makes as well.':
        'У Metro нет списка плагинов, поэтому `crossbind()` оборачивает его конфигурацию как самая внешняя обёртка. Он настраивается вместе с остальным приложением React Native: см. [React Native](/guide/react-native/#metro), а также [Expo](/guide/react-native/#expo)\u00a0— для веб-сборки, которую он тоже создаёт.',
    'Next.js': 'Next.js',
    'Next.js has no plugin list either, so `crossbind()` wraps its config, from Next 16, under Turbopack or webpack.':
        'У Next.js тоже нет списка плагинов, поэтому `crossbind()` оборачивает его конфигурацию, начиная с Next 16, под Turbopack или webpack.',
    'The C++ runs in the browser, so call it from a client component, `initNative()` in an effect. `next build` puts the compiled module under `/_next/static/crossbind/`, `next dev` serves it as the page asks, and a multithreaded page gets COOP/COEP on every route. Under Turbopack, `next dev` finds a new `cargo:` import or package header after a restart.':
        'C++ работает в браузере, поэтому вызывайте его из клиентского компонента, а `initNative()`\u00a0— в эффекте. `next build` кладёт скомпилированный модуль в `/_next/static/crossbind/`, `next dev` отдаёт его по запросу страницы, а многопоточная страница получает COOP/COEP на каждом маршруте. Под Turbopack `next dev` находит новый импорт `cargo:` или заголовочный файл пакета после перезапуска.',
    'Another bundler': 'Другой бандлер',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Инструмент, которого crossbind не знает, подключается через расширение, которое даёт `integration`: его `claims` говорит, какое первое использование `crossbind()` принадлежит его инструменту, а его `plugin(api)` создаёт плагин инструмента из api, которое передаёт crossbind. Инструмент без списка плагинов вместо этого принимает `crossbind(config)` вокруг своей конфигурации через `wraps` и `wrap`. Контракт описан в разделе [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) справочника по расширениям, а `extensions/rollup` в репозитории\u00a0— самый маленький образец для копирования; перечислите своё расширение в `extensions` в `crossbind.config.js`.',
};
