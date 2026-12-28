// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in German, keyed by its English.
export default {
    'Library recipes': 'Bibliotheksrezepte',
    'Describe how to build a library under library.recipe in the extension descriptor.':
        'Beschreibe unter library.recipe im Erweiterungsdeskriptor, wie eine Bibliothek gebaut wird.',
    'Describe how to build a library under `library.recipe` in the extension descriptor. Its paths start at the package root.':
        'Beschreibe unter `library.recipe` im Erweiterungsdeskriptor, wie eine Bibliothek gebaut wird. Seine Pfade beginnen im Stammordner des Pakets.',
    'A local CMake library': 'Eine lokale CMake-Bibliothek',
    'Source trees': 'Quellbäume',
    'A local directory or a download URL. A function can choose a source for a version or platform.':
        'Ein lokales Verzeichnis oder eine Download-URL. Eine Funktion kann eine Quelle je Version oder Plattform wählen.',
    'Required for a download. Pin the source version and verify the digest when updating it.':
        'Für einen Download erforderlich. Lege die Quellversion fest und prüfe den Hashwert, wenn du sie aktualisierst.',
    'A local copy skips `.git`, `node_modules`, `.crossbind`, a `dist` next to a package.json, build, cache and output folders, the library’s own `outDir` and separate projects inside the package. A nested project has its own package.json and crossbind config. This also applies when the package is a subfolder of the source.':
        'Eine lokale Kopie überspringt `.git`, `node_modules`, `.crossbind`, ein `dist` neben einer package.json, Build-, Cache- und Ausgabeordner, das eigene `outDir` der Bibliothek und eigenständige Projekte im Paket. Ein verschachteltes Projekt hat seine eigene package.json und crossbind-Konfiguration. Das gilt auch, wenn das Paket ein Unterordner der Quelle ist.',
    'Prepare a copy': 'Eine Kopie vorbereiten',
    'Patch files applied to the prepared source.': 'Patch-Dateien, die auf die vorbereitete Quelle angewendet werden.',
    'Text changes, each with `files`, `find` and a string `replace`.':
        'Textänderungen, jeweils mit `files`, `find` und einer Zeichenkette in `replace`.',
    'Map files from the package to paths inside the prepared source.':
        'Ordnet Dateien aus dem Paket Pfaden in der vorbereiteten Quelle zu.',
    'Map files to destinations in the package.': 'Ordnet Dateien Zielen im Paket zu.',
    'Build the archive': 'Das Archiv bauen',
    'Arguments for the build system. A function can inspect the platform and the paths in `deps`.':
        'Argumente für das Build-System. Eine Funktion kann die Plattform und die Pfade in `deps` prüfen.',
    'Environment for the build tools.': 'Umgebung für die Build-Tools.',
    'Use `cmake`, `configure` or `make` from `crossbind/kit`, or supply your own build function.':
        'Verwende `cmake`, `configure` oder `make` aus `crossbind/kit` oder gib eine eigene Build-Funktion an.',
    'The kit also provides `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` and `iconPng`.':
        'Das Kit stellt außerdem `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` und `iconPng` bereit.',
    'For page outputs, import `localPage` from `crossbind/kit`. Set `name` and `files`. Supply a `source` directory or let the project build the page. Use `prepare(directory, context)` to edit the staged copy.':
        'Importiere für die Seitenausgabe `localPage` aus `crossbind/kit`. Gib `name` und `files` an. Lege ein Verzeichnis mit `source` fest oder lass das Projekt die Seite bauen. Mit `prepare(directory, context)` bearbeitest du die für das Paket vorbereitete Kopie.',
    '`checkProgram(source, { target, machine, loader })` checks an ELF64 executable from a file path or a `Buffer`. Optional settings include `abi`, `libraries` and `allowStatic`.':
        '`checkProgram(source, { target, machine, loader })` prüft eine ausführbare ELF64-Datei anhand eines Dateipfads oder eines `Buffer`. Die Optionen `abi`, `libraries` und `allowStatic` sind optional.',
    '`checkFiles(page, files)` rejects duplicate paths and symbolic links. `copyPage(page, directory, files)` checks and copies the listed files into a new or empty directory. `await embedWasm(file, bytes)` replaces one `/* crossbind.wasm */` marker with the validated Wasm bytes as a list of decimal numbers.':
        '`checkFiles(page, files)` lehnt doppelte Pfade und symbolische Links ab. `copyPage(page, directory, files)` prüft die aufgeführten Dateien und kopiert sie in ein neues oder leeres Verzeichnis. `await embedWasm(file, bytes)` ersetzt eine einzelne Markierung `/* crossbind.wasm */` durch die geprüften Wasm-Bytes als Liste von Dezimalzahlen.',
    'Use `args` for project-specific configuration flags. Resolve dependency paths from `deps`, including packages supplied by package sources.':
        'Verwende `args` für projektspezifische Konfigurations-Flags. Löse Abhängigkeitspfade aus `deps` auf, auch für Pakete, die Paketquellen bereitstellen.',
    Reuse: 'Wiederverwendung',
    'Several targets may share one prepared tree. Changes to source or edits create a new tree. Once no target uses the old tree, the build can discard it.':
        'Mehrere Ziele können einen vorbereiteten Baum teilen. Änderungen an der Quelle oder an den Textänderungen erzeugen einen neuen Baum. Sobald kein Ziel den alten Baum mehr nutzt, kann der Build ihn verwerfen.',
    'Consumer builds': 'Builds nutzender Projekte',
    '[Override a recipe](/reference/config/overrides/#dependencies) to try a patch before publishing a new version.':
        '[Überschreibe ein Rezept](/reference/config/overrides/#dependencies), um einen Patch auszuprobieren, bevor du eine neue Version veröffentlichst.',
    Source: 'Quelle',
};
