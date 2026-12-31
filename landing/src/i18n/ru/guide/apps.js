// The guide's "Apps" page (src/guide/pages/apps.js) in Russian, keyed by its English.
export default {
    Overview: 'Обзор',
    'Build a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code, and with no Node.js and no browser engine inside.':
        'Соберите страницу в приложение для macOS, Linux, Windows, iOS и Android\u00a0— с нативным кодом или без него, без Node.js и без браузерного движка внутри.',
    "crossbind builds a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code. The page runs in the system webview; any C++ or Rust it imports runs natively in the app's own process, with no Node.js and no browser engine of its own.":
        'crossbind собирает страницу в приложение для macOS, Linux, Windows, iOS и Android\u00a0— с нативным кодом или без него. Страница работает в системном webview, а импортируемый ею C++ или Rust выполняется нативно в собственном процессе приложения, без Node.js и без собственного браузерного движка.',
    Setup: 'Настройка',
    'Start from the template:': 'Начните с шаблона:',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        'Или в существующем проекте установите хост приложения, добавьте его как `app()` в `extensions` и задайте среду выполнения `app`:',
    "Keep `crossbind()` in the tool’s config. A direct `vite build` builds the website. `crossbind build` first asks the tool for the page, then builds the app. Put a custom command in `page`, for example `page: ['node', 'build.mjs']`. Use separate page and app folders. Your script controls any cleanup before it starts the bundler.":
        "Оставьте `crossbind()` в конфигурации инструмента. Прямой `vite build` собирает сайт. `crossbind build` сначала запрашивает у инструмента страницу, затем собирает приложение. Собственную команду укажите в `page`, например `page: ['node', 'build.mjs']`. Используйте отдельные папки для страницы и приложения. Ваш скрипт сам выполняет любую очистку перед запуском бандлера.",
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threads/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        'Каждый вызов, `new` и чтение свойства возвращают промис, как в браузерном [worker](/guide/threads/). Объект живёт в процессе приложения, пока страница держит его дескриптор, а ошибка сохраняет собственные поля, например `code`.',
    'Develop and build': 'Разработка и сборка',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and a custom `page` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        'Открывает приложение этой машины на dev-сервере инструмента или на собственном сервере crossbind для Rollup, Rolldown и собственной команды `page`, у которых его нет. Правка страницы перезагружает её; правка нативного кода пересобирает приложение и снова его открывает. Консоль страницы выводится в терминал.',
    'Writes the app and what installs it: `release/<name>.app` for both Apple silicon and Intel by default, signed ad hoc or with a [Developer ID](/reference/app/installers/#signing-a-macos-app), and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        'Записывает приложение и то, что его устанавливает: `release/<name>.app`, по умолчанию сразу для Apple silicon и Intel, подписанное ad hoc или с [Developer ID](/reference/app/installers/#signing-a-macos-app), и его `.dmg` на macOS; папку, её `.tar.gz` и `.deb` на Linux.',
    'The Linux app for x64 and arm64, from a Mac too.': 'Приложение для Linux на x64 и arm64, в том числе с Mac.',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        'Приложение для Windows на x64 и arm64, каждое со своим `.zip` и `-setup.exe`, в том числе с Mac или Linux.',
    'Opens the app in the iOS Simulator on the dev server: the one booted, else an iPhone of the newest iOS.':
        'Открывает приложение в iOS Simulator на dev-сервере: в запущенном симуляторе, а если такого нет, то на iPhone с новейшей iOS.',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). With several connected, `--device <name>` picks one by its name or UDID. The phone reaches the dev server through its cable, or over the local network when it is paired that way.":
        'Открывает приложение на подключённом iPhone или iPad, подписанное Xcode для команды приложения (подходит и бесплатная Personal Team). Если подключено несколько устройств, `--device <name>` выбирает одно по имени или UDID. Телефон обращается к dev-серверу через кабель или по локальной сети, если он сопряжён таким образом.',
    "Writes the app's Xcode project, `release/<name>-ios/`.":
        'Записывает проект Xcode приложения, `release/<name>-ios/`.',
    'Installs the app on the attached Android device or emulator and opens it on the dev server. crossbind starts no emulator: start one, or connect a phone with USB debugging on; with several attached, set `ANDROID_SERIAL`. On an Apple silicon Mac its amd64 build image runs emulated, so the app takes a while to reopen after an edit to native code.':
        'Устанавливает приложение на подключённое Android-устройство или эмулятор и открывает его на dev-сервере. crossbind не запускает эмулятор: запустите его сами или подключите телефон с включённой отладкой по USB; если подключено несколько, задайте `ANDROID_SERIAL`. На Mac с Apple silicon образ сборки amd64 работает в эмуляции, поэтому после правки нативного кода приложение открывается заново не сразу.',
    "Writes the app's Gradle project and its release `.apk`, for arm64-v8a and x86_64, and an `.aab` with an upload key.":
        'Записывает проект Gradle приложения и его релизный `.apk` для arm64-v8a и x86_64, а с ключом загрузки\u00a0— ещё и `.aab`.',
    "Writes the app's package for Android TV, once `androidTV({ banner })` of [the Android TV extension](/reference/config/crossbind-config/#android-tv) is among the extensions.":
        'Записывает пакет приложения для Android TV, если среди расширений есть `androidTV({ banner })` из [расширения Android TV](/reference/config/crossbind-config/#android-tv).',
    "Builds the project that `crossbind build -p ios` or `-p android` wrote and opens the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page's console shows in the terminal.":
        'Собирает проект, который записал `crossbind build -p ios` или `-p android`, и открывает приложение в iOS Simulator, на iPhone или iPad (с `-a device`) или на подключённом Android-устройстве с его собственной страницей, без dev-сервера. Консоль страницы выводится в терминал.',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=docker-exec`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        'В шаблоне есть npm-скрипт для каждой команды: `npm run dev`, `npm run build:windows`, `npm run dev:android` и так далее. Приложения для macOS собираются инструментами командной строки Xcode, для iOS\u00a0— в Xcode. Приложения для Linux, Windows и Android собираются в Docker-образах crossbind на этой машине, с раннером по умолчанию или `RUNNER=docker-exec`; [удалённый](/guide/remote-builds/) или локальный раннер собрать их не может.',
    "An Android app reaches the device through this machine's `adb`, which crossbind does not install: `brew install --cask android-platform-tools` on macOS, `sudo apt install adb` on Debian and Ubuntu, or Android Studio's. An app the device already has under another key, such as the one Google Play installed, cannot be updated: crossbind names the `adb uninstall` that removes it, with its data, and leaves running it to you.":
        'Android-приложение попадает на устройство через `adb` этой машины, который crossbind не устанавливает: `brew install --cask android-platform-tools` на macOS, `sudo apt install adb` на Debian и Ubuntu или тот, что входит в Android Studio. Приложение, которое уже есть на устройстве под другим ключом, например установленное из Google Play, обновить нельзя: crossbind называет команду `adb uninstall`, которая удаляет его вместе с данными, и оставляет её запуск вам.',
    'To ship a website too, use the same entry point with the bundler. Use `vite` to serve the website, `vite build` to build it, and `crossbind app dev` for the native app. Pass tool arguments after `--`, as in `crossbind build -- --mode staging`.':
        'Чтобы выпускать и сайт, используйте ту же точку входа с бандлером. Используйте `vite`, чтобы раздавать сайт, `vite build`, чтобы собрать его, и `crossbind app dev` для нативного приложения. Аргументы инструмента передавайте после `--`, как в `crossbind build -- --mode staging`.',
    'What the app does for the page': 'Что приложение делает для страницы',
    "The page imports the app's own functions from `@crossbind/extension-app/page`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        'Страница импортирует собственные функции приложения из `@crossbind/extension-app/page`, а C++ приложения обращается к ним по имени через `invoke()` из `<crossbind/extension.h>`:',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, the paths of the files dropped on a desktop window, as the event `drop`, and the app's own data, cache and log folders.":
        '**Файлы:** диалоги открытия и сообщений везде, диалоги сохранения на десктопе, пути файлов, перетащенных в окно на десктопе, через событие `drop`, и собственные папки приложения для данных, кеша и логов.',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet, a TV or a desktop (`device.formFactor`), and the system's version, as the page starts.":
        '**Где оно работает:** `device` при запуске страницы сообщает ей платформу, архитектуру, что это за устройство\u00a0— телефон, планшет, телевизор или десктоп (`device.formFactor`),\u00a0— и версию системы.',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**Оболочка:** открыть ссылку в браузере по умолчанию, открыть файл в приложении по умолчанию там, где это разрешает `shell({ openPath })`, показать файл в его папке, переместить файл в корзину.',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '**Меню, значок в трее и уведомления** на десктопе. Их нажатия приходят на страницу как события, как и события, которые отправляет C++ приложения.',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**Ссылки и один экземпляр:** `app({ urlSchemes })` открывает приложение по его собственным ссылкам, а `instance({ single: true })` передаёт повторный запуск уже работающему приложению.',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**Устройства:** камера, микрофон и местоположение доступны странице через собственные API веба, когда `app({ permissions })` указывает причину для каждого из них.',
    'The [reference](/reference/js/app/#the-app-s-functions) lists which platform has which.':
        '[Справочник](/reference/js/app/#the-app-s-functions) перечисляет, на какой платформе что есть.',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        'Расширение\u00a0— это пакет, который даёт странице больше функций приложения. `crossbind add <package>` устанавливает его и перечисляет в `crossbind.config.js`; хост приложения встраивает его нативный код.',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/using-extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        'Каждое расширение, включая собственные расширения crossbind, несёт ключевое слово npm [crossbind-extension]({search}), а те, что публикуют другие, crossbind не проверял. `{create} -- my-extension Extension` создаёт ваше собственное. Раздел [Расширения](/guide/using-extensions/) показывает, как использовать и писать расширения, а [каталог]({catalog}) перечисляет собственные расширения crossbind.',
    Configuration: 'Конфигурация',
    'The options of `app()` in `crossbind.config.js` describe the app. Every one is optional:':
        'Опции `app()` в `crossbind.config.js` описывают приложение. Все они необязательны:',
    "The name the app shows: its window's title, its menus, the label under its icon.":
        'Имя, которое показывает приложение: заголовок окна, меню, подпись под значком.',
    'The bundle id on Apple platforms, the application id on Android.':
        'Идентификатор бандла на платформах Apple, идентификатор приложения на Android.',
    "A square PNG, best at 1024 × 1024, made into each platform's icon.":
        'Квадратный PNG, лучше 1024 × 1024, из которого делается значок для каждой платформы.',
    "The first desktop window's size and limits, `resizable`, `fullscreen` and `titleBar` (which lays a macOS page under the title bar's buttons), and every window's `backgroundColor`.":
        'Размер и ограничения первого десктопного окна, `resizable`, `fullscreen` и `titleBar` (который размещает страницу macOS под кнопками строки заголовка), а также `backgroundColor` каждого окна.',
    'The category macOS and Linux menus list the app under, and the line its About panel shows.':
        'Категория, в которой приложение указано в меню macOS и Linux, и строка, которую показывает его панель «О программе».',
    'The schemes whose links open the app.': 'Схемы, ссылки которых открывают приложение.',
    'The reason the app gives for the camera, the microphone and the location.':
        'Причина, которую приложение указывает для камеры, микрофона и местоположения.',
    'The Apple team that signs an iOS app.': 'Команда Apple, которая подписывает приложение для iOS.',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "Опции расширения указываются в его вызове в `extensions`: `instance({ single: true })` ограничивает десктопное приложение одним экземпляром, `shell({ openPath: ['data', 'picked'] })` задаёт, где `shell.openPath` страницы может открывать файлы, а `updater({ url, publicKey })`\u00a0— где десктопное приложение находит свои обновления.",
    Distribute: 'Распространение',
    "`crossbind build` writes what installs a desktop app beside it, and `crossbind upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind build` записывает рядом с десктопным приложением то, что его устанавливает, а `crossbind upload <store>` собирает приложение и отправляет его тестировщикам магазина: `app-store`\u00a0— в App Store Connect и TestFlight, `google-play`\u00a0— в трек тестирования Google Play, а `github`\u00a0— установщики и обновление десктопного приложения в черновик релиза на GitHub; затем `crossbind release <store>` выпускает его для всех. `crossbind add @crossbind/extension-<store>` добавляет магазин в приложение. У каждого своя страница:',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[Установщики и подпись](/guide/installers/): образ диска, пакет Debian и программа установки, а также ключи, которые подписывают приложение для macOS или Windows.',
    '[Updates](/guide/updates/): a desktop app that updates itself and a store app that updates its page, with updates only your key signs.':
        '[Обновления](/guide/updates/): десктопное приложение, которое обновляет себя само, и приложение из магазина, которое обновляет свою страницу, с обновлениями, которые подписывает только ваш ключ.',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) и [GitHub Releases](/guide/github-releases/): по одной команде на каждый, с вашей машины или из CI.',
    '[Snap Store](/guide/snap-store/): a Linux app, to its testers and then to everyone.':
        '[Snap Store](/guide/snap-store/): приложение для Linux, сначала для тестировщиков, затем для всех.',
    "[Meta Horizon Store](/guide/meta-horizon-store/): a Quest app, to a private testing channel and then to Meta's review.":
        '[Meta Horizon Store](/guide/meta-horizon-store/): приложение для Quest, сначала в закрытый тестовый канал, затем на проверку Meta.',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget и Microsoft Store](/guide/winget-microsoft-store/): оба берут программу установки для Windows из релиза на GitHub.',
    "Each store is a publisher that an [extension](/guide/using-extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        'Каждый магазин\u00a0— это публикатор, который добавляет [расширение](/guide/using-extensions/); ваше расширение с тем же именем заменяет расширение crossbind.',
    Size: 'Размер',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        'Браузерный движок внутрь не поставляется, поэтому приложение остаётся маленьким: см. [размеры примера приложения](/guide/performance/#size).',
    Limits: 'Ограничения',
    "**A page from a build tool:** Vite, Rsbuild, Rspack, webpack, Next.js's static export, Rollup, Rolldown, esbuild or Bun. The app carries its page and runs no server, so a page rendered at each request, as Next.js's dynamic routes, cannot be it: make it client-rendered, with its data from an API. To show a deployed site as it is, add `@crossbind/extension-page-navigation`, list the site's origin in `pageNavigation({ load })` and open it with `location.href`; it reaches none of the app's functions, and a store may turn down an app that only shows a website ([Security](/reference/app/security/)).":
        '**Страница из инструмента сборки:** Vite, Rsbuild, Rspack, webpack, статический экспорт Next.js, Rollup, Rolldown, esbuild или Bun. Приложение несёт свою страницу в себе и не запускает сервер, поэтому страница, которая рендерится при каждом запросе, как динамические маршруты Next.js, не подойдёт: сделайте её рендеринг клиентским, с данными из API. Чтобы показать развёрнутый сайт как есть, добавьте `@crossbind/extension-page-navigation`, укажите источник сайта в `pageNavigation({ load })` и откройте его через `location.href`; он не получает доступа ни к одной функции приложения, а магазин может отклонить приложение, которое только показывает веб-сайт ([Безопасность](/reference/app/security/)).',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later. An Android TV app runs from Android 12 on, on 32-bit armeabi-v7a too.':
        '**macOS 11, iOS 15.1 и Android 13** или новее: iOS только на arm64, Android на arm64-v8a и x86_64 с Android System WebView 116 или новее. Приложение для Android TV работает начиная с Android 12, в том числе на 32-битном armeabi-v7a.',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        '**Linux** требует систему на glibc с WebKitGTK 4.1 версии 2.40 или новее. **Windows** требует WebView2 Runtime, который входит в Windows 11.',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](/reference/app/limits/) lists what is still unchecked on each platform.':
        '**Ещё не всё проверено везде:** подпись настоящим Developer ID и нотаризация, подпись для Windows через облачный сервис ключей, сборка на машине с Windows и несколько десктопных функций на Linux и Windows. [Справочник](/reference/app/limits/) перечисляет, что ещё не проверено на каждой платформе.',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [Identity and window](/reference/app/window/) and the pages after it.':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app)\u00a0— это шаблон: страница, C++ и готовая библиотека со скриптом для каждой платформы. Полный справочник: [Идентификация и окно](/reference/app/window/) и следующие за ней страницы.',
    Apps: 'Приложения',
    Extensions: 'Расширения',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name}): {summary}',
};
