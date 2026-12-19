// The guide's "Data files" page (src/guide/pages/data-files.js) in Spanish, keyed by its English.
export default {
    'Data files': 'Archivos de datos',
    'Ship the data files a native library needs, and point it at them on every platform.':
        'Incluye los archivos de datos que necesita una biblioteca nativa, y apúntala a ellos en cada plataforma.',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `data`, and they are copied to the right place on every platform, with matching environment variables.':
        'Muchas bibliotecas de C++ necesitan archivos de datos: PROJ su base de datos de coordenadas, GDAL sus tablas de formatos, OpenSSL un paquete de certificados de CA. Decláralos una vez en `data`, y se copian al lugar correcto en cada plataforma, con las variables de entorno correspondientes.',
    'The shape': 'La forma',
    'Use `data` for the files to copy and `env` for the names your native code reads. Both can be functions of the target.':
        'Usa `data` para los archivos que se copian y `env` para los nombres que lee tu código nativo. Ambos pueden ser funciones del destino.',
    'How data paths resolve': 'Cómo se resuelven las rutas de datos',
    'In `data`, the **key** is where the files are in the build (`share/proj`), and the **value** is where they land on the target platform.':
        'En `data`, la **clave** es dónde están los archivos en la compilación (`share/proj`), y el **valor**, dónde terminan en la plataforma de destino.',
    "A value starting with `/` is an absolute path in the module's virtual filesystem, as `/usr/share/proj` in the browser entry.":
        'Un valor que empieza por `/` es una ruta absoluta en el sistema de archivos virtual del módulo, como `/usr/share/proj` en la entrada del navegador.',
    "A value without a leading slash is relative to the platform's data folder, which `_CROSSBIND_DATA_PATH_` expands to.":
        'Un valor sin barra inicial es relativo a la carpeta de datos de la plataforma, a la que se expande `_CROSSBIND_DATA_PATH_`.',
    'So the browser entry differs: in the browser everything lives in the virtual filesystem, while Node.js and mobile apps have a real data folder on disk.':
        'Por eso la entrada del navegador es distinta: en el navegador todo vive en el sistema de archivos virtual, mientras que Node.js y las apps móviles tienen una carpeta de datos real en el disco.',
    'Environment variables': 'Variables de entorno',
    '`env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder.':
        'Los valores de `env` llegan al módulo en ejecución, con `_CROSSBIND_DATA_PATH_` sustituido por la carpeta de datos.',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).':
        '`initNative()` también admite `env`, para valores que no se conocen en tiempo de compilación ([Runtime API](/reference/js/init-native/#logging)).',
    'Assets that come with a package': 'Recursos que vienen con un paquete',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `data` only for data of your own, or to change where a dependency's data goes.":
        'Un paquete precompilado declara sus propios datos, así que instalar `@crossbind/extension-proj` trae la base de datos de coordenadas y su ajuste `PROJ_LIB`. Escribe `data` solo para datos propios, o para cambiar adónde van los datos de una dependencia.',
    WASI: 'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        'Un comando WASI propio recibe una carpeta `data/` a su lado: pasa `--dir` y `--env` a `wasmtime run` por tu cuenta ([Ejecutables](/guide/executables/#wasi)). Las herramientas de línea de comandos precompiladas configuran ambos por ti.',
    'Other target settings': 'Otros ajustes del destino',
    'The same entries hold the build settings of each target:':
        'Las mismas entradas contienen los ajustes de compilación de cada destino:',
    Key: 'Clave',
    Effect: 'Efecto',
    'extra compiler flags for the sources crossbind compiles itself':
        'flags adicionales del compilador para el código fuente que crossbind compila por su cuenta',
    'extra flags for the linker on the selected targets':
        'flags adicionales para el enlazador en los destinos seleccionados',
    'environment variables for the build and the running module':
        'variables de entorno para la compilación y el módulo en ejecución',
    'data files to ship, as described above': 'archivos de datos que incluir, como se describe arriba',
    'leave out named extensions': 'omitir extensiones por nombre',
    'More in [Configuration](/reference/config/crossbind-config/#target-specs).':
        'Más en [Configuración](/reference/config/crossbind-config/#target-specs).',
};
