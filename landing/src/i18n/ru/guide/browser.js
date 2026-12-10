// The guide's "Browser" page (src/guide/pages/browser.js) in Russian, keyed by its English.
export default {
    Browser: 'Браузер',
    'WebAssembly in the browser: setup, a page without a bundler, workers and production hosting.':
        'WebAssembly в браузере: настройка, страница без бандлера, worker и хостинг в продакшене.',
    'In the browser your C++ runs as WebAssembly behind a JavaScript loader. A [bundler plugin](/reference/extension-options/tools/) turns each header you import into a module and ships the wasm with your bundle; without a bundler, the CLI builds both for a `<script>` tag.':
        'В браузере ваш C++ работает как WebAssembly за загрузчиком JavaScript. [Плагин бандлера](/reference/extension-options/tools/) превращает каждый импортируемый заголовочный файл в модуль и поставляет wasm вместе с бандлом; без бандлера CLI собирает и то и другое для тега `<script>`.',
    Setup: 'Настройка',
    'A browser project needs the plugin for its bundler, a `crossbind.config.js` at the root and a header imported from app code. The scaffolder sets up all three for React, Vue or Svelte on Vite, React on Rspack, or a page with no bundler:':
        'Браузерному проекту нужны плагин для его бандлера, `crossbind.config.js` в корне и заголовочный файл, импортируемый из кода приложения. Генератор проекта настраивает всё это для React, Vue или Svelte на Vite, React на Rspack или страницы без бандлера:',
    'In an existing app, add `crossbind()` to your bundler ([Bundler plugins](/reference/extension-options/tools/)) and this config:':
        'В существующем приложении добавьте `crossbind()` в бандлер ([Плагины бандлеров](/reference/extension-options/tools/)) и эту конфигурацию:',
    'C++ lives in `src/native`. Import a header and call `initNative()` once:':
        'C++ находится в `src/native`. Импортируйте заголовочный файл и один раз вызовите `initNative()`:',
    'Calls return promises because the module runs in a Web Worker by default; see [Workers and storage](#runtime).':
        'Вызовы возвращают промисы, потому что модуль по умолчанию работает в Web Worker; см. [Worker и хранилище](#runtime).',
    'No bundler': 'Без бандлера',
    'A static page builds with the CLI and loads the result with a `<script>` tag. Point `paths.output` at the folder you serve and build for the browser:':
        'Статическая страница собирается через CLI и загружает результат тегом `<script>`. Укажите в `paths.output` папку, которую вы раздаёте, и соберите для браузера:',
    'That writes `dist/my-app-wasm-wasm32-st-release.browser.js` and its `.wasm`. Load the script with a classic `<script>` tag: it defines a global `initNative`. `path` says where the files are, relative to the page.':
        'Это запишет `dist/my-app-wasm-wasm32-st-release.browser.js` и его `.wasm`. Загрузите скрипт классическим тегом `<script>`: он определяет глобальный `initNative`. `path` говорит, где лежат файлы, относительно страницы.',
    'Without a bundler, the build binds every `.h` file in `src/native`, and a library reaches the page through a header of your own. There is no dev server and no rebuild on save.':
        'Без бандлера сборка делает доступными все файлы `.h` в `src/native`, а библиотека попадает на страницу через ваш собственный заголовочный файл. Нет ни dev-сервера, ни пересборки при сохранении.',
    'Any static server shows the page, as `npx serve` does. Deploy the `dist` folder with it: the page loads its files from there. A multithreaded build (`-r mt`) also needs the [isolation headers](/guide/threads/#coop-coep), which `serve` takes from a `serve.json` in the folder it starts in.':
        'Страницу покажет любой статический сервер, например `npx serve`. Разверните вместе с ним папку `dist`: страница загружает свои файлы оттуда. Многопоточной сборке (`-r mt`) также нужны [заголовки изоляции](/guide/threads/#coop-coep), которые `serve` берёт из файла `serve.json` в папке, где он запускается.',
    'Workers and storage': 'Worker и хранилище',
    "In a browser, `initNative()` starts the module in a Web Worker. The page never blocks on C++, and every call returns a promise, construction included (`await new X()`). Set `dts: 'promise'` in `crossbind.config.js` so the generated types say the same.":
        "В браузере `initNative()` запускает модуль в Web Worker. Страница никогда не блокируется на C++, а каждый вызов возвращает промис, включая создание объектов (`await new X()`). Задайте `dts: 'promise'` в `crossbind.config.js`, чтобы сгенерированные типы говорили то же самое.",
    'Pass `useWorker: false` to keep the module on the page thread, where calls return their values directly and a long call blocks the page:':
        'Передайте `useWorker: false`, чтобы оставить модуль в потоке страницы, где вызовы возвращают значения напрямую, а долгий вызов блокирует страницу:',
    "Files under `/opfs/<app>/` survive a reload; OPFS needs the worker and is on by default only in `mt` builds. Files under `/memfs/<app>/` last for the session. More in [Files](/guide/files/). `useWorker` and `runtime: 'mt'` are independent choices ([Threads and workers](/guide/threads/)).":
        "Файлы в `/opfs/<app>/` переживают перезагрузку; OPFS требует worker и включена по умолчанию только в сборках `mt`. Файлы в `/memfs/<app>/` живут до конца сессии. Подробнее\u00a0— в разделе [Файлы](/guide/files/). `useWorker` и `runtime: 'mt'`\u00a0— независимые решения ([Потоки и worker](/guide/threads/)).",
    Development: 'Разработка',
    'The first dev start compiles in Docker (or on a [remote runner](/guide/remote-builds/)) and takes a while; later starts reuse the cache in `.crossbind/`. Dev servers build debug, production builds release.':
        'Первый запуск dev-сервера компилирует в Docker (или на [удалённом раннере](/guide/remote-builds/)) и занимает некоторое время; последующие запуски используют кеш в `.crossbind/`. Dev-серверы собирают debug, сборки для продакшена\u00a0— release.',
    'Saving a header, a C++ source or a `.rs` file in `src/native` rebuilds and reloads the page. The Vite and webpack dev servers, and `vite preview`, send the COOP/COEP headers, so a multithreaded build runs locally.':
        'Сохранение заголовочного файла, исходника C++ или файла `.rs` в `src/native` пересобирает и перезагружает страницу. Dev-серверы Vite и webpack, а также `vite preview` отправляют заголовки COOP/COEP, поэтому многопоточная сборка работает локально.',
    'Production build': 'Сборка для продакшена',
    "A production build (`vite build`, `rspack build` or webpack) writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` to the output folder. Deploy them with the bundle. They load from Vite's `base` or webpack's `output.publicPath`, so an app on a sub-path finds them.":
        'Сборка для продакшена (`vite build`, `rspack build` или webpack) записывает в папку результатов `crossbind.js`, `crossbind.wasm` и, при наличии [файлов данных](/guide/data-files/), `crossbind.data.txt`. Разворачивайте их вместе с бандлом. Они загружаются из `base` Vite или `output.publicPath` webpack, поэтому приложение на подпути их находит.',
    "A single-threaded build needs no special headers. A `runtime: 'mt'` build needs `SharedArrayBuffer`, which browsers enable only on a cross-origin isolated page, so the production host has to send:":
        "Однопоточной сборке особые заголовки не нужны. Сборке с `runtime: 'mt'` нужен `SharedArrayBuffer`, который браузеры включают только на странице с изоляцией между источниками (cross-origin isolated), поэтому хостинг в продакшене должен отправлять:",
    'Without them the module fails to start; `crossOriginIsolated` must be `true` in the console of the deployed page. [Threads and workers](/guide/threads/#coop-coep) shows how each host sends them. GitHub Pages cannot, so a multithreaded build does not run there.':
        'Без них модуль не запускается; в консоли развёрнутой страницы `crossOriginIsolated` должен быть `true`. Как их отправляет каждый хостинг, показано в разделе [Потоки и worker](/guide/threads/#coop-coep). GitHub Pages этого не умеет, поэтому многопоточная сборка там не работает.',
    Limits: 'Ограничения',
    '**Next.js** has no example or test in the repository, and the webpack plugin does not run under Turbopack.':
        '**Next.js** не имеет в репозитории ни примера, ни теста, а плагин webpack не работает под Turbopack.',
    '**COEP in development.** The dev servers send `Cross-Origin-Embedder-Policy: require-corp` for every build, single-threaded too, so a cross-origin image or script without a `Cross-Origin-Resource-Policy` header fails to load in dev but not in production.':
        '**COEP в разработке.** Dev-серверы отправляют `Cross-Origin-Embedder-Policy: require-corp` для любой сборки, в том числе однопоточной, поэтому изображение или скрипт с другого источника без заголовка `Cross-Origin-Resource-Policy` не загружается при разработке, но загружается в продакшене.',
    '**Synchronous callbacks into page code** do not cross the worker: design them as promise round-trips, or set `useWorker: false`.':
        '**Синхронные колбэки в код страницы** не проходят через worker: проектируйте их как обмен промисами или задайте `useWorker: false`.',
    'Complete apps, each also a scaffolder template: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) and [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).':
        'Готовые приложения, каждое из которых также шаблон генератора проекта: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) и [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).',
};
