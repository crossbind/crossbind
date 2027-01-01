// The reference's "crossbind godot" page (src/reference/pages/cli/godot.js) in French, keyed by its English.
export default {
    'crossbind godot': 'crossbind godot',
    godot: 'godot',
    'Run, test and share a Godot game.': 'Exécutez, testez et partagez un jeu Godot.',
    'Run, test and share a Godot game. Install [the Godot extension](/extensions/godot/) and run the commands in the folder of `project.godot`. [crossbind build](/reference/cli/build/) exports the game.':
        'Exécutez, testez et partagez un jeu Godot. Installez [l’extension Godot](/extensions/godot/) et lancez les commandes dans le dossier de `project.godot`. [crossbind build](/reference/cli/build/) exporte le jeu.',
    Commands: 'Commandes',
    'Install the last Android build on the attached phone or headset, open it and show its log until the game ends. On a Quest the log includes the frame rate.':
        'Installe le dernier build Android sur le téléphone ou le casque branché, l’ouvre et affiche son journal jusqu’à la fin du jeu. Sur un Quest, le journal donne aussi la fréquence d’images.',
    'Install a debug build on the attached phone or headset and show each edit as you save it. It needs Godot 4.4 or later. [The extension](/extensions/godot/) says which edits restart the scene or the game.':
        'Installe un build de débogage sur le téléphone ou le casque branché et affiche chaque modification dès que vous l’enregistrez. Nécessite Godot 4.4 ou ultérieur. [L’extension](/extensions/godot/) indique quelles modifications relancent la scène ou le jeu.',
    'Write the game to `dist/preview`, to [share it in crossbind Lab on a headset](/guide/virtual-reality/#share-godot). With `outDir` set, the folder is `preview` in it.':
        'Écrit le jeu dans `dist/preview`, pour [le partager dans crossbind Lab sur un casque](/guide/virtual-reality/#share-godot). Si `outDir` est défini, le dossier est `preview` à l’intérieur.',
    "Put a `.gdignore` in `node_modules`, so that Godot's editor does not import the packages in it. A build does it too.":
        'Place un `.gdignore` dans `node_modules`, pour que l’éditeur de Godot n’importe pas les paquets qui s’y trouvent. Un build le fait aussi.',
    'Open the project in Meta XR Simulator on a Mac with Apple silicon. It comes with `@crossbind/extension-openxr`. Arguments after `--` go to the game.':
        'Ouvre le projet dans Meta XR Simulator sur un Mac équipé d’une puce Apple. La commande est fournie par `@crossbind/extension-openxr`. Les arguments placés après `--` vont au jeu.',
    Options: 'Options',
    'Choose `android`, the only platform of `godot open` and `godot dev`.':
        'Choisissez `android`, la seule plateforme de `godot open` et de `godot dev`.',
    'Choose the architecture `godot dev` builds for. The default is `arm64`.':
        'Choisissez l’architecture pour laquelle `godot dev` compile. La valeur par défaut est `arm64`.',
    'Play back a recording of the simulator, such as `test/walk.vrs`. The command fails if the game logs an error.':
        'Rejoue un enregistrement du simulateur, comme `test/walk.vrs`. La commande échoue si le jeu journalise une erreur.',
    'What a preview takes': 'Ce que demande un aperçu',
    'A project for Godot 4.8 with a main scene and an Android export preset.':
        'Un projet pour Godot 4.8, avec une scène principale et un preset d’export Android.',
    'A game without C++ or other GDExtensions. Godot OpenXR Vendors is the exception, as Lab carries it. Run a game with C++ with `godot dev`.':
        'Un jeu sans C++ ni autre GDExtension. Godot OpenXR Vendors fait exception, car Lab l’embarque. Exécutez un jeu avec du C++ avec `godot dev`.',
    "The controllers' actions in `openxr_action_map.tres`, in the project's folder. Lab does not read an action map from another file.":
        'Les actions des manettes dans `openxr_action_map.tres`, dans le dossier du projet. Lab ne lit pas une table d’actions placée dans un autre fichier.',
};
