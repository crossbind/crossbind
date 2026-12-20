// The guide's "Writing an extension" page (src/guide/pages/writing-an-extension.js) in Russian, keyed by its English.
export default {
    'Process bytes on a worker':
        'Обработка байтов в рабочем потоке',
    'Set the shared limits in the app config, then rebuild. The extension checks for cancellation between blocks.':
        'Задайте общие ограничения в конфигурации и пересоберите приложение. Между блоками расширение проверяет запросы на отмену.',
    '[Native jobs](/reference/extension-api/host/#native-jobs)':
        '[Нативные задачи](/reference/extension-api/host/#native-jobs)',
    'Writing an extension': 'Написание расширения',
    'Give an app a native function its host lacks, as a package any crossbind app lists: its shape, its steps and its checks.':
        'Дайте приложению нативную функцию, которой нет у его хоста, в виде пакета, который может указать любое приложение crossbind: его структура, шаги и проверки.',
    "An extension adds functions to an app's host, which its page calls by name on every platform the extension takes. Write one when an app needs something of the device, as the clipboard, a sensor or a system dialog, that the web's own API cannot do in the system webview, or does worse.":
        'Расширение добавляет функции в хост приложения, и страница вызывает их по имени на каждой платформе, которую поддерживает расширение. Пишите его, когда приложению нужно что-то от устройства, например буфер обмена, датчик или системный диалог, чего собственный API веба не может сделать в системном webview или делает хуже.',
    'What it is, and when': 'Что это и когда',
    'An extension is a package that:': 'Расширение\u00a0— это пакет, который:',
    "adds functions to an app's host, which its page calls by name, on every platform it takes;":
        'добавляет функции в хост приложения, которые страница вызывает по имени, на каждой поддерживаемой платформе;',
    'builds from sources it carries, with no download;': 'собирается из исходников, которые содержит, без скачивания;',
    'checks every option the page gives, and rejects what it refuses with what mends it;':
        'проверяет каждый параметр, который передаёт страница, и отклоняет то, что не принимает, сообщая, как это исправить;',
    'has page-side checks that pass in an app on each of its platforms.':
        'имеет проверки на стороне страницы, которые проходят в приложении на каждой из его платформ.',
    "For C or C++ the page calls as a library, with no host of its own, publish the library instead ([Publishing a library](/guide/publishing-a-library/)). For code of one app alone, keep the extension in the app's repository and list it in its `crossbind.config.js` with `root` its folder, as a package would give. For the packages of another package manager, which a project declares and imports as it does Conan's, write a package source, which needs no app ([Package sources](/reference/extension-api/libraries/#package-sources)).":
        'Для C или C++, которые страница вызывает как библиотеку без собственного хоста, вместо этого опубликуйте библиотеку ([Публикация пакетов](/guide/publishing-a-library/)). Для кода только одного приложения держите расширение в репозитории приложения и укажите его в `crossbind.config.js` с `root`, равным его папке, как это сделал бы пакет. Для пакетов другого менеджера пакетов, которые проект объявляет и импортирует так же, как пакеты Conan, напишите источник пакетов, которому не нужно приложение ([Источники пакетов](/reference/extension-api/libraries/#package-sources)).',
    'The package': 'Пакет',
    "`{create} -- <name> Extension` makes a start: `crossbind-extension-<name>`, with one function every platform compiles from `native/<name>.cpp`, the page's module and types, and a README, named after the project.":
        '`{create} -- <name> Extension` создаёт заготовку: `crossbind-extension-<name>` с одной функцией, которую каждая платформа компилирует из `native/<name>.cpp`, модулем и типами для страницы и README, названными по имени проекта.',
    "Compare it with crossbind's [clipboard extension](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard):":
        'Сравните его с [расширением clipboard](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard) из crossbind:',
    "Put shared sources in `gives['app:part'].sources` and platform code under the platform name, for example `macos: { sources: ['native/darwin.mm'] }`. On platforms where the part has no sources, the host omits it and calls from the page reject. List the supported platforms in the README.":
        "Общие исходники поместите в `gives['app:part'].sources`, а код платформы\u00a0— под именем платформы, например `macos: { sources: ['native/darwin.mm'] }`. На платформах, где у части нет исходников, хост её пропускает, а вызовы со страницы отклоняются. Перечислите поддерживаемые платформы в README.",
    Steps: 'Шаги',
    'The [Extension API](/reference/extension-api/descriptor/) is the contract in full; the steps are the order of the work:':
        '[API расширений](/reference/extension-api/descriptor/)\u00a0— это полный контракт; шаги задают порядок работы:',
    "**Name it.** Lowercase letters and digits, from a letter, dashes between. Look on npm for the keyword `crossbind-extension` first, so two extensions do not take one name, which stops an app that lists both: crossbind keeps `app`, `events`, `windows`, `crossbind` and those that start with `page-`, one named as a role of the host's stops the build, and one named as an extension of the host's takes its place. Give it `contract: 13`, the version of the contract it is written for, and `roles` for each role of the host's it takes.":
        '**Дайте имя.** Строчные буквы и цифры, начиная с буквы, с дефисами между частями. Сначала поищите в npm ключевое слово `crossbind-extension`, чтобы два расширения не заняли одно имя,\u00a0— это остановит приложение, которое указывает оба: crossbind резервирует `app`, `events`, `windows`, `crossbind` и имена, начинающиеся с `page-`; расширение с именем роли хоста останавливает сборку, а расширение с именем собственного расширения хоста заменяет его. Задайте `contract: 13`, версию контракта, для которой оно написано, и `roles` для каждой роли хоста, которую оно забирает.',
    "**Write the shared C++.** The entry registers each function as `<name>.<function>`, which the app checks as it starts, checks the options, and hands the call to the platform's code. A function that waits, as one that reads a file, goes `inBackground()`; one that calls the platform's UI goes `onMainThread()`, which runs it after what waits there, or through the Java on Android. What the extension starts as the app runs it starts in `onStart`, and what it keeps for a page it lets go of in `onPage`.":
        '**Напишите общий C++.** Точка входа регистрирует каждую функцию как `<name>.<function>`, что приложение проверяет при запуске, проверяет параметры и передаёт вызов коду платформы. Функция, которая ждёт, например читает файл, выполняется через `inBackground()`; функция, которая обращается к UI платформы,\u00a0— через `onMainThread()`, который выполняет её после того, что уже ждёт там, или через Java на Android. То, что расширение запускает на время работы приложения, оно запускает в `onStart`, а то, что хранит для страницы, отпускает в `onPage`.',
    '**Write each platform.** Each answers the call once, from any thread. A failure rejects with `crossbind: ` and what happened; a function never does nothing.':
        '**Напишите код каждой платформы.** Каждая отвечает на вызов один раз, из любого потока. Сбой отклоняется с `crossbind: ` и описанием случившегося; функция никогда не завершается молча.',
    "**Declare platform requirements.** In `crossbind.extension.js`, put include folders, defines and platform settings in `gives['app:part']`. Under `ios`, declare frameworks, entitlements, usage descriptions, privacy reasons and any separate targets such as widgets. Under `android`, list permissions, manifest entries and resources. The build generates the native projects from these settings.":
        "**Объявите требования платформ.** В `crossbind.extension.js` поместите папки включаемых файлов, определения и настройки платформ в `gives['app:part']`. В `ios` объявите фреймворки, entitlements, описания использования, причины конфиденциальности и отдельные цели, например виджеты. В `android` перечислите разрешения, записи манифеста и ресурсы. Сборка генерирует нативные проекты из этих настроек.",
    "**Write the page's module and types.** Each function checks its arguments before it calls `invoke`, so a wrong type fails at once, with the extension's name.":
        '**Напишите модуль и типы для страницы.** Каждая функция проверяет свои аргументы перед вызовом `invoke`, поэтому неверный тип сразу приводит к ошибке с именем расширения.',
    '**Try it in an app.** Run `npm pack` in the extension folder. From the app, run `crossbind add ./crossbind-extension-greeter-0.1.0.tgz -p macos` with the path to your tarball, then `crossbind build -o app -p macos`. Repeat for each platform you support. If you link the extension during development, keep both packages in the same workspace.':
        '**Попробуйте его в приложении.** Выполните `npm pack` в папке расширения. В приложении выполните `crossbind add ./crossbind-extension-greeter-0.1.0.tgz -p macos` с путём к вашему tarball, затем `crossbind build -o app -p macos`. Повторите для каждой поддерживаемой платформы. Если во время разработки вы подключаете расширение по ссылке, держите оба пакета в одном рабочем пространстве.',
    "**Check it.** The app's page calls each function and checks its answer, on each platform: on the desktop with `crossbind app dev`, on iOS in the Simulator and on Android in the emulator. crossbind's own extensions have their checks in `e2e/desktop-app/src/main.js`, as `checkClipboard`. How crossbind checks its own: [Testing](/reference/extension-api/packaging/#testing).":
        '**Проверьте его.** Страница приложения вызывает каждую функцию и проверяет её ответ на каждой платформе: на десктопе с `crossbind app dev`, на iOS в Simulator, а на Android в эмуляторе. Проверки собственных расширений crossbind находятся в `e2e/desktop-app/src/main.js`, например `checkClipboard`. Как crossbind проверяет свои расширения: [Тестирование](/reference/extension-api/packaging/#testing).',
    "**Publish.** `npm publish` with the package's license as its SPDX expression, the keyword `crossbind-extension`, `crossbind` as a peer dependency of the versions it was checked with, and `crossbind.category` naming the heading crossbind.dev's Extensions page lists it under ([Extension categories](/reference/extension-api/packaging/#categories)). Publish from CI with `npm publish --provenance`, or through a trusted publisher, for the page's Provenance mark.":
        '**Опубликуйте.** `npm publish` с лицензией пакета в виде выражения SPDX, ключевым словом `crossbind-extension`, `crossbind` в качестве peer-зависимости с теми версиями, с которыми расширение проверено, и `crossbind.category` с названием раздела, в котором его покажет страница «Расширения» на crossbind.dev ([Категории расширений](/reference/extension-api/packaging/#categories)). Публикуйте из CI через `npm publish --provenance` или через доверенного публикатора npm (trusted publisher), чтобы эта страница показала отметку Provenance.',
    'Beyond functions': 'Помимо функций',
    'An extension takes more than calls, through the same registry, each with its section in the Extension API:':
        'Помимо вызовов, расширение через тот же реестр обрабатывает и другое, и у каждого вида есть свой раздел в API расширений:',
    'URLs the page loads, as `<img>` and `<video>` do: `registry.route()`, [Routes](/reference/extension-api/routes/#routes).':
        'URL, которые загружает страница, как это делают `<img>` и `<video>`: `registry.route()`, [Маршруты](/reference/extension-api/routes/#routes).',
    "Progress before an answer, and the page's cancel: `call.send()`, `call.onCancel()`, [Messages, cancels and bytes](/reference/extension-api/messages/).":
        'Прогресс до ответа и отмена со стороны страницы: `call.send()`, `call.onCancel()`, [Сообщения, отмены и байты](/reference/extension-api/messages/).',
    "What it starts as the app runs, the app's windows, pages, state before its user, quit and reopening: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [The native side](/reference/extension-api/native/).":
        'То, что расширение запускает на время работы приложения, окна и страницы приложения, активно ли оно перед пользователем, выход и повторное открытие: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [Нативная сторона](/reference/extension-api/native/).',
    'Events the page listens for: `registry.events()`, [The native side](/reference/extension-api/native/).':
        'События, которые слушает страница: `registry.events()`, [Нативная сторона](/reference/extension-api/native/).',
    'Launches, and the links, files, user activities and quick actions the system opens the app with: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, with what the descriptor declares, [Launches and links](/reference/extension-api/links/#launches-and-links).':
        'Запуски, а также ссылки, файлы, пользовательские активности и быстрые действия, с которыми система открывает приложение: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem` вместе с тем, что объявляет дескриптор, [Запуски и ссылки](/reference/extension-api/links/#launches-and-links).',
    'Notifications and push on iOS and macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Notifications and push](/reference/extension-api/links/#notifications-and-push).':
        'Уведомления и push на iOS и macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Уведомления и push](/reference/extension-api/links/#notifications-and-push).',
    "The page's navigations, downloads, drops, dialogs, permissions and file inputs: the hooks of the role of each, which an extension takes from the host's with `roles`, [The page's requests](/reference/extension-api/page/#the-page-s-requests).":
        'Навигация страницы, загрузки, перетаскивание файлов, диалоги, разрешения и поля выбора файлов: хуки соответствующей роли, которую расширение забирает у хоста через `roles`, [Запросы страницы](/reference/extension-api/page/#the-page-s-requests).',
    "What one of the host's own does, as its tray: `roles`, [The host's own extensions](/reference/extension-api/host/#the-host-s-own-extensions).":
        'То, что делает одно из собственных расширений хоста, например трей: `roles`, [Собственные расширения хоста](/reference/extension-api/host/#the-host-s-own-extensions).',
    'Files the app carries for it, as models: `app:part.files`, `registry.files()`, [What an extension is](/reference/extension-api/descriptor/#what-an-extension-is).':
        'Файлы, которые приложение содержит для расширения, например модели: `app:part.files`, `registry.files()`, [Что такое расширение](/reference/extension-api/descriptor/#what-an-extension-is).',
    'A store the app is published to, or what installs a desktop app: `publisher`, `installer`, [Publishers](/reference/extension-api/publishers/#publishers), [Installers](/reference/extension-api/publishers/#installers).':
        'Магазин, в котором публикуется приложение, или то, что устанавливает десктопное приложение: `publisher`, `installer`, [Публикаторы](/reference/extension-api/publishers/#publishers), [Установщики](/reference/extension-api/publishers/#installers).',
    'A command of `crossbind app`: `commands`, [Commands](/reference/extension-api/publishers/#commands).':
        'Команда `crossbind app`: `commands`, [Команды](/reference/extension-api/publishers/#commands).',
    'A widget, a share extension or a notification service of an iOS app, and the App Group it shares with the app: `ios.targets`, [iOS app extensions](/reference/extension-api/mobile/#ios-app-extensions).':
        'Виджет, расширение «Поделиться» или служба уведомлений приложения для iOS и App Group, общая с приложением: `ios.targets`, [Расширения приложений для iOS](/reference/extension-api/mobile/#ios-app-extensions).',
    "What the system hands an app at launch reaches the owner the descriptor names: a scheme, a file type, a site, a user activity's type or a quick action has one owner, the app or one extension, and an extension that declares one calls its hook. What the host keeps for itself, [What the host keeps](/reference/extension-api/limits/#what-the-host-keeps) lists.":
        'То, что система передаёт приложению при запуске, доходит до владельца, которого называет дескриптор: у схемы, типа файла, сайта, типа пользовательской активности или быстрого действия один владелец\u00a0— приложение или одно расширение, и у расширения, которое объявляет такой элемент, вызывается его хук. Что хост оставляет за собой, перечислено в разделе [Что хранит хост](/reference/extension-api/limits/#what-the-host-keeps).',
    'Before you publish': 'Перед публикацией',
    "Every option the page gives is checked in C++, and in the page's module.":
        'Каждый параметр, который передаёт страница, проверяется в C++ и в модуле страницы.',
    'Each call is answered once on every path, a failure as well.':
        'На каждый вызов приходит ровно один ответ на любом пути выполнения, в том числе при сбое.',
    "Nothing holds up the module's thread.": 'Ничто не задерживает поток модуля.',
    "Nothing reaches beyond what the page could do itself without the app's opt-in in the extension's options.":
        'Ничто не выходит за пределы того, что страница могла бы сделать сама, без явного согласия приложения в параметрах расширения.',
    'Each platform the README names has passed its page-side checks.':
        'Каждая платформа, указанная в README, прошла проверки на стороне страницы.',
    'The package carries its sources. The `bundled` field of `app:part` lists third-party code shipped with the part.':
        'Пакет содержит свои исходники. Поле `bundled` в `app:part` перечисляет сторонний код, поставляемый с этой частью.',
    "The extension gives the `contract` it is written for, and `roles` for each role of the host's it takes.":
        'Расширение указывает `contract`, для которого оно написано, и `roles` для каждой роли хоста, которую оно забирает.',
    "Each hook does its work on the thread its section names, and hands what the page should hear of on through `registry.events()`, with `hold()` where it may come before the page listens, as a launch's does.":
        'Каждый хук выполняет свою работу в потоке, который называет его раздел, и передаёт то, о чём должна узнать страница, через `registry.events()`, с `hold()` там, где событие может прийти до того, как страница начнёт слушать, как событие запуска.',
    'Each scheme, file type, site, user activity type and quick action the extension owns is in its descriptor, and the hook that gets them is called on each platform the system hands them over on.':
        'Каждая схема, тип файла, сайт, тип пользовательской активности и быстрое действие, которыми владеет расширение, есть в его дескрипторе, а хук, который их получает, вызывается на каждой платформе, где система их передаёт.',
    'The files it carries are its own, inside its folder, with no link.':
        'Файлы, которые оно содержит,\u00a0— его собственные, внутри его папки, без символических ссылок.',
};
