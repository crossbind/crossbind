// The esbuild extension's page, its README (extensions/esbuild/README.md), in Spanish, keyed by its English.
export default {
    esbuild: 'esbuild',
    "`crossbind()` in esbuild's plugin list, and Bun's.":
        '`crossbind()` en la lista de plugins de esbuild, y en la de Bun.',
    npm: 'npm',
    Source: 'Código fuente',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind la tiene como dependencia: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    "The plugin turns header and `.rs` imports into modules and a `cargo:` import or a dependency's header into its file. After each build it puts `crossbind.js` and `crossbind.wasm` beside the build's output, or where `crossbind.config.js` names, and the page loads them from `publicPath`, or from the root. esbuild's own server sends no headers, so a multithreaded page needs a server that isolates it.":
        'El plugin convierte las importaciones de archivos de encabezado y de `.rs` en módulos, y una importación `cargo:` o el archivo de encabezado de una dependencia, en su archivo. Después de cada compilación pone `crossbind.js` y `crossbind.wasm` junto a la salida de la compilación, o donde indique `crossbind.config.js`, y la página los carga desde `publicPath`, o desde la raíz. El servidor propio de esbuild no envía encabezados, así que una página multihilo necesita un servidor que la aísle.',
    Replace: 'Reemplazar',
    'An extension named `esbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Una extensión llamada `esbuild` que enumera `crossbind.config.js`, con una integración propia, ocupa su lugar.',
};
