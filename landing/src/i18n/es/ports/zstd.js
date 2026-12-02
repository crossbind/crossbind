// The Zstandard library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Spanish,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Zstandard: 'Zstandard',
    'Compress and decompress a buffer': 'Comprimir y descomprimir un búfer',
    'The two calls most zstd code makes: ZSTD_compress, and ZSTD_decompress with the original size read back from the frame.':
        'Las dos llamadas que hace la mayor parte del código que usa zstd: ZSTD_compress, y ZSTD_decompress con el tamaño original leído de la trama.',
    'The same two calls on `zstd.h` as zstd ships it. What the C++ did for you is now yours: size and allocate each buffer (`allocBuffer` memory is released with its handle), copy bytes in and out as one character per byte, and check every return with `ZSTD_isError`. `ZSTD_getFrameContentSize` returns an `unsigned long long`, so it arrives as a BigInt.':
        'Las mismas dos llamadas sobre `zstd.h` tal como lo distribuye zstd. Lo que el C++ hacía por ti ahora te toca a ti: dimensionar y reservar cada búfer (la memoria de `allocBuffer` se libera con su handle), copiar los bytes dentro y fuera como un carácter por byte, y comprobar cada valor devuelto con `ZSTD_isError`. `ZSTD_getFrameContentSize` devuelve un `unsigned long long`, así que llega como BigInt.',
    'Stream a file through zstd': 'Comprimir un archivo con zstd por flujos',
    'For data you should not hold in one buffer: ZSTD_compressStream2 and ZSTD_decompressStream work file to file in 128 KB steps.':
        'Para datos que no conviene tener en un solo búfer: ZSTD_compressStream2 y ZSTD_decompressStream trabajan de archivo a archivo en pasos de 128 KB.',
    'The same two loops on `ZSTD_compressStream2` and `ZSTD_decompressStream`. `ZSTD_inBuffer` and `ZSTD_outBuffer` cross with their fields: `src` and `dst` take `allocBuffer` handles, kept while zstd uses them, and zstd moves `pos` as it reads and writes. `fread` and `fwrite` are not in `zstd.h`, so the log stays a JavaScript string: each step copies the next 128 KB slice into the input buffer and reads `pos` bytes back out of the output buffer.':
        'Los mismos dos bucles sobre `ZSTD_compressStream2` y `ZSTD_decompressStream`. `ZSTD_inBuffer` y `ZSTD_outBuffer` cruzan con sus campos: `src` y `dst` reciben handles de `allocBuffer`, que se conservan mientras zstd los usa, y zstd avanza `pos` a medida que lee y escribe. `fread` y `fwrite` no están en `zstd.h`, así que el registro sigue siendo un string de JavaScript: cada paso copia el siguiente fragmento de 128 KB en el búfer de entrada y lee `pos` bytes del búfer de salida.',
    'Choose a level, a checksum and a window': 'Elegir un nivel, una suma de comprobación y una ventana',
    'A context set up with ZSTD_CCtx_setParameter decides what every frame it writes looks like; ZSTD_getFrameHeader reads the choices back.':
        'Un contexto configurado con ZSTD_CCtx_setParameter decide cómo es cada trama que escribe; ZSTD_getFrameHeader vuelve a leer lo elegido.',
    'Setting parameters and compressing work the same way; enum values cross one member at a time (`await ZSTD_cParameter.ZSTD_c_windowLog`). Reading the choices back does not: `ZSTD_getFrameHeader` is behind `ZSTD_STATIC_LINKING_ONLY`, so JavaScript gets the content size but not the window or the checksum flag.':
        'Definir los parámetros y comprimir funciona igual; los valores de enum cruzan de miembro en miembro (`await ZSTD_cParameter.ZSTD_c_windowLog`). Volver a leer lo elegido, no: `ZSTD_getFrameHeader` está detrás de `ZSTD_STATIC_LINKING_ONLY`, así que JavaScript obtiene el tamaño del contenido, pero no la ventana ni el indicador de suma de comprobación.',
    'Compress small messages with a dictionary': 'Comprimir mensajes cortos con un diccionario',
    'Train once with ZDICT_trainFromBuffer, digest it once with ZSTD_createCDict and ZSTD_createDDict, then compress every message against it.':
        'Entrena una vez con ZDICT_trainFromBuffer, prepáralo una vez con ZSTD_createCDict y ZSTD_createDDict, y después comprime cada mensaje con él.',
    '`ZDICT_trainFromBuffer` takes the sample sizes as a `size_t` array, written here as little-endian 32-bit numbers because `size_t` is 4 bytes in wasm32 (8 on a 64-bit phone). Contexts and dictionaries are freed by hand.':
        '`ZDICT_trainFromBuffer` recibe los tamaños de las muestras como un array de `size_t`, escritos aquí como números little-endian de 32 bits porque `size_t` ocupa 4 bytes en wasm32 (8 en un teléfono de 64 bits). Los contextos y los diccionarios se liberan a mano.',
    'A zstd command-line tool': 'Una herramienta de línea de comandos zstd',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams files through zstd in 128 KB steps.':
        'WASI no tiene bindings de JavaScript: el programa es un main() que enlaza la biblioteca, compilado en un solo .wasm y ejecutado con wasmtime. Este procesa archivos con zstd por flujos en pasos de 128 KB.',
};
