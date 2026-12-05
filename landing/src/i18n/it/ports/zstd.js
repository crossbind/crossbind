// The Zstandard library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Italian,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Zstandard: 'Zstandard',
    'Compress and decompress a buffer': 'Comprimere e decomprimere un buffer',
    'The two calls most zstd code makes: ZSTD_compress, and ZSTD_decompress with the original size read back from the frame.':
        'Le due chiamate che fa la maggior parte del codice zstd: ZSTD_compress, e ZSTD_decompress con la dimensione originale riletta dal frame.',
    'The same two calls on `zstd.h` as zstd ships it. What the C++ did for you is now yours: size and allocate each buffer (`allocBuffer` memory is released with its handle), copy bytes in and out as one character per byte, and check every return with `ZSTD_isError`. `ZSTD_getFrameContentSize` returns an `unsigned long long`, so it arrives as a BigInt.':
        'Le stesse due chiamate su `zstd.h` così come lo distribuisce zstd. Ciò che il C++ faceva per te ora spetta a te: dimensionare e allocare ogni buffer (la memoria di `allocBuffer` viene rilasciata con il suo handle), copiare i byte in entrata e in uscita come un carattere per byte, e verificare ogni valore restituito con `ZSTD_isError`. `ZSTD_getFrameContentSize` restituisce un `unsigned long long`, quindi arriva come BigInt.',
    'Stream a file through zstd': 'Passare un file in streaming attraverso zstd',
    'For data you should not hold in one buffer: ZSTD_compressStream2 and ZSTD_decompressStream work file to file in 128 KB steps.':
        'Per i dati che non conviene tenere in un unico buffer: ZSTD_compressStream2 e ZSTD_decompressStream lavorano da file a file a passi di 128 KB.',
    'The same two loops on `ZSTD_compressStream2` and `ZSTD_decompressStream`. `ZSTD_inBuffer` and `ZSTD_outBuffer` cross with their fields: `src` and `dst` take `allocBuffer` handles, kept while zstd uses them, and zstd moves `pos` as it reads and writes. `fread` and `fwrite` are not in `zstd.h`, so the log stays a JavaScript string: each step copies the next 128 KB slice into the input buffer and reads `pos` bytes back out of the output buffer.':
        'Gli stessi due cicli su `ZSTD_compressStream2` e `ZSTD_decompressStream`. `ZSTD_inBuffer` e `ZSTD_outBuffer` passano con i loro campi: `src` e `dst` accettano handle `allocBuffer`, conservati finché zstd li usa, e zstd sposta `pos` man mano che legge e scrive. `fread` e `fwrite` non sono in `zstd.h`, quindi il log resta una stringa JavaScript: ogni passo copia la successiva porzione da 128 KB nel buffer di input e rilegge `pos` byte dal buffer di output.',
    'Choose a level, a checksum and a window': 'Scegliere un livello, un checksum e una finestra',
    'A context set up with ZSTD_CCtx_setParameter decides what every frame it writes looks like; ZSTD_getFrameHeader reads the choices back.':
        'Un contesto configurato con ZSTD_CCtx_setParameter decide l’aspetto di ogni frame che scrive; ZSTD_getFrameHeader rilegge le scelte.',
    'Setting parameters and compressing work the same way; enum values cross one member at a time (`await ZSTD_cParameter.ZSTD_c_windowLog`). Reading the choices back does not: `ZSTD_getFrameHeader` is behind `ZSTD_STATIC_LINKING_ONLY`, so JavaScript gets the content size but not the window or the checksum flag.':
        'Impostare i parametri e comprimere funzionano allo stesso modo; i valori degli enum passano un membro alla volta (`await ZSTD_cParameter.ZSTD_c_windowLog`). Rileggere le scelte invece no: `ZSTD_getFrameHeader` si trova dietro `ZSTD_STATIC_LINKING_ONLY`, quindi JavaScript ottiene la dimensione del contenuto ma non la finestra né il flag del checksum.',
    'Compress small messages with a dictionary': 'Comprimere messaggi brevi con un dizionario',
    'Train once with ZDICT_trainFromBuffer, digest it once with ZSTD_createCDict and ZSTD_createDDict, then compress every message against it.':
        'Addestra un dizionario una volta con ZDICT_trainFromBuffer, elaboralo una volta con ZSTD_createCDict e ZSTD_createDDict, poi comprimi ogni messaggio rispetto a esso.',
    '`ZDICT_trainFromBuffer` takes the sample sizes as a `size_t` array, written here as little-endian 32-bit numbers because `size_t` is 4 bytes in wasm32 (8 on a 64-bit phone). Contexts and dictionaries are freed by hand.':
        '`ZDICT_trainFromBuffer` accetta le dimensioni dei campioni come array `size_t`, scritte qui come numeri little-endian a 32 bit perché `size_t` è di 4 byte in wasm32 (8 su un telefono a 64 bit). I contesti e i dizionari vengono liberati a mano.',
    'A zstd command-line tool': 'Uno strumento zstd da riga di comando',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams files through zstd in 128 KB steps.':
        'WASI non ha binding JavaScript: il programma è un main() che collega la libreria, compilato in un unico .wasm ed eseguito con wasmtime. Questo passa i file attraverso zstd in streaming, a passi di 128 KB.',
};
