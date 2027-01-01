// The reference's "crossbind godot" page (src/reference/pages/cli/godot.js) in Russian, keyed by its English.
export default {
    'crossbind godot': 'crossbind godot',
    godot: 'godot',
    'Run, test and share a Godot game.': 'Запускайте и проверяйте игру на Godot и делитесь ею.',
    'Run, test and share a Godot game. Install [the Godot extension](/extensions/godot/) and run the commands in the folder of `project.godot`. [crossbind build](/reference/cli/build/) exports the game.':
        'Запускайте и проверяйте игру на Godot и делитесь ею. Установите [расширение Godot](/extensions/godot/) и выполняйте команды в папке с `project.godot`. Игру экспортирует [crossbind build](/reference/cli/build/).',
    Commands: 'Команды',
    'Install the last Android build on the attached phone or headset, open it and show its log until the game ends. On a Quest the log includes the frame rate.':
        'Устанавливает последнюю сборку для Android на подключённый телефон или гарнитуру, открывает её и показывает журнал, пока игра не завершится. На Quest в журнале есть и частота кадров.',
    'Install a debug build on the attached phone or headset and show each edit as you save it. It needs Godot 4.4 or later. [The extension](/extensions/godot/) says which edits restart the scene or the game.':
        'Устанавливает отладочную сборку на подключённый телефон или гарнитуру и показывает каждое изменение сразу после сохранения. Нужен Godot 4.4 или новее. Какие изменения перезапускают сцену или игру, описано в [расширении](/extensions/godot/).',
    'Write the game to `dist/preview`, to [share it in crossbind Lab on a headset](/guide/virtual-reality/#share-godot). With `outDir` set, the folder is `preview` in it.':
        'Записывает игру в `dist/preview`, чтобы [поделиться ею в crossbind Lab на гарнитуре](/guide/virtual-reality/#share-godot). Если задан `outDir`, это папка `preview` внутри него.',
    "Put a `.gdignore` in `node_modules`, so that Godot's editor does not import the packages in it. A build does it too.":
        'Кладёт `.gdignore` в `node_modules`, чтобы редактор Godot не импортировал пакеты оттуда. То же делает и сборка.',
    'Open the project in Meta XR Simulator on a Mac with Apple silicon. It comes with `@crossbind/extension-openxr`. Arguments after `--` go to the game.':
        'Открывает проект в Meta XR Simulator на Mac с Apple silicon. Команда входит в `@crossbind/extension-openxr`. Аргументы после `--` передаются игре.',
    Options: 'Параметры',
    'Choose `android`, the only platform of `godot open` and `godot dev`.':
        'Выберите `android`: это единственная платформа для `godot open` и `godot dev`.',
    'Choose the architecture `godot dev` builds for. The default is `arm64`.':
        'Выберите архитектуру, для которой собирает `godot dev`. По умолчанию это `arm64`.',
    'Play back a recording of the simulator, such as `test/walk.vrs`. The command fails if the game logs an error.':
        'Воспроизводит запись симулятора, например `test/walk.vrs`. Команда завершается с ошибкой, если игра записала в журнал ошибку.',
    'What a preview takes': 'Что нужно для превью',
    'A project for Godot 4.8 with a main scene and an Android export preset.':
        'Проект для Godot 4.8 с главной сценой и пресетом экспорта для Android.',
    'A game without C++ or other GDExtensions. Godot OpenXR Vendors is the exception, as Lab carries it. Run a game with C++ with `godot dev`.':
        'Игра без C++ и других GDExtension. Исключение — Godot OpenXR Vendors: он уже есть в Lab. Игру с C++ запускайте через `godot dev`.',
    "The controllers' actions in `openxr_action_map.tres`, in the project's folder. Lab does not read an action map from another file.":
        'Действия контроллеров в файле `openxr_action_map.tres` в папке проекта. Карту действий из другого файла Lab не читает.',
};
