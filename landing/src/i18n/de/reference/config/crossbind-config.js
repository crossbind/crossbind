// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in German, keyed by its English.
export default {
    Configuration: 'Konfiguration',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'Lege Build-Standardwerte in crossbind.config.js oder crossbind.config.mjs im Stammordner des Projekts fest.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'Lege Build-Standardwerte in `crossbind.config.js` oder `crossbind.config.mjs` im Stammordner des Projekts fest. Die Datei exportiert ein Objekt. Laufzeitoptionen gehören zu [initNative](/reference/js/init-native/).',
    'A browser project': 'Ein Browser-Projekt',
    'Project and extensions': 'Projekt und Erweiterungen',
    'Base name for files. Defaults to the package name without its scope.':
        'Basisname für Dateien. Standard ist der Paketname ohne seinen Scope.',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        'Ein Array von Erweiterungsdeskriptoren oder eine Funktion von `{ platform }`, die eines zurückgibt. Importiere das Paket und rufe seinen Standardexport mit seinen Optionen auf.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "Namen von Erweiterungen, die ausgelassen werden, zum Beispiel `['deb', 'zip']`. Ein benötigtes Paket kann diese Auswahl ungültig machen.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        'Ändere [Bibliothekseinstellungen](/reference/config/overrides/) nach Erweiterungsname.',
    Directories: 'Verzeichnisse',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'Ein Ordner oder eine Liste von Ordnern mit nativen Quellen. Pfade sind relativ zum Projekt.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        'Ordner für die fertigen Dateien. Standard ist `dist`. Verwende `release` für eine App, deren Web-Tool nach `dist` schreibt. Die beiden Verzeichnisse müssen getrennt sein, auch über Symlinks.',
    'C++ sources': 'C++-Quellen',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "Gib der [C++-Erweiterung](/reference/extension-options/cpp/) zusätzliche Verzeichnisse, zum Beispiel `cpp({ headerDir: ['include'] })`.",
    Targets: 'Ziele',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        'Ein Name oder eine Liste. Zu den eingebauten Möglichkeiten gehören `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` und `wasi-http`. Erweiterungen können Ausgaben wie `app` und `react-native` hinzufügen.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'Liste von Plattformen. Verwende `host` für diesen Rechner oder wähle `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` oder `wasi`.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        'Eine Architektur, ein Array oder eine Funktion, die Architekturen wählt. Eine macOS-App vereint standardmäßig arm64 und x64.',
    'Select `st` or `mt`, or an array, for outputs that support a choice.':
        'Wähle `st` oder `mt` oder ein Array für Ausgaben, die eine Wahl unterstützen.',
    'Settings that vary by target': 'Einstellungen, die vom Ziel abhängen',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        'Die folgenden Einstellungen nehmen auch Funktionen des Ziels an. Gibt eine `null` oder `undefined` zurück, behält die Einstellung für dieses Ziel ihren Standardwert. Gib einer festen Einstellung einen Wert des deklarierten Typs.',
    'List of compiler arguments for project sources.': 'Liste von Compiler-Argumenten für die Quellen des Projekts.',
    'List of linker arguments.': 'Liste von Linker-Argumenten.',
    'Map environment names to string values.': 'Ordnet Umgebungsnamen Zeichenkettenwerte zu.',
    'Map data files to their destinations in the build.': 'Ordnet Datendateien ihren Zielen im Build zu.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "Namen oder auf `*` endende Präfixe, die an WASI-Programme weitergereicht werden. Nur das Anwendungsprojekt kann mit `['*']` jede Variable freigeben.",
    'Apps and stores': 'Apps und Stores',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "Wähle ein Tool per Name, wenn mehrere Konfigurationsdateien haben. Für einen eigenen Build gib ein Befehls-Array wie `['node', 'build.mjs']` an.",
    'List of store names to use by default for upload, release and store commands.':
        'Liste von Store-Namen, die standardmäßig für Upload-, Freigabe- und Store-Befehle verwendet werden.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'Die Ausgabeerweiterung deklariert, was sie erzeugt. Lege Identität und Anzeigeoptionen der App an [app()](/reference/app/window/) fest. Lege Archiv- und Rezeptdetails einer Bibliothek an [library](/reference/extension-api/libraries/) fest.',
    'Type declarations': 'Typdeklarationen',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        'Verwende `sync` oder `promise` als Stil der generierten Deklarationen. Mit `-sJSPI` in `linkFlags` ist es von selbst `promise`.',
    'License metadata': 'Lizenzmetadaten',
    'Tag identifying the source revision in the license information.':
        'Tag, der die Quellrevision in den Lizenzinformationen angibt.',
    'Runtime settings': 'Laufzeiteinstellungen',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        'Ein Build kann mehrere Plattformen zugleich als Ziel haben. [Wähle eine Ausgabe auf der Befehlszeile](/reference/cli/build/), um ihn einzugrenzen. Worker und Dateien konfigurierst du beim Initialisieren des Moduls.',
    none: 'keine',
    App: 'App',
    Export: 'Export',
};
