// The godot extension's page, its README (extensions/godot/README.md), in German, keyed by its English.
export default {
    godot: 'godot',
    "A Godot project's app, with its C++ as a GDExtension: Godot's editor exports it with the project's export preset, and crossbind hands it to its installers and stores.":
        'Die App eines Godot-Projekts mit seinem C++ als GDExtension: Godots Editor exportiert sie mit dem Export-Preset des Projekts, und crossbind übergibt sie seinen Installern und Stores.',
    npm: 'npm',
    Source: 'Quelle',
    Install: 'Installation',
    "After each install it puts a `.gdignore` in `node_modules`, so that Godot's editor, opened before the first build, does not import the packages' files or load a GDExtension it finds there. A build writes it too.":
        'Nach jeder Installation legt es eine `.gdignore` in `node_modules`, damit Godots Editor, wenn er vor dem ersten Build geöffnet wird, die Dateien der Pakete nicht importiert und keine GDExtension lädt, die er dort findet. Auch ein Build schreibt sie.',
    Use: 'Verwendung',
    "The build exports with Godot's editor of this machine, of the project's Godot version and with its export templates: the one `crossbind config set GODOT /path/to/Godot.app` names, else `godot` on the PATH, else `/Applications/Godot.app`. It exports with the platform's only export preset; `godot({ presets: { macos: 'Name' } })` names one where there are more. Where nothing changed, nothing is exported again.":
        "Der Build exportiert mit Godots Editor dieses Rechners, in der Godot-Version des Projekts und mit deren Exportvorlagen: mit dem Editor, den `crossbind config set GODOT /path/to/Godot.app` nennt, sonst mit `godot` im PATH, sonst mit `/Applications/Godot.app`. Er exportiert mit dem einzigen Export-Preset der Plattform; wo es mehrere gibt, nennt `godot({ presets: { macos: 'Name' } })` eines. Wo sich nichts geändert hat, wird nichts erneut exportiert.",
    "`npx crossbind godot open -p android` installs the last build on the connected phone or headset, opens it and shows its log until the game ends. Ctrl+C ends the game too.":
        "`npx crossbind godot open -p android` installiert den letzten Build auf dem verbundenen Telefon oder Headset, öffnet ihn und zeigt sein Protokoll, bis das Spiel endet. Strg+C beendet auch das Spiel.",
    "Before it exports, the build writes the project's `addons/crossbind`: crossbind's plugin and, for a game with C++, its libraries in `bin/`, which a `.gitignore` there keeps out of git. What crossbind sets over the preset, a build number and what a store asks of the app, the plugin gives Godot: commit its files and enable crossbind in Godot's Project > Project Settings > Plugins. Godot's editor turns off an enabled plugin that a clone lacks.":
        'Vor dem Export schreibt der Build den Ordner `addons/crossbind` des Projekts: das Plugin von crossbind und, für ein Spiel mit C++, dessen Bibliotheken in `bin/`, die eine `.gitignore` dort aus git heraushält. Was crossbind über das Preset setzt, eine Build-Nummer und was ein Store von der App verlangt, gibt das Plugin an Godot weiter: Committe seine Dateien ins Repository und aktiviere crossbind in Godots Project > Project Settings > Plugins. Godots Editor schaltet ein aktiviertes Plugin ab, das einem Klon fehlt.',
    'C++': 'C++',
    "The project's C++ in `src/native`, or the folders `nativeDir` names, becomes a GDExtension, with godot-cpp of this package and the crossbind packages the project depends on. crossbind's entry calls the project's two functions at each level from `SCENE` up:":
        'Das C++ des Projekts in `src/native` oder in den Ordnern, die `nativeDir` nennt, wird zu einer GDExtension, mit godot-cpp aus diesem Paket und den crossbind-Paketen, von denen das Projekt abhängt. Der Einstiegspunkt von crossbind ruft die beiden Funktionen des Projekts auf jeder Ebene ab `SCENE` auf:',
    "`godot({ buildProfile: 'profile.json' })` compiles only the engine classes the project's C++ uses, with those they need, instead of all of them. The path is from the project's folder, and the file names the classes:":
        "`godot({ buildProfile: 'profile.json' })` kompiliert nur die Engine-Klassen, die das C++ des Projekts nutzt, und die, die sie brauchen, statt aller. Der Pfad gilt ab dem Projektordner, und die Datei nennt die Klassen:",
    "A Mac build compiles with this machine's CMake and Xcode, and godot-cpp generates its bindings with Python 3.4 or later. The project's Godot is 4.3 or later. While Godot's editor is open, a debug build reloads the library in it.":
        'Der Mac-Build nutzt CMake und Xcode dieses Rechners, und godot-cpp erzeugt seine Bindings mit Python 3.4 oder neuer. Das Projekt ist für Godot 4.3 oder neuer. Solange Godots Editor geöffnet ist, lädt ein Debug-Build die Bibliothek darin neu.',
    Platforms: 'Plattformen',
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'Siehe [Exportoptionen für Godot](/reference/config/crossbind-config/#godot).',
};
