// The cpp extension's page, its README (extensions/cpp/README.md), in Spanish, keyed by its English.
export default {
    cpp: 'cpp',
    'C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own.':
        'Archivos de encabezado de C y C++, tal como crossbind los expone a JavaScript mediante SWIG, con los ajustes que una biblioteca da a los suyos.',
    npm: 'npm',
    Source: 'Código fuente',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes where the project's headers are and what it binds:":
        'Eso la instala con el gestor de paquetes del proyecto y la incluye en `crossbind.config.js`, donde recibe dónde están los archivos de encabezado del proyecto y qué expone:',
    "A library that ships headers brings it from its own `crossbind.extension.js`, with what SWIG needs to read them, which reaches that library's headers alone: a project that imports only its libraries' headers installs nothing.":
        'Una biblioteca que incluye archivos de encabezado la trae desde su propio `crossbind.extension.js`, con lo que SWIG necesita para leerlos, que solo afecta a los archivos de encabezado de esa biblioteca: un proyecto que solo importa los archivos de encabezado de sus bibliotecas no instala nada.',
    Use: 'Uso',
    "The project's own headers bind every function and class, a library's header what the app imports of it, and a SWIG module (`.i`) beside a header what it says. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) lists every setting, and [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) what binds.":
        'Los archivos de encabezado propios del proyecto exponen cada función y clase; el de una biblioteca, lo que la app importa de él; y un módulo SWIG (`.i`) junto a un archivo de encabezado, lo que este indica. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) enumera todos los ajustes, y [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md), qué se expone.',
    Platforms: 'Plataformas',
    "Every platform crossbind builds. On a Mac, `@crossbind/bridge-tools` runs SWIG and the preprocessor for every bridge but Android's, and the toolchain images run them for the rest. `crossbind doctor` checks that the bridge tools load.":
        'Todas las plataformas para las que compila crossbind. En un Mac, `@crossbind/bridge-tools` ejecuta SWIG y el preprocesador para cada puente salvo el de Android, y las imágenes de la cadena de herramientas los ejecutan para el resto. `crossbind doctor` comprueba que las herramientas de puente cargan.',
};
