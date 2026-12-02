// The vite extension's page, its README (extensions/vite/README.md), in Spanish, keyed by its English.
export default {
    vite: 'vite',
    "`crossbind()` in Vite's plugin list: a web build's page, an app's page and a preview's.":
        '`crossbind()` en la lista de plugins de Vite: la página de una compilación web, la de una app y la de una vista previa.',
    npm: 'npm',
    Source: 'Código fuente',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind la tiene como dependencia: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    "A page imports a header as a module, as `import { initNative, Native } from './native/native.h'` does. `vite` serves the glue the page's boot code asks for, linked again after the native code changes, and `vite build` puts `crossbind.js` and `crossbind.wasm` beside the page.":
        "Una página importa un archivo de encabezado como un módulo, como hace `import { initNative, Native } from './native/native.h'`. `vite` sirve el código de unión que pide el código de arranque de la página, enlazado de nuevo cuando cambia el código nativo, y `vite build` pone `crossbind.js` y `crossbind.wasm` junto a la página.",
    Builds: 'Compilaciones',
    'A web build: wasm for a browser, multithreaded where `crossbind.config.js` asks for it, which the dev server and `vite preview` serve with the headers that isolate the page.':
        'Una compilación web: wasm para un navegador, multihilo donde lo pide `crossbind.config.js`, que el servidor de desarrollo y `vite preview` sirven con los encabezados que aíslan la página.',
    "An app's build, as `crossbind app build` and `crossbind app dev` run Vite: the app's host, and the session that opens the app and opens it again after a native change.":
        'La compilación de una app, ya que `crossbind app build` y `crossbind app dev` ejecutan Vite: el host de la app, y la sesión que abre la app y la vuelve a abrir tras un cambio nativo.',
    'A preview, which `crossbind app preview` runs.': 'Una vista previa, que ejecuta `crossbind app preview`.',
    Replace: 'Reemplazar',
    'An extension named `vite` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Una extensión llamada `vite` que enumera `crossbind.config.js`, con una integración propia, ocupa su lugar.',
};
