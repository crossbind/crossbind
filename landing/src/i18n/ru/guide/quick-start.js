// The guide's "Quick start" page (src/guide/pages/quick-start.js) in Russian, keyed by its English.
export default {
    'Quick start': 'Быстрый старт',
    'Prerequisites, a new project or an existing one, and your first call into C++.':
        'Требования, новый или существующий проект и ваш первый вызов в C++.',
    "Scaffold a new project, or add crossbind to an app you already have. Either way you end up with `crossbind()` in your bundler's config, a `crossbind.config.js` and a header you import from JavaScript.":
        'Создайте новый проект или добавьте crossbind в уже существующее приложение. В обоих случаях у вас появятся `crossbind()` в конфигурации бандлера, `crossbind.config.js` и заголовочный файл, который вы импортируете из JavaScript.',
    'Rather try it first?': 'Хотите сначала попробовать?',
    'The [tutorial](/tutorial/) runs in your browser with nothing to install: short steps from a first function to Rust and packages.':
        '[Учебник](/tutorial/) работает в вашем браузере без установки: короткие шаги от первой функции до Rust и пакетов.',
    Prerequisites: 'Требования',
    'The toolchains come as Docker images, so you need little on your machine:':
        'Тулчейны поставляются как Docker-образы, поэтому на вашем компьютере нужно немного:',
    '**Docker**, for the WebAssembly, WASI and Android toolchains. The first build pulls the images. Without Docker, [Remote builds](/guide/remote-builds/) run them on another machine.':
        '**Docker**\u00a0— для тулчейнов WebAssembly, WASI и Android. Первая сборка скачивает образы. Без Docker [удалённые сборки](/guide/remote-builds/) выполняют их на другой машине.',
    '**Node.js 24.20+**.': '**Node.js 24.20+**.',
    '**CMake 3.28+**, for mobile only.': '**CMake 3.28+**\u00a0— только для мобильных платформ.',
    '**Xcode** and **CocoaPods**, for iOS only, on a Mac. Xcode must find Node.js; see [React Native](/guide/react-native/#ios).':
        '**Xcode** и **CocoaPods**\u00a0— только для iOS, на Mac. Xcode должен находить Node.js; см. [React Native](/guide/react-native/#ios).',
    '**A Rust toolchain** (`cargo` and the platform targets), only for Rust on iOS or macOS, or with `RUNNER=LOCAL`. Other builds run cargo in the image. See [Rust](/guide/rust/).':
        '**Тулчейн Rust** (`cargo` и целевые платформы)\u00a0— только для Rust на iOS или macOS либо с `RUNNER=LOCAL`. Остальные сборки запускают cargo в образе. См. [Rust](/guide/rust/).',
    '**wasmtime**, only to run WASI output and the prebuilt `-standalone-wasi` tools.':
        '**wasmtime**\u00a0— только для запуска результатов WASI и готовых инструментов `-standalone-wasi`.',
    'Set it up with a coding agent': 'Настройка с помощью агента для программирования',
    'Using a coding agent such as Claude Code, Codex, Cursor or Copilot? Paste this line into it. The agent installs the crossbind skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Пользуетесь агентом для программирования, например Claude Code, Codex, Cursor или Copilot? Вставьте в него эту строку. Агент установит навык crossbind, добавит crossbind в проект и проверит один вызов из JavaScript, следуя [этим инструкциям](/agent/prompt.md).',
    'Prefer to do it yourself? Keep going.': 'Предпочитаете сделать всё сами? Читайте дальше.',
    'A new project': 'Новый проект',
    'The scaffolder sets up the bundler with `crossbind()` and a starter `crossbind.config.js`. Answer the prompts; if unsure, pick Web, React and Vite. For a desktop or mobile app, pick Desktop and App, then follow [Apps](/guide/apps/).':
        'Генератор проекта настраивает бандлер с `crossbind()` и стартовым `crossbind.config.js`. Ответьте на вопросы; если сомневаетесь, выберите Web, React и Vite. Для десктопного или мобильного приложения выберите Desktop и App, а затем следуйте разделу [Приложения](/guide/apps/).',
    'Arguments answer the prompts in order, for CI and scripts:':
        'Аргументы отвечают на вопросы по порядку\u00a0— для CI и скриптов:',
    'Then install, start the dev server, and skip to [your first call](#first-call).':
        'Затем установите зависимости, запустите dev-сервер и переходите к [первому вызову](#first-call).',
    'An existing project': 'Существующий проект',
    "Install crossbind and add `crossbind()` to your bundler's plugins. Vite is shown here; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js are on [Bundler plugins](/reference/extension-options/tools/), Metro on [React Native](/guide/react-native/#metro).":
        'Установите crossbind и добавьте `crossbind()` в плагины бандлера. Здесь показан Vite; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun и Next.js описаны на странице [Плагины бандлеров](/reference/extension-options/tools/), Metro\u00a0— на странице [React Native](/guide/react-native/#metro).',
    'Versions on this page': 'Версии на этой странице',
    'Install commands here follow the npm `{tag}` tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'Команды установки здесь следуют тегу npm `{tag}`. Когда эта страница собиралась, это означало `{brand}@{release}` ([список изменений]({changelog})) и `create-crossbind@{creator}`. Чтобы позже установить те же версии, закрепите их:',
    '`crossbind()` reads `crossbind.config.js` from your project root. The minimal one sets `paths.config`, which every other path resolves from:':
        '`crossbind()` читает `crossbind.config.js` из корня проекта. Минимальная конфигурация задаёт `paths.config`, от которого отсчитываются все остальные пути:',
    'Everything else it takes: [Configuration](/reference/config/crossbind-config/).':
        'Всё остальное, что она принимает: [Конфигурация](/reference/config/crossbind-config/).',
    'Your first call': 'Ваш первый вызов',
    'C++ lives in `src/native`. Declare the class in a header: the binder reads only headers.':
        'C++ находится в `src/native`. Объявите класс в заголовочном файле: биндер читает только заголовочные файлы.',
    'Import the header from your app and call it. The header module exports `initNative()`; one call starts every native module you imported. In a browser the module runs in a Web Worker by default, so each call returns a promise.':
        'Импортируйте заголовочный файл в приложение и вызовите его. Модуль заголовочного файла экспортирует `initNative()`; один вызов запускает все импортированные нативные модули. В браузере модуль по умолчанию работает в Web Worker, поэтому каждый вызов возвращает промис.',
    'First build': 'Первая сборка',
    'The first `npm run dev` compiles in Docker and takes a while. Later builds reuse the cache, and editing the header reloads the page.':
        'Первый `npm run dev` компилирует в Docker и занимает некоторое время. Последующие сборки используют кеш, а правка заголовочного файла перезагружает страницу.',
    'Build for production': 'Сборка для продакшена',
    "Your bundler's build compiles a release build through `crossbind()`.":
        'Сборка вашего бандлера компилирует релизную сборку через `crossbind()`.',
    'Building for another platform? Each one has its own page: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) and [Executables](/guide/executables/).':
        'Собираете под другую платформу? У каждой своя страница: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Приложения](/guide/apps/), [React Native](/guide/react-native/) и [Исполняемые файлы](/guide/executables/).',
    'Where to next': 'Что дальше',
    '[C++](/guide/cpp/): what binds, and the C++ and JavaScript types.':
        '[C++](/guide/cpp/): что становится доступным в JavaScript и какие типы соответствуют друг другу в C++ и JavaScript.',
    '[Prebuilt libraries](/guide/prebuilt-libraries/): use a prebuilt library instead of compiling one.':
        '[Готовые библиотеки](/guide/prebuilt-libraries/): используйте готовую библиотеку вместо того, чтобы её компилировать.',
    '[Files](/guide/files/): where files live in the browser, in Node.js and on the edge.':
        '[Файлы](/guide/files/): где лежат файлы в браузере, в Node.js и на edge.',
    '[Troubleshooting](/guide/troubleshooting/): when the first build fails.':
        '[Устранение неполадок](/guide/troubleshooting/): если первая сборка не удалась.',
    'Install commands here follow the default npm tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'Команды установки здесь следуют тегу npm по умолчанию. Когда эта страница собиралась, это означало `{brand}@{release}` ([список изменений]({changelog})) и `create-crossbind@{creator}`. Чтобы позже установить те же версии, закрепите их:',
};
