// The reference's "crossbind add" page (src/reference/pages/cli/add.js) in German, keyed by its English.
export default {
    'crossbind add': 'crossbind add',
    add: 'add',
    'Installs an extension and lists it in crossbind.config.js.':
        'Installiert eine Erweiterung und trägt sie in crossbind.config.js ein.',
    "`crossbind add` installs an extension's package and lists it in `crossbind.config.js`.":
        '`crossbind add` installiert das Paket einer Erweiterung und trägt es in `crossbind.config.js` ein.',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'Installiert ein Erweiterungspaket (einen Namen, `name@version` oder einen Pfad) mit dem Paketmanager deines Projekts und fügt es zu `extensions` in `crossbind.config.js` hinzu. Eine Bibliothek kommt mit ihren Paketen für die Plattformen, die das Projekt baut, oder die `-p` nennt. Ein erneuter Aufruf für dasselbe Paket ändert nichts. Unter Windows darf der Name oder Pfad keine Leerzeichen, Anführungszeichen oder anderen Zeichen enthalten, die die Shell liest.',
    "The platforms to install a library's packages for, as `-p wasm,macos`.":
        'Die Plattformen, für die die Pakete einer Bibliothek installiert werden, etwa `-p wasm,macos`.',
    'the platforms in `crossbind.config.js`. If you omit `platforms`, pass `-p` to `crossbind add`.':
        'die Plattformen in `crossbind.config.js`. Lässt du `platforms` weg, übergib `-p` an `crossbind add`.',
};
