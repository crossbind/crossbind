// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Spanish, keyed by its English.
export default {
    'Targets and build state': 'Destinos y estado de compilación',
    'A platform defines the machines available to a build.':
        'Una plataforma define los equipos disponibles para una compilación.',
    'A platform defines the machines available to a build. An output specifies which of those machines it can use. Crossbind selects their compatible combinations before invoking a tool.':
        'Una plataforma define los equipos disponibles para una compilación. Una salida indica cuáles de esos equipos puede usar. crossbind selecciona sus combinaciones compatibles antes de invocar una herramienta.',
    'One target': 'Un destino',
    'The public platform name, such as `macos`.': 'El nombre público de la plataforma, como `macos`.',
    'The architecture or device choice for the platform.':
        'La arquitectura o el dispositivo elegido para la plataforma.',
    '`st` or `mt`.': '`st` o `mt`.',
    '`release` by default, or `debug`.': '`release` de forma predeterminada, o `debug`.',
    'The selected output. A compiler can share an archive across outputs, so `compileFlags` is evaluated without an output.':
        'La salida seleccionada. Un compilador puede compartir una biblioteca estática entre salidas, así que `compileFlags` se evalúa sin salida.',
    'Machine information provided by the platform.': 'Información del equipo que aporta la plataforma.',
    'Choosing targets': 'Elegir destinos',
    'A project can choose several outputs and platforms. Use `crossbind build -p host` to select the current machine’s platform. Request a single architecture with `-a`.':
        'Un proyecto puede elegir varias salidas y plataformas. Usa `crossbind build -p host` para seleccionar la plataforma del equipo actual. Solicita una sola arquitectura con `-a`.',
    'Browser, edge and Node outputs use `wasm`. The default is wasm32 and single-threaded. A multithreaded browser build needs cross-origin isolation.':
        'Las salidas para navegador, edge y Node usan `wasm`. El valor predeterminado es wasm32 de un solo hilo. Una compilación multihilo para navegador necesita aislamiento de origen cruzado.',
    Memory64: 'Memory64',
    'Choose `-a wasm64` explicitly when supported by the output and runtime.':
        'Elige `-a wasm64` explícitamente cuando la salida y el entorno de ejecución lo admitan.',
    WASI: 'WASI',
    'Choose `wasi-cli` for a command or `wasi-http` for an HTTP component on `wasi`.':
        'Elige `wasi-cli` para un comando o `wasi-http` para un componente HTTP en `wasi`.',
    Android: 'Android',
    'The machines are `arm64`, `x64` and the 32-bit `arm`, which a TV may run alone. A library’s own package builds all three. An app builds `arm` in its package for TVs, and no other output does unless you name it. React Native requests its native module from Gradle.':
        'Las máquinas son `arm64`, `x64` y `arm` de 32 bits, que puede ser lo único que ejecute un televisor. El paquete propio de una biblioteca compila las tres. Una app compila `arm` en su paquete para televisores, y ninguna otra salida lo hace a menos que lo indiques. React Native solicita su módulo nativo desde Gradle.',
    'Extension context': 'Contexto de la extensión',
    'Read the arguments of your extension callback. The [descriptor](/reference/extension-api/descriptor/) determines which callbacks crossbind calls.':
        'Lee los argumentos del callback de tu extensión. El [descriptor](/reference/extension-api/descriptor/) determina a qué callbacks llama crossbind.',
    '[Project settings](/reference/config/crossbind-config/) apply to the selected target. Extensions receive their own options.':
        'Los [ajustes del proyecto](/reference/config/crossbind-config/) se aplican al destino seleccionado. Las extensiones reciben sus propias opciones.',
    Reuse: 'Reutilización',
    'The project’s `.crossbind` folder holds intermediate files. New lists of bound headers can create separate bridge directories. An unchanged header list reuses the same directory.':
        'La carpeta `.crossbind` del proyecto contiene archivos intermedios. Las listas nuevas de archivos de encabezado expuestos pueden crear directorios de puentes separados. Una lista sin cambios reutiliza el mismo directorio.',
    'Machine settings': 'Ajustes locales',
    '[Machine settings](/reference/cli/config/) belong to the extensions that declare them.':
        'Los [ajustes locales](/reference/cli/config/) pertenecen a las extensiones que los declaran.',
    'Target-specific settings': 'Ajustes por destino',
    'Use [functions of the target](/reference/config/crossbind-config/#target-specs) for flags, environment and data.':
        'Usa [funciones del destino](/reference/config/crossbind-config/#target-specs) para los flags, el entorno y los datos.',
    'Build tools': 'Herramientas de compilación',
    'Use [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) for recipe helpers.':
        'Usa [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) para las utilidades de las recetas.',
    iOS: 'iOS',
    'Use `device` or `simulator` to distinguish the SDKs.': 'Usa `device` o `simulator` para distinguir los SDK.',
};
