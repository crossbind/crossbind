// The reference's "crossbind add" page (src/reference/pages/cli/add.js) in Italian, keyed by its English.
export default {
    'crossbind add': 'crossbind add',
    add: 'add',
    'Installs an extension and lists it in crossbind.config.js.':
        'Installa un’estensione e la elenca in crossbind.config.js.',
    "`crossbind add` installs an extension's package and lists it in `crossbind.config.js`.":
        '`crossbind add` installa il pacchetto di un’estensione e lo elenca in `crossbind.config.js`.',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'Installa un pacchetto di estensione (un nome, `name@version` o un percorso) con il gestore di pacchetti del tuo progetto e lo aggiunge a `extensions` in `crossbind.config.js`. Una libreria arriva con i suoi pacchetti per le piattaforme che il progetto compila, o per quelle che `-p` nomina. Eseguirlo di nuovo per lo stesso pacchetto non cambia nulla. Su Windows il nome o il percorso non può contenere spazi, virgolette o altri caratteri che la shell interpreta.',
    "The platforms to install a library's packages for, as `-p wasm,macos`.":
        'Le piattaforme per cui installare i pacchetti di una libreria, come `-p wasm,macos`.',
    'the platforms in `crossbind.config.js`. If you omit `platforms`, pass `-p` to `crossbind add`.':
        'le piattaforme in `crossbind.config.js`. Se ometti `platforms`, passa `-p` a `crossbind add`.',
};
