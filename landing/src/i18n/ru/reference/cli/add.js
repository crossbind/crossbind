// The reference's "crossbind add" page (src/reference/pages/cli/add.js) in Russian, keyed by its English.
export default {
    'crossbind add': 'crossbind add',
    add: 'add',
    'Installs an extension and lists it in crossbind.config.js.':
        'Устанавливает расширение и добавляет его в список в crossbind.config.js.',
    "`crossbind add` installs an extension's package and lists it in `crossbind.config.js`.":
        '`crossbind add` устанавливает пакет расширения и добавляет его в список в `crossbind.config.js`.',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'Устанавливает пакет расширения (имя, `name@version` или путь) менеджером пакетов вашего проекта и добавляет его в `extensions` в `crossbind.config.js`. Библиотека приходит со своими пакетами для платформ, которые собирает проект, или тех, что указаны в `-p`. Повторный запуск для того же пакета ничего не меняет. В Windows имя или путь не может содержать пробелы, кавычки и другие символы, которые читает оболочка.',
    "The platforms to install a library's packages for, as `-p wasm,macos`.":
        'Платформы, для которых нужно установить пакеты библиотеки, например `-p wasm,macos`.',
    'the platforms in `crossbind.config.js`. If you omit `platforms`, pass `-p` to `crossbind add`.':
        'платформы в `crossbind.config.js`. Если вы не указали `platforms`, передайте `-p` в `crossbind add`.',
};
