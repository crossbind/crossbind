// The shell extension's page, its README (extensions/shell/README.md), in Spanish, keyed by its English.
export default {
    shell: 'shell',
    'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash.':
        'Abre direcciones y archivos fuera de la app, los muestra en el gestor de archivos y los mueve a la papelera.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    Options: 'Opciones',
    "`app.openPath` lists where `shell.openPath` may open files: `data`, `cache`, `logs` and `picked`. Without it, nowhere, since opening a program runs it. `shell.revealInFolder` and `shell.trash` reach the app's own folders and what a dialog picked during this run. The app's native code, calling these by name with `invoke()`, reaches any path. A page of the role `project`, of an origin an extension serves, reaches `shell.openExternal` alone, for an http, https or mailto address as any page.":
        '`app.openPath` enumera dónde puede abrir archivos `shell.openPath`: `data`, `cache`, `logs` y `picked`. Sin él, en ningún sitio, ya que abrir un programa lo ejecuta. `shell.revealInFolder` y `shell.trash` llegan a las carpetas propias de la app y a lo que se eligió en un diálogo durante esta ejecución. El código nativo de la app, que las llama por su nombre con `invoke()`, llega a cualquier ruta. Una página del rol `project`, de un origen que sirve una extensión, solo llega a `shell.openExternal`, para una dirección http, https o mailto, como cualquier página.',
    Platforms: 'Plataformas',
    '`shell.openExternal` on macOS, Linux, Windows and iOS; the others on the desktop alone.':
        '`shell.openExternal` en macOS, Linux, Windows e iOS; las demás, solo en el escritorio.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `shell`. An extension with `replaces: 'shell'` takes it; `app: { without: ['shell'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.openPath` lists a place stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Tiene el rol `shell`. Una extensión con `replaces: 'shell'` lo asume; `app: { without: ['shell'] }` en `crossbind.config.js` la omite. Omitirla mientras `app.openPath` enumera un lugar detiene la compilación. [La guía](/guide/extensions/#replace) muestra cómo, y [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), qué responde un reemplazo.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has each function.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) tiene cada función.',
};
