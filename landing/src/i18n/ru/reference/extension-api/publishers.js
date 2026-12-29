// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in Russian, keyed by its English.
export default {
    'Publishers, packagers and commands': 'Публикаторы, упаковщики и команды',
    'A publisher declares the files it accepts.': 'Публикатор объявляет файлы, которые принимает.',
    'A publisher declares the files it accepts. Crossbind finds the path from each output through any packagers that can make the requested form.':
        'Публикатор объявляет файлы, которые принимает. crossbind находит путь от каждого результата через упаковщики, которые могут создать запрошенную форму.',
    'What a store takes': 'Что принимает магазин',
    'Use platform names for one call per platform, `any` for a single call across platforms or `project` to receive the project itself.':
        'Используйте имена платформ для одного вызова на платформу, `any` для одного вызова на все платформы или `project`, чтобы получить сам проект.',
    'Request a form from one output. If two outputs qualify, use `-o` to select one. Omit the form to receive all matching files.':
        'Запросите форму у одного результата. Если подходят два результата, выберите один с помощью `-o`. Не указывайте форму, чтобы получить все подходящие файлы.',
    'Declare options for the upload command.': 'Объявите параметры команды загрузки.',
    'Validate the request before building. A returned session is available to the upload.':
        'Проверьте запрос до сборки. Возвращённая сессия доступна загрузке.',
    'Send the selected files or the project.': 'Отправьте выбранные файлы или проект.',
    'A project upload': 'Загрузка проекта',
    'A call groups one version. Crossbind rejects different versions and conflicting filenames before sending files.':
        'Один вызов объединяет одну версию. crossbind отклоняет разные версии и конфликтующие имена файлов до отправки файлов.',
    '`files` contains each file’s path, form, architecture and product. `product` at the call level contains the facts shared by the whole group.':
        '`files` содержит путь, форму, архитектуру и продукт каждого файла. `product` на уровне вызова содержит сведения, общие для всей группы.',
    'A packager': 'Упаковщик',
    'Declare `packager.from` as a map of platforms to input forms. `makes` names the resulting form. The `make` callback receives the file, platform, architecture, product and work directory and returns the files it produced. An installer is one use of a packager.':
        'Объявите `packager.from` как сопоставление платформ входным формам. `makes` называет итоговую форму. Колбэк `make` получает файл, платформу, архитектуру, продукт и рабочий каталог и возвращает созданные файлы. Установщик\u00a0— один из вариантов использования упаковщика.',
    'Extension commands': 'Команды расширений',
    'An extension named `notes` exposes that command as `crossbind notes open todo.md --theme dark`. Missing arguments, extra words and unknown options stop the command.':
        'Расширение с именем `notes` предоставляет эту команду как `crossbind notes open todo.md --theme dark`. Отсутствующие аргументы, лишние слова и неизвестные параметры останавливают команду.',
    "With `platform: true` the command works for one platform, which `-p` names. `run` also gets `output(name)`, a release of one of the project’s outputs: `await output('app')` gives its `product`, the facts a publisher gets, and `page()`, which builds its page and resolves to the folder.":
        "С `platform: true` команда работает для одной платформы, которую называет `-p`. `run` также получает `output(name)`, релизную сборку одного из результатов проекта: `await output('app')` даёт его `product`, то есть сведения, которые получает публикатор, и `page()`, которая собирает его страницу и возвращает папку.",
    'Settings and keys': 'Настройки и ключи',
    'A setting declares `help` and may supply a default or mark a path or secret. Use `keys` to describe how to create or import a key. The core saves declared settings and puts secrets in the system keychain when available. See [crossbind config](/reference/cli/config/).':
        'Настройка объявляет `help` и может задать значение по умолчанию или пометить путь или секрет. Используйте `keys`, чтобы описать, как создать или импортировать ключ. Ядро сохраняет объявленные настройки и помещает секреты в системную связку ключей, если она доступна. См. [crossbind config](/reference/cli/config/).',
    Installers: 'Установщики',
};
