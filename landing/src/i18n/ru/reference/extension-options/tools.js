// The reference's "Bundler plugins" page (src/reference/pages/extension-options/tools.js) in Russian, keyed by its English.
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
    '[Vite](/guide/vite/)': '[Vite](/guide/vite/)',
    'Browser, apps': 'Браузер, приложения',
    '[Webpack](/guide/webpack-rspack/)': '[Webpack](/guide/webpack-rspack/)',
    '[Rspack](/guide/webpack-rspack/)': '[Rspack](/guide/webpack-rspack/)',
    '[Rsbuild](/guide/rsbuild/)': '[Rsbuild](/guide/rsbuild/)',
    '[Rollup and Rolldown](/guide/rollup/)': '[Rollup и Rolldown](/guide/rollup/)',
    '[esbuild and Bun](/guide/esbuild-bun/)': '[esbuild и Bun](/guide/esbuild-bun/)',
    'Browser, apps through `app({ build })`': 'Браузер, приложения через `app({ build })`',
    '[Metro](/guide/metro/)': '[Metro](/guide/metro/)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'вокруг конфигурации: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/) и веб-сборка Expo',
    '[Next.js](/guide/nextjs/)': '[Next.js](/guide/nextjs/)',
    'around the config: `crossbind(nextConfig)`': 'вокруг конфигурации: `crossbind(nextConfig)`',
    'Browser under Turbopack or webpack, apps from its static export':
        'Браузер под Turbopack или webpack, приложения из его статического экспорта',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in, and each tool's page in the guide sets it up. A page is built for the [browser](/guide/browser/), and for an [app](/guide/apps/) as `crossbind app` runs the tool ([The tool](/reference/cli/app/#tool)). A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'Первое использование `crossbind()` инструментом решает, какая интеграция ему отвечает: crossbind приносит интеграции Vite, Rollup, Webpack, Rsbuild, esbuild, Metro и Next.js, а [другой инструмент](#own-plugin) подключается через расширение. Каждая читает `crossbind.config.js` или `crossbind.config.mjs` проекта из папки, в которой запущен инструмент, а страница каждого инструмента в руководстве описывает его настройку. Страница собирается для [браузера](/guide/browser/) и для [приложения](/guide/apps/), когда `crossbind app` запускает инструмент ([Инструмент](/reference/cli/app/#tool)). Страница без бандлера собирается через CLI: см. [Без бандлера](/guide/browser/#no-bundler).',
    'Another bundler': 'Другой бандлер',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](/reference/extension-api/languages/#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Инструмент, которого crossbind не знает, подключается через расширение, которое даёт `integration`: его `claims` говорит, какое первое использование `crossbind()` принадлежит его инструменту, а его `plugin(api)` создаёт плагин инструмента из api, которое передаёт crossbind. Инструмент без списка плагинов вместо этого принимает `crossbind(config)` вокруг своей конфигурации через `wraps` и `wrap`. Контракт описан в разделе [Интеграции](/reference/extension-api/languages/#integrations) справочника по расширениям, а `extensions/rollup` в репозитории\u00a0— самый маленький образец для копирования; перечислите своё расширение в `extensions` в `crossbind.config.js`.',
    Browser: 'Браузер',
};
