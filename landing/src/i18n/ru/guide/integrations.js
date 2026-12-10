// The Integrations page of the guide (src/guide/pages/integrations.js) in Russian, keyed by its English: its rows and what search reads.
export default {
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'Бандлеры, мобильные и десктопные фреймворки, среды выполнения и реестры пакетов, с которыми работает crossbind; каждый открывает свою настройку.',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        'Инструменты, с которыми работает crossbind,\u00a0— от бандлера в вашем проекте до реестра, откуда берётся ваш нативный код.',
    Bundlers: 'Бандлеры',
    '[{name}]({href}): {summary}': '[{name}]({href}): {summary}',
    Vite: 'Vite',
    'Saving a native file rebuilds the wasm and reloads the page':
        'Сохранение нативного файла пересобирает wasm и перезагружает страницу',
    Webpack: 'Webpack',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        'crossbind() в его плагинах, который добавляет правило загрузчика и заголовки dev-сервера',
    Rspack: 'Rspack',
    "The same crossbind(), through Rspack's Webpack-compatible API":
        'Тот же crossbind(), через совместимый с Webpack API Rspack',
    Rsbuild: 'Rsbuild',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        'crossbind() в плагинах Rsbuild, с middleware и заголовками его dev-сервера',
    Rollup: 'Rollup',
    'crossbind() in a plain Rollup or Rolldown build': 'crossbind() в обычной сборке Rollup или Rolldown',
    esbuild: 'esbuild',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        'crossbind() в плагинах esbuild, связующий код записывается рядом со сборкой',
    Bun: 'Bun',
    "The same crossbind() in Bun.build's plugins": 'Тот же crossbind() в плагинах Bun.build',
    'Next.js': 'Next.js',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        'crossbind(nextConfig) вокруг его конфигурации, под Turbopack или webpack',
    Metro: 'Metro',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles':
        'Превращает импорты заголовочных файлов, `.i` и `.rs` в модули, пока Metro собирает бандл',
    'No bundler': 'Без бандлера',
    'The CLI builds a loader and its wasm for a classic script tag':
        'CLI собирает загрузчик и его wasm для классического тега script',
    'Mobile and desktop': 'Мобильные и десктопные',
    'React Native': 'React Native',
    'Your C++ runs as native code on iOS and Android, called over JSI':
        'Ваш C++ работает как нативный код на iOS и Android, с вызовами через JSI',
    Expo: 'Expo',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        'Те же пакеты и плагин конфигурации в development build, потому что Expo Go не может загрузить C++',
    Electron: 'Electron',
    'The main process loads your C++ as a Node-API addon': 'Главный процесс загружает ваш C++ как аддон Node-API',
    Runtimes: 'Среды выполнения',
    'Node.js': 'Node.js',
    'WebAssembly, or a Node-API addon for native memory and system access':
        'WebAssembly или аддон Node-API для нативной памяти и доступа к системе',
    'Cloudflare Workers': 'Cloudflare Workers',
    'The Worker imports the loader and its wasm, and Wrangler bundles both':
        'Worker импортирует загрузчик и его wasm, а Wrangler упаковывает оба',
    wasmtime: 'wasmtime',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        'Запускает C и C++, собранные как команда WASI, и обслуживает HTTP-компонент WASI',
    Spin: 'Spin',
    'Serves the same WASI HTTP component with `spin up`': 'Обслуживает тот же HTTP-компонент WASI командой `spin up`',
    wasmCloud: 'wasmCloud',
    'Serves the same WASI HTTP component with `wash dev`': 'Обслуживает тот же HTTP-компонент WASI командой `wash dev`',
    'Package registries': 'Реестры пакетов',
    npm: 'npm',
    'Prebuilt libraries: {count} C and C++ libraries, built from pinned upstream sources':
        'Готовые библиотеки: библиотеки C и C++ ({count}), собранные из закреплённых исходников оригинальных проектов',
    'crates.io': 'crates.io',
    'Crates declared in `cargo({ … })` and imported with `cargo:`':
        'Крейты, объявленные в `cargo({ … })` и импортируемые через `cargo:`',
    ConanCenter: 'ConanCenter',
    'Packages declared in `conan({ … })`, built from source for each target':
        'Пакеты, объявленные в `conan({ … })` и собираемые из исходников под каждую целевую платформу',
    'Coding agents': 'Агенты для программирования',
    'crossbind skill': 'Навык crossbind',
    'Teaches a coding agent to check the fit, pick the integration and verify the build':
        'Учит агента для программирования проверять, подходит ли crossbind, выбирать интеграцию и проверять сборку',
    'A bundler with no plugin here can still drive the build: [Another bundler](/reference/extension-options/tools/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        'Бандлер, для которого здесь нет плагина, всё равно может управлять сборкой: на странице [Другой бандлер](/reference/extension-options/tools/#own-plugin) перечислены функции, которые вызывает плагин. По всем остальным вопросам спрашивайте в [Discussions](https://github.com/crossbind/crossbind/discussions).',
    Integrations: 'Интеграции',
};
