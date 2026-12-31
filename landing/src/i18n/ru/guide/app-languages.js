// The guide's "App languages" page (src/guide/pages/app-languages.js) in Russian, keyed by its English.
export default {
    'App languages': 'Языки приложения',
    "Show a crossbind app in its user's language, and let them choose another in the app.":
        'Показывайте приложение crossbind на языке пользователя и дайте выбрать другой в самом приложении.',
    "List the languages your page has. The app opens in the one its user's system prefers, and your page can offer the others.":
        'Перечислите языки своей страницы. Приложение открывается на том, который предпочитает система пользователя, а страница может предложить остальные.',
    'List the languages': 'Перечислить языки',
    "Add `languages` to `app()`, the default first. Give each device's reason in every one of them.":
        'Добавьте `languages` в `app()`, язык по умолчанию\u00a0— первым. Укажите причину для каждого устройства на всех этих языках.',
    "The system now lists these languages for your app, and shows its own dialogs and a macOS app's menus in the one in use.":
        'Теперь система показывает эти языки для вашего приложения, а собственные диалоговые окна и меню приложения macOS выводит на используемом.',
    'Show the page in it': 'Показать страницу на этом языке',
    "`language.read()` answers the language to show. Your page's words are your own: load them with any i18n library, or from a file for each language.":
        '`language.read()` возвращает язык, который нужно показать. Тексты страницы\u00a0— ваши: загружайте их любой библиотекой i18n или из отдельного файла для каждого языка.',
    "The event `active` comes as the app returns to the front, where its user may have changed the language in the system's settings meanwhile.":
        'Событие `active` приходит, когда приложение возвращается на передний план: за это время язык могли изменить в настройках системы.',
    'Let the user choose': 'Дать пользователю выбрать',
    '`language.choose()` keeps a language for this app, and `null` follows the system again. It answers as `read()` does, so the page changes at once.':
        '`language.choose()` запоминает язык для этого приложения, а с `null` оно снова следует за системой. Ответ такой же, как у `read()`, поэтому страница меняется сразу.',
    "On iOS, macOS and Android 13 or later the choice is the system's own setting for the app, so the app and the system's settings always agree. Android 12, Windows and Linux have no such setting, and the app keeps the choice itself.":
        'В iOS, macOS и Android 13 и новее выбор\u00a0— это собственная настройка системы для приложения, поэтому приложение и настройки системы всегда совпадают. В Android 12, Windows и Linux такой настройки нет, и приложение хранит выбор само.',
    "What the system draws, such as a macOS app's menus, takes the new language when the app next starts. See [the functions](/reference/js/app/#language) and [the settings](/reference/app/window/#settings).":
        'То, что рисует система, например меню приложения macOS, переходит на новый язык при следующем запуске приложения. См. [функции](/reference/js/app/#language) и [настройки](/reference/app/window/#settings).',
    'Right-to-left languages': 'Языки с письмом справа налево',
    'Set `dir="rtl"` on the page for Arabic, Hebrew or Persian, and write your styles with logical properties, such as `margin-inline-start`.':
        'Для арабского, иврита или персидского задайте странице `dir="rtl"` и пишите стили с логическими свойствами, например `margin-inline-start`.',
};
