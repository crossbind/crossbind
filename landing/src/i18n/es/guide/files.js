// The guide's "Files" page (src/guide/pages/files.js) in Spanish, keyed by its English.
export default {
    'Where files live per runtime (OPFS, memory, the host disk) and how to open the files a user picks.':
        'Dónde viven los archivos en cada entorno de ejecución (OPFS, memoria, el disco del equipo) y cómo abrir los archivos que elige quien usa la app.',
    "C++ wants paths. What a path means depends on where the module runs: the real disk in Node.js, an origin-private store or memory in the browser, and the isolate's memory on the edge.":
        'C++ quiere rutas. Lo que significa una ruta depende de dónde se ejecuta el módulo: el disco real en Node.js, un almacenamiento privado del origen o la memoria en el navegador, y la memoria del isolate en el edge.',
    'The two browser roots': 'Las dos raíces del navegador',
    'The Origin Private File System: files survive a reload. It needs `fs.opfs` on (the default in `mt` builds), the module in a worker, and a browser that supports it. An `st` build also needs [`-sJSPI`](/reference/bindings/cpp/#jspi).':
        'El Origin Private File System: los archivos sobreviven a una recarga. Necesita `fs.opfs` activado (el valor predeterminado en las compilaciones `mt`), el módulo en un worker y un navegador que lo admita. Una compilación `st` también necesita [`-sJSPI`](/reference/bindings/cpp/#jspi).',
    "Memory: files last for the tab's session. Always there.":
        'Memoria: los archivos duran lo que la sesión de la pestaña. Siempre disponible.',
    '`<app>` is `name` from `crossbind.config.js`. Browsers give OPFS its synchronous file access only in workers, so:':
        '`<app>` es `name` de `crossbind.config.js`. Los navegadores solo dan a OPFS acceso síncrono a archivos en los workers, así que:',
    'OPFS requires useWorker: true': 'OPFS requiere useWorker: true',
    'Mounting `/opfs/...` on the page thread throws. Where the browser has no OPFS, blocks it, or lacks the JSPI an `st` build needs, the path falls back to `/memfs/` and the reason is logged: writes keep working but no longer persist.':
        'Montar `/opfs/...` en el hilo de la página lanza una excepción. Donde el navegador no tiene OPFS, lo bloquea o carece del JSPI que necesita una compilación `st`, la ruta pasa a `/memfs/` y se registra el motivo: las escrituras siguen funcionando, pero ya no persisten.',
    'Module helpers': 'Funciones auxiliares del módulo',
    'The virtual filesystem: `mkdirTree`, `writeFile`, `readFile` and the rest.':
        'El sistema de archivos virtual: `mkdirTree`, `writeFile`, `readFile` y las demás.',
    'Returns `/opfs` or `/memfs`, for the current configuration.':
        'Devuelve `/opfs` o `/memfs`, según la configuración actual.',
    'Checks a path, falling back when OPFS is unavailable.':
        'Comprueba una ruta y pasa a la alternativa cuando OPFS no está disponible.',
    'Creates `<start>/<app>/automounted/<random>` and returns it.':
        'Crea `<start>/<app>/automounted/<random>` y lo devuelve.',
    'Streams `File[]` into the filesystem and returns their paths.':
        'Copia por flujos `File[]` al sistema de archivos y devuelve sus rutas.',
    "A file's contents as a `Uint8Array`.": 'El contenido de un archivo como `Uint8Array`.',
    'A recursive listing as `[{ path, size }]`.': 'Una lista recursiva como `[{ path, size }]`.',
    'm.FS exists only after init': 'm.FS solo existe después de la inicialización',
    'Use it after `initNative()` resolves, or in `onRuntimeInitialized`.':
        'Úsalo después de que se resuelva `initNative()`, o en `onRuntimeInitialized`.',
    'Files the user picked': 'Archivos que eligió quien usa la app',
    'A `File` from an `<input type=file>` has no path your C++ can open. `autoMountFiles` streams it in and returns paths that work, with no size limit beyond storage.':
        'Un `File` de un `<input type=file>` no tiene una ruta que tu C++ pueda abrir. `autoMountFiles` lo copia por flujos y devuelve rutas que funcionan, sin más límite de tamaño que el almacenamiento.',
    "Pass a second argument to mount into a known folder instead of a random one: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.":
        "Pasa un segundo argumento para montar en una carpeta conocida en lugar de una aleatoria: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.",
    'Getting results back to JavaScript': 'Devolver resultados a JavaScript',
    'C++ writes to a path; JavaScript reads the bytes back:':
        'C++ escribe en una ruta; JavaScript vuelve a leer los bytes:',
    'Per-runtime cheat sheet': 'Resumen por entorno de ejecución',
    "`/opfs` throws; `/memfs` lasts for the tab's session.":
        '`/opfs` lanza una excepción; `/memfs` dura lo que la sesión de la pestaña.',
    "`/opfs` persists in `mt` builds and in `st` ones with `-sJSPI`, or falls back to `/memfs`; `/memfs` lasts for the tab's session.":
        '`/opfs` persiste en las compilaciones `mt` y en las `st` con `-sJSPI`, o pasa a `/memfs`; `/memfs` dura lo que la sesión de la pestaña.',
    '`m.FS` reads and writes the real disk; `/memfs` is a folder in memory. `fsync` on a file of the disk returns once the system has the data, without forcing it to disk.':
        '`m.FS` lee y escribe en el disco real; `/memfs` es una carpeta en memoria. `fsync` sobre un archivo del disco vuelve en cuanto el sistema tiene los datos, sin forzarlos al disco.',
    '`m.FS` lives in memory and is gone with the isolate; there is no `/opfs`.':
        '`m.FS` vive en memoria y desaparece con el isolate; no hay `/opfs`.',
    "C++ opens real files in the app's sandbox; there is no `m.FS`.":
        'C++ abre archivos reales en el sandbox de la app; no hay `m.FS`.',
    Pitfalls: 'Errores comunes',
    '**No worker, no OPFS.** Mounting `/opfs` on the page thread throws: keep the worker on (the browser default), or write under `/memfs/`.':
        '**Sin worker no hay OPFS.** Montar `/opfs` en el hilo de la página lanza una excepción: mantén el worker activado (el predeterminado del navegador), o escribe dentro de `/memfs/`.',
    '**OPFS off.** An `/opfs/...` path throws too while OPFS is off, the default in `st` builds or with `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`':
        '**OPFS desactivado.** Una ruta `/opfs/...` también lanza una excepción mientras OPFS está desactivado, el valor predeterminado en las compilaciones `st` o con `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`',
    '**A path outside the app folder.** Writes to `/memfs/foo` work but sit outside `/memfs/<app>/`, which is cleaned up on terminate.':
        '**Una ruta fuera de la carpeta de la app.** Las escrituras en `/memfs/foo` funcionan, pero quedan fuera de `/memfs/<app>/`, que se limpia al terminar.',
    '**Expecting OPFS to cross origins.** It does not: files written by one origin are invisible to another.':
        '**Esperar que OPFS cruce orígenes.** No lo hace: los archivos escritos por un origen son invisibles para otro.',
    Files: 'Archivos',
};
