// The godot extension's page, its README (extensions/godot/README.md), in French, keyed by its English.
export default {
    godot: 'godot',
    "A Godot project's app, with its C++ as a GDExtension: Godot's editor exports it with the project's export preset, and crossbind hands it to its installers and stores.":
        'L’app d’un projet Godot, avec son C++ en GDExtension\u00a0: l’éditeur de Godot l’exporte avec le preset d’export du projet, et crossbind la remet à ses installateurs et à ses stores.',
    npm: 'npm',
    Source: 'Code source',
    Install: 'Installation',
    "After each install it puts a `.gdignore` in `node_modules`, so that Godot's editor, opened before the first build, does not import the packages' files or load a GDExtension it finds there. A build writes it too.":
        'Après chaque installation, il place un `.gdignore` dans `node_modules`, pour que l’éditeur de Godot, ouvert avant le premier build, n’importe pas les fichiers des paquets et ne charge pas une GDExtension qu’il y trouve. Un build l’écrit aussi.',
    Use: 'Utilisation',
    "The build exports with Godot's editor of this machine, of the project's Godot version and with its export templates: the one `crossbind config set GODOT /path/to/Godot.app` names, else `godot` on the PATH, else `/Applications/Godot.app`. It exports with the platform's only export preset; `godot({ presets: { macos: 'Name' } })` names one where there are more. Where nothing changed, nothing is exported again.":
        "Le build exporte avec l’éditeur de Godot de cette machine, dans la version de Godot du projet et avec ses modèles d’export\u00a0: celui que nomme `crossbind config set GODOT /path/to/Godot.app`, sinon `godot` dans le PATH, sinon `/Applications/Godot.app`. Il exporte avec l’unique preset d’export de la plateforme\u00a0; `godot({ presets: { macos: 'Name' } })` en nomme un là où il y en a plusieurs. Là où rien n’a changé, rien n’est exporté de nouveau.",
    "`npx crossbind godot open -p android` installs the last build on the connected phone or headset, opens it and shows its log until the game ends. Ctrl+C ends the game too.":
        "`npx crossbind godot open -p android` installe le dernier build sur le téléphone ou le casque branché, l’ouvre et affiche son journal jusqu’à la fin du jeu. Ctrl+C ferme aussi le jeu.",
    "Before it exports, the build writes the project's `addons/crossbind`: crossbind's plugin and, for a game with C++, its libraries in `bin/`, which a `.gitignore` there keeps out of git. What crossbind sets over the preset, a build number and what a store asks of the app, the plugin gives Godot: commit its files and enable crossbind in Godot's Project > Project Settings > Plugins. Godot's editor turns off an enabled plugin that a clone lacks.":
        'Avant d’exporter, le build écrit le dossier `addons/crossbind` du projet\u00a0: le plugin de crossbind et, pour un jeu avec du C++, ses bibliothèques dans `bin/`, qu’un `.gitignore` y tient hors de git. Ce que crossbind définit par-dessus le preset, un numéro de build et ce qu’un store demande à l’app, le plugin le transmet à Godot\u00a0: commitez ses fichiers dans le dépôt et activez crossbind dans Project > Project Settings > Plugins de Godot. L’éditeur de Godot désactive un plugin activé qui manque à un clone.',
    'C++': 'C++',
    "The project's C++ in `src/native`, or the folders `nativeDir` names, becomes a GDExtension, with godot-cpp of this package and the crossbind packages the project depends on. crossbind's entry calls the project's two functions at each level from `SCENE` up:":
        'Le C++ du projet dans `src/native`, ou dans les dossiers que nomme `nativeDir`, devient une GDExtension, avec le godot-cpp de ce paquet et les paquets crossbind dont dépend le projet. Le point d’entrée de crossbind appelle les deux fonctions du projet à chaque niveau à partir de `SCENE`\u00a0:',
    "`godot({ buildProfile: 'profile.json' })` compiles only the engine classes the project's C++ uses, with those they need, instead of all of them. The path is from the project's folder, and the file names the classes:":
        "`godot({ buildProfile: 'profile.json' })` ne compile que les classes du moteur que le C++ du projet utilise, avec celles dont elles ont besoin, au lieu de toutes. Le chemin part du dossier du projet, et le fichier nomme les classes\u00a0:",
    "A Mac build compiles with this machine's CMake and Xcode, and godot-cpp generates its bindings with Python 3.4 or later. The project's Godot is 4.3 or later. While Godot's editor is open, a debug build reloads the library in it.":
        'Le build pour Mac utilise CMake et Xcode de cette machine, et godot-cpp génère ses bindings avec Python 3.4 ou une version ultérieure. Le projet est pour Godot 4.3 ou une version ultérieure. Tant que l’éditeur de Godot est ouvert, un build de débogage y recharge la bibliothèque.',
    Platforms: 'Plateformes',
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'Consultez les [options d’exportation de Godot](/reference/config/crossbind-config/#godot).',
};
