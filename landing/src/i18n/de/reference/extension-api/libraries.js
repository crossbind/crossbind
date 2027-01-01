// The reference's "Libraries and package sources" page (src/reference/pages/extension-api/libraries.js) in German, keyed by its English.
export default {
    'Libraries and package sources': 'Bibliotheken und Paketquellen',
    'A library extension describes the native archive, the files consumed with it and how to build it.':
        'Eine Bibliothekserweiterung beschreibt das native Archiv, die Dateien, die mit ihm genutzt werden, und wie es gebaut wird.',
    'A library extension describes the native archive, the files consumed with it and how to build it. A project lists the library once in `extensions`.':
        'Eine Bibliothekserweiterung beschreibt das native Archiv, die Dateien, die mit ihm genutzt werden, und wie es gebaut wird. Ein Projekt listet die Bibliothek einmal in `extensions` auf.',
    'Map platform names to the packages that supply their archives. A single package can serve all of its own platforms.':
        'Ordnet Plattformnamen den Paketen zu, die ihre Archive liefern. Ein einziges Paket kann alle seine eigenen Plattformen bedienen.',
    'Use `false` to compile from source in the consuming project.':
        'Verwende `false`, um im nutzenden Projekt aus dem Quellcode zu kompilieren.',
    'A source directory or list of directories. Mutually exclusive with `recipe`.':
        'Ein Quellverzeichnis oder eine Liste von Verzeichnissen. Schließt `recipe` aus.',
    '[Prepare and build a source tree](/reference/config/crossbind-build/).':
        '[Einen Quellbaum vorbereiten und bauen](/reference/config/crossbind-build/).',
    'The library’s output folder, relative to its package.':
        'Der Ausgabeordner der Bibliothek, relativ zu ihrem Paket.',
    'Library name or names in link order. A function can choose them per target.':
        'Bibliotheksname oder -namen in Link-Reihenfolge. Eine Funktion kann sie je Ziel wählen.',
    'Choose `static` or `shared` where supported.': 'Wähle `static` oder `shared`, wo unterstützt.',
    'Require a threading mode, for example `mt`.': 'Verlangt einen Threading-Modus, zum Beispiel `mt`.',
    'Compiler arguments required by consumers.': 'Compiler-Argumente, die nutzende Projekte brauchen.',
    'Linker arguments required by consumers.': 'Linker-Argumente, die nutzende Projekte brauchen.',
    'Default environment for consumers.': 'Standardumgebung für nutzende Projekte.',
    'Data files from the library’s built files.': 'Datendateien aus den gebauten Dateien der Bibliothek.',
    'The library’s own environment names or prefixes. A library cannot request every variable with `*`.':
        'Die eigenen Umgebungsnamen oder Präfixe der Bibliothek. Eine Bibliothek kann nicht mit `*` jede Variable anfordern.',
    'Commands the recipe can build from the library’s source.':
        'Befehle, die das Rezept aus dem Quellcode der Bibliothek bauen kann.',
    'License information for code bundled with the library.':
        'Lizenzinformationen für Code, der mit der Bibliothek mitgeliefert wird.',
    'Dependency graph': 'Abhängigkeitsgraph',
    'List other libraries in `extensions` and declare their packages in package.json. Use `features` for optional components. The recipe’s `deps` includes the dependencies it uses. A project can [override fields](/reference/config/overrides/) without editing an installed library.':
        'Liste andere Bibliotheken in `extensions` auf und deklariere ihre Pakete in package.json. Verwende `features` für optionale Komponenten. `deps` im Rezept enthält die Abhängigkeiten, die es nutzt. Ein Projekt kann [Felder überschreiben](/reference/config/overrides/), ohne eine installierte Bibliothek zu bearbeiten.',
    "A Rust library declares `rust({ crate: '.' })` in its descriptor’s `extensions`. A consumer then sees the crate’s bindings while retaining its own language and build options.":
        "Eine Rust-Bibliothek deklariert `rust({ crate: '.' })` in den `extensions` ihres Deskriptors. Ein nutzendes Projekt sieht dann die Bindings des Crates und behält seine eigene Sprache und seine Build-Optionen.",
    'Package sources': 'Paketquellen',
    'Choose one source for each library in a link. The rule includes indirect dependencies. For example, `gdal()` brings the expat port. Conan’s `libkml` also brings expat, even when you omit `expat` from `conan({ … })`. zlib is the exception: Conan’s packages [use the port](/reference/extension-options/conan/#options).':
        'Wähle für jede Bibliothek in einem Link eine einzige Quelle. Die Regel umfasst indirekte Abhängigkeiten. Zum Beispiel bringt `gdal()` den expat-Port mit. Auch `libkml` von Conan bringt expat mit, selbst wenn du `expat` in `conan({ … })` weglässt. zlib ist die Ausnahme: Die Pakete von Conan [verwenden den Port](/reference/extension-options/conan/#options).',
    'Crossbind checks declared names first. After resolving packages, it checks the package and library names for each target before compiling your code. For example, `tiff()` and Conan’s `libtiff` both provide `tiff`. The error names both sources. Keep the port or get the libraries that need to share a dependency from the same package manager. Changing their order cannot select a version.':
        'crossbind prüft zuerst die deklarierten Namen. Nachdem es die Pakete aufgelöst hat, prüft es für jedes Ziel die Paket- und Bibliotheksnamen, bevor es deinen Code kompiliert. Zum Beispiel liefern `tiff()` und `libtiff` von Conan beide `tiff`. Der Fehler nennt beide Quellen. Behalte den Port oder beziehe die Bibliotheken, die eine Abhängigkeit teilen müssen, aus demselben Paketmanager. Ihre Reihenfolge zu ändern kann keine Version auswählen.',
    'A package source resolves named packages from another package manager. For example, [Conan](/reference/extension-options/conan/) supplies C and C++ libraries. List the source in `extensions` where it is needed. Its package names also appear in the recipe’s `deps`.':
        'Eine Paketquelle löst benannte Pakete aus einem anderen Paketmanager auf. Zum Beispiel liefert [Conan](/reference/extension-options/conan/) C- und C++-Bibliotheken. Liste die Quelle in `extensions` dort auf, wo sie gebraucht wird. Ihre Paketnamen erscheinen auch in `deps` des Rezepts.',
};
