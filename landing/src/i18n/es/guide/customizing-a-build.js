// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Spanish, keyed by its English.
export default {
    'Customizing a build': 'Personalizar una compilación',
    "Change what crossbind builds: a setting per target, a dependency built your way, or a library's own recipe, starting with the least invasive.":
        'Cambia lo que compila crossbind: un ajuste por destino, una dependencia compilada a tu manera o la receta propia de una biblioteca, empezando por lo menos invasivo.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. When one does not fit, change the least you can: a `targetSpecs` entry before a dependency override, and an override before a recipe of your own.':
        'crossbind elige un valor predeterminado para cada flag de compilación, variable de entorno, ruta y cadena de herramientas. Cuando uno no encaja, cambia lo mínimo posible: una entrada de `targetSpecs` antes que una sobrescritura de dependencia, y una sobrescritura antes que una receta propia.',
    'Start with the least invasive': 'Empieza por lo menos invasivo',
    'Each override makes the build differ from the default in a way that is easy to miss: a `crossbind.build.js` hook doing what `targetSpecs[].specs.binary.emccFlags` could do makes the project harder to keep and to reason about. In order of preference:':
        'Cada sobrescritura hace que la compilación difiera de la predeterminada de una forma fácil de pasar por alto: un hook de `crossbind.build.js` que hace lo que podría hacer `targetSpecs[].specs.binary.emccFlags` vuelve el proyecto más difícil de mantener y de razonar. Por orden de preferencia:',
    'No override: restate the constraint as a [target filter](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).':
        'Sin sobrescritura: reformula la restricción como un [filtro de destinos](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).',
    "`targetSpecs[].specs`, for a declarative change per target, the running module's environment variables included ([targetSpecs](/reference/config/crossbind-config/#target-specs)).":
        '`targetSpecs[].specs`, para un cambio declarativo por destino, incluidas las variables de entorno del módulo en ejecución ([targetSpecs](/reference/config/crossbind-config/#target-specs)).',
    "`crossbind.build.js` hooks, which a library's author writes to fetch its source and run its build ([below](#recipes)).":
        'Los hooks de `crossbind.build.js`, que escribe quien crea una biblioteca para obtener su código fuente y ejecutar su compilación ([abajo](#recipes)).',
    "`~/.crossbind/config.json`, for this machine's defaults.":
        '`~/.crossbind/config.json`, para los valores predeterminados de este equipo.',
    'You want to': 'Quieres',
    Use: 'Uso',
    'Change something for every build': 'Cambiar algo en todas las compilaciones',
    'Probably nothing: a `targetSpecs` entry with a precise filter':
        'Probablemente nada: una entrada de `targetSpecs` con un filtro preciso',
    'Change something for one platform, runtime or build type':
        'Cambiar algo para una plataforma, un entorno de ejecución o un tipo de compilación',
    'A `targetSpecs` entry with that filter': 'Una entrada de `targetSpecs` con ese filtro',
    'Pass an environment variable to the running module': 'Pasar una variable de entorno al módulo en ejecución',
    '`targetSpecs[].specs.env`, a function where it depends on the state':
        '`targetSpecs[].specs.env`, una función cuando depende del estado',
    'Build a dependency another way, or leave it out': 'Compilar una dependencia de otra forma, u omitirla',
    '`overrides` or `without` in `crossbind.config.js` ([below](#dependencies))':
        '`overrides` o `without` en `crossbind.config.js` ([abajo](#dependencies))',
    'Patch the source of a library you wrap': 'Parchear el código fuente de una biblioteca que envuelves',
    '`replaceList` or `sourceReplaceList` in its `crossbind.build.js`':
        '`replaceList` o `sourceReplaceList` en su `crossbind.build.js`',
    'Set the Xcode team, or pick a runner other than Docker':
        'Definir el equipo de desarrollo de Xcode, o elegir un ejecutor distinto de Docker',
    'Every override point, with what it changes and an example: [Override points](/reference/config/overrides/).':
        'Cada punto de sobrescritura, con lo que cambia y un ejemplo: [Puntos de sobrescritura](/reference/config/overrides/).',
    'Build a dependency your way': 'Compilar una dependencia a tu manera',
    "An app that needs a library, as `@crossbind/extension-zlib`, built otherwise than its published prebuilt (another version, more build flags, patched sources, a feature its prebuilt lacks), or left out or replaced, says so with `overrides` and `without` in its `crossbind.config.js`. crossbind then rebuilds the named libraries from source on every platform, wasm through the bundler plugins, Android through the React Native Gradle plugin and iOS through `pod install`, and links them instead of the prebuilt ones. Both are read in the project being built alone: a library's own config changes nothing for the app that links it.":
        'Una app que necesita una biblioteca, como `@crossbind/extension-zlib`, compilada de otra forma que su versión precompilada publicada (otra versión, más flags de compilación, código fuente parcheado, una feature que le falta a la precompilada), u omitida o reemplazada, lo indica con `overrides` y `without` en su `crossbind.config.js`. crossbind vuelve a compilar entonces las bibliotecas indicadas desde el código fuente en todas las plataformas, wasm mediante los plugins de los empaquetadores, Android mediante el plugin de Gradle de React Native e iOS mediante `pod install`, y las enlaza en lugar de las precompiladas. Ambos se leen solo en el proyecto que se compila: la configuración propia de una biblioteca no cambia nada para la app que la enlaza.',
    "A library's own features, as `gdal({ features: { jpeg2000: true, curl: false } })`, need no override: its call asks for them, and a prebuilt built otherwise rebuilds from source as one with a recipe override does ([Libraries](/reference/extension-api/libraries/#libraries)).":
        'Las features propias de una biblioteca, como `gdal({ features: { jpeg2000: true, curl: false } })`, no necesitan sobrescritura: su llamada las pide, y una precompilada compilada de otra forma se vuelve a compilar desde el código fuente igual que una con una sobrescritura de receta ([Bibliotecas](/reference/extension-api/libraries/#libraries)).',
    "Overridable recipe keys: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (append by default; `{ set: [...] }` to replace), `getBuildParams` (chained: receives the base recipe function first, then the recipe's own arguments, which it must pass on to `base`), `targetSpecs`, `export`.":
        'Claves de receta que se pueden sobrescribir: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (añade por defecto; `{ set: [...] }` para reemplazar), `getBuildParams` (encadenada: recibe primero la función de la receta base y luego los argumentos propios de la receta, que debe pasar a `base`), `targetSpecs`, `export`.',
    'One-off rebuilds without a file: `CROSSBIND_REBUILD_DEPS=all` (or a comma-separated name list) as an environment variable, or `crossbind build --rebuild-deps <names>`.':
        'Recompilaciones puntuales sin archivo: `CROSSBIND_REBUILD_DEPS=all` (o una lista de nombres separados por comas) como variable de entorno, o `crossbind build --rebuild-deps <names>`.',
    "In a library's own build, an override or a `without` that changes a dependency is said at each build, and stops the build npm runs before publishing (`prepublishOnly`, `prepack`): its users would link the dependency as its recipe says. The old `crossbind.overrides.js` stops the build, naming where its entries go now.":
        'En la compilación propia de una biblioteca, una sobrescritura o un `without` que cambia una dependencia se indica en cada compilación, y detiene la compilación que npm ejecuta antes de publicar (`prepublishOnly`, `prepack`): quienes la usan enlazarían la dependencia según dice su receta. El antiguo `crossbind.overrides.js` detiene la compilación e indica adónde van ahora sus entradas.',
    'How a rebuild works': 'Cómo funciona una recompilación',
    "The build compiles the dependency from source into `<app>/.crossbind/deps/<name>/` and writes a `.crossbind-rebuild.json` marker, keyed by a hash of its name, `nativeVersion`, package version and override. A new release of the dependency's package rebuilds it, since its recipe can build the same upstream release otherwise, as one that adds a patch does.":
        'La compilación compila la dependencia desde el código fuente en `<app>/.crossbind/deps/<name>/` y escribe un marcador `.crossbind-rebuild.json`, con una clave que es un hash de su nombre, `nativeVersion`, la versión del paquete y la sobrescritura. Una nueva versión del paquete de la dependencia la vuelve a compilar, ya que su receta puede compilar la misma versión del upstream de otra forma, como hace una que añade un parche.',
    "Every config load takes a marker whose key still matches, and the dependency's paths switch to the rebuilt `dist`. This holds across processes: Android rebuilds as Gradle configures, and CMake's configure step picks the new paths up.":
        'Cada carga de la configuración toma un marcador cuya clave aún coincide, y las rutas de la dependencia pasan al `dist` recompilado. Esto se mantiene entre procesos: Android recompila mientras Gradle configura, y el paso de configuración de CMake recoge las rutas nuevas.',
    "The Android plugin passes a stamp of the rebuilt set to CMake (`-DCROSSBIND_DEPS_STAMP`), so changing the overrides runs CMake's configure again, with no `.cxx` folder to clean by hand.":
        'El plugin de Android pasa a CMake una marca del conjunto recompilado (`-DCROSSBIND_DEPS_STAMP`), así que cambiar las sobrescrituras vuelve a ejecutar la configuración de CMake, sin ninguna carpeta `.cxx` que limpiar a mano.',
    'Rebuilds go target by target: adding a platform or an ABI later compiles only the missing targets. Builds of the same dependency at once wait for each other on a lock file (`<name>.lock`).':
        'Las recompilaciones van destino por destino: añadir más tarde una plataforma o una ABI compila solo los destinos que faltan. Las compilaciones simultáneas de la misma dependencia se esperan entre sí mediante un archivo de bloqueo (`<name>.lock`).',
    'Removing an override': 'Quitar una sobrescritura',
    "An override that changes the recipe, anything beyond `rebuild: true`, changes the marker's key, so deleting it goes back to the prebuilt artifacts at the next build.":
        'Una sobrescritura que cambia la receta, cualquier cosa más allá de `rebuild: true`, cambia la clave del marcador, así que al borrarla se vuelve a los artefactos precompilados en la siguiente compilación.',
    'A bare `{ rebuild: true }` has the key of no override, as its output is the same, so its artifacts stay in use after you delete it. To bring the prebuilt ones back, drop the cache:':
        'Un `{ rebuild: true }` sin más tiene la clave de ninguna sobrescritura, ya que su salida es la misma, así que sus artefactos siguen en uso después de borrarlo. Para recuperar los precompilados, elimina la caché:',
    'Sharp edges': 'Puntos delicados',
    '**Override functions are keyed by their source text.** A value they capture from outside does not change the key, so editing it keeps the old cache: write every value inside the function.':
        '**Las funciones de sobrescritura se identifican por su texto fuente.** Un valor que capturan desde fuera no cambia la clave, así que editarlo conserva la caché antigua: escribe todos los valores dentro de la función.',
    'An incomplete rebuild, as one a killed build left or one without `dist/prebuilt/CMakeLists.txt`, counts as missing and builds again; a process that only reads it logs a line and falls back to the prebuilt artifacts.':
        'Una recompilación incompleta, como la que deja una compilación interrumpida o una sin `dist/prebuilt/CMakeLists.txt`, cuenta como ausente y se vuelve a compilar; un proceso que solo la lee registra una línea y recurre a los artefactos precompilados.',
    'A dependency without a `crossbind.build` recipe, which publishes no source build, logs `using prebuilt` and is not rebuilt.':
        'Una dependencia sin receta `crossbind.build`, que no publica ninguna compilación desde el código fuente, registra `using prebuilt` y no se vuelve a compilar.',
    "**iOS takes overrides as the pods install:** the podspec's prepare command runs the rebuild and vendors the xcframework. After changing `overrides` or `without`, run `pod install` again, as an Xcode build alone keeps the previous artifacts.":
        '**iOS aplica las sobrescrituras al instalar los pods:** el comando de preparación del podspec ejecuta la recompilación e incluye el xcframework. Después de cambiar `overrides` o `without`, vuelve a ejecutar `pod install`, ya que una compilación de Xcode por sí sola conserva los artefactos anteriores.',
    "A library's recipe": 'La receta de una biblioteca',
    "A library's `crossbind.build.js` says how to fetch and build the upstream code it wraps; an app never writes one. In crossbind's own libraries each platform variant has one, at `extensions/<name>/<platform>/crossbind.build.js`, which imports or extends the shared recipe in `extensions/<name>/base/build.mjs`. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'El `crossbind.build.js` de una biblioteca indica cómo obtener y compilar el código del upstream que envuelve; una app nunca escribe uno. En las bibliotecas propias de crossbind, cada variante de plataforma tiene uno, en `extensions/<name>/<platform>/crossbind.build.js`, que importa o amplía la receta compartida de `extensions/<name>/base/build.mjs`. La compilación fusiona sus exportaciones en `config.build` del `crossbind.config.js` que está a su lado.',
    'You need to': 'Necesitas',
    'Download an upstream tarball': 'Descargar un tarball del upstream',
    'Pass CMake or configure flags': 'Pasar flags de CMake o de configure',
    'Patch source files between the download and the build':
        'Parchear archivos fuente entre la descarga y la compilación',
    '`replaceList`, or `sourceReplaceList` per target in a `configure` build':
        '`replaceList`, o `sourceReplaceList` por destino en una compilación `configure`',
    'Backport an upstream fix the pinned release lacks':
        'Retroportar una corrección del upstream que le falta a la versión fijada',
    'Start with the simplest hook that works: most libraries need only `getURL`, `buildType` and `getBuildParams`. zlib, the smallest:':
        'Empieza por el hook más sencillo que funcione: la mayoría de las bibliotecas solo necesitan `getURL`, `buildType` y `getBuildParams`. zlib, la más pequeña:',
    "An autotools build, as OpenSSL's, names its configure program and passes flags per platform:":
        'Una compilación con autotools, como la de OpenSSL, nombra su programa configure y pasa flags por plataforma:',
    "`replaceList` patches the extracted source once, for every target. A `configure` build can also patch each target's copy: `sourceReplaceList(target, depPaths)` runs after the source is copied into the target's build directory, and its `paths` are relative to that directory.":
        '`replaceList` parchea una vez el código fuente extraído, para todos los destinos. Una compilación `configure` también puede parchear la copia de cada destino: `sourceReplaceList(target, depPaths)` se ejecuta después de copiar el código fuente en el directorio de compilación del destino, y sus `paths` son relativas a ese directorio.',
    'Every hook, with its arguments: [crossbind.build.js](/reference/config/crossbind-build/), and the `state` and `target` they receive: [Build state and targets](/reference/config/build-state/). Making a library package of your own: [Publishing a library](/guide/publishing-a-library/).':
        'Cada hook, con sus argumentos: [crossbind.build.js](/reference/config/crossbind-build/), y el `state` y el `target` que reciben: [Estado de compilación y destinos](/reference/config/build-state/). Crear un paquete de biblioteca propio: [Publicar paquetes](/guide/publishing-a-library/).',
    'Anti-patterns': 'Antipatrones',
    'Replacing the build runner with `build: async (state)` where `getBuildParams` would do: you re-implement what crossbind already does. Override flags first.':
        'Reemplazar el ejecutor de la compilación con `build: async (state)` cuando bastaría `getBuildParams`: vuelves a implementar lo que crossbind ya hace. Sobrescribe primero los flags.',
    "A project's settings in `~/.crossbind/config.json`: it is this machine's, and CI does not have it. They go in `crossbind.config.js`.":
        'Los ajustes de un proyecto en `~/.crossbind/config.json`: es de este equipo, y CI no lo tiene. Van en `crossbind.config.js`.',
    'Emscripten flags in both `targetSpecs` and `getBuildParams`: pick one place.':
        'Flags de Emscripten tanto en `targetSpecs` como en `getBuildParams`: elige un solo lugar.',
    'Editing the extracted upstream source by hand instead of with `replaceList`: a `replaceList` patch holds across version bumps, a hand edit does not.':
        'Editar a mano el código fuente extraído del upstream en lugar de con `replaceList`: un parche de `replaceList` se mantiene entre cambios de versión; una edición a mano, no.',
};
