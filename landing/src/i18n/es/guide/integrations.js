// The Integrations page of the guide (src/guide/pages/integrations.js) in Spanish, keyed by its English: its rows and what search reads.
export default {
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'Los empaquetadores, frameworks móviles y de escritorio, entornos de ejecución y registros de paquetes con los que funciona crossbind; cada uno abre su configuración.',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        'Las herramientas con las que funciona crossbind, desde el empaquetador de tu proyecto hasta el registro del que viene tu código nativo.',
    Bundlers: 'Empaquetadores',
    '[{name}]({href}): {summary}': '[{name}]({href}): {summary}',
    Vite: 'Vite',
    'Saving a native file rebuilds the wasm and reloads the page':
        'Guardar un archivo nativo recompila el wasm y recarga la página',
    Webpack: 'Webpack',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        'crossbind() en sus plugins, que añade la regla del cargador y los encabezados del servidor de desarrollo',
    Rspack: 'Rspack',
    "The same crossbind(), through Rspack's Webpack-compatible API":
        'El mismo crossbind(), a través de la API de Rspack compatible con Webpack',
    Rsbuild: 'Rsbuild',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        'crossbind() en los plugins de Rsbuild, con el middleware y los encabezados de su servidor de desarrollo',
    Rollup: 'Rollup',
    'crossbind() in a plain Rollup or Rolldown build': 'crossbind() en una compilación simple de Rollup o Rolldown',
    esbuild: 'esbuild',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        'crossbind() en los plugins de esbuild, con el código de unión escrito junto a la compilación',
    Bun: 'Bun',
    "The same crossbind() in Bun.build's plugins": 'El mismo crossbind() en los plugins de Bun.build',
    'Next.js': 'Next.js',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        'crossbind(nextConfig) alrededor de su configuración, con Turbopack o webpack',
    Metro: 'Metro',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles':
        'Convierte las importaciones de archivos de encabezado, `.i` y `.rs` en módulos mientras Metro empaqueta',
    'No bundler': 'Sin empaquetador',
    'The CLI builds a loader and its wasm for a classic script tag':
        'La CLI compila un cargador y su wasm para una etiqueta script clásica',
    'Mobile and desktop': 'Móvil y escritorio',
    'React Native': 'React Native',
    'Your C++ runs as native code on iOS and Android, called over JSI':
        'Tu C++ se ejecuta como código nativo en iOS y Android, llamado a través de JSI',
    Expo: 'Expo',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        'Los mismos paquetes y un plugin de configuración, en una compilación de desarrollo, porque Expo Go no carga C++',
    Electron: 'Electron',
    'The main process loads your C++ as a Node-API addon':
        'El proceso principal carga tu C++ como complemento de Node-API',
    Runtimes: 'Entornos de ejecución',
    'Node.js': 'Node.js',
    'WebAssembly, or a Node-API addon for native memory and system access':
        'WebAssembly, o un complemento de Node-API para memoria nativa y acceso al sistema',
    'Cloudflare Workers': 'Cloudflare Workers',
    'The Worker imports the loader and its wasm, and Wrangler bundles both':
        'El Worker importa el cargador y su wasm, y Wrangler empaqueta ambos',
    wasmtime: 'wasmtime',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        'Ejecuta C y C++ compilados como comando WASI y sirve un componente WASI HTTP',
    Spin: 'Spin',
    'Serves the same WASI HTTP component with `spin up`': 'Sirve el mismo componente WASI HTTP con `spin up`',
    wasmCloud: 'wasmCloud',
    'Serves the same WASI HTTP component with `wash dev`': 'Sirve el mismo componente WASI HTTP con `wash dev`',
    'Package registries': 'Registros de paquetes',
    npm: 'npm',
    'Prebuilt libraries: {count} C and C++ libraries, built from pinned upstream sources':
        'Bibliotecas precompiladas: {count} bibliotecas de C y C++, compiladas a partir de fuentes upstream fijadas',
    'crates.io': 'crates.io',
    'Crates declared in `cargo({ … })` and imported with `cargo:`':
        'Crates declarados en `cargo({ … })` e importados con `cargo:`',
    ConanCenter: 'ConanCenter',
    'Packages declared in `conan({ … })`, built from source for each target':
        'Paquetes declarados en `conan({ … })`, compilados desde el código fuente para cada destino',
    'Coding agents': 'Agentes de programación',
    'crossbind skill': 'crossbind skill',
    'Teaches a coding agent to check the fit, pick the integration and verify the build':
        'Enseña a un agente de programación a comprobar si encaja, elegir la integración y verificar la compilación',
    'A bundler with no plugin here can still drive the build: [Another bundler](/reference/extension-options/tools/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        'Un empaquetador sin plugin aquí también puede dirigir la compilación: [Otro empaquetador](/reference/extension-options/tools/#own-plugin) enumera las funciones que llama un plugin. Para cualquier otra cosa, pregunta en [Discussions](https://github.com/crossbind/crossbind/discussions).',
    Integrations: 'Integraciones',
};
