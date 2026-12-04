// The dialog extension's page, its README (extensions/dialog/README.md), in Russian, keyed by its English.
export default {
    dialog: 'dialog',
    'Open and message dialogs everywhere, save dialogs on the desktop.':
        'Диалоги открытия и сообщений везде, диалоги сохранения на десктопе.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    "`dialog.open` and `dialog.save` resolve with what the user picked, or `null` when they cancel; `dialog.message` with the index of the button clicked. A file a dialog picked is one the page's `shell` functions may reach during this run. One dialog shows at a time, and another rejects while it does, but one asked while a message dialog whose call was cancelled is still closing waits for it, then shows.":
        '`dialog.open` и `dialog.save` завершаются тем, что выбрал пользователь, или `null`, если он отменил выбор; `dialog.message`\u00a0— индексом нажатой кнопки. Файл, выбранный в диалоге, доступен функциям `shell` страницы до конца этого запуска. Одновременно показывается один диалог, а другой, пока он открыт, отклоняется; но диалог, запрошенный, пока ещё закрывается диалог сообщения, чей вызов был отменён, ждёт его и затем показывается.',
    Platforms: 'Платформы',
    '`dialog.open` and `dialog.message` on macOS, Linux, Windows, iOS and Android; `dialog.save` on macOS, Linux and Windows.':
        '`dialog.open` и `dialog.message` на macOS, Linux, Windows, iOS и Android; `dialog.save` на macOS, Linux и Windows.',
    "On a phone, `dialog.open` shows the system's document picker, without a title, and gives copies of the picked files in a temporary folder the system may empty. With `directory: true` an iOS app gets the folder itself, which it reaches while it runs; Android picks files only. Android filters by type where it knows an extension's type, and offers any file otherwise. A phone saves the page's files as downloads: the export sheet on iOS, the save picker on Android.":
        'На телефоне `dialog.open` показывает системный выбор документов без заголовка и отдаёт копии выбранных файлов во временной папке, которую система может очистить. С `directory: true` приложение на iOS получает саму папку, доступную ему, пока оно работает; Android выбирает только файлы. Android фильтрует по типу, если знает тип расширения файла, а иначе предлагает любой файл. Телефон сохраняет файлы страницы как загрузки: через окно экспорта на iOS и выбор места сохранения на Android.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `dialog`. An extension with `replaces: 'dialog'` takes it; `app: { without: ['dialog'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роль `dialog`. Расширение с `replaces: 'dialog'` забирает её; `app: { without: ['dialog'] }` в `crossbind.config.js` исключает его. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has every option.':
        'Все параметры описаны в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions).',
};
