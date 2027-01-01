// The reference's "crossbind godot" page (src/reference/pages/cli/godot.js) in Italian, keyed by its English.
export default {
    'crossbind godot': 'crossbind godot',
    godot: 'godot',
    'Run, test and share a Godot game.': 'Esegui, prova e condividi un gioco Godot.',
    'Run, test and share a Godot game. Install [the Godot extension](/extensions/godot/) and run the commands in the folder of `project.godot`. [crossbind build](/reference/cli/build/) exports the game.':
        'Esegui, prova e condividi un gioco Godot. Installa [l’estensione Godot](/extensions/godot/) ed esegui i comandi nella cartella di `project.godot`. [crossbind build](/reference/cli/build/) esporta il gioco.',
    Commands: 'Comandi',
    'Install the last Android build on the attached phone or headset, open it and show its log until the game ends. On a Quest the log includes the frame rate.':
        'Installa l’ultima build Android sul telefono o sul visore collegato, la apre e ne mostra il log finché il gioco non termina. Su un Quest il log riporta anche la frequenza dei fotogrammi.',
    'Install a debug build on the attached phone or headset and show each edit as you save it. It needs Godot 4.4 or later. [The extension](/extensions/godot/) says which edits restart the scene or the game.':
        'Installa una build di debug sul telefono o sul visore collegato e mostra ogni modifica appena la salvi. Richiede Godot 4.4 o successivo. [L’estensione](/extensions/godot/) spiega quali modifiche riavviano la scena o il gioco.',
    'Write the game to `dist/preview`, to [share it in crossbind Lab on a headset](/guide/virtual-reality/#share-godot). With `outDir` set, the folder is `preview` in it.':
        'Scrive il gioco in `dist/preview`, per [condividerlo in crossbind Lab su un visore](/guide/virtual-reality/#share-godot). Se imposti `outDir`, la cartella è `preview` al suo interno.',
    "Put a `.gdignore` in `node_modules`, so that Godot's editor does not import the packages in it. A build does it too.":
        'Mette un `.gdignore` in `node_modules`, così l’editor di Godot non importa i pacchetti che contiene. Lo fa anche una build.',
    'Open the project in Meta XR Simulator on a Mac with Apple silicon. It comes with `@crossbind/extension-openxr`. Arguments after `--` go to the game.':
        'Apre il progetto in Meta XR Simulator su un Mac con Apple silicon. Il comando fa parte di `@crossbind/extension-openxr`. Gli argomenti dopo `--` vanno al gioco.',
    Options: 'Opzioni',
    'Choose `android`, the only platform of `godot open` and `godot dev`.':
        'Scegli `android`, l’unica piattaforma di `godot open` e `godot dev`.',
    'Choose the architecture `godot dev` builds for. The default is `arm64`.':
        'Scegli l’architettura per cui compila `godot dev`. Il valore predefinito è `arm64`.',
    'Play back a recording of the simulator, such as `test/walk.vrs`. The command fails if the game logs an error.':
        'Riproduce una registrazione del simulatore, come `test/walk.vrs`. Il comando fallisce se il gioco registra un errore.',
    'What a preview takes': 'Che cosa richiede un’anteprima',
    'A project for Godot 4.8 with a main scene and an Android export preset.':
        'Un progetto per Godot 4.8 con una scena principale e un preset di esportazione per Android.',
    'A game without C++ or other GDExtensions. Godot OpenXR Vendors is the exception, as Lab carries it. Run a game with C++ with `godot dev`.':
        'Un gioco senza C++ né altre GDExtension. Fa eccezione Godot OpenXR Vendors, che Lab include già. Esegui un gioco con C++ con `godot dev`.',
    "The controllers' actions in `openxr_action_map.tres`, in the project's folder. Lab does not read an action map from another file.":
        'Le azioni dei controller in `openxr_action_map.tres`, nella cartella del progetto. Lab non legge una mappa delle azioni da un altro file.',
};
