// The guide's "Rollup" page (src/guide/pages/rollup.js) in Spanish, keyed by its English.
export default {
    Rollup: 'Rollup',
    'Build a library or a tool with Rollup or Rolldown and crossbind(): headers as modules, a watch of the native sources, and the glue beside the bundle.':
        'Compila una biblioteca o una herramienta con Rollup o Rolldown y crossbind(): archivos de encabezado como módulos, vigilancia del código fuente nativo y el código de unión junto al bundle.',
    "For a library or a tool you bundle with Rollup or Rolldown directly. An app wants [Vite](/guide/vite/) instead, which runs Rollup's plugin hooks, crossbind's among them, with a dev server and the isolation headers.":
        'Para una biblioteca o una herramienta que empaquetas directamente con Rollup o Rolldown. Una app necesita [Vite](/guide/vite/) en su lugar, que ejecuta los hooks de plugins de Rollup, entre ellos los de crossbind, con un servidor de desarrollo y los encabezados de aislamiento.',
    'Set up': 'Configuración',
    'Rolldown takes the same `crossbind()` in `rolldown.config.js`. It resolves packages itself, so it needs no node-resolve plugin.':
        'Rolldown acepta el mismo `crossbind()` en `rolldown.config.js`. Resuelve los paquetes por sí mismo, así que no necesita ningún plugin node-resolve.',
    'What the plugin does': 'Lo que hace el plugin',
    "Leaves `/crossbind.js`, the glue, out of the bundle, which loads it as it runs, and resolves `cargo:` imports and dependencies' headers to their files.":
        'Deja `/crossbind.js`, el código de unión, fuera del bundle, que lo carga al ejecutarse, y resuelve las importaciones `cargo:` y los archivos de encabezado de las dependencias a sus archivos.',
    'Turns each header and `.rs` file into the JavaScript of its bindings.':
        'Convierte cada archivo de encabezado y cada archivo `.rs` en el JavaScript de sus bindings.',
    "Builds the dependencies, and adds the native sources, `paths.native`, to Rollup's watch.":
        'Compila las dependencias y añade el código fuente nativo, `paths.native`, a la vigilancia de Rollup.',
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        'Enlaza el wasm y emite `crossbind.js`, `crossbind.wasm` y `crossbind.data.txt` como recursos del bundle.',
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        'Rollup sin más no tiene ruta base, así que el bundle los carga desde la raíz del sitio. Tampoco tiene servidor de desarrollo: `rollup -c -w` vuelve a compilar el wasm cuando cambia un archivo nativo, y nada recarga la página.',
    "As an app's page": 'Como página de una app',
    "`crossbind app build` runs `rollup -c`, or `rolldown -c` for a project with a `rolldown.config.js`, and makes a desktop or mobile app of the page ([Apps](/guide/apps/)). `crossbind app dev` serves the page itself, which the tool's watch builds again, and opens the app on it: [The tool](/reference/cli/app/#tool) has the watch's options and the page's folder.":
        '`crossbind app build` ejecuta `rollup -c`, o `rolldown -c` en un proyecto con un `rolldown.config.js`, y crea una app de escritorio o móvil a partir de la página ([Apps](/guide/apps/)). `crossbind app dev` sirve la página por sí mismo, que la vigilancia de la herramienta vuelve a compilar, y abre la app sobre ella: [La herramienta](/reference/cli/app/#tool) recoge las opciones de la vigilancia y la carpeta de la página.',
    Threads: 'Hilos',
    "A library built with `target.runtime: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "Una biblioteca compilada con `target.runtime: 'mt'` necesita los encabezados de aislamiento allí donde se ejecute, y Rollup solo escribe el bundle: los envía la app que la usa ([Hilos y workers](/guide/threads/#coop-coep)).",
    'Check it': 'Compruébalo',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx rollup -c` se ejecuta sin errores, y `dist/` contiene tu bundle, `crossbind.js` y `crossbind.wasm`.',
    'With `-w`, editing a `.cpp` file builds again.': 'Con `-w`, editar un archivo `.cpp` vuelve a compilar.',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        'Un proyecto que usa la biblioteca la llama: `await initNative()` y luego la función.',
    Pitfalls: 'Errores comunes',
    '**Native sources elsewhere.** The watch takes `paths.native`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**Código fuente nativo en otro lugar.** La vigilancia toma `paths.native`, `src/native` si no se define: el código fuente movido a otro lugar necesita que se defina, o sus ediciones no compilan nada.',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**Una biblioteca IIFE o UMD para Node.** El cargador espera módulos estándar: usa `esm` o `cjs`.',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**El código de unión incluido en la biblioteca.** El plugin deja fuera `/crossbind.js`, así que el proyecto que usa la biblioteca carga el compilado: no lo incluyas en el bundle.',
};
