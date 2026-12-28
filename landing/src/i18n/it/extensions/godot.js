// The godot extension's page, its README (extensions/godot/README.md), in Italian, keyed by its English.
export default {
    godot: 'godot',
    "A Godot project's app, with its C++ as a GDExtension: Godot's editor exports it with the project's export preset, and crossbind hands it to its installers and stores.":
        'L’app di un progetto Godot, con il suo C++ come GDExtension: l’editor di Godot la esporta con il preset di esportazione del progetto, e crossbind la consegna ai suoi installer e store.',
    npm: 'npm',
    Source: 'Codice sorgente',
    Install: 'Installazione',
    "After each install it puts a `.gdignore` in `node_modules`, so that Godot's editor, opened before the first build, does not import the packages' files or load a GDExtension it finds there. A build writes it too.":
        'Dopo ogni installazione mette un `.gdignore` in `node_modules`, così l’editor di Godot, aperto prima della prima build, non importa i file dei pacchetti né carica una GDExtension che vi trova. Anche una build lo scrive.',
    Use: 'Utilizzo',
    "The build exports with Godot's editor of this machine, of the project's Godot version and with its export templates: the one `crossbind config set GODOT /path/to/Godot.app` names, else `godot` on the PATH, else `/Applications/Godot.app`. It exports with the platform's only export preset; `godot({ presets: { macos: 'Name' } })` names one where there are more. Where nothing changed, nothing is exported again.":
        "La build esporta con l’editor di Godot di questa macchina, nella versione di Godot del progetto e con i suoi template di esportazione: quello indicato da `crossbind config set GODOT /path/to/Godot.app`, altrimenti `godot` nel PATH, altrimenti `/Applications/Godot.app`. Esporta con l’unico preset di esportazione della piattaforma; `godot({ presets: { macos: 'Name' } })` ne indica uno dove ce ne sono di più. Dove nulla è cambiato, nulla viene esportato di nuovo.",
    "`npx crossbind godot open -p android` installs the last build on the connected phone or headset, opens it and shows its log until the game ends. Ctrl+C ends the game too.":
        "`npx crossbind godot open -p android` installa l’ultima build sul telefono o sul visore collegato, la apre e ne mostra il log finché il gioco non termina. Ctrl+C chiude anche il gioco.",
    "Before it exports, the build writes the project's `addons/crossbind`: crossbind's plugin and, for a game with C++, its libraries in `bin/`, which a `.gitignore` there keeps out of git. What crossbind sets over the preset, a build number and what a store asks of the app, the plugin gives Godot: commit its files and enable crossbind in Godot's Project > Project Settings > Plugins. Godot's editor turns off an enabled plugin that a clone lacks.":
        'Prima di esportare, la build scrive la cartella `addons/crossbind` del progetto: il plugin di crossbind e, per un gioco con C++, le sue librerie in `bin/`, che un `.gitignore` lì tiene fuori da git. Ciò che crossbind imposta sopra il preset, un numero di build e ciò che uno store chiede all’app, lo dà a Godot il plugin: esegui il commit dei suoi file e attiva crossbind in Project > Project Settings > Plugins di Godot. L’editor di Godot disattiva un plugin attivato che manca a un clone.',
    'C++': 'C++',
    "The project's C++ in `src/native`, or the folders `nativeDir` names, becomes a GDExtension, with godot-cpp of this package and the crossbind packages the project depends on. crossbind's entry calls the project's two functions at each level from `SCENE` up:":
        'Il C++ del progetto in `src/native`, o nelle cartelle indicate da `nativeDir`, diventa una GDExtension, con il godot-cpp di questo pacchetto e i pacchetti crossbind da cui dipende il progetto. Il punto di ingresso di crossbind chiama le due funzioni del progetto a ogni livello a partire da `SCENE`:',
    "`godot({ buildProfile: 'profile.json' })` compiles only the engine classes the project's C++ uses, with those they need, instead of all of them. The path is from the project's folder, and the file names the classes:":
        "`godot({ buildProfile: 'profile.json' })` compila solo le classi del motore usate dal C++ del progetto, con quelle di cui hanno bisogno, invece di tutte. Il percorso parte dalla cartella del progetto e il file elenca le classi:",
    "A Mac build compiles with this machine's CMake and Xcode, and godot-cpp generates its bindings with Python 3.4 or later. The project's Godot is 4.3 or later. While Godot's editor is open, a debug build reloads the library in it.":
        'La build per Mac usa CMake e Xcode di questa macchina, e godot-cpp genera i suoi binding con Python 3.4 o successivo. Il progetto è per Godot 4.3 o successivo. Mentre l’editor di Godot è aperto, una build di debug vi ricarica la libreria.',
    Platforms: 'Piattaforme',
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'Vedi le [opzioni di esportazione di Godot](/reference/config/crossbind-config/#godot).',
};
