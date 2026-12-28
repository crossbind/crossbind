// The godot extension's page, its README (extensions/godot/README.md), in Spanish, keyed by its English.
export default {
    godot: 'godot',
    "A Godot project's app, with its C++ as a GDExtension: Godot's editor exports it with the project's export preset, and crossbind hands it to its installers and stores.":
        'La app de un proyecto de Godot, con su C++ como GDExtension: el editor de Godot la exporta con el preset de exportación del proyecto, y crossbind la entrega a sus instaladores y tiendas.',
    npm: 'npm',
    Source: 'Código fuente',
    Install: 'Instalación',
    "After each install it puts a `.gdignore` in `node_modules`, so that Godot's editor, opened before the first build, does not import the packages' files or load a GDExtension it finds there. A build writes it too.":
        'Tras cada instalación pone un `.gdignore` en `node_modules`, para que el editor de Godot, abierto antes de la primera compilación, no importe los archivos de los paquetes ni cargue una GDExtension que encuentre allí. Una compilación también lo escribe.',
    Use: 'Uso',
    "The build exports with Godot's editor of this machine, of the project's Godot version and with its export templates: the one `crossbind config set GODOT /path/to/Godot.app` names, else `godot` on the PATH, else `/Applications/Godot.app`. It exports with the platform's only export preset; `godot({ presets: { macos: 'Name' } })` names one where there are more. Where nothing changed, nothing is exported again.":
        "La compilación exporta con el editor de Godot de esta máquina, en la versión de Godot del proyecto y con sus plantillas de exportación: el que nombra `crossbind config set GODOT /path/to/Godot.app`, si no `godot` en el PATH, si no `/Applications/Godot.app`. Exporta con el único preset de exportación de la plataforma; `godot({ presets: { macos: 'Name' } })` nombra uno donde hay más. Donde nada cambió, nada se exporta de nuevo.",
    "`npx crossbind godot open -p android` installs the last build on the connected phone or headset, opens it and shows its log until the game ends. Ctrl+C ends the game too.":
        "`npx crossbind godot open -p android` instala la última compilación en el teléfono o visor conectado, la abre y muestra su registro hasta que termina el juego. Ctrl+C también cierra el juego.",
    "Before it exports, the build writes the project's `addons/crossbind`: crossbind's plugin and, for a game with C++, its libraries in `bin/`, which a `.gitignore` there keeps out of git. What crossbind sets over the preset, a build number and what a store asks of the app, the plugin gives Godot: commit its files and enable crossbind in Godot's Project > Project Settings > Plugins. Godot's editor turns off an enabled plugin that a clone lacks.":
        'Antes de exportar, la compilación escribe la carpeta `addons/crossbind` del proyecto: el plugin de crossbind y, para un juego con C++, sus bibliotecas en `bin/`, que un `.gitignore` allí mantiene fuera de git. Lo que crossbind define sobre el preset, un número de compilación y lo que una tienda pide a la app, se lo da el plugin a Godot: incluye sus archivos en el repositorio y activa crossbind en Project > Project Settings > Plugins de Godot. El editor de Godot desactiva un plugin activado que le falta a un clon.',
    'C++': 'C++',
    "The project's C++ in `src/native`, or the folders `nativeDir` names, becomes a GDExtension, with godot-cpp of this package and the crossbind packages the project depends on. crossbind's entry calls the project's two functions at each level from `SCENE` up:":
        'El C++ del proyecto en `src/native`, o en las carpetas que nombra `nativeDir`, se convierte en una GDExtension, con el godot-cpp de este paquete y los paquetes de crossbind de los que depende el proyecto. El punto de entrada de crossbind llama a las dos funciones del proyecto en cada nivel a partir de `SCENE`:',
    "`godot({ buildProfile: 'profile.json' })` compiles only the engine classes the project's C++ uses, with those they need, instead of all of them. The path is from the project's folder, and the file names the classes:":
        "`godot({ buildProfile: 'profile.json' })` compila solo las clases del motor que usa el C++ del proyecto, con las que estas necesitan, en lugar de todas. La ruta parte de la carpeta del proyecto y el archivo nombra las clases:",
    "A Mac build compiles with this machine's CMake and Xcode, and godot-cpp generates its bindings with Python 3.4 or later. The project's Godot is 4.3 or later. While Godot's editor is open, a debug build reloads the library in it.":
        'La compilación para Mac usa CMake y Xcode de esta máquina, y godot-cpp genera sus bindings con Python 3.4 o posterior. El proyecto es para Godot 4.3 o posterior. Mientras el editor de Godot está abierto, una compilación de depuración recarga la biblioteca en él.',
    Platforms: 'Plataformas',
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'Consulta las [opciones de exportación de Godot](/reference/config/crossbind-config/#godot).',
};
