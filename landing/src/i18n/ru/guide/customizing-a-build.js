// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Russian, keyed by its English.
export default {
    'Customizing a build': 'Настройка сборки',
    'Start with one command, then move repeatable choices into the project.':
        'Начните с одной команды, а затем перенесите повторяющиеся решения в проект.',
    'Start with one command, then move repeatable choices into the project. Look at the [configuration reference](/reference/config/crossbind-config/) for the complete set of settings.':
        'Начните с одной команды, а затем перенесите повторяющиеся решения в проект. Полный набор настроек описан в [справочнике по конфигурации](/reference/config/crossbind-config/).',
    'Select one build': 'Выбор одной сборки',
    'For a setting that varies with the target, write a function. Return the whole list for that target. A compiler can reuse an object across outputs, so select by platform or build type in `compileFlags`.':
        'Для настройки, которая зависит от цели, напишите функцию. Верните весь список для этой цели. Компилятор может повторно использовать объект для разных результатов, поэтому в `compileFlags` выбирайте по платформе или типу сборки.',
    'Choose dependencies': 'Выбор зависимостей',
    'Install a library with `crossbind add`. To choose a dependency per platform, make `extensions` a function of `{ platform }`. Use `without` to leave out a named extension brought in by another package.':
        'Установите библиотеку командой `crossbind add`. Чтобы выбрать зависимость для платформы, сделайте `extensions` функцией от `{ platform }`. Используйте `without`, чтобы исключить названное расширение, которое приносит другой пакет.',
    'Change a recipe': 'Изменение рецепта',
    'Set [overrides](/reference/config/overrides/) to patch one library in this project. Rebuild after changing the recipe. Use `crossbind clean-deps` to discard locally rebuilt dependencies when you return to the published archives.':
        'Задайте [переопределения](/reference/config/overrides/), чтобы изменить одну библиотеку в этом проекте. После изменения рецепта пересоберите проект. Используйте `crossbind clean-deps`, чтобы удалить локально пересобранные зависимости, когда возвращаетесь к опубликованным архивам.',
    'Keep the settings separate': 'Раздельные настройки',
    'Use `outDir` for files and `output` for the kind of build. Put C++ options on [cpp()](/reference/extension-options/cpp/), bundler arguments after `--` and runtime options in [initNative](/reference/js/init-native/).':
        'Используйте `outDir` для файлов и `output` для вида сборки. Параметры C++ задавайте в [cpp()](/reference/extension-options/cpp/), аргументы бандлера\u00a0— после `--`, а параметры времени выполнения\u00a0— в [initNative](/reference/js/init-native/).',
};
