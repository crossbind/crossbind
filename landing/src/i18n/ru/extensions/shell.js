// The shell extension's page, its README (extensions/shell/README.md), in Russian, keyed by its English.
export default {
    shell: 'shell',
    'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash.':
        'Открывает адреса и файлы вне приложения, показывает их в файловом менеджере, перемещает в корзину.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Оно поставляется с `@crossbind/core-app-host`, который включает его в каждое приложение. Приложение, задающее его опции, устанавливает его и добавляет в список вместе с ними в `crossbind.config.js`:',
    Use: 'Использование',
    Options: 'Параметры',
    "`openPath` lists where `shell.openPath` may open files: `data`, `cache`, `logs` and `picked`. Without it, nowhere, since opening a program runs it. `shell.revealInFolder` and `shell.trash` reach the app's own folders and what a dialog picked during this run. The app's native code, calling these by name with `invoke()`, reaches any path. A page of the role `project`, of an origin an extension serves, reaches `shell.openExternal` alone, for an http, https or mailto address as any page.":
        '`openPath` перечисляет, где `shell.openPath` может открывать файлы: `data`, `cache`, `logs` и `picked`. Без него\u00a0— нигде, потому что открыть программу значит запустить её. `shell.revealInFolder` и `shell.trash` достают до собственных папок приложения и до того, что выбрал диалог в этом запуске. Нативный код приложения, вызывая их по имени через `invoke()`, достаёт до любого пути. Странице с ролью `project` из источника, который обслуживает расширение, доступна только `shell.openExternal`\u00a0— для адреса http, https или mailto, как любой странице.',
    Platforms: 'Платформы',
    '`shell.openExternal` on macOS, Linux, Windows and iOS; the others on the desktop alone.':
        '`shell.openExternal` на macOS, Linux, Windows и iOS; остальные\u00a0— только на десктопе.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `shell`. An extension with `replaces: 'shell'` takes it; `without: ['shell']` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роль `shell`. Расширение с `replaces: 'shell'` забирает её; `without: ['shell']` в `crossbind.config.js` исключает его. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has each function.':
        'Каждая функция описана в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions).',
};
