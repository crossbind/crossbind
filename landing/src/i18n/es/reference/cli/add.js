// The reference's "crossbind add" page (src/reference/pages/cli/add.js) in Spanish, keyed by its English.
export default {
    'crossbind add': 'crossbind add',
    add: 'add',
    'Installs an extension and lists it in crossbind.config.js.':
        'Instala una extensión y la incluye en crossbind.config.js.',
    "`crossbind add` installs an extension's package and lists it in `crossbind.config.js`.":
        '`crossbind add` instala el paquete de una extensión y lo incluye en `crossbind.config.js`.',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'Instala un paquete de extensión (un nombre, `name@version` o una ruta) con el gestor de paquetes de tu proyecto y lo añade a `extensions` en `crossbind.config.js`. Una biblioteca llega con sus paquetes para las plataformas que compila el proyecto, o las que nombra `-p`. Ejecutarlo de nuevo para el mismo paquete no cambia nada. En Windows, el nombre o la ruta no pueden contener espacios, comillas ni otros caracteres que lea la shell.',
    "The platforms to install a library's packages for, as `-p wasm,macos`.":
        'Las plataformas para las que instalar los paquetes de una biblioteca, como `-p wasm,macos`.',
    'the platforms in `crossbind.config.js`. If you omit `platforms`, pass `-p` to `crossbind add`.':
        'las plataformas de `crossbind.config.js`. Si omites `platforms`, pasa `-p` a `crossbind add`.',
};
