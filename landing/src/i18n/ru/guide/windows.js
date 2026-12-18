// The guide's "Windows" page (src/guide/pages/windows.js) in Russian, keyed by its English.
export default {
    'App windows': 'Окна приложения',
    "Size an app's first window, open more windows of its pages, and draw a window without a frame, from crossbind.config.js and the page.":
        'Задайте размер первого окна приложения, открывайте дополнительные окна с его страницами и рисуйте окно без рамки\u00a0— из crossbind.config.js и со страницы.',
    "An app opens with one window, which `app({ window })` sizes. A desktop page opens more, each with one of the app's own pages, through `windows` in `@crossbind/extension-app/page`, and a window without a frame draws its own title bar.":
        'Приложение открывается с одним окном, размер которого задаёт `app({ window })`. Десктопная страница открывает дополнительные окна, каждое с одной из собственных страниц приложения, через `windows` в `@crossbind/extension-app/page`, а окно без рамки рисует собственную строку заголовка.',
    'The first window': 'Первое окно',
    "`app({ name })` is the window's title, and `app({ window })` sizes it and colors what shows before the page paints:":
        '`app({ name })`\u00a0— заголовок окна, а `app({ window })` задаёт его размер и цвет того, что видно, пока страница не отрисуется:',
    "Every option is in [The window](/reference/app/window/#the-window): the limits, `titleBar: 'hidden'` for a toolbar of your own under a macOS title bar, and full screen, which a page asks for with `element.requestFullscreen()`, as in a browser.":
        "Все параметры\u00a0— в разделе [Окно](/reference/app/window/#the-window): ограничения, `titleBar: 'hidden'` для собственной панели инструментов под строкой заголовка macOS и полноэкранный режим, который страница запрашивает через `element.requestFullscreen()`, как в браузере.",
    'More windows': 'Дополнительные окна',
    "A desktop page opens a window of another of the app's pages with `windows.open`, and hears of it closing as the event `window-closed`:":
        'Десктопная страница открывает окно с другой страницей приложения через `windows.open` и узнаёт о его закрытии по событию `window-closed`:',
    "Opening a `name` again brings its window to the front. `open()` resolves with the window's `id`, which `windows.set()`, `close()` and `focus()` take to change it, and with `ignored`, the options its platform went without. Each window's page reaches the app's one module; the pages talk to each other as pages of one origin do. Every option and function: [Windows](/reference/app/window/#windows).":
        'Повторное открытие с тем же `name` выводит его окно на передний план. `open()` разрешается с `id` окна, который принимают `windows.set()`, `close()` и `focus()`, чтобы его изменить, и с `ignored`\u00a0— параметрами, без которых обошлась его платформа. Страница каждого окна обращается к одному модулю приложения; страницы общаются друг с другом так же, как страницы одного источника. Все параметры и функции: [Окна](/reference/app/window/#windows).',
    'A window without a frame': 'Окно без рамки',
    '`frame: false` opens a window without its title bar and buttons. Its page draws its own, and its user drags the window by an element of `data-crossbind-drag`, where a double click maximizes or restores it, as on a title bar:':
        '`frame: false` открывает окно без строки заголовка и кнопок. Его страница рисует собственные, а пользователь перетаскивает окно за элемент с `data-crossbind-drag`, где двойной щелчок разворачивает или восстанавливает окно, как на строке заголовка:',
    'A button, a link or a field in the bar takes its own presses, and an element of `data-crossbind-drag="false"` keeps its part from dragging.':
        'Кнопка, ссылка или поле в этой панели получают собственные нажатия, а элемент с `data-crossbind-drag="false"` исключает свою область из перетаскивания.',
    'On iPad, iPhone and Android': 'На iPad, iPhone и Android',
    "iOS sizes, places and closes an app's windows itself. An iPad page opens more windows where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)); an iPhone shows one window of an app, and an Android app its activity's one, so `windows.open()` rejects there. What each function does on iOS: [Windows](/reference/app/window/#windows).":
        'iOS сам задаёт размер, расположение и закрытие окон приложения. Страница на iPad открывает дополнительные окна, если это разрешает `app({ ios: { multipleWindows } })` ([iOS](/reference/app/ios-and-android/#ios)); iPhone показывает одно окно приложения, а приложение для Android\u00a0— окно своей activity, поэтому там `windows.open()` отклоняется. Что делает каждая функция на iOS: [Окна](/reference/app/window/#windows).',
    Windows: 'Windows',
};
