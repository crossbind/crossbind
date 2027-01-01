// The reference's "crossbind godot" page (src/reference/pages/cli/godot.js) in Spanish, keyed by its English.
export default {
    'crossbind godot': 'crossbind godot',
    godot: 'godot',
    'Run, test and share a Godot game.': 'Ejecuta, prueba y comparte un juego de Godot.',
    'Run, test and share a Godot game. Install [the Godot extension](/extensions/godot/) and run the commands in the folder of `project.godot`. [crossbind build](/reference/cli/build/) exports the game.':
        'Ejecuta, prueba y comparte un juego de Godot. Instala [la extensión de Godot](/extensions/godot/) y ejecuta los comandos en la carpeta de `project.godot`. [crossbind build](/reference/cli/build/) exporta el juego.',
    Commands: 'Comandos',
    'Install the last Android build on the attached phone or headset, open it and show its log until the game ends. On a Quest the log includes the frame rate.':
        'Instala la última compilación para Android en el teléfono o visor conectado, la abre y muestra su registro hasta que termina el juego. En un Quest, el registro incluye la tasa de fotogramas.',
    'Install a debug build on the attached phone or headset and show each edit as you save it. It needs Godot 4.4 or later. [The extension](/extensions/godot/) says which edits restart the scene or the game.':
        'Instala una compilación de depuración en el teléfono o visor conectado y muestra cada cambio en cuanto lo guardas. Necesita Godot 4.4 o posterior. [La extensión](/extensions/godot/) indica qué cambios reinician la escena o el juego.',
    'Write the game to `dist/preview`, to [share it in crossbind Lab on a headset](/guide/virtual-reality/#share-godot). With `outDir` set, the folder is `preview` in it.':
        'Escribe el juego en `dist/preview` para [compartirlo en crossbind Lab en un visor](/guide/virtual-reality/#share-godot). Si defines `outDir`, la carpeta es `preview` dentro de él.',
    "Put a `.gdignore` in `node_modules`, so that Godot's editor does not import the packages in it. A build does it too.":
        'Pone un `.gdignore` en `node_modules` para que el editor de Godot no importe los paquetes que contiene. Una compilación también lo hace.',
    'Open the project in Meta XR Simulator on a Mac with Apple silicon. It comes with `@crossbind/extension-openxr`. Arguments after `--` go to the game.':
        'Abre el proyecto en Meta XR Simulator en un Mac con Apple silicon. Viene con `@crossbind/extension-openxr`. Los argumentos después de `--` van al juego.',
    Options: 'Opciones',
    'Choose `android`, the only platform of `godot open` and `godot dev`.':
        'Elige `android`, la única plataforma de `godot open` y `godot dev`.',
    'Choose the architecture `godot dev` builds for. The default is `arm64`.':
        'Elige la arquitectura para la que compila `godot dev`. El valor predeterminado es `arm64`.',
    'Play back a recording of the simulator, such as `test/walk.vrs`. The command fails if the game logs an error.':
        'Reproduce una grabación del simulador, como `test/walk.vrs`. El comando falla si el juego registra un error.',
    'What a preview takes': 'Qué requiere una vista previa',
    'A project for Godot 4.8 with a main scene and an Android export preset.':
        'Un proyecto para Godot 4.8 con una escena principal y un preset de exportación para Android.',
    'A game without C++ or other GDExtensions. Godot OpenXR Vendors is the exception, as Lab carries it. Run a game with C++ with `godot dev`.':
        'Un juego sin C++ ni otras GDExtension. La excepción es Godot OpenXR Vendors, que Lab ya incluye. Ejecuta un juego con C++ con `godot dev`.',
    "The controllers' actions in `openxr_action_map.tres`, in the project's folder. Lab does not read an action map from another file.":
        'Las acciones de los mandos en `openxr_action_map.tres`, en la carpeta del proyecto. Lab no lee un mapa de acciones de otro archivo.',
};
