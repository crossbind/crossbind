// The guide's "Configuration" page (src/guide/pages/configuration.js) in German, keyed by its English.
export default {
    Configuration: 'Konfiguration',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'Alles, was crossbind.config.js deklarieren kann, und wie seine Pfade aufgelöst werden.',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        'Die Datei `crossbind.config.js` liegt im Stammverzeichnis deines Projekts und konfiguriert den Build. Laufzeitoptionen gehören stattdessen in `initNative(opts)`. Die meisten Projekte brauchen nur die Zeilen unten.',
    'The minimum': 'Das Minimum',
    'Always set paths.config': 'Setze immer paths.config',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        'Relative Pfade werden von dieser Datei aus aufgelöst. Ohne diesen Wert sucht ein Build, der aus einem anderen Ordner gestartet wird, deinen Quellcode am falschen Ort.',
    'Identity and extensions': 'Identität und Erweiterungen',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'Benennt die Ausgabe (`lib<name>.a`) und den Browserordner `/opfs/<name>/`.',
    'your package name': 'dein Paketname',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)). `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/).":
        'Bibliotheken, Paketquellen, Sprachen und die Erweiterungen einer App, jeweils die `crossbind.extension.js` ihres Pakets, mit ihren Optionen aufgerufen, die `crossbind add` installiert und listet. Die eigenen Bibliotheken einer Bibliothek kommen mit, und eine multithreaded macht Ihren Build `mt` ([Threads und Worker](/guide/threading/#mt)). `cargo({ … })` enthält die Crates, die `cargo:` importiert, und `conan({ … })` die Pakete, die `conan:` importiert: siehe [Rust](/guide/rust/) und [Conan](/guide/conan/).',
    'A library rebuilt from source with other flags, and the libraries and extensions left out, read in the project being built alone: see [Rebuilding from source](/guide/libraries/#rebuild).':
        'Eine Bibliothek, die mit anderen Flags aus dem Quellcode neu gebaut wird, und die weggelassenen Bibliotheken und Erweiterungen, nur im gebauten Projekt gelesen: siehe [Aus dem Quellcode neu bauen](/guide/libraries/#rebuild).',
    Paths: 'Pfade',
    'Always `import.meta.url`.': 'Immer `import.meta.url`.',
    'The project root.': 'Das Stammverzeichnis des Projekts.',
    'the folder of `config`': 'der Ordner von `config`',
    'A root above the project, for a monorepo (see below).':
        'Ein Stammverzeichnis oberhalb des Projekts, für ein Monorepo (siehe unten).',
    'The C++ source roots, **an array**. Their order sets include precedence.':
        'Die Wurzelordner des C++-Quellcodes, **ein Array**. Ihre Reihenfolge bestimmt, welches Include Vorrang hat.',
    'The build cache.': 'Der Build-Cache.',
    'The staging folder.': 'Der Staging-Ordner.',
    'Where the built files go.': 'Wohin die gebauten Dateien kommen.',
    'the same as `build`': 'wie `build`',
    'Set them only when your layout differs.': 'Setze sie nur, wenn deine Struktur abweicht.',
    'derived from `native`': 'aus `native` abgeleitet',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker sieht nichts oberhalb des Projektordners. Richte in einem Monorepo `base` auf das Stammverzeichnis des Repositorys:',
    Target: 'Ziel',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` grenzt ein, was gebaut wird. Die meisten Projekte setzen nur `runtime`: `'st'` (der Standard) oder `'mt'`. `mt` stellt mehr Anforderungen an den Server; siehe [Threads und Worker](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Einstellungen nur für bestimmte Ziele. Ein Eintrag gilt, wenn jedes Feld, das er setzt (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`), zum Ziel passt.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'Sein häufigster Einsatz, das Ausliefern von Datendateien, hat eine eigene Seite: [Datendateien](/guide/assets/).',
    App: 'App',
    "`app` describes an app (`target: { runtimeEnv: 'app' }`): its name, id, icon and window, the links that open it and the reasons it gives for devices. [Apps](/guide/apps/#config) lists every key. `extensions` lists the app's extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app` beschreibt eine App (`target: { runtimeEnv: 'app' }`): ihren Namen, ihre ID, ihr Symbol und ihr Fenster, die Links, die sie öffnen, und die Gründe, die sie für Geräte angibt. [Apps](/guide/apps/#config) listet jeden Schlüssel. `extensions` listet auch die Erweiterungen der App, jede mit ihren Optionen aufgerufen, wie `updater({ url, publicKey })`.",
    Export: 'Export',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` zählt nur, wenn du ein Paket veröffentlichst: Es beschreibt, was dessen Nutzer erhalten.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing/#rust)).":
        "`'cmake'` für C und C++. Ein Rust-Crate listet stattdessen `rust({ crate: '.' })` in seinen `extensions` ([Pakete veröffentlichen](/guide/publishing/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'Die Basisnamen der `.a`-Dateien, die der Build erzeugt, einer je Eintrag.',
    'The include and library folder names inside `dist`.': 'Die Namen der Include- und Bibliotheksordner in `dist`.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'Linkt jedes Archiv vollständig, statt ungenutzten Code zu entfernen. Nutze es nur, wenn sich Member aus statischen Initialisierern selbst registrieren.',
    'TypeScript output': 'TypeScript-Ausgabe',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` umschließt jeden generierten Rückgabetyp mit `Promise<...>`, für Laufzeitumgebungen mit Worker.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Beim Veröffentlichen von Paketen: schreibt eine `.d.ts`-Datei über die öffentlichen Header-Dateien und richtet `package.json` ein, sodass Importe von `<pkg>/<any>.h` Typen bekommen.',
    'The rest': 'Der Rest',
    'Which file extensions count as headers, sources and SWIG modules.':
        'Welche Dateiendungen als Header-Dateien, Quelldateien und SWIG-Module gelten.',
    'Do not set it here: build hooks live in `crossbind.build.js`, which is merged in.':
        'Setze es nicht hier: Build-Hooks gehören in `crossbind.build.js`, die mit dieser Datei zusammengeführt wird.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Überschreibt die Prüfung, ob ein Ziel aktiviert ist, die standardmäßig fragt, ob seine Ausgabe existiert.',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see the [override hierarchy](/guide/architecture/#overrides).':
        'Lokale Einstellungen (Runner, Xcode-Team, lokales wasi-sdk) stehen in `~/.crossbind/config.json`, nie in der Projektkonfiguration. Wenn mehr als eine Ebene eine Einstellung ändern kann, nutze die höchste: siehe die [Hierarchie der Überschreibungen](/guide/architecture/#overrides).',
    'Not in this file: runtime options': 'Nicht in dieser Datei: Laufzeitoptionen',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` in `crossbind.config.js` bewirkt nichts. Laufzeitoptionen gehören in `initNative`:',
    'Every option is in [Runtime API](/guide/runtime-api/#options). The ones that change behavior most: [Threads and workers](/guide/threading/) and [Files](/guide/filesystem/).':
        'Jede Option steht unter [Runtime-API](/guide/runtime-api/#options). Die, die das Verhalten am stärksten ändern: [Threads und Worker](/guide/threading/) und [Dateien](/guide/filesystem/).',
};
