// The reference's "SWIG directives" page (src/reference/pages/bindings/swig.js) in Spanish, keyed by its English.
export default {
    'SWIG directives': 'Directivas de SWIG',
    'How crossbind generates a SWIG interface for each header, and the caveats of writing one by hand.':
        'Cómo genera crossbind una interfaz de SWIG para cada archivo de encabezado, y las advertencias al escribir una a mano.',
    'crossbind generates a SWIG `.i` interface file for every header. This page says how, and what a hand-written one must keep.':
        'crossbind genera un archivo de interfaz `.i` de SWIG para cada archivo de encabezado. Esta página explica cómo, y lo que debe conservar uno escrito a mano.',
    'How auto-generation works': 'Cómo funciona la generación automática',
    "For each header in cpp's `paths.header` (defaults to `paths.native`, defaults to `src/native`), crossbind generates an `.i` file with:":
        'Para cada archivo de encabezado de `paths.header` de cpp (de forma predeterminada `paths.native`, que a su vez es `src/native` de forma predeterminada), crossbind genera un archivo `.i` con:',
    'The header is included as it is, `shared_ptr` support is on, and the module is named after the file. That is right for almost every header.':
        'El archivo de encabezado se incluye tal cual, la compatibilidad con `shared_ptr` está activada y el módulo toma el nombre del archivo. Eso es lo correcto para casi todos los archivos de encabezado.',
    Caveats: 'Advertencias',
    '**Manual `.i` overrides the auto-gen entirely.** You\'re responsible for `%feature("shared_ptr")` and the rest. Forget them, and `shared_ptr` returns become opaque pointers in JS.':
        '**Un `.i` manual sustituye por completo al generado automáticamente.** Te encargas de `%feature("shared_ptr")` y del resto. Si los olvidas, los retornos `shared_ptr` se convierten en punteros opacos en JS.',
    '**`%include "myheader.h"` is what tells SWIG about your symbols.** Without it, the `.i` is empty even with the `%{ #include ... %}` block (that one only injects into the generated wrapper, not into SWIG\'s symbol table).':
        '**`%include "myheader.h"` es lo que informa a SWIG de tus símbolos.** Sin él, el `.i` está vacío aunque tenga el bloque `%{ #include ... %}` (ese solo inyecta en el wrapper generado, no en la tabla de símbolos de SWIG).',
    '**The `.i` is part of the build cache.** Edit it alone and the next build makes its bridge again; the header need not change.':
        '**El `.i` forma parte de la caché de compilación.** Edítalo solo y la siguiente compilación vuelve a crear su puente; no hace falta que cambie el archivo de encabezado.',
};
