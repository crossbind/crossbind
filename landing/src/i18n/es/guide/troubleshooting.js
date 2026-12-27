// The guide's "Troubleshooting" page (src/guide/pages/troubleshooting.js) in Spanish, keyed by its English.
export default {
    Troubleshooting: 'Solución de problemas',
    'The errors people actually hit, and the standard fix for each.':
        'Los errores más frecuentes, y la solución habitual para cada uno.',
    'Most failures have a standard fix that does not touch generated files. Read the error, find its layer (build, link, binding, runtime or hosting) and apply the smallest fix that layer offers.':
        'La mayoría de los fallos tienen una solución habitual que no toca los archivos generados. Lee el error, encuentra su capa (compilación, enlace, binding, tiempo de ejecución o alojamiento) y aplica la solución más pequeña que ofrezca esa capa.',
    'Build errors': 'Errores de compilación',
    'ENOENT: no such file or directory … /dist/…': 'ENOENT: no such file or directory … /dist/…',
    'A dependency is not built yet. Build the whole graph (`npm install && npm run build`), or that dependency first: a filtered build of one package skips its dependencies.':
        'Una dependencia todavía no está compilada. Compila todo el grafo (`npm install && npm run build`), o primero esa dependencia: una compilación filtrada de un paquete omite sus dependencias.',
    'undefined symbol: <name>': 'undefined symbol: <name>',
    '**A missing library.** No library in `extensions` provides the symbol, or its package for this platform is not installed: `crossbind add` it, with `-p` for a platform the project does not build by default.':
        '**Una biblioteca que falta.** Ninguna biblioteca de `extensions` proporciona el símbolo, o su paquete para esta plataforma no está instalado: añádela con `crossbind add`, con `-p` para una plataforma que el proyecto no compila por defecto.',
    '**A symbol clash.** When two libraries export the same name, use an `edits` entry in the recipe to rename one set, or change the libraries selected for that platform.':
        '**Un conflicto de símbolos.** Cuando dos bibliotecas exportan el mismo nombre, usa una entrada `edits` en la receta para renombrar los de una de ellas, o cambia las bibliotecas seleccionadas para esa plataforma.',
    'cannot find -l<libname>': 'cannot find -l<libname>',
    'The dependency built, but produced a different `.a` name than expected. Check `export.libName` in that package and confirm the file exists under its `dist/.../lib/`.':
        'La dependencia se compiló, pero generó un `.a` con un nombre distinto del esperado. Comprueba `export.libName` en ese paquete y confirma que el archivo existe en su `dist/.../lib/`.',
    'CPU intrinsics that will not compile': 'Intrínsecos de CPU que no compilan',
    'Upstream code using `__asm__`, `CPL_CPUID` or `<immintrin.h>` has no wasm equivalent. Gate it behind `#ifdef __wasm__` through a `edits` entry:':
        'El código upstream que usa `__asm__`, `CPL_CPUID` o `<immintrin.h>` no tiene equivalente en wasm. Ponlo detrás de `#ifdef __wasm__` mediante una entrada `edits`:',
    'shared-memory is disallowed … not compiled with atomics':
        'shared-memory is disallowed … not compiled with atomics',
    "A multithreaded link pulled in a Rust archive built without atomics, almost always an old prebuilt of a Rust package. Rebuild that package's wasm output (after `rustup toolchain install nightly --component rust-src`), or update to a version whose `mt` prebuilt has them.":
        'Un enlace multihilo incorporó una biblioteca estática de Rust compilada sin atómicos, casi siempre un precompilado antiguo de un paquete de Rust. Recompila la salida wasm de ese paquete (después de `rustup toolchain install nightly --component rust-src`), o actualiza a una versión cuyo precompilado `mt` los tenga.',
    'RuntimeError: index out of bounds during the build': 'RuntimeError: index out of bounds durante la compilación',
    "Emscripten itself ran out of memory while linking. Raise it with `linkFlags: ['-sINITIAL_MEMORY=512MB']`.":
        "El propio Emscripten se quedó sin memoria al enlazar. Súbela con `linkFlags: ['-sINITIAL_MEMORY=512MB']`.",
    'configure: error: cannot find … (an autotools library)':
        'configure: error: cannot find … (una biblioteca de autotools)',
    "A `configure` build of a package cannot find a dependency's header or library. List the dependency, and pass its folders from `getBuildParams`, as `--with-x=${depPaths.x.header}`. Check that the key is the dependency's short name: with a wrong one CMake and configure fall back to the system's headers without a word.":
        'Una compilación `configure` de un paquete no encuentra el archivo de encabezado o la biblioteca de una dependencia. Incluye la dependencia y pasa sus carpetas desde `getBuildParams`, como `--with-x=${depPaths.x.header}`. Comprueba que la clave es el nombre corto de la dependencia: con una incorrecta, CMake y configure recurren a los archivos de encabezado del sistema sin decir nada.',
    'Code signing fails on a build utility (iOS)': 'La firma de código falla en una utilidad de compilación (iOS)',
    "An upstream project builds and signs a tool of its own, and there is no developer certificate. For iOS targets, return `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` and `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` from the recipe's `getBuildParams`, as libjpeg-turbo's does for its SIMD coverage tool.":
        'Un proyecto del upstream compila y firma una herramienta propia, y no hay ningún certificado de desarrollo. Para los destinos iOS, devuelve `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` y `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` desde el `getBuildParams` de la receta, como hace la de libjpeg-turbo para su herramienta de cobertura SIMD.',
    'Binding errors': 'Errores de binding',
    'Cannot call … due to unbound types': 'Cannot call … due to unbound types',
    'The function binds, but its signature names a type the bridge does not know, so the call throws. The [binding rules](/guide/cpp/#rules) have the details:':
        'La función se expone, pero su firma nombra un tipo que el puente no conoce, así que la llamada lanza una excepción. Las [reglas de binding](/guide/cpp/#rules) tienen los detalles:',
    'A template instantiation such as `Buffer<int>`: put a plain class over it.':
        'Una instanciación de plantilla como `Buffer<int>`: pon una clase simple sobre ella.',
    '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` or `std::variant`: return a struct, or one of the [vectors and maps](/guide/cpp/#containers) that bind.':
        '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` o `std::variant`: devuelve un struct, o uno de los [vectores y mapas](/guide/cpp/#containers) que se exponen.',
    'A vector of a class by value: return `std::vector<std::shared_ptr<MyClass>>`.':
        'Un vector de una clase por valor: devuelve `std::vector<std::shared_ptr<MyClass>>`.',
    '… is not a function': '… is not a function',
    'The name is missing from the object or from the module:': 'Falta el nombre en el objeto o en el módulo:',
    'A method of a second base class: a class binds with its first base only.':
        'Un método de una segunda clase base: una clase se expone solo con su primera base.',
    'A template, or a method inherited from one.': 'Una plantilla, o un método heredado de una.',
    'A private member or an operator.': 'Un miembro privado o un operador.',
    'A function or class declared only in the `.cpp` or in an anonymous namespace: the public surface has to be in the header.':
        'Una función o clase declarada solo en el `.cpp` o en un espacio de nombres anónimo: la superficie pública tiene que estar en el archivo de encabezado.',
    'A function of a library header that the app does not import by name: see [what a library header binds](/guide/cpp/#imports).':
        'Una función del archivo de encabezado de una biblioteca que la app no importa por nombre: consulta [qué expone el archivo de encabezado de una biblioteca](/guide/cpp/#imports).',
    'An overload answers with an argument error': 'Una sobrecarga responde con un error de argumento',
    'Overloads are told apart by their number of arguments, so of two with the same number only the first one declared binds, and a call meant for the other throws a `TypeError` such as `int takes a number, got "…"`. The build names each overload it left out: give it another name.':
        'Las sobrecargas se distinguen por su número de argumentos, así que de dos con el mismo número solo se expone la primera declarada, y una llamada pensada para la otra lanza un `TypeError` como `int takes a number, got "…"`. La compilación nombra cada sobrecarga que omitió: dale otro nombre.',
    "BindingError: Cannot register public name '<Name>' twice":
        "BindingError: Cannot register public name '<Name>' twice",
    'Two registrations share one name in JavaScript. Every language registers into one namespace, so a C++ `class Counter` in one header and a Rust `pub struct Counter` in a `.rs` import collide, and the page stops as it starts. Rename one side. The other registration is often not where you expect: search every imported header, `.rs` file and `cargo:` crate for the name in the message.':
        'Dos registros comparten un nombre en JavaScript. Todos los lenguajes registran en un mismo espacio de nombres, así que una `class Counter` de C++ en un archivo de encabezado y un `pub struct Counter` de Rust en una importación `.rs` chocan, y la página se detiene al arrancar. Cambia el nombre de uno de los dos lados. El otro registro a menudo no está donde esperas: busca el nombre del mensaje en cada archivo de encabezado importado, archivo `.rs` y crate `cargo:`.',
    'SWIG fails to generate a binding': 'SWIG no consigue generar un binding',
    'A `%feature` error or `Unable to find …` means the generated interface does not fit the header: write the `.i` file yourself, as [Custom bindings](/guide/custom-bindings/) shows.':
        'Un error de `%feature` o `Unable to find …` significa que la interfaz generada no encaja con el archivo de encabezado: escribe tú el archivo `.i`, como muestra [Bindings personalizados](/guide/custom-bindings/).',
    'Runtime errors': 'Errores en tiempo de ejecución',
    'A multithreaded build on a host that does not send the isolation headers. Add COOP/COEP; see [Threads and workers](/guide/threads/#coop-coep).':
        'Una compilación multihilo en un servidor que no envía los encabezados de aislamiento. Añade COOP/COEP; consulta [Hilos y workers](/guide/threads/#coop-coep).',
    'Mounting `/opfs/...` on the page thread. Use `initNative({ useWorker: true })`.':
        'Montar `/opfs/...` en el hilo de la página. Usa `initNative({ useWorker: true })`.',
    'OPFS is off: the default in `st` builds, or `fs: { opfs: false }`. Turn it on with `fs: { opfs: true }`, or write under `/memfs/...`.':
        'OPFS está desactivado: el valor predeterminado en las compilaciones `st`, o `fs: { opfs: false }`. Actívalo con `fs: { opfs: true }`, o escribe dentro de `/memfs/...`.',
    'The C++ needed the network, a file under `/opfs`, a timer or a promise where it cannot wait: in a property, in `m.FS`, or in C++ that other C++ calls through JavaScript. Move that work into a function or a method that you `await`; see [C++ that waits](/reference/bindings/cpp/#jspi).':
        'El C++ necesitaba la red, un archivo en `/opfs`, un temporizador o una promesa donde no puede esperar: en una propiedad, en `m.FS` o en C++ que otro C++ llama a través de JavaScript. Lleva ese trabajo a una función o un método que llames con `await`; consulta [C++ que espera](/reference/bindings/cpp/#jspi).',
    'They were written under `/memfs/`, which lasts for the session. Write them under `/opfs/<app>/` to keep them, in a worker with OPFS on; see [Files](/guide/files/).':
        'Se escribieron en `/memfs/`, que dura lo que la sesión. Escríbelos en `/opfs/<app>/` para conservarlos, en un worker con OPFS activado; consulta [Archivos](/guide/files/).',
    'The wasm heap hit its ceiling. Raise `-sINITIAL_MEMORY` or `-sMAXIMUM_MEMORY`, or stream the input instead of holding it all. Memory grows by default, so this usually means the design holds too much at once.':
        'El heap de wasm llegó a su límite. Sube `-sINITIAL_MEMORY` o `-sMAXIMUM_MEMORY`, o procesa la entrada por flujos en lugar de tenerla entera en memoria. La memoria crece por defecto, así que esto suele significar que el diseño retiene demasiado a la vez.',
    'A [binding rule](/guide/cpp/#rules) is broken, or the call came before `initNative()` resolved. Check the rules first, then the order.':
        'Se incumple una [regla de binding](/guide/cpp/#rules), o la llamada llegó antes de que se resolviera `initNative()`. Comprueba primero las reglas y luego el orden.',
    "In worker mode, construction returned a promise. Write `const c = await new X(...)`, and set `dts: 'promise'`. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) needs the `await` everywhere.":
        "En modo worker, la construcción devolvió una promesa. Escribe `const c = await new X(...)` y define `dts: 'promise'`. Un módulo enlazado con [`-sJSPI`](/reference/bindings/cpp/#jspi) necesita el `await` en todas partes.",
    'Calls hang forever with useWorker: true': 'Las llamadas se quedan colgadas para siempre con useWorker: true',
    'Either the worker never started (check the Network tab for the worker script), or the C++ in it is stuck in a loop (the Sources tab shows the worker).':
        'O el worker nunca arrancó (revisa la pestaña Network en busca del script del worker), o el C++ que contiene está atascado en un bucle (la pestaña Sources muestra el worker).',
    'Cross-cutting symptoms': 'Síntomas transversales',
    '**The streaming compile fails.** `wasm streaming compile failed` means either the host serves `.wasm` as `application/octet-stream` instead of `application/wasm`, or `mt` and `st` builds got mixed: clean and rebuild after switching.':
        '**Falla la compilación en streaming.** `wasm streaming compile failed` significa que el servidor sirve `.wasm` como `application/octet-stream` en lugar de `application/wasm`, o que se mezclaron compilaciones `mt` y `st`: limpia y recompila después de cambiar.',
    '**The build succeeds but produces nothing.** Check that `platforms` and `output` select a compatible target and that the command line selects it too.':
        '**La compilación termina bien pero no produce nada.** Comprueba que `platforms` y `output` seleccionen un destino compatible y que la línea de comandos también lo seleccione.',
    '**Hot reload ignores a C++ change.** Restart the dev server, then check where `nativeDir` points: the plugins watch exactly those files.':
        '**La recarga en caliente ignora un cambio de C++.** Reinicia el servidor de desarrollo y luego comprueba adónde apunta `nativeDir`: los plugins vigilan exactamente esos archivos.',
    'When nothing above matches': 'Cuando nada de lo anterior coincide',
    'Check the [prerequisites](/guide/quick-start/#prerequisites): most odd build failures are a missing tool.':
        'Revisa los [requisitos previos](/guide/quick-start/#prerequisites): la mayoría de los fallos de compilación raros se deben a una herramienta que falta.',
    'Rerun the `crossbind` command with `DEBUG=1`: a failure prints its full error, stack and cause chain, which usually names the failing step.':
        'Vuelve a ejecutar el comando `crossbind` con `DEBUG=1`: un fallo imprime su error completo, su pila y su cadena de causas, que suele nombrar el paso que falla.',
    'Reduce to the smallest reproducer: a fresh project with only the failing dependency.':
        'Redúcelo al ejemplo mínimo que lo reproduzca: un proyecto nuevo con solo la dependencia que falla.',
    'Search the error text in the source - error messages are unique enough to find where they are thrown.':
        'Busca el texto del error en el código fuente: los mensajes de error son lo bastante únicos como para encontrar dónde se lanzan.',
    'File an issue when the error comes from the toolchain itself rather than from your configuration or the upstream library.':
        'Abre un issue cuando el error venga de la propia cadena de herramientas y no de tu configuración ni de la biblioteca upstream.',
};
