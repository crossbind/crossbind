// The guide's "Publishing packages" page (src/guide/pages/publishing-a-library.js) in Spanish, keyed by its English.
export default {
    'Publishing packages': 'Publicar paquetes',
    'A library package exports its descriptor from the package root.':
        'Un paquete de biblioteca exporta su descriptor desde la raíz del paquete.',
    'A library package exports its descriptor from the package root. A project installs it for the build and lists the extension in its config.':
        'Un paquete de biblioteca exporta su descriptor desde la raíz del paquete. Un proyecto lo instala para la compilación y enumera la extensión en su configuración.',
    'Choose the package layout': 'Elegir la estructura del paquete',
    'Start with `npm create crossbind@beta -- my-lib Library Prebuilt` for a prebuilt library. Use one package if the source and supported architectures fit together. For large archives, put the descriptor in a base package and list [platform packages](/reference/extension-api/libraries/#libraries) in `library.packages`.':
        'Empieza con `npm create crossbind@beta -- my-lib Library Prebuilt` para una biblioteca precompilada. Usa un solo paquete si el código fuente y las bibliotecas estáticas de las arquitecturas compatibles caben juntos. Para bibliotecas estáticas grandes, pon el descriptor en un paquete base y enumera los [paquetes de plataforma](/reference/extension-api/libraries/#libraries) en `library.packages`.',
    'Write the descriptor': 'Escribir el descriptor',
    'Declare the packages the descriptor imports as dependencies. Set `type` to `module`, export `./index.js` and include the `crossbind-extension` keyword. Include the headers and archives in the published files. Install build tools as development dependencies.':
        'Declara como dependencias los paquetes que importa el descriptor. Define `type` como `module`, exporta `./index.js` e incluye la palabra clave `crossbind-extension`. Incluye los archivos de encabezado y las bibliotecas estáticas en los archivos publicados. Instala las herramientas de compilación como dependencias de desarrollo.',
    'Build and try it': 'Compilar y probar',
    'Use `npm pack` to make a tarball. In a clean consumer, run `crossbind add ./paper-1.0.0.tgz` and call one of its functions. Check every architecture you intend to publish.':
        'Usa `npm pack` para crear un tarball. En un proyecto limpio que use la biblioteca, ejecuta `crossbind add ./paper-1.0.0.tgz` y llama a una de sus funciones. Comprueba cada arquitectura que pienses publicar.',
    'Platform packages': 'Paquetes de plataforma',
    'The base package tells crossbind where each platform’s archives are available. Build each platform package before packing it. The iOS build links the archives for the requested SDK through the React Native module.':
        'El paquete base indica a crossbind dónde están las bibliotecas estáticas de cada plataforma. Compila cada paquete de plataforma antes de empaquetarlo. La compilación de iOS enlaza las bibliotecas estáticas del SDK solicitado a través del módulo de React Native.',
    'Building upstream sources': 'Compilar fuentes upstream',
    'A [recipe](/reference/config/crossbind-build/) can download, verify and patch a source archive. Pin the upstream version with `nativeVersion` and the download with `sha256`.':
        'Una [receta](/reference/config/crossbind-build/) puede descargar, verificar y parchear un archivo de código fuente. Fija la versión upstream con `nativeVersion` y la descarga con `sha256`.',
    'Native dependencies': 'Dependencias nativas',
    'Declare the extension dependencies and their npm packages together. The resolved dependency graph determines build order and which archives a consumer links.':
        'Declara juntas las dependencias de extensión y sus paquetes de npm. El grafo de dependencias resuelto determina el orden de compilación y qué bibliotecas estáticas enlaza un proyecto que las usa.',
    Licenses: 'Licencias',
    'Ship the upstream license, identify the source revision and include notices for bundled code. [Check the licenses](/reference/cli/licenses/) in a consumer build before publishing.':
        'Distribuye la licencia upstream, identifica la revisión del código fuente e incluye los avisos del código incluido. [Comprueba las licencias](/reference/cli/licenses/) en la compilación de un proyecto que use el paquete antes de publicarlo.',
    'Rust crates': 'Crates de Rust',
    "A package that ships a Rust crate lists `rust({ crate: '.' })` in the descriptor. Include its sources and Cargo.toml so consumers can generate bindings.":
        "Un paquete que distribuye un crate de Rust enumera `rust({ crate: '.' })` en el descriptor. Incluye sus fuentes y el Cargo.toml para que los proyectos que lo usan puedan generar bindings.",
};
