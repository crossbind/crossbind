// The reference's "The api and doctor" page (src/reference/pages/extension-api/api.js) in Russian, keyed by its English.
export default {
    'Outputs and build services': 'Результаты и сервисы сборки',
    'An output declares how to make its files and what kind of file each one is.':
        'Результат объявляет, как создавать свои файлы и какого вида каждый из них.',
    'An output declares how to make its files and what kind of file each one is. An extension uses the services passed into its callbacks.':
        'Результат объявляет, как создавать свои файлы и какого вида каждый из них. Расширение использует сервисы, переданные в его колбэки.',
    'Output callbacks': 'Колбэки результата',
    'The `outputs` map keys are the names selected by `-o`. An output that needs a web page sets `page: true`. The core asks the selected tool for the page before calling `assemble`. A development session serves the page separately.':
        'Ключи словаря `outputs`\u00a0— это имена, которые выбирает `-o`. Результат, которому нужна веб-страница, задаёт `page: true`. Ядро запрашивает страницу у выбранного инструмента, прежде чем вызвать `assemble`. Сессия разработки раздаёт страницу отдельно.',
    '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.':
        '`build` и `assemble` возвращают сопоставление созданных файлов их именам для публикации. Простое имя копирует файлы по одному в каталог результатов. Используйте это для редактируемого проекта, в который Xcode или Gradle добавляет файлы. Этот режим не может публиковать символические ссылки.',
    'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.':
        'Объект вида `{ name, form, arch }` публикует элемент целиком. Он сохраняет символические ссылки. Посторонний файл в существующем каталоге мешает замене. Выбирайте это для самодостаточного пакета, например приложения для macOS.',
    'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.':
        '`product` результата описывает свойства, например удостоверение приложения. [Публикатор](/reference/extension-api/publishers/) получает общие свойства один раз, а значения для конкретной платформы\u00a0— с каждым файлом.',
    Diagnostics: 'Диагностика',
    'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).':
        'Используйте `crossbind doctor`, чтобы проверить проект. Собственная команда получает объявленные аргументы и параметры. Для программ используйте предоставленный сервис `run`, а для настроек машины\u00a0— `settings`. Общие вспомогательные функции сборки доступны в [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).',
};
