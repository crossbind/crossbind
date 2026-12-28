// The godot extension's page, its README (extensions/godot/README.md), in Russian, keyed by its English.
export default {
    godot: 'godot',
    "A Godot project's app, with its C++ as a GDExtension: Godot's editor exports it with the project's export preset, and crossbind hands it to its installers and stores.":
        'Приложение проекта Godot вместе с его C++ в виде GDExtension: редактор Godot экспортирует его с пресетом экспорта проекта, а crossbind передаёт его своим установщикам и магазинам.',
    npm: 'npm',
    Source: 'Исходный код',
    Install: 'Установка',
    "After each install it puts a `.gdignore` in `node_modules`, so that Godot's editor, opened before the first build, does not import the packages' files or load a GDExtension it finds there. A build writes it too.":
        'После каждой установки он кладёт `.gdignore` в `node_modules`, чтобы редактор Godot, открытый до первой сборки, не импортировал файлы пакетов и не загружал найденное там GDExtension. Сборка тоже его записывает.',
    Use: 'Использование',
    "The build exports with Godot's editor of this machine, of the project's Godot version and with its export templates: the one `crossbind config set GODOT /path/to/Godot.app` names, else `godot` on the PATH, else `/Applications/Godot.app`. It exports with the platform's only export preset; `godot({ presets: { macos: 'Name' } })` names one where there are more. Where nothing changed, nothing is exported again.":
        "Сборка экспортирует редактором Godot этой машины, той версии Godot, что указана в проекте, и с её шаблонами экспорта: тем, который указывает `crossbind config set GODOT /path/to/Godot.app`, иначе `godot` из PATH, иначе `/Applications/Godot.app`. Она экспортирует с единственным пресетом экспорта платформы; если их несколько, `godot({ presets: { macos: 'Name' } })` указывает один. Если ничего не изменилось, ничего не экспортируется заново.",
    "`npx crossbind godot open -p android` installs the last build on the connected phone or headset, opens it and shows its log until the game ends. Ctrl+C ends the game too.":
        "`npx crossbind godot open -p android` устанавливает последнюю сборку на подключённый телефон или гарнитуру, открывает её и показывает журнал, пока игра не завершится. Ctrl+C закрывает и игру.",
    "Before it exports, the build writes the project's `addons/crossbind`: crossbind's plugin and, for a game with C++, its libraries in `bin/`, which a `.gitignore` there keeps out of git. What crossbind sets over the preset, a build number and what a store asks of the app, the plugin gives Godot: commit its files and enable crossbind in Godot's Project > Project Settings > Plugins. Godot's editor turns off an enabled plugin that a clone lacks.":
        'Перед экспортом сборка записывает папку проекта `addons/crossbind`: плагин crossbind и, для игры с C++, её библиотеки в `bin/`, которые `.gitignore` там держит вне git. То, что crossbind задаёт поверх пресета, — номер сборки и то, что магазин требует от приложения, — плагин передаёт Godot: добавьте его файлы в репозиторий и включите crossbind в Project > Project Settings > Plugins в Godot. Редактор Godot отключает включённый плагин, которого нет в клоне.',
    'C++': 'C++',
    "The project's C++ in `src/native`, or the folders `nativeDir` names, becomes a GDExtension, with godot-cpp of this package and the crossbind packages the project depends on. crossbind's entry calls the project's two functions at each level from `SCENE` up:":
        'C++ проекта в `src/native` или в папках, которые указывает `nativeDir`, становится GDExtension вместе с godot-cpp из этого пакета и пакетами crossbind, от которых зависит проект. Точка входа crossbind вызывает две функции проекта на каждом уровне, начиная с `SCENE`:',
    "`godot({ buildProfile: 'profile.json' })` compiles only the engine classes the project's C++ uses, with those they need, instead of all of them. The path is from the project's folder, and the file names the classes:":
        "`godot({ buildProfile: 'profile.json' })` компилирует только те классы движка, которые использует C++ проекта, и те, что нужны им самим, а не все. Путь указывается от папки проекта, а файл перечисляет классы:",
    "A Mac build compiles with this machine's CMake and Xcode, and godot-cpp generates its bindings with Python 3.4 or later. The project's Godot is 4.3 or later. While Godot's editor is open, a debug build reloads the library in it.":
        'Сборка для Mac использует CMake и Xcode этой машины, а godot-cpp генерирует свои биндинги с помощью Python 3.4 или новее. Проект рассчитан на Godot 4.3 или новее. Пока редактор Godot открыт, отладочная сборка перезагружает в нём библиотеку.',
    Platforms: 'Платформы',
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'См. [параметры экспорта Godot](/reference/config/crossbind-config/#godot).',
};
