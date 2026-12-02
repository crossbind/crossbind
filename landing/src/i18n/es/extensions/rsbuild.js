// The rsbuild extension's page, its README (extensions/rsbuild/README.md), in Spanish, keyed by its English.
export default {
    rsbuild: 'rsbuild',
    "`crossbind()` in Rsbuild's plugin list.": '`crossbind()` en la lista de plugins de Rsbuild.',
    npm: 'npm',
    Source: 'Código fuente',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind la tiene como dependencia: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    "Rsbuild builds with Rspack, on which crossbind's webpack extension builds the page: it adds the rule for headers and `.rs` files and puts `crossbind.js` and `crossbind.wasm` beside the production build. Rsbuild's dev and preview servers send the headers that isolate the page, and the dev server gets the middleware that links and serves the glue the boot code asks for, and reloads the page after a native source changes.":
        'Rsbuild compila con Rspack, sobre el que la extensión de webpack de crossbind compila la página: añade la regla para los archivos de encabezado y los archivos `.rs` y pone `crossbind.js` y `crossbind.wasm` junto a la compilación de producción. Los servidores de desarrollo y de vista previa de Rsbuild envían los encabezados que aíslan la página, y el servidor de desarrollo recibe el middleware que enlaza y sirve el código de unión que pide el código de arranque, y recarga la página cuando cambia un archivo fuente nativo.',
    Replace: 'Reemplazar',
    'An extension named `rsbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Una extensión llamada `rsbuild` que enumera `crossbind.config.js`, con una integración propia, ocupa su lugar.',
};
