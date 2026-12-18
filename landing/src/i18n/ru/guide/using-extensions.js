// The guide's "Extensions" page (src/guide/pages/using-extensions.js) in Russian, keyed by its English.
export default {
    'What an extension of a crossbind app is, how to add, replace, leave out or write one, what it reaches and what the contract promises.':
        'Что такое расширение приложения crossbind, как его добавить, заменить, исключить или написать, до чего оно дотягивается и что обещает контракт.',
    "Almost everything a crossbind app does beyond running your page and native code comes from npm packages: the dialogs, the menus, the updater, the installers, the store uploads. Yours use the same contract, so you can add to an app, replace a part or take one out. [The catalog](/extensions/) lists crossbind's own.":
        'Почти всё, что приложение crossbind делает помимо запуска вашей страницы и нативного кода, приходит из npm-пакетов: диалоги, меню, обновления, установщики, загрузка в магазины. Ваши расширения используют тот же контракт, поэтому вы можете дополнить приложение, заменить часть или убрать её. [Каталог](/extensions/) перечисляет собственные расширения crossbind.',
    'What an extension is': 'Что такое расширение',
    "A package with three parts: a descriptor the build reads, native code the app's host compiles in, and functions your page imports. Below is a whole one, from `examples/app-extension`.":
        'Пакет из трёх частей: дескриптор, который читает сборка, нативный код, который хост приложения в себя компилирует, и функции, которые импортирует ваша страница. Ниже\u00a0— целое расширение из `examples/app-extension`.',
    'The build reads the descriptor with your config and compiles the sources into the app. A call from the page goes by name, `starter.greet`, to the function the extension registered, with JSON values and bytes either way.':
        'Сборка читает дескриптор вместе с вашей конфигурацией и компилирует исходники в приложение. Вызов со страницы идёт по имени, `starter.greet`, к функции, которую зарегистрировало расширение, со значениями JSON и байтами в обе стороны.',
    'Code that is the same everywhere goes in `app:part.sources`. What one platform needs goes under `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` or `app:part.android`, in Objective-C, Swift, Java or Kotlin where that is what the platform speaks.':
        'Код, одинаковый везде, помещается в `app:part.sources`. То, что нужно одной платформе,\u00a0— в `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` или `app:part.android`, на Objective-C, Swift, Java или Kotlin там, где платформа говорит на этих языках.',
    Descriptor: 'Дескриптор',
    'Native code': 'Нативный код',
    'Page functions': 'Функции страницы',
    'Your config': 'Ваша конфигурация',
    'Your page': 'Ваша страница',
    'Add one': 'Добавить',
    '`crossbind add` installs the package with your package manager and lists it in your config. The next build compiles it in.':
        '`crossbind add` устанавливает пакет вашим менеджером пакетов и перечисляет его в конфигурации. Следующая сборка компилирует его в приложение.',
    "Only the extensions `extensions` lists are built in, with those they bring and the host's own; nothing loads at run time. An extension's options are its call's, as `shell({ openPath: ['logs'] })` gives the host's `shell` one.":
        "Встраиваются только расширения, перечисленные в `extensions`, вместе с теми, которые они приносят, и собственными расширениями хоста; во время выполнения ничего не загружается. Параметры расширения передаются в его вызове, например `shell({ openPath: ['logs'] })` задаёт параметр расширения хоста `shell`.",
    "A build checks each extension as the config loads, before anything compiles, and what they give together, as their Info.plist keys and Android manifests, as it writes each platform's project. In Docker it sees the project's workspace root, and a package linked in from outside it, as a sibling folder's, read-only.":
        'Сборка проверяет каждое расширение при загрузке конфигурации, до компиляции чего-либо, а то, что они дают вместе, например ключи Info.plist и манифесты Android,\u00a0— при записи проекта каждой платформы. В Docker она видит корень рабочего пространства проекта и, только для чтения, пакет, подключённый извне, например из соседней папки.',
    'Replace one': 'Заменить',
    "Each default holds roles. Take a role with `roles` and the default gives up that role alone: here `menu` keeps the menus and notifications while this extension answers `tray.set` and `tray.remove`, and the page's code stays as it is. The `page-*` extensions are roles too: a browser-like app takes `page-navigation` to decide where its pages go.":
        'Каждое расширение по умолчанию выполняет роли. Возьмите роль через `roles`, и расширение по умолчанию откажется только от неё: здесь `menu` сохраняет меню и уведомления, а это расширение отвечает на `tray.set` и `tray.remove`, при этом код страницы остаётся прежним. Расширения `page-*`\u00a0— тоже роли: приложение в стиле браузера берёт `page-navigation`, чтобы решать, куда уходят его страницы.',
    "Or give an extension the name of a default other than a `page-*` one: it takes that default's whole place, with a warning. This is how to replace a store or an installer, with an extension named `google-play`, `dmg` and so on.":
        'Или дайте расширению имя одного из расширений по умолчанию, кроме `page-*`: оно займёт его место целиком, с предупреждением. Так заменяют магазин или установщик\u00a0— расширением с именем `google-play`, `dmg` и так далее.',
    'Leave one out': 'Исключить',
    "Its native code, commands, stores and installers go with it. A setting that nothing would honor stops the build: `without: ['links']` beside `app({ urlSchemes })` is an error. Name unwanted packagers in `without` as well.":
        "Вместе с ним уходят его нативный код, команды, магазины и установщики. Настройка, которую никто не выполнит, останавливает сборку: `without: ['links']` рядом с `app({ urlSchemes })`\u00a0— ошибка. Ненужные упаковщики тоже перечислите в `without`.",
    'Write one': 'Написать своё',
    'The template is the extension above, ready to rename; [Writing an extension](/guide/writing-an-extension/) takes it from a name to a publish. Publish it with the npm keyword `crossbind-extension` so others can [find it](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).':
        'Шаблон\u00a0— это расширение выше, готовое к переименованию; в разделе [Написание расширения](/guide/writing-an-extension/) описан путь от имени до публикации. Публикуйте его с ключевым словом npm `crossbind-extension`, чтобы другие могли [его найти](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).',
    'On the Extensions page': 'На странице «Расширения»',
    'The [Extensions page](/extensions/) lists every package npm finds by the keyword `crossbind-extension` whose latest version takes `crossbind` as a peer dependency, as npm serves it when the site is built: its name, its description and its repository, none of its README and none of its code. Deprecating it on npm takes it off the page.':
        '[Страница «Расширения»](/extensions/) перечисляет каждый пакет, который npm находит по ключевому слову `crossbind-extension` и последняя версия которого берёт `crossbind` как peer-зависимость, в том виде, в каком npm отдаёт его при сборке сайта: его имя, описание и репозиторий, ничего из README и ничего из кода. Пометка пакета в npm как устаревшего (deprecate) убирает его со страницы.',
    'Name the heading it goes under in its `package.json`, as `crossbind.category`: `geo`, `image`, `database`, `crypto`, `network`, `text` or `compression` for a library, `system`, `links` or `webview` for what an app does, `publishing` or `installers` for how it ships, `integrations`, `languages` or `sources` for a tool. Any other goes under Other.':
        'Укажите в его `package.json`, в поле `crossbind.category`, заголовок, под которым он стоит: `geo`, `image`, `database`, `crypto`, `network`, `text` или `compression` для библиотеки, `system`, `links` или `webview` для того, что делает приложение, `publishing` или `installers` для того, как оно распространяется, `integrations`, `languages` или `sources` для инструмента. Любое другое значение попадает в «Другое».',
    '**Community** marks every package crossbind did not publish, which crossbind does not review.':
        '**Сообщество** помечает каждый пакет, который опубликовал не crossbind; crossbind их не проверяет.',
    '**Provenance** marks one npm holds a provenance attestation for: a CI workflow built it from its public repository. Publishing from CI with `npm publish --provenance`, or through a trusted publisher, gives it one.':
        '**Происхождение** помечает пакет, для которого у npm есть аттестация происхождения: его собрал рабочий процесс CI из публичного репозитория. Публикация из CI командой `npm publish --provenance` или через доверенного издателя (trusted publisher) даёт её.',
    "**Outdated** marks one whose `crossbind` range takes neither the site's version nor the stable release it leads to.":
        '**Устарел** помечает пакет, диапазон `crossbind` которого не включает ни версию сайта, ни стабильный релиз, к которому она ведёт.',
    'What it reaches': 'До чего оно дотягивается',
    'An extension reaches what the defaults do, through the same calls. The [Extension API](/reference/extension-api/descriptor/) describes each in full.':
        'Расширение получает доступ к тому же, что и расширения по умолчанию, через те же вызовы. [API расширений](/reference/extension-api/descriptor/) подробно описывает каждый из них.',
    '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, each with what it declares, as `app:part.urlSchemes`':
        '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`\u00a0— каждый с тем, что он объявляет, например `app:part.urlSchemes`',
    '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, each with `roles` under `app:part`':
        '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`\u00a0— каждый с `roles` в `app:part`',
    "`packager`, `publisher`, `commands`, each with an `api` in place of crossbind's own modules":
        '`packager`, `publisher`, `commands`\u00a0— каждый с `api` вместо собственных модулей crossbind',
    'The contract': 'Контракт',
    "An extension names the contract version it is written for, `contract: 13`, and a build stops on one it does not take: [Versions](/reference/extension-api/descriptor/#versions) lists what each one added. The contract is the [Extension API](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` and Android's `dev.crossbind.app.Extension` and `ExtensionHost`; nothing else of crossbind's is part of it.":
        'Расширение называет версию контракта, для которой оно написано, `contract: 13`, и сборка останавливается на версии, которую она не принимает: в разделе [Версии](/reference/extension-api/descriptor/#versions) перечислено, что добавила каждая. Контракт\u00a0— это [API расширений](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` и `dev.crossbind.app.Extension` и `ExtensionHost` в Android; ничто другое в crossbind в него не входит.',
    'Additions raise the newest version, and extensions written for older ones keep building. A breaking change raises the oldest version too: until crossbind 2.0.0 it may come in any release, marked as breaking in the notes; from 2.0.0 only in a major version.':
        'Добавления повышают самую новую версию, а расширения, написанные для более старых, продолжают собираться. Несовместимое изменение повышает и самую старую версию: до crossbind 2.0.0 оно может появиться в любом релизе с пометкой о несовместимости в заметках; начиная с 2.0.0\u00a0— только в мажорной версии.',
    'Good to know': 'Полезно знать',
    '**Some enter only where asked.** Those that open the app, as `links` and `files`, stay out of a build unless the config asks for them, and the updater, the stores, quick actions and Handoff only once you add them.':
        '**Некоторые входят только по запросу.** Те, что открывают приложение, например `links` и `files`, остаются вне сборки, пока конфигурация их не запросит, а модуль обновления, магазины, быстрые действия и Handoff\u00a0— только после того, как вы их добавите.',
    "**What stays in the host.** The windows, the app's folders, quitting, events, calls by name and handing links and files to their owners: a page imports these from `@crossbind/extension-app/page`. Extensions can use the underlying functions from `@crossbind/core-app-page`.":
        '**Что остаётся в хосте.** Окна, папки приложения, выход из приложения, события, вызовы по имени и передача ссылок и файлов их владельцам: страница импортирует всё это из `@crossbind/extension-app/page`. Расширения могут использовать базовые функции из `@crossbind/core-app-page`.',
    '**Compiled in, not loaded.** Adding or removing one takes a rebuild, and nothing loads at run time, so what an app ships is what its config listed.':
        '**Вкомпилированы, а не загружаются.** Добавление или удаление расширения требует пересборки, и во время выполнения ничего не загружается, поэтому приложение поставляет ровно то, что перечислено в его конфигурации.',
    "**Yours to vet.** An extension's native code runs in your app's process with your app's rights. crossbind has not reviewed the ones others publish under [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): read one as you would any native dependency.":
        '**Проверка\u00a0— на вас.** Нативный код расширения выполняется в процессе вашего приложения с правами вашего приложения. crossbind не проверял расширения, которые другие публикуют под [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): читайте их так же, как любую нативную зависимость.',
    '**Leave one out for what an app exposes, not for size:** the defaults add little ([measured](/guide/performance/#size)).':
        '**Исключайте расширения ради того, что открывает приложение, а не ради размера:** расширения по умолчанию добавляют немного ([измерено](/guide/performance/#size)).',
    '**A TypeScript page** reads the defaults\' types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s, because a bundler plugin puts `@crossbind/extension-app/page` together.':
        '**Страница на TypeScript** читает типы расширений по умолчанию через `/// <reference types="@crossbind/extension-app/app" />`, так же как типы `vite/client`, потому что `@crossbind/extension-app/page` собирает плагин бандлера.',
    Extensions: 'Расширения',
};
