// The reference's "crossbind add" page (src/reference/pages/cli/add.js) in Polish, keyed by its English.
export default {
    'crossbind add': 'crossbind add',
    add: 'add',
    'Installs an extension and lists it in crossbind.config.js.':
        'Instaluje rozszerzenie i wpisuje je na listę w pliku crossbind.config.js.',
    "`crossbind add` installs an extension's package and lists it in `crossbind.config.js`.":
        '`crossbind add` instaluje pakiet rozszerzenia i wpisuje je na listę w pliku `crossbind.config.js`.',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'Instaluje pakiet rozszerzenia (nazwę, `name@version` lub ścieżkę) menedżerem pakietów projektu i dodaje go do `extensions` w pliku `crossbind.config.js`. Biblioteka przychodzi ze swoimi pakietami dla platform, które buduje projekt, albo tych, które wymienia `-p`. Ponowne uruchomienie dla tego samego pakietu niczego nie zmienia. W systemie Windows nazwa ani ścieżka nie mogą zawierać spacji, cudzysłowów ani innych znaków interpretowanych przez powłokę.',
    "The platforms to install a library's packages for, as `-p wasm,macos`.":
        'Platformy, dla których mają zostać zainstalowane pakiety biblioteki, na przykład `-p wasm,macos`.',
    'the platforms in `crossbind.config.js`. If you omit `platforms`, pass `-p` to `crossbind add`.':
        'platformy w `crossbind.config.js`. Jeśli pominiesz `platforms`, przekaż `-p` do `crossbind add`.',
};
