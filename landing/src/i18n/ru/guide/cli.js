// The guide's "CLI" page (src/guide/pages/cli.js) in Russian, keyed by its English.
export default {
    CLI: 'CLI',
    'Every crossbind command and its options.': 'Все команды crossbind и их параметры.',
    'The `crossbind` command builds native code, builds and opens apps, and manages extensions, licenses, build containers and settings. Bundler plugins and React Native run `crossbind build` for you.':
        'Команда `crossbind` собирает нативный код, собирает и открывает приложения, а также управляет расширениями, лицензиями, контейнерами сборки и настройками. Плагины бандлеров и React Native запускают `crossbind build` за вас.',
    'Commands at a glance': 'Команды кратко',
    Command: 'Команда',
    Does: 'Что делает',
    'compiles the project': 'компилирует проект',
    'builds an app, opens it on the dev server, or makes the key pair for its updates':
        'собирает приложение, открывает его на dev-сервере или создаёт пару ключей для его обновлений',
    'installs an extension and adds it to `crossbind.config.js`':
        'устанавливает расширение и добавляет его в `crossbind.config.js`',
    'lists the licenses of the native dependencies': 'перечисляет лицензии нативных зависимостей',
    'deletes the dependencies built from source': 'удаляет зависимости, собранные из исходников',
    'manages the toolchain containers': 'управляет контейнерами тулчейнов',
    'starts, removes or scaffolds build runners': 'запускает, удаляет или создаёт раннеры сборки',
    'checks this machine and the project for what a build needs':
        'проверяет, есть ли у этой машины и проекта всё, что нужно для сборки',
    'your crossbind cloud account': 'ваш аккаунт crossbind cloud',
    'the machine settings in `~/.crossbind/config.json`': 'настройки машины в `~/.crossbind/config.json`',
    'Run it from a package script or with `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` and `--version` (`-V`) work anywhere; the other commands need a project in the current folder. `--help` after a command lists its options. Set `DEBUG=1` to see the whole error of a failure.':
        'Запускайте его из скрипта пакета или через `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` и `--version` (`-V`) работают где угодно; остальным командам нужен проект в текущей папке. `--help` после команды перечисляет её параметры. Задайте `DEBUG=1`, чтобы увидеть полную ошибку при сбое.',
    build: 'build',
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
    app: 'app',
    'Opens the app on the dev server. Editing the page reloads it; editing native code rebuilds the host and opens the app again.':
        'Открывает приложение на dev-сервере. Правка страницы перезагружает её; правка нативного кода пересобирает хост и снова открывает приложение.',
    'Opens an iOS app on the connected iPhone or iPad, or the one named, instead of the Simulator.':
        'Открывает приложение для iOS на подключённом iPhone или iPad либо на названном устройстве вместо симулятора.',
    'Builds the page and the host and writes the app to `dist/`.':
        'Собирает страницу и хост и записывает приложение в `dist/`.',
    "Says which keys sign the app and where each is kept. `app key upload` makes this machine's upload key for Google Play; `app key updater` prints a new key pair for a desktop app's updates: the public key for `updater({ publicKey })`, the private key for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.":
        'Сообщает, какие ключи подписывают приложение и где хранится каждый. `app key upload` создаёт ключ загрузки этой машины для Google Play; `app key updater` выводит новую пару ключей для обновлений десктопного приложения: открытый ключ\u00a0— для `updater({ publicKey })`, закрытый\u00a0— для `CROSSBIND_UPDATER_PRIVATE_KEY` там, где собирается приложение.',
    "`app` runs the project's tool, with `crossbind()` in its config: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup or Rolldown, or the command `app({ build })` names in `crossbind.config.js`, as an esbuild or Bun script. `-p` is `macos`, `linux`, `windows`, `ios` or `android`; without it, crossbind takes `CROSSBIND_APP_PLATFORM`, else this machine's desktop platform. The tool's own options, such as `--port` or `--mode`, pass through to it.":
        '`app` запускает инструмент проекта с `crossbind()` в его конфигурации: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup или Rolldown либо команду, которую называет `app({ build })` в `crossbind.config.js`, например скрипт esbuild или Bun. `-p`\u00a0— это `macos`, `linux`, `windows`, `ios` или `android`; без него crossbind берёт `CROSSBIND_APP_PLATFORM`, а иначе десктопную платформу этой машины. Собственные параметры инструмента, такие как `--port` или `--mode`, передаются ему.',
    "What each platform's build writes is listed in [Apps](/guide/apps/#develop). `app build -p android` signs with this machine's debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.":
        'Что записывает сборка для каждой платформы, перечислено в разделе [Приложения](/guide/apps/#develop). `app build -p android` подписывает отладочным ключом этой машины или ключом загрузки, который называют `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` и `CROSSBIND_ANDROID_KEYSTORE_PASSWORD`, и тогда также записывает `dist/<name>-android.aab`\u00a0— бандл, который принимает Google Play.',
    "**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android's Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine's `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.":
        '**Что она затрагивает:** приложения для Linux, Windows и Android собираются в закреплённых Docker-образах, поэтому им нужен `RUNNER=DOCKER_RUN` или `DOCKER_EXEC`. Кеши Gradle для Android остаются в `~/.crossbind/cache/android/`, а его отладочный ключ\u00a0— в `~/.crossbind/android/`. Приложение для Android открывается через `adb` этой машины, который crossbind не устанавливает. С `--device` Xcode подписывает приложение для своей команды аккаунтом, в который вошёл Xcode, и регистрирует устройство в этой команде.',
    add: 'add',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'Устанавливает пакет расширения (имя, `name@version` или путь) менеджером пакетов вашего проекта и добавляет его в `extensions` в `crossbind.config.js`. Библиотека приходит со своими пакетами для платформ, которые собирает проект, или тех, что указаны в `-p`. Повторный запуск для того же пакета ничего не меняет. В Windows имя или путь не может содержать пробелы, кавычки и другие символы, которые читает оболочка.',
    licenses: 'licenses',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'Выводит каждую включённую нативную зависимость с её лицензией SPDX, нативной версией и URL исходников и отмечает копилефт-лицензии знаком `!`. Файл она записывает, только если его просит параметр.',
    'Writes a third-party notices file in Markdown.': 'Записывает файл уведомлений о сторонних компонентах в Markdown.',
    'Writes a CycloneDX SBOM.': 'Записывает SBOM CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json` или путь из `crossbind.provenance.sbom` пакета',
    'Writes the list with each license text.': 'Записывает список с текстом каждой лицензии.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Завершается с ненулевым кодом, если поле лицензии отсутствует или не является допустимым SPDX. С `-e`\u00a0— также если в бинарнике нет уведомления, которого требует лицензия включённого рантайма.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Добавляет то, что бинарник этой платформы линкует статически помимо графа пакетов: включённые в исходники копии и рантайм тулчейна.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Добавляет рантайм crossbind, который в себя компилирует аддон для `--platform`; без `--platform`\u00a0— тот, что включает его загрузчик.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Добавляет то, что приложение несёт помимо своих пакетов: рантайм crossbind, Hermes, `jsi.cpp` из JSI и webview/webview\u00a0— для приложения, которое называет `--platform`.',
    "Adds musl's libc, which a static musl executable links.":
        'Добавляет libc из musl, которую линкует статический исполняемый файл musl.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'С `-e node`: записывает `LICENSE`, `sbom.cdx.json` и поле лицензии в `package.json` пакета Node-API.',
    'clean-deps': 'clean-deps',
    '`crossbind clean-deps [names...]` deletes the dependencies `--rebuild-deps` built from source (`.crossbind/deps/`), or only the ones named. The next build uses their prebuilt archives again.':
        '`crossbind clean-deps [names...]` удаляет зависимости, которые `--rebuild-deps` собрал из исходников (`.crossbind/deps/`), или только названные. Следующая сборка снова использует их готовые архивы.',
    docker: 'docker',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Один контейнер на каждый образ тулчейна и проект. `[image]`\u00a0— это `web` (по умолчанию), `android`, `android-app`, `linux` или `windows`.',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'создаёт долгоживущий контейнер, в котором `RUNNER=DOCKER_EXEC` выполняет шаги',
    'starts it': 'запускает его',
    'stops it': 'останавливает его',
    'removes it': 'удаляет его',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'запускает одну программу в образе web так, как это сделал бы шаг сборки, в `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'Вариант по умолчанию, `RUNNER=DOCKER_RUN`, ничего из этого не требует: он запускает новый контейнер закреплённого образа для каждого шага.',
    runner: 'runner',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'Запускает `crossbind-local-runner-<role>` в локальном Docker и выводит команды, которые направляют на него сборки.',
    'Stops and removes that container.': 'Останавливает и удаляет этот контейнер.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        'Записывает папку развёртывания для `fly`, `cloudflare`, `cloudrun` или `azure` и выводит её шаги с новым токеном. Ничего не запускает.',
    'Their options:': 'Их параметры:',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'Тулчейн раннера: `web`, `android`, `linux` или `windows`. Его принимает каждая команда runner.',
    '`start`: the port it listens on.': '`start`: порт, который он слушает.',
    '8787 to 8790, by role': 'от 8787 до 8790, по роли',
    '`start`: the address it listens on.': '`start`: адрес, который он слушает.',
    '`start`: the token builds send to it.': '`start`: токен, который ему отправляют сборки.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`, иначе новый',
    '`init`: the folder to write.': '`init`: папка, в которую записывать.',
    '`init` for `cloudflare` only: 1 to 4 vCPUs.': '`init` только для `cloudflare`: от 1 до 4 vCPU.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'Как сборки используют раннер: [Удалённые сборки](/guide/remote-builds/#own-runner).',
    doctor: 'doctor',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Проверяет, есть ли у этой машины и у проекта в текущей папке всё, что нужно для сборок crossbind: Node; Docker или раннеры из `RUNNER=REMOTE`; на Mac\u00a0— Xcode, CMake и `@crossbind/bridge-tools`; загружаются ли конфигурация и расширения проекта; а для приложения\u00a0— его инструмент, `adb` и то, что нужно каждому установщику. Расширение может добавить свои проверки: например, `@crossbind/extension-conan` проверяет `conan` из `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Каждая проверка выводит строку: `✓`, если она пройдена, `!` для предупреждения, из-за которого останавливаются некоторые сборки, или `✗` для проблемы, из-за которой останавливается сборка, вместе с тем, что делать. При проблеме команда завершается с кодом выхода 1. Она ничего не спрашивает и ничего не меняет, поэтому её можно запускать и в CI; вне проекта она проверяет только машину. Для магазинов приложений и ключей, которыми подписывается приложение, запустите `crossbind app store` и `crossbind app key`.',
    'login, logout, usage, account': 'login, logout, usage, account',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Выполняет вход в crossbind cloud: введите выведенный код на crossbind.dev/device, войдя там через Apple, Google или GitHub, затем наберите число, которое показывает страница, поэтому нужен терминал. Токен хранится в `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Забывает и отзывает токен этой машины. `--all` отзывает токены всех машин, вошедших в аккаунт.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'Время облачной сборки за этот месяц по образам и остаток, а также оставшиеся на сегодня компиляции в песочнице.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Удаляет аккаунт и завершает вход на всех машинах. Без `--yes` ничего не удаляет.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Они обращаются к `CLOUD_URL`: `https://api.crossbind.dev`, если `~/.crossbind/config.json` или `CROSSBIND_CLOUD_URL` не называет другой. Ограничения и то, что хранит облако: [Удалённые сборки](/guide/remote-builds/#cloud).',
    config: 'config',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'Выводит значение и значение по умолчанию `<key>` и всех ключей, в имени которых он содержится.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'Задаёт ключ в `~/.crossbind/config.json`. Неизвестный ключ отклоняется.',
    'Removes a key, so its default applies again.': 'Удаляет ключ, чтобы снова действовало его значение по умолчанию.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'Выводит настройки машины (`system`, по умолчанию). `all` добавляет разрешённую конфигурацию проекта, а `project` выводит только её, поэтому обоим нужен проект.',
    'Lists every key with its description and default.': 'Перечисляет все ключи с описанием и значением по умолчанию.',
    'The keys:': 'Ключи:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Где выполняются шаги тулчейна: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` или `REMOTE`. Переменная окружения: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'Адреса раннеров для `RUNNER=REMOTE`. Переменные окружения: те же имена с префиксом `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'crossbind cloud для команд аккаунта и облачных сборок. Переменная окружения: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.':
        'Команда разработки Xcode, которой подписываются сборки для iOS.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'Локальный wasi-sdk версии 34 или новее для сборок WASI при `RUNNER=LOCAL`. Переменная окружения: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Префикс реестра, из которого скачиваются закреплённые образы; дайджест релиза сохраняется. Переменная окружения: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Образ, который используется вместо закреплённого. Без дайджеста релиза сборки перестают быть воспроизводимыми. Переменные окружения: `CROSSBIND_IMAGE_WEB` и подобные.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Токены раннеров\u00a0— не ключи: `CROSSBIND_TOKEN` и `CROSSBIND_TOKEN_<IMAGE>` берутся только из окружения.',
    'npm create crossbind': 'npm create crossbind',
    'A separate package, `create-crossbind`, scaffolds a project from a template. It asks for a name, a folder and a template, and arguments answer in order: `<dir> <group> <framework|variant> [<variant>]`. The groups are Web, Mobile, Desktop, Backend, Cloud, Native, Library and Extension; `-- --help` lists every template. It writes the folder and prints the next steps; it installs nothing.':
        'Отдельный пакет, `create-crossbind`, создаёт проект из шаблона. Он спрашивает имя, папку и шаблон, а аргументы отвечают по порядку: `<dir> <group> <framework|variant> [<variant>]`. Группы: Web, Mobile, Desktop, Backend, Cloud, Native, Library и Extension; `-- --help` перечисляет все шаблоны. Он записывает папку и выводит следующие шаги; он ничего не устанавливает.',
};
