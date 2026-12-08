// The Integrations page of the guide (src/guide/pages/integrations.js) in Russian, keyed by its English: its rows and what search reads.
export default {
    Integrations: 'Интеграции',
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'Бандлеры, мобильные и десктопные фреймворки, среды выполнения и реестры пакетов, с которыми работает crossbind; каждый открывает свою настройку.',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        'Инструменты, с которыми работает crossbind,\u00a0— от бандлера в вашем проекте до реестра, откуда берётся ваш нативный код.',
    Bundlers: 'Бандлеры',
    'Saving a native file rebuilds the wasm and reloads the page':
        'Сохранение нативного файла пересобирает wasm и перезагружает страницу',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        'crossbind() в его плагинах, который добавляет правило загрузчика и заголовки dev-сервера',
    "The same crossbind(), through Rspack's Webpack-compatible API":
        'Тот же crossbind(), через совместимый с Webpack API Rspack',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        'crossbind() в плагинах Rsbuild, с middleware и заголовками его dev-сервера',
    'crossbind() in a plain Rollup or Rolldown build': 'crossbind() в обычной сборке Rollup или Rolldown',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        'crossbind() в плагинах esbuild, связующий код записывается рядом со сборкой',
    "The same crossbind() in Bun.build's plugins": 'Тот же crossbind() в плагинах Bun.build',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        'crossbind(nextConfig) вокруг его конфигурации, под Turbopack или webpack',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles':
        'Превращает импорты заголовочных файлов, `.i` и `.rs` в модули, пока Metro собирает бандл',
    'The CLI builds a loader and its wasm for a classic script tag':
        'CLI собирает загрузчик и его wasm для классического тега script',
    'Mobile and desktop': 'Мобильные и десктопные',
    'Your C++ runs as native code on iOS and Android, called over JSI':
        'Ваш C++ работает как нативный код на iOS и Android, с вызовами через JSI',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        'Те же пакеты и плагин конфигурации в development build, потому что Expo Go не может загрузить C++',
    'The main process loads your C++ as a Node-API addon': 'Главный процесс загружает ваш C++ как аддон Node-API',
    Runtimes: 'Среды выполнения',
    'WebAssembly, or a Node-API addon for native memory and system access':
        'WebAssembly или аддон Node-API для нативной памяти и доступа к системе',
    'The Worker imports the loader and its wasm, and Wrangler bundles both':
        'Worker импортирует загрузчик и его wasm, а Wrangler упаковывает оба',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        'Запускает C и C++, собранные как команда WASI, и обслуживает HTTP-компонент WASI',
    'Serves the same WASI HTTP component with `spin up`': 'Обслуживает тот же HTTP-компонент WASI командой `spin up`',
    'Serves the same WASI HTTP component with `wash dev`': 'Обслуживает тот же HTTP-компонент WASI командой `wash dev`',
    'Package registries': 'Реестры пакетов',
    'The crossbind ports: {count} C and C++ libraries, prebuilt from pinned upstream sources':
        'Порты crossbind: готовые библиотеки C и C++ ({count}), собранные из закреплённых исходников оригинальных проектов',
    'Crates declared in `cargo({ … })` and imported with `cargo:`':
        'Крейты, объявленные в `cargo({ … })` и импортируемые через `cargo:`',
    'Packages declared in `conan({ … })`, built from source for each target':
        'Пакеты, объявленные в `conan({ … })` и собираемые из исходников под каждую целевую платформу',
    'Coding agents': 'Агенты для программирования',
    'Teaches a coding agent to check the fit, pick the integration and verify the build':
        'Учит агента для программирования проверять, подходит ли crossbind, выбирать интеграцию и проверять сборку',
    '[{name}]({href}): {summary}': '[{name}]({href}): {summary}',
    Vite: 'Vite',
    Webpack: 'Webpack',
    Rspack: 'Rspack',
    Rsbuild: 'Rsbuild',
    Rollup: 'Rollup',
    esbuild: 'esbuild',
    Bun: 'Bun',
    'Next.js': 'Next.js',
    Metro: 'Metro',
    'No bundler': 'Без бандлера',
    'React Native': 'React Native',
    Expo: 'Expo',
    Electron: 'Electron',
    'Node.js': 'Node.js',
    'Cloudflare Workers': 'Cloudflare Workers',
    wasmtime: 'wasmtime',
    Spin: 'Spin',
    wasmCloud: 'wasmCloud',
    npm: 'npm',
    'crates.io': 'crates.io',
    ConanCenter: 'ConanCenter',
    'crossbind skill': 'Навык crossbind',
    'A bundler with no plugin here can still drive the build: [Another bundler](/guide/bundler-plugins/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        'Бандлер, для которого здесь нет плагина, всё равно может управлять сборкой: на странице [Другой бандлер](/guide/bundler-plugins/#own-plugin) перечислены функции, которые вызывает плагин. По всем остальным вопросам спрашивайте в [Discussions](https://github.com/crossbind/crossbind/discussions).',
};
