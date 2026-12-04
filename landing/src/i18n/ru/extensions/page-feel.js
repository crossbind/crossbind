// The page-feel extension's page, its README (extensions/page-feel/README.md), in Russian, keyed by its English.
export default {
    'page-feel': 'page-feel',
    "A page that behaves as an app's own view, not as a web page.":
        'Страница, которая ведёт себя как собственное представление приложения, а не как веб-страница.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    'What it does': 'Что оно делает',
    'The page': 'Страница',
    Phones: 'Телефоны',
    Desktop: 'Десктоп',
    'Zoom, by a pinch, a double tap or focusing a small input':
        'Масштабирование щипком, двойным касанием или фокусом на мелком поле ввода',
    Off: 'Выключено',
    'Off on Windows, where Ctrl and the wheel zoom the page':
        'Выключено на Windows, где Ctrl с колёсиком масштабируют страницу',
    'The window moving past its edges': 'Сдвиг окна за его края',
    'Only where the page scrolls': 'Только там, где страница прокручивается',
    'Selecting text, and the I-beam over it': 'Выделение текста и текстовый курсор над ним',
    'Only in what its user edits': 'Только в том, что редактирует пользователь',
    'The menu of a long press or a right click': 'Меню долгого нажатия или правого клика',
    'Only on what its user edits': 'Только на том, что редактирует пользователь',
    'Dragging an image or a link out': 'Перетаскивание изображения или ссылки наружу',
    'The grey flash of a tap': 'Серая вспышка при касании',
    'A tapped element staying `:hover`': 'Элемент, который после касания остаётся в `:hover`',
    'Its `:hover` styles show as pressed, while the finger is down':
        'Его стили `:hover` показываются как нажатие, пока палец касается экрана',
    "Windows' status bar, autofill, swipe navigation and browser keys":
        'Строка состояния Windows, автозаполнение, навигация свайпом и клавиши браузера',
    'Off in a build for its users': 'Выключено в сборке для пользователей',
    "A build for development keeps the right-click menu, for Inspect Element, and on Windows the browser's keys.":
        'Сборка для разработки сохраняет меню правого клика\u00a0— для Inspect Element,\u00a0— а на Windows и клавиши браузера.',
    "Every style it adds loses to any rule of the app's, so the app can undo it where it wants:":
        'Каждый добавленный им стиль уступает любому правилу приложения, поэтому приложение может отменить его там, где хочет:',
    'An app that names `maximum-scale` or `user-scalable` in its own viewport keeps its zoom.':
        'Приложение, которое указывает `maximum-scale` или `user-scalable` в собственном viewport, сохраняет масштабирование.',
    Platforms: 'Платформы',
    'macOS, iOS, Android, Linux and Windows.': 'macOS, iOS, Android, Linux и Windows.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `page-feel`. An extension with `replaces: 'page-feel'` takes it; `app: { without: ['page-feel'] }` in `crossbind.config.js` leaves it out, and the page behaves as in a browser.":
        "Оно выполняет роль `page-feel`. Расширение с `replaces: 'page-feel'` забирает её; `app: { without: ['page-feel'] }` в `crossbind.config.js` исключает его, и страница ведёт себя как в браузере.",
};
