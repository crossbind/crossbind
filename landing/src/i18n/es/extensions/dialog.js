// The dialog extension's page, its README (extensions/dialog/README.md), in Spanish, keyed by its English.
export default {
    dialog: 'dialog',
    'Open and message dialogs everywhere, save dialogs on the desktop.':
        'Diálogos de apertura y de mensaje en todas partes, y diálogos de guardado en el escritorio.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    "`dialog.open` and `dialog.save` resolve with what the user picked, or `null` when they cancel; `dialog.message` with the index of the button clicked. A file a dialog picked is one the page's `shell` functions may reach during this run. One dialog shows at a time, and another rejects while it does, but one asked while a message dialog whose call was cancelled is still closing waits for it, then shows.":
        '`dialog.open` y `dialog.save` se resuelven con lo que se eligió, o con `null` si se cancela; `dialog.message`, con el índice del botón pulsado. Un archivo elegido en un diálogo es uno al que pueden llegar las funciones `shell` de la página durante esta ejecución. Solo se muestra un diálogo a la vez, y otro se rechaza mientras tanto, pero uno pedido mientras aún se cierra un diálogo de mensaje cuya llamada se canceló espera a que termine y luego se muestra.',
    Platforms: 'Plataformas',
    '`dialog.open` and `dialog.message` on macOS, Linux, Windows, iOS and Android; `dialog.save` on macOS, Linux and Windows.':
        '`dialog.open` y `dialog.message` en macOS, Linux, Windows, iOS y Android; `dialog.save` en macOS, Linux y Windows.',
    "On a phone, `dialog.open` shows the system's document picker, without a title, and gives copies of the picked files in a temporary folder the system may empty. With `directory: true` an iOS app gets the folder itself, which it reaches while it runs; Android picks files only. Android filters by type where it knows an extension's type, and offers any file otherwise. A phone saves the page's files as downloads: the export sheet on iOS, the save picker on Android.":
        'En un teléfono, `dialog.open` muestra el selector de documentos del sistema, sin título, y entrega copias de los archivos elegidos en una carpeta temporal que el sistema puede vaciar. Con `directory: true`, una app de iOS recibe la propia carpeta, a la que accede mientras se ejecuta; Android solo elige archivos. Android filtra por tipo cuando conoce el tipo de una extensión de archivo, y si no, ofrece cualquier archivo. Un teléfono guarda los archivos de la página como descargas: la hoja de exportación en iOS, el selector de guardado en Android.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `dialog`. An extension with `replaces: 'dialog'` takes it; `app: { without: ['dialog'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Tiene el rol `dialog`. Una extensión con `replaces: 'dialog'` lo asume; `app: { without: ['dialog'] }` en `crossbind.config.js` la omite. [La guía](/guide/extensions/#replace) muestra cómo, y [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), qué responde un reemplazo.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has every option.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) tiene todas las opciones.',
};
