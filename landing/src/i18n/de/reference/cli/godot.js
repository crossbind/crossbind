// The reference's "crossbind godot" page (src/reference/pages/cli/godot.js) in German, keyed by its English.
export default {
    'crossbind godot': 'crossbind godot',
    godot: 'godot',
    'Run, test and share a Godot game.': 'Ein Godot-Spiel ausführen, testen und teilen.',
    'Run, test and share a Godot game. Install [the Godot extension](/extensions/godot/) and run the commands in the folder of `project.godot`. [crossbind build](/reference/cli/build/) exports the game.':
        'Führe ein Godot-Spiel aus, teste es und teile es. Installiere [die Godot-Erweiterung](/extensions/godot/) und führe die Befehle im Ordner von `project.godot` aus. [crossbind build](/reference/cli/build/) exportiert das Spiel.',
    Commands: 'Befehle',
    'Install the last Android build on the attached phone or headset, open it and show its log until the game ends. On a Quest the log includes the frame rate.':
        'Installiert den letzten Android-Build auf dem angeschlossenen Telefon oder Headset, öffnet ihn und zeigt sein Protokoll, bis das Spiel endet. Auf einer Quest enthält das Protokoll auch die Bildrate.',
    'Install a debug build on the attached phone or headset and show each edit as you save it. It needs Godot 4.4 or later. [The extension](/extensions/godot/) says which edits restart the scene or the game.':
        'Installiert einen Debug-Build auf dem angeschlossenen Telefon oder Headset und zeigt jede Änderung, sobald du sie speicherst. Benötigt Godot 4.4 oder neuer. Welche Änderungen die Szene oder das Spiel neu starten, steht bei [der Erweiterung](/extensions/godot/).',
    'Write the game to `dist/preview`, to [share it in crossbind Lab on a headset](/guide/virtual-reality/#share-godot). With `outDir` set, the folder is `preview` in it.':
        'Schreibt das Spiel nach `dist/preview`, um es [in crossbind Lab auf einem Headset zu teilen](/guide/virtual-reality/#share-godot). Ist `outDir` gesetzt, liegt der Ordner `preview` darin.',
    "Put a `.gdignore` in `node_modules`, so that Godot's editor does not import the packages in it. A build does it too.":
        'Legt eine `.gdignore` in `node_modules` an, damit der Editor von Godot die Pakete darin nicht importiert. Ein Build macht das ebenfalls.',
    'Open the project in Meta XR Simulator on a Mac with Apple silicon. It comes with `@crossbind/extension-openxr`. Arguments after `--` go to the game.':
        'Öffnet das Projekt auf einem Mac mit Apple-Chip im Meta XR Simulator. Der Befehl gehört zu `@crossbind/extension-openxr`. Argumente nach `--` gehen an das Spiel.',
    Options: 'Optionen',
    'Choose `android`, the only platform of `godot open` and `godot dev`.':
        'Wähle `android`, die einzige Plattform von `godot open` und `godot dev`.',
    'Choose the architecture `godot dev` builds for. The default is `arm64`.':
        'Wähle die Architektur, für die `godot dev` baut. Standard ist `arm64`.',
    'Play back a recording of the simulator, such as `test/walk.vrs`. The command fails if the game logs an error.':
        'Spielt eine Aufzeichnung des Simulators ab, etwa `test/walk.vrs`. Der Befehl schlägt fehl, wenn das Spiel einen Fehler protokolliert.',
    'What a preview takes': 'Was eine Vorschau voraussetzt',
    'A project for Godot 4.8 with a main scene and an Android export preset.':
        'Ein Projekt für Godot 4.8 mit einer Hauptszene und einem Export-Preset für Android.',
    'A game without C++ or other GDExtensions. Godot OpenXR Vendors is the exception, as Lab carries it. Run a game with C++ with `godot dev`.':
        'Ein Spiel ohne C++ und ohne andere GDExtensions. Die Ausnahme ist Godot OpenXR Vendors, das Lab selbst mitbringt. Ein Spiel mit C++ führst du mit `godot dev` aus.',
    "The controllers' actions in `openxr_action_map.tres`, in the project's folder. Lab does not read an action map from another file.":
        'Die Aktionen der Controller in `openxr_action_map.tres` im Projektordner. Eine Action-Map aus einer anderen Datei liest Lab nicht.',
};
