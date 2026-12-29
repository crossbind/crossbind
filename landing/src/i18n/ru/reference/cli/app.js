// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in Russian, keyed by its English.
export default {
    "VR previews in crossbind Lab":
        "Предпросмотр в VR в crossbind Lab",
    "In hybrid builds, **Open in window** blocks `openxr.*` calls. **Open with VR** allows only the verified project to make those calls while its preview is open. After `session.end()` the project can start another session. After pressing Back in VR, reopen the project from Lab to grant access again.":
        "В гибридных сборках вариант **Открыть в окне** блокирует вызовы `openxr.*`. Вариант **Открыть с поддержкой VR** разрешает их только проверенному проекту, пока открыт его предпросмотр. После `session.end()` проект может начать новый сеанс. Если вы нажали «Назад» в VR, откройте проект в Lab заново, чтобы снова предоставить доступ.",
    "Override Lab detection with `window`, `vr` or `hybrid`.":
        "Задайте `window`, `vr` или `hybrid` вместо автоматического выбора Lab.",
    'Add this option to `app preview --web --snapshot <id>` to print a private browser link. The recipient needs their own project key with `snapshots:read` permission. The browser displays the offline web build in a sandbox. For the local simulator, omit `--link`.':
        'Добавьте этот параметр к `app preview --web --snapshot <id>`, чтобы получить приватную ссылку. Получателю нужен собственный ключ проекта с разрешением `snapshots:read`. Браузер показывает автономную веб-сборку в изолированной среде. Для локального симулятора опустите `--link`.',
    'Use `crossbind app preview --web` or `crossbind app dev --web` to simulate native controls in a browser without signing in. It uses the web build on 127.0.0.1 and excludes `--cloud` and `--remove`. Check appearance and system features with `app dev`.':
        'Команда `crossbind app preview --web` или `crossbind app dev --web` имитирует нативные элементы управления в браузере без входа в аккаунт. Она запускает веб-сборку на 127.0.0.1 и несовместима с `--cloud` и `--remove`. Проверьте внешний вид и системные функции с помощью `app dev`.',
    'With `app preview --web`, open a trusted build from `crossbind cloud previews`. You need `snapshots:read` access. The build must work offline with `index.html` at the root. The CLI serves it from memory on a fresh local port. Omit `--host` and `--port`.':
        'С помощью `app preview --web` откройте доверенную сборку из списка `crossbind cloud previews`. Нужно разрешение `snapshots:read`. Сборка должна работать без сети, а файл `index.html` должен находиться в её корневом каталоге. CLI отдаёт сборку из памяти через новый локальный порт. Опустите `--host` и `--port`.',
    'For `--snapshot`, supply both IDs or set `CROSSBIND_WORKSPACE` and `CROSSBIND_PROJECT`.':
        'Для `--snapshot` укажите оба идентификатора или задайте `CROSSBIND_WORKSPACE` и `CROSSBIND_PROJECT`.',
    'Upload the directory saved by `--stage-package` without rebuilding. Specify one store and platform.':
        'Загрузите каталог, сохранённый с помощью `--stage-package`, без повторной сборки. Укажите один магазин и одну платформу.',
    'Stop `release` if the latest tested build has a different number. Send Google Play listing changes separately with `store --send`.':
        'Если номер последней протестированной сборки отличается, `release` останавливается. Изменения страницы Google Play отправьте отдельно через `store --send`.',
    'Use `store` to check this build in Google Play production or App Store review.':
        'Используйте `store`, чтобы проверить статус этой сборки в рабочем канале Google Play или на проверке в App Store.',
    'crossbind app': 'crossbind app',
    app: 'app',
    'Run an app during development or share a preview.':
        'Запустите приложение во время разработки или поделитесь превью.',
    "Run an app during development or share a preview. Install [the app extension](/guide/apps/) and select `output: 'app'`. Linux, Windows and Android builds use Docker by default. Build a distributable app with [crossbind build](/reference/cli/build/).":
        "Запустите приложение во время разработки или поделитесь превью. Установите [расширение приложения](/guide/apps/) и выберите `output: 'app'`. Сборки для Linux, Windows и Android по умолчанию используют Docker. Распространяемое приложение собирает команда [crossbind build](/reference/cli/build/).",
    Commands: 'Команды',
    'Serve the page, open the app and watch for changes. A failed rebuild keeps the last working version open.':
        'Раздаёт страницу, открывает приложение и следит за изменениями. Неудачная пересборка оставляет открытой последнюю рабочую версию.',
    'Build the project that `crossbind build -p ios` or `-p android` wrote and open the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page console appears in the terminal, and the command ends when the app ends.':
        'Собирает проект, который записал `crossbind build -p ios` или `-p android`, и открывает приложение в iOS Simulator, на iPhone или iPad (с `-a device`) или на подключённом Android-устройстве с его собственной страницей, без dev-сервера. Консоль страницы выводится в терминал, а команда завершается вместе с приложением.',
    'Run `crossbind app preview` to open a preview in the crossbind app. Use `--cloud` for a cloud preview.':
        'Выполните `crossbind app preview`, чтобы открыть превью в приложении crossbind. Используйте `--cloud` для облачного превью.',
    'List the key types. Use `crossbind key create <name>` to generate a key.':
        'Выводит типы ключей. Используйте `crossbind key create <name>`, чтобы сгенерировать ключ.',
    'Build, package and send files to the selected stores. List store names separated by commas. A store receives each group of files in one call with a single version.':
        'Собирает, упаковывает и отправляет файлы в выбранные магазины. Перечислите названия магазинов через запятую. Магазин получает каждую группу файлов одним вызовом с одной версией.',
    'Release the pending version in the selected stores. A store must provide a release action. `crossbind release app-store` sends the newest TestFlight build to App Review. `crossbind release microsoft-store` sends the submission to certification.':
        'Выпускает ожидающую версию в выбранных магазинах. Магазин должен поддерживать действие выпуска. `crossbind release app-store` отправляет новейшую сборку TestFlight в App Review. `crossbind release microsoft-store` подаёт отправку на сертификацию.',
    "Build and sign an update of the app's page for one platform. Installed apps get it from the `pageUrl` of `updater()`.":
        'Собирает и подписывает обновление страницы приложения для одной платформы. Установленные приложения получают его по `pageUrl` из `updater()`.',
    'Upload the updates that `updater build` made to the bucket that `uploadTo` of `updater()` names.':
        'Загружает обновления, созданные `updater build`, в бакет, который указан в `uploadTo` у `updater()`.',
    'Prepare a store page. Use `--send` to submit it.':
        'Готовит страницу в магазине. Используйте `--send`, чтобы отправить её.',
    Options: 'Параметры',
    'Choose platforms, separated by commas. `host` selects this machine.':
        'Выберите платформы через запятую. `host` выбирает эту машину.',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        'Выберите один или несколько результатов. Используйте `-o app`, чтобы выбрать приложение, когда другой результат даёт ту же форму.',
    'Choose architectures, such as `arm64` or `x64`.': 'Выберите архитектуры, например `arm64` или `x64`.',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        'Выберите `st` для однопоточного или `mt` для многопоточного кода, если результат поддерживает оба варианта.',
    'Choose a connected iPhone or iPad by name when several are connected. Use `-a device` for a physical iOS device.':
        'Выберите подключённый iPhone или iPad по имени, если подключено несколько. Используйте `-a device` для физического устройства iOS.',
    'Choose the host for the development or preview server.': 'Выберите хост для dev-сервера или сервера превью.',
    'Choose its port.': 'Выберите его порт.',
    'Remove a preview.': 'Удалите превью.',
    'Use crossbind cloud for a preview.': 'Используйте crossbind cloud для превью.',
    'Select the Google Play track on upload, for example `internal`.':
        'Выберите трек Google Play при загрузке, например `internal`.',
    'Select the testing channel on upload: `edge`, `beta` or `candidate` in the Snap Store, `alpha`, `beta`, `rc` or one of your own in the Meta Horizon Store.':
        'Выберите тестовый канал при загрузке: `edge`, `beta` или `candidate` в Snap Store, `alpha`, `beta`, `rc` или ваш собственный в Meta Horizon Store.',
    'Limit the release where the store supports a staged rollout. For example, `--rollout 10%` requests ten percent.':
        'Ограничьте выпуск, если магазин поддерживает поэтапное развёртывание. Например, `--rollout 10%` запрашивает десять процентов.',
    'Send the store page.': 'Отправьте страницу в магазине.',
    'Open an app that `app open` built earlier instead of building it again.':
        'Откройте приложение, которое `app open` собрал раньше, без повторной сборки.',
    'Require this app id. If the app has another, nothing is installed or removed.':
        'Требуйте этот идентификатор приложения. Если у приложения другой, ничего не устанавливается и не удаляется.',
    'Remove the app and its data before installing it.':
        'Удалите приложение вместе с его данными перед установкой.',
    "Write the app's id, the device and the app's path to this file once the app is open.":
        'Запишите идентификатор приложения, устройство и путь к приложению в этот файл, когда приложение откроется.',
    'Page tool': 'Инструмент страницы',
    "crossbind chooses the page tool from the config files in the project root. If it finds more than one, set `page` to the tool name, for example `page: 'webpack'`. To select Rspack or Rolldown, include its config file.":
        "crossbind выбирает инструмент страницы по файлам конфигурации в корне проекта. Если их больше одного, задайте в `page` имя инструмента, например `page: 'webpack'`. Чтобы выбрать Rspack или Rolldown, добавьте его файл конфигурации.",
    Tool: 'Инструмент',
    Rolldown: 'Rolldown',
    "For a custom script, set `page` to the command and its arguments, for example `page: ['node', 'build.mjs']` for esbuild or `page: ['bun', 'build.ts']` for Bun. For scripts, Rollup and Rolldown, crossbind serves the page itself and reruns the command on edits.":
        "Для собственного скрипта задайте в `page` команду и её аргументы, например `page: ['node', 'build.mjs']` для esbuild или `page: ['bun', 'build.ts']` для Bun. Для скриптов, Rollup и Rolldown crossbind сам раздаёт страницу и перезапускает команду при правках.",
    "Pass page arguments after `--`. If the page and app folders overlap, set `outDir: 'release'` in crossbind.config.js and keep the page in `dist`.":
        "Аргументы страницы передавайте после `--`. Если папки страницы и приложения пересекаются, задайте `outDir: 'release'` в crossbind.config.js и держите страницу в `dist`.",
};
