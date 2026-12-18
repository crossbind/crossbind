// The guide's "Native functions and events" page (src/guide/pages/native-functions.js) in Russian, keyed by its English.
export default {
    'Native functions and events': 'Нативные функции и события',
    "Call what an app's host does from its page through @crossbind/extension-app/page, add functions with extensions, and send progress and events from C++ back to the page.":
        'Вызывайте со страницы то, что делает хост приложения, через @crossbind/extension-app/page, добавляйте функции с помощью расширений и отправляйте прогресс и события из C++ обратно на страницу.',
    "An app's page calls what its host does for it, as its dialogs, its folders and its shell, through `@crossbind/extension-app/page`, and your C++ through the headers it imports, as a web page does. Native code answers through callbacks and events.":
        'Страница приложения вызывает то, что делает для неё хост, например диалоги, папки и оболочку, через `@crossbind/extension-app/page`, а ваш C++\u00a0— через импортируемые заголовочные файлы, как веб-страница. Нативный код отвечает через колбэки и события.',
    'Call the host': 'Вызов хоста',
    "Import the host's functions from `@crossbind/extension-app/page`. Each returns a promise once `initNative()` has run, and rejects on a platform that has not got it. A save dialog that hands its path to your C++, and the app's own folders:":
        'Импортируйте функции хоста из `@crossbind/extension-app/page`. Каждая возвращает промис после того, как выполнился `initNative()`, и отклоняется на платформе, где её нет. Диалог сохранения, который передаёт путь вашему C++, и собственные папки приложения:',
    "Your C++ reaches the same folders, and quitting, through `<crossbind/app.h>`, which an app's build finds, with `CROSSBIND_APP` defined:":
        'Ваш C++ получает доступ к тем же папкам и к выходу из приложения через `<crossbind/app.h>`, который находит сборка приложения, с определённым `CROSSBIND_APP`:',
    'A message dialog answers the index of the button its user clicks. Put the choice that changes nothing last, where each platform puts Cancel:':
        'Диалог сообщения возвращает индекс кнопки, которую нажал пользователь. Ставьте вариант, который ничего не меняет, последним\u00a0— там, где каждая платформа размещает «Отмена»:',
    'Every function, its options and what each platform does: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).':
        'Каждая функция, её параметры и то, что делает каждая платформа: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).',
    'More functions from extensions': 'Больше функций из расширений',
    "An app takes more functions from extensions: `extensions` in `crossbind.config.js` lists them, and the app's host builds their native code in. `crossbind add <package>` installs one and lists it:":
        'Приложение получает дополнительные функции из расширений: их перечисляет `extensions` в `crossbind.config.js`, а хост приложения встраивает их нативный код. `crossbind add <package>` устанавливает расширение и добавляет его в список:',
    "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), for one, reads and writes the clipboard's text on every platform. An extension's package calls its functions by name with `invoke` from `@crossbind/extension-app/page`, as `invoke('clipboard.readText')`, and the page imports the package's own functions:":
        "Например, [`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md) читает и записывает текст буфера обмена на всех платформах. Пакет расширения вызывает свои функции по имени через `invoke` из `@crossbind/extension-app/page`, например `invoke('clipboard.readText')`, а страница импортирует собственные функции пакета:",
    'Writing one: [Writing an extension](/guide/writing-an-extension/).':
        'Как написать своё: [Написание расширения](/guide/writing-an-extension/).',
    'Progress through a callback': 'Прогресс через колбэк',
    'Native code reaches the page in two ways, each one way. A function the page passes to the module, as a progress callback, runs in the page when native code calls it:':
        'Нативный код обращается к странице двумя способами, и оба односторонние. Функция, которую страница передаёт модулю, например колбэк прогресса, выполняется на странице, когда её вызывает нативный код:',
    "Native code goes on at once and gets `undefined` for an answer, so pass a function where native code calls one whose answer it does not use, as an `emscripten::val`, a Rust `JsFunction` or a `void` callback. It calls it on the module's thread; from another thread, emit an event instead. The rules: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'Нативный код сразу продолжает работу и получает в ответ `undefined`, поэтому передавайте функцию туда, где нативный код вызывает функцию, ответ которой не использует, например `emscripten::val`, `JsFunction` в Rust или колбэк `void`. Он вызывает её в потоке модуля; из другого потока вместо этого отправляйте событие. Правила: [События и колбэки](/reference/js/app/#events-and-callbacks).',
    'Events from C++': 'События из C++',
    "An event the app's C++ emits reaches every page's listeners of its name, with the value its JSON text holds. Any thread may emit one:":
        'Событие, которое отправляет C++ приложения, доходит до всех слушателей его имени на каждой странице со значением, которое содержит его JSON-текст. Отправлять события может любой поток:',
    '`events.on` returns at once the function that stops it.':
        '`events.on` сразу возвращает функцию, которая прекращает прослушивание.',
    'Events a page must not miss': 'События, которые страница не должна пропустить',
    'An event that may come before the page listens, as one of a launch, the C++ holds with `holdEvent`. The page listens first, then asks for the ones it missed with `events.held()`:':
        'Событие, которое может прийти до того, как страница начнёт слушать, например событие запуска, C++ удерживает с помощью `holdEvent`. Страница сначала начинает слушать, а затем запрашивает пропущенные через `events.held()`:',
    "Each held event reaches one page once. How long the host keeps them, and which page each of the host's own events reaches, as `suspend`, `resume`, `active`, `inactive` and `drop`: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'Каждое удержанное событие доходит до одной страницы один раз. Как долго хост их хранит и до какой страницы доходит каждое из собственных событий хоста, например `suspend`, `resume`, `active`, `inactive` и `drop`: [События и колбэки](/reference/js/app/#events-and-callbacks).',
};
