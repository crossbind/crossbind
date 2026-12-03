// The Zstandard library's page (src/ports/pages.js, its examples from generated/library-examples.js) in German,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Zstandard: 'Zstandard',
    'Compress and decompress a buffer': 'Einen Puffer komprimieren und dekomprimieren',
    'The two calls most zstd code makes: ZSTD_compress, and ZSTD_decompress with the original size read back from the frame.':
        'Die zwei Aufrufe, die der meiste zstd-Code macht: ZSTD_compress und ZSTD_decompress mit der Originalgröße, die aus dem Frame zurückgelesen wird.',
    'The same two calls on `zstd.h` as zstd ships it. What the C++ did for you is now yours: size and allocate each buffer (`allocBuffer` memory is released with its handle), copy bytes in and out as one character per byte, and check every return with `ZSTD_isError`. `ZSTD_getFrameContentSize` returns an `unsigned long long`, so it arrives as a BigInt.':
        'Dieselben zwei Aufrufe auf `zstd.h`, wie zstd es ausliefert. Was das C++ für dich erledigt hat, liegt jetzt bei dir: jeden Puffer bemessen und reservieren (`allocBuffer`-Speicher wird mit seinem Handle freigegeben), Bytes mit einem Zeichen pro Byte hinein- und herauskopieren und jeden Rückgabewert mit `ZSTD_isError` prüfen. `ZSTD_getFrameContentSize` gibt ein `unsigned long long` zurück, daher kommt es als BigInt an.',
    'Stream a file through zstd': 'Eine Datei durch zstd streamen',
    'For data you should not hold in one buffer: ZSTD_compressStream2 and ZSTD_decompressStream work file to file in 128 KB steps.':
        'Für Daten, die du nicht in einem einzigen Puffer halten solltest: ZSTD_compressStream2 und ZSTD_decompressStream arbeiten von Datei zu Datei in Schritten von 128 KB.',
    'The same two loops on `ZSTD_compressStream2` and `ZSTD_decompressStream`. `ZSTD_inBuffer` and `ZSTD_outBuffer` cross with their fields: `src` and `dst` take `allocBuffer` handles, kept while zstd uses them, and zstd moves `pos` as it reads and writes. `fread` and `fwrite` are not in `zstd.h`, so the log stays a JavaScript string: each step copies the next 128 KB slice into the input buffer and reads `pos` bytes back out of the output buffer.':
        'Dieselben zwei Schleifen mit `ZSTD_compressStream2` und `ZSTD_decompressStream`. `ZSTD_inBuffer` und `ZSTD_outBuffer` gelangen mit ihren Feldern herüber: `src` und `dst` nehmen `allocBuffer`-Handles, die behalten werden, solange zstd sie nutzt, und zstd bewegt `pos`, während es liest und schreibt. `fread` und `fwrite` stehen nicht in `zstd.h`, daher bleibt das Log ein JavaScript-String: Jeder Schritt kopiert das nächste Stück von 128 KB in den Eingabepuffer und liest `pos` Bytes aus dem Ausgabepuffer zurück.',
    'Choose a level, a checksum and a window': 'Eine Stufe, eine Prüfsumme und ein Fenster wählen',
    'A context set up with ZSTD_CCtx_setParameter decides what every frame it writes looks like; ZSTD_getFrameHeader reads the choices back.':
        'Ein mit ZSTD_CCtx_setParameter eingerichteter Kontext bestimmt, wie jeder Frame aussieht, den er schreibt; ZSTD_getFrameHeader liest die Entscheidungen zurück.',
    'Setting parameters and compressing work the same way; enum values cross one member at a time (`await ZSTD_cParameter.ZSTD_c_windowLog`). Reading the choices back does not: `ZSTD_getFrameHeader` is behind `ZSTD_STATIC_LINKING_ONLY`, so JavaScript gets the content size but not the window or the checksum flag.':
        'Parameter setzen und komprimieren funktioniert genauso; Enum-Werte gelangen einzeln herüber (`await ZSTD_cParameter.ZSTD_c_windowLog`). Das Zurücklesen der Entscheidungen nicht: `ZSTD_getFrameHeader` steht hinter `ZSTD_STATIC_LINKING_ONLY`, daher bekommt JavaScript die Inhaltsgröße, aber nicht das Fenster oder das Prüfsummen-Flag.',
    'Compress small messages with a dictionary': 'Kleine Nachrichten mit einem Wörterbuch komprimieren',
    'Train once with ZDICT_trainFromBuffer, digest it once with ZSTD_createCDict and ZSTD_createDDict, then compress every message against it.':
        'Trainiere einmal mit ZDICT_trainFromBuffer, bereite das Wörterbuch einmal mit ZSTD_createCDict und ZSTD_createDDict auf und komprimiere dann jede Nachricht damit.',
    '`ZDICT_trainFromBuffer` takes the sample sizes as a `size_t` array, written here as little-endian 32-bit numbers because `size_t` is 4 bytes in wasm32 (8 on a 64-bit phone). Contexts and dictionaries are freed by hand.':
        '`ZDICT_trainFromBuffer` nimmt die Größen der Proben als `size_t`-Array, hier als Little-Endian-Zahlen mit 32 Bit geschrieben, weil `size_t` in wasm32 4 Byte groß ist (8 auf einem 64-Bit-Smartphone). Kontexte und Wörterbücher werden von Hand freigegeben.',
    'A zstd command-line tool': 'Ein Kommandozeilen-Tool für zstd',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams files through zstd in 128 KB steps.':
        'WASI hat keine JavaScript-Bindings: Das Programm ist ein main(), das die Bibliothek linkt, zu einer einzigen .wasm gebaut und mit wasmtime ausgeführt. Dieses hier streamt Dateien in Schritten von 128 KB durch zstd.',
};
