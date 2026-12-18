// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Russian, keyed by its English.
export default {
    'Changing a build': 'Изменение сборки',
    'Use a command option for a single build, a project setting for a repeatable choice and a library override for a dependency.':
        'Используйте параметр команды для одной сборки, настройку проекта для повторяющегося выбора и переопределение библиотеки для зависимости.',
    'Select targets': 'Выбор целей',
    'Measure performance with `-b release`. Debug builds use `-O0` and skip optimization. Explicit selections must have a job to run. A default list can cover several platforms and outputs. See [configuration](/reference/config/crossbind-config/#target).':
        'Измеряйте производительность с `-b release`. Отладочные сборки используют `-O0` и пропускают оптимизацию. Явный выбор должен включать задание для выполнения. Список по умолчанию может охватывать несколько платформ и результатов. См. [конфигурацию](/reference/config/crossbind-config/#target).',
    'Choose flags per target': 'Выбор флагов для цели',
    'Change a dependency': 'Изменение зависимости',
    'Each key of `overrides` names an extension. Write the field directly under that key, even for a [recipe](/reference/config/crossbind-build/) field. A function receives the original value in `own` together with the recipe context.':
        'Каждый ключ `overrides` называет расширение. Пишите поле прямо под этим ключом, даже поле [рецепта](/reference/config/crossbind-build/). Функция получает исходное значение в `own` вместе с контекстом рецепта.',
    'Changing a recipe, version, native folder, archive type or dependencies requests a source build. Relative override paths start in the project. Relative paths from the original recipe stay relative to its package.':
        'Изменение рецепта, версии, нативной папки, типа архива или зависимостей требует сборки из исходников. Относительные пути переопределения начинаются в проекте. Относительные пути исходного рецепта остаются относительными к его пакету.',
    Defaults: 'Значения по умолчанию',
    'Omit a setting to keep the extension’s default. In a function setting, return `null` to leave the target unchanged. Use [crossbind config](/reference/cli/config/) to set the runner for this machine.':
        'Не указывайте настройку, чтобы сохранить значение расширения по умолчанию. В настройке-функции верните `null`, чтобы оставить цель без изменений. Используйте [crossbind config](/reference/cli/config/), чтобы задать раннер для этой машины.',
    Source: 'Исходный код',
};
