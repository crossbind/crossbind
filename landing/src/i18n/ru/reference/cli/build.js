// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Russian, keyed by its English.
export default {
    'crossbind build': 'crossbind build',
    build: 'build',
    "Compiles the project's native code for each platform, architecture and runtime.":
        'Компилирует нативный код проекта для каждой платформы, архитектуры и среды выполнения.',
    "`crossbind build` compiles the project's native code. Bundler plugins and React Native run it for you.":
        '`crossbind build` компилирует нативный код проекта. Плагины бандлеров и React Native запускают его за вас.',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32` или `host`\u00a0— десктопная платформа этой машины.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`, `wasi`, `android` и `ios`; десктопные платформы собираются, только если они названы',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` или `x64`.',
    'every arch but `wasm64`': 'все архитектуры, кроме `wasm64`',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st` (однопоточный) или `mt` (многопоточный).',
    both: 'оба',
    '`release` or `debug`.': '`release` или `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'Какие бинарники создавать: `browser`, `edge`, `node`, `native`, `wasi`, `http` или `app`. См. ниже.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`target.runtimeEnv` из `crossbind.config.js`; без него\u00a0— только архивы',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        'Собирает из исходников в `.crossbind/deps/` все зависимости (`all`) или названные (через запятую). То же делает `CROSSBIND_REBUILD_DEPS`.',
    'the prebuilt dependencies': 'готовые зависимости',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'Также делает доступным в JavaScript то, что импортирует JavaScript приложения, в модуле `browser` и записывает `browser/imports.json` для страницы, которая сама разрешает свои импорты, как это делает playground. С бандлером это делает плагин.',
    'a `browser` module binds only the headers in `paths.native`':
        'модуль `browser` делает доступными только заголовочные файлы из `paths.native`',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'Параметр-список принимает запятые или повторы: `-p darwin,linux` или `-p darwin -p linux`. Существуют не все сочетания: `android`, `ios` и десктопные платформы собираются только как `mt`, `wasi` и `edge` однопоточные, а `ios` и `darwin` собираются только на Mac (в остальных случаях пропускаются).',
    'What `-e` makes on each platform:': 'Что создаёт `-e` на каждой платформе:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        'На `wasm`: `browser`, `edge` и `node` создают каждый свой модуль и загрузчик.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'На десктопной платформе: `node` создаёт аддон Node-API, `native`\u00a0— исполняемый файл.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        'На `wasi`: `wasi` создаёт команду, `http`\u00a0— компонент wasi:http.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'На любой платформе приложений: `app` создаёт приложение без его страницы, которую добавляет `app build`. На `darwin`, `linux` и `win32` это само приложение, а на `ios` и `android`\u00a0— проект Xcode или Gradle.',
    'Android and iOS take no other value: React Native links their archives.':
        'Android и iOS не принимают других значений: их архивы линкует React Native.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        'Подробнее\u00a0— в разделах [Браузер](/guide/browser/), [Node.js](/guide/node/) и [Исполняемые файлы](/guide/executables/).',
    '**What it touches:**': '**Что она затрагивает:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        'Каждый шаг выполняется в контейнере закреплённого образа тулчейна или там, куда его отправляют [удалённые сборки](/guide/remote-builds/). `ios` и `darwin` компилируются с Xcode на Mac.',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        'Она пишет кеш в `.crossbind/`, папку результатов (`paths.output`, по умолчанию `.crossbind/build`) и общие кеши в `~/.crossbind/cache/`, которые можно удалить, когда не идёт ни одна сборка; контейнер `DOCKER_EXEC` после этого создаётся заново.',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        'Проект с пакетами Conan или крейтами получает `conan.lock` и `crossbind.cargo.lock` рядом со своей конфигурацией.',
    'It downloads the crates, Conan packages and sources a build needs.':
        'Она загружает крейты, пакеты Conan и исходники, которые нужны сборке.',
};
