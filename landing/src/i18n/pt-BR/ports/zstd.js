// The Zstandard library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Brazilian Portuguese,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Zstandard: 'Zstandard',
    'Compress and decompress a buffer': 'Comprima e descomprima um buffer',
    'The two calls most zstd code makes: ZSTD_compress, and ZSTD_decompress with the original size read back from the frame.':
        'As duas chamadas que a maior parte do código com zstd faz: ZSTD_compress, e ZSTD_decompress com o tamanho original lido de volta do frame.',
    'The same two calls on `zstd.h` as zstd ships it. What the C++ did for you is now yours: size and allocate each buffer (`allocBuffer` memory is released with its handle), copy bytes in and out as one character per byte, and check every return with `ZSTD_isError`. `ZSTD_getFrameContentSize` returns an `unsigned long long`, so it arrives as a BigInt.':
        'As mesmas duas chamadas sobre `zstd.h` como o zstd o distribui. O que o C++ fazia por você agora é com você: dimensionar e alocar cada buffer (a memória de `allocBuffer` é liberada junto com o handle dela), copiar os bytes para dentro e para fora como um caractere por byte e verificar cada retorno com `ZSTD_isError`. `ZSTD_getFrameContentSize` retorna um `unsigned long long`, então ele chega como um BigInt.',
    'Stream a file through zstd': 'Passe um arquivo pelo zstd em streaming',
    'For data you should not hold in one buffer: ZSTD_compressStream2 and ZSTD_decompressStream work file to file in 128 KB steps.':
        'Para dados que você não deveria guardar em um único buffer: ZSTD_compressStream2 e ZSTD_decompressStream trabalham de arquivo para arquivo em passos de 128 KB.',
    'The same two loops on `ZSTD_compressStream2` and `ZSTD_decompressStream`. `ZSTD_inBuffer` and `ZSTD_outBuffer` cross with their fields: `src` and `dst` take `allocBuffer` handles, kept while zstd uses them, and zstd moves `pos` as it reads and writes. `fread` and `fwrite` are not in `zstd.h`, so the log stays a JavaScript string: each step copies the next 128 KB slice into the input buffer and reads `pos` bytes back out of the output buffer.':
        'Os mesmos dois loops sobre `ZSTD_compressStream2` e `ZSTD_decompressStream`. `ZSTD_inBuffer` e `ZSTD_outBuffer` atravessam com os campos deles: `src` e `dst` recebem handles de `allocBuffer`, mantidos enquanto o zstd os usa, e o zstd avança `pos` à medida que lê e escreve. `fread` e `fwrite` não estão em `zstd.h`, então o log continua uma string JavaScript: cada passo copia o próximo trecho de 128 KB para o buffer de entrada e lê `pos` bytes do buffer de saída.',
    'Choose a level, a checksum and a window': 'Escolha um nível, um checksum e uma janela',
    'A context set up with ZSTD_CCtx_setParameter decides what every frame it writes looks like; ZSTD_getFrameHeader reads the choices back.':
        'Um contexto configurado com ZSTD_CCtx_setParameter decide como fica cada frame que ele escreve; ZSTD_getFrameHeader lê as escolhas de volta.',
    'Setting parameters and compressing work the same way; enum values cross one member at a time (`await ZSTD_cParameter.ZSTD_c_windowLog`). Reading the choices back does not: `ZSTD_getFrameHeader` is behind `ZSTD_STATIC_LINKING_ONLY`, so JavaScript gets the content size but not the window or the checksum flag.':
        'Definir parâmetros e comprimir funcionam do mesmo jeito; os valores de enum atravessam um membro por vez (`await ZSTD_cParameter.ZSTD_c_windowLog`). Ler as escolhas de volta, não: `ZSTD_getFrameHeader` fica atrás de `ZSTD_STATIC_LINKING_ONLY`, então o JavaScript obtém o tamanho do conteúdo, mas não a janela nem a flag de checksum.',
    'Compress small messages with a dictionary': 'Comprima mensagens curtas com um dicionário',
    'Train once with ZDICT_trainFromBuffer, digest it once with ZSTD_createCDict and ZSTD_createDDict, then compress every message against it.':
        'Treine uma vez com ZDICT_trainFromBuffer, prepare-o uma vez com ZSTD_createCDict e ZSTD_createDDict, e depois comprima cada mensagem em relação a ele.',
    '`ZDICT_trainFromBuffer` takes the sample sizes as a `size_t` array, written here as little-endian 32-bit numbers because `size_t` is 4 bytes in wasm32 (8 on a 64-bit phone). Contexts and dictionaries are freed by hand.':
        '`ZDICT_trainFromBuffer` recebe os tamanhos das amostras como um array de `size_t`, escrito aqui como números de 32 bits little-endian porque `size_t` tem 4 bytes em wasm32 (8 em um celular de 64 bits). Os contextos e os dicionários são liberados à mão.',
    'A zstd command-line tool': 'Uma ferramenta de linha de comando de zstd',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams files through zstd in 128 KB steps.':
        'O WASI não tem bindings JavaScript: o programa é um main() que vincula a biblioteca, compilado em um único .wasm e executado com o wasmtime. Este passa arquivos pelo zstd em streaming, em passos de 128 KB.',
};
