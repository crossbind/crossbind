// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Russian, keyed by its English.
export default {
    'Targets and build state': 'Цели и состояние сборки',
    'A platform defines the machines available to a build.': 'Платформа определяет машины, доступные для сборки.',
    'A platform defines the machines available to a build. An output specifies which of those machines it can use. Crossbind selects their compatible combinations before invoking a tool.':
        'Платформа определяет машины, доступные для сборки. Результат указывает, какие из этих машин он может использовать. crossbind выбирает их совместимые сочетания, прежде чем вызвать инструмент.',
    'One target': 'Одна цель',
    'The public platform name, such as `macos`.': 'Публичное имя платформы, например `macos`.',
    'The architecture or device choice for the platform.': 'Архитектура или устройство, выбранные для платформы.',
    '`st` or `mt`.': '`st` или `mt`.',
    '`release` by default, or `debug`.': '`release` по умолчанию или `debug`.',
    'The selected output. A compiler can share an archive across outputs, so `compileFlags` is evaluated without an output.':
        'Выбранный результат. Компилятор может использовать один архив для разных результатов, поэтому `compileFlags` вычисляется без результата.',
    'Machine information provided by the platform.': 'Сведения о машине, которые предоставляет платформа.',
    'Choosing targets': 'Выбор целей',
    'A project can choose several outputs and platforms. Use `crossbind build -p host` to select the current machine’s platform. Request a single architecture with `-a`.':
        'Проект может выбрать несколько результатов и платформ. Используйте `crossbind build -p host`, чтобы выбрать платформу текущей машины. Одну архитектуру запросите с помощью `-a`.',
    'Browser, edge and Node outputs use `wasm`. The default is wasm32 and single-threaded. A multithreaded browser build needs cross-origin isolation.':
        'Результаты для браузера, edge и Node используют `wasm`. По умолчанию это однопоточный wasm32. Многопоточной сборке для браузера нужна изоляция между источниками (cross-origin isolation).',
    Memory64: 'Memory64',
    'Choose `-a wasm64` explicitly when supported by the output and runtime.':
        'Выбирайте `-a wasm64` явно, когда его поддерживают результат и среда выполнения.',
    WASI: 'WASI',
    'Choose `wasi-cli` for a command or `wasi-http` for an HTTP component on `wasi`.':
        'Выберите `wasi-cli` для команды или `wasi-http` для HTTP-компонента на `wasi`.',
    Android: 'Android',
    'The machines are `arm64`, `x64` and the 32-bit `arm`, which a TV may run alone. A library’s own package builds all three. An app builds `arm` in its package for TVs, and no other output does unless you name it. React Native requests its native module from Gradle.':
        'Машины — это `arm64`, `x64` и 32-битная `arm`; телевизор может выполнять только последнюю. Собственный пакет библиотеки собирает все три. Приложение собирает `arm` в пакете для телевизоров, а остальные выводы этого не делают, если не указать её явно. React Native запрашивает свой нативный модуль через Gradle.',
    'Extension context': 'Контекст расширения',
    'Read the arguments of your extension callback. The [descriptor](/reference/extension-api/descriptor/) determines which callbacks crossbind calls.':
        'Читайте аргументы колбэка вашего расширения. [Дескриптор](/reference/extension-api/descriptor/) определяет, какие колбэки вызывает crossbind.',
    '[Project settings](/reference/config/crossbind-config/) apply to the selected target. Extensions receive their own options.':
        '[Настройки проекта](/reference/config/crossbind-config/) применяются к выбранной цели. Расширения получают собственные параметры.',
    Reuse: 'Повторное использование',
    'The project’s `.crossbind` folder holds intermediate files. New lists of bound headers can create separate bridge directories. An unchanged header list reuses the same directory.':
        'Папка `.crossbind` проекта хранит промежуточные файлы. Новые списки заголовочных файлов, доступных в JavaScript, могут создавать отдельные каталоги мостов. Неизменённый список повторно использует тот же каталог.',
    'Machine settings': 'Настройки машины',
    '[Machine settings](/reference/cli/config/) belong to the extensions that declare them.':
        '[Настройки машины](/reference/cli/config/) принадлежат расширениям, которые их объявляют.',
    'Target-specific settings': 'Настройки для цели',
    'Use [functions of the target](/reference/config/crossbind-config/#target-specs) for flags, environment and data.':
        'Используйте [функции от цели](/reference/config/crossbind-config/#target-specs) для флагов, окружения и данных.',
    'Build tools': 'Инструменты сборки',
    'Use [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) for recipe helpers.':
        'Используйте [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) для вспомогательных функций рецептов.',
    iOS: 'iOS',
    'Use `device` or `simulator` to distinguish the SDKs.':
        'Используйте `device` или `simulator`, чтобы различать SDK.',
};
