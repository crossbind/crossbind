// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in Spanish, keyed by its English.
export default {
    'Publishers, packagers and commands': 'Publicadores, generadores de paquetes y comandos',
    'A publisher declares the files it accepts.': 'Un publicador declara los archivos que acepta.',
    'A publisher declares the files it accepts. Crossbind finds the path from each output through any packagers that can make the requested form.':
        'Un publicador declara los archivos que acepta. crossbind encuentra el camino desde cada salida a través de los generadores de paquetes que pueden crear la forma solicitada.',
    'What a store takes': 'Lo que acepta una tienda',
    'Use platform names for one call per platform, `any` for a single call across platforms or `project` to receive the project itself.':
        'Usa nombres de plataforma para una llamada por plataforma, `any` para una sola llamada para todas las plataformas o `project` para recibir el propio proyecto.',
    'Request a form from one output. If two outputs qualify, use `-o` to select one. Omit the form to receive all matching files.':
        'Solicita una forma de una salida. Si dos salidas cumplen, usa `-o` para seleccionar una. Omite la forma para recibir todos los archivos que coincidan.',
    'Declare options for the upload command.': 'Declara las opciones del comando de subida.',
    'Validate the request before building. A returned session is available to the upload.':
        'Valida la solicitud antes de compilar. Una sesión devuelta queda disponible para la subida.',
    'Send the selected files or the project.': 'Envía los archivos seleccionados o el proyecto.',
    'A project upload': 'Una subida de proyecto',
    'A call groups one version. Crossbind rejects different versions and conflicting filenames before sending files.':
        'Una llamada agrupa una versión. crossbind rechaza versiones distintas y nombres de archivo en conflicto antes de enviar archivos.',
    '`files` contains each file’s path, form, architecture and product. `product` at the call level contains the facts shared by the whole group.':
        '`files` contiene la ruta, la forma, la arquitectura y el producto de cada archivo. `product` en el nivel de la llamada contiene los datos que comparte todo el grupo.',
    'A packager': 'Un generador de paquetes',
    'Declare `packager.from` as a map of platforms to input forms. `makes` names the resulting form. The `make` callback receives the file, platform, architecture, product and work directory and returns the files it produced. An installer is one use of a packager.':
        'Declara `packager.from` como un mapa de plataformas a formas de entrada. `makes` nombra la forma resultante. El callback `make` recibe el archivo, la plataforma, la arquitectura, el producto y el directorio de trabajo, y devuelve los archivos que produjo. Un instalador es un uso de un generador de paquetes.',
    'Extension commands': 'Comandos de extensión',
    'An extension named `notes` exposes that command as `crossbind notes open todo.md --theme dark`. Missing arguments, extra words and unknown options stop the command.':
        'Una extensión llamada `notes` expone ese comando como `crossbind notes open todo.md --theme dark`. Los argumentos que faltan, las palabras de más y las opciones desconocidas detienen el comando.',
    "With `platform: true` the command works for one platform, which `-p` names. `run` also gets `output(name)`, a release of one of the project’s outputs: `await output('app')` gives its `product`, the facts a publisher gets, and `page()`, which builds its page and resolves to the folder.":
        "Con `platform: true`, el comando trabaja para una plataforma, la que indica `-p`. `run` recibe además `output(name)`, una compilación de publicación de una de las salidas del proyecto: `await output('app')` da su `product`, los datos que recibe un publicador, y `page()`, que compila su página y devuelve la carpeta.",
    'Settings and keys': 'Ajustes y claves',
    'A setting declares `help` and may supply a default or mark a path or secret. Use `keys` to describe how to create or import a key. The core saves declared settings and puts secrets in the system keychain when available. See [crossbind config](/reference/cli/config/).':
        'Un ajuste declara `help` y puede proporcionar un valor predeterminado o marcar una ruta o un secreto. Usa `keys` para describir cómo crear o importar una clave. El núcleo guarda los ajustes declarados y pone los secretos en el llavero del sistema cuando está disponible. Consulta [crossbind config](/reference/cli/config/).',
    Installers: 'Instaladores',
};
