// The Zstandard library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Turkish,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    'Zstandard': 'Zstandard',
    'Compress and decompress a buffer': 'Bir bellek bloğunu sıkıştırın ve geri açın',
    'The two calls most zstd code makes: ZSTD_compress, and ZSTD_decompress with the original size read back from the frame.':
        'zstd kodlarının çoğunun yaptığı iki çağrı: ZSTD_compress ve çerçeveden geri okunan özgün boyutla ZSTD_decompress.',
    'The same two calls on `zstd.h` as zstd ships it. What the C++ did for you is now yours: size and allocate each buffer (`allocBuffer` memory is released with its handle), copy bytes in and out as one character per byte, and check every return with `ZSTD_isError`. `ZSTD_getFrameContentSize` returns an `unsigned long long`, so it arrives as a BigInt.':
        "zstd'nin getirdiği hâliyle `zstd.h` üzerinde aynı iki çağrı. C++'ın sizin için yaptıkları artık sizin işiniz: her bellek bloğunu boyutlandırıp ayırın (`allocBuffer` belleği handle'ıyla birlikte serbest bırakılır), baytları bayt başına bir karakter olarak içeri ve dışarı kopyalayın ve her dönüş değerini `ZSTD_isError` ile denetleyin. `ZSTD_getFrameContentSize` bir `unsigned long long` döndürür; bu yüzden BigInt olarak gelir.",
    'Stream a file through zstd': "Bir dosyayı akış hâlinde zstd'den geçirin",
    'For data you should not hold in one buffer: ZSTD_compressStream2 and ZSTD_decompressStream work file to file in 128 KB steps.':
        "Tek bir bellek bloğunda tutmamanız gereken veriler için: ZSTD_compressStream2 ve ZSTD_decompressStream dosyadan dosyaya 128 KB'lık adımlarla çalışır.",
    'The same two loops on `ZSTD_compressStream2` and `ZSTD_decompressStream`. `ZSTD_inBuffer` and `ZSTD_outBuffer` cross with their fields: `src` and `dst` take `allocBuffer` handles, kept while zstd uses them, and zstd moves `pos` as it reads and writes. `fread` and `fwrite` are not in `zstd.h`, so the log stays a JavaScript string: each step copies the next 128 KB slice into the input buffer and reads `pos` bytes back out of the output buffer.':
        "`ZSTD_compressStream2` ve `ZSTD_decompressStream` üzerinde aynı iki döngü. `ZSTD_inBuffer` ve `ZSTD_outBuffer` alanlarıyla birlikte geçer: `src` ve `dst`, zstd onları kullandığı sürece tutulan `allocBuffer` handle'larını alır; zstd da okuyup yazdıkça `pos` değerini ilerletir. `fread` ve `fwrite`, `zstd.h` içinde yer almaz; bu yüzden günlük kaydı bir JavaScript string'i olarak kalır: her adım sonraki 128 KB'lık dilimi girdi bloğuna kopyalar ve `pos` kadar baytı çıktı bloğundan geri okur.",
    'Choose a level, a checksum and a window': 'Bir düzey, bir sağlama toplamı ve bir pencere seçin',
    'A context set up with ZSTD_CCtx_setParameter decides what every frame it writes looks like; ZSTD_getFrameHeader reads the choices back.':
        'ZSTD_CCtx_setParameter ile kurulan bir bağlam, yazdığı her çerçevenin nasıl görüneceğine karar verir; ZSTD_getFrameHeader da seçimleri geri okur.',
    'Setting parameters and compressing work the same way; enum values cross one member at a time (`await ZSTD_cParameter.ZSTD_c_windowLog`). Reading the choices back does not: `ZSTD_getFrameHeader` is behind `ZSTD_STATIC_LINKING_ONLY`, so JavaScript gets the content size but not the window or the checksum flag.':
        'Parametreleri ayarlamak ve sıkıştırmak aynı biçimde çalışır; enum değerleri üye üye geçer (`await ZSTD_cParameter.ZSTD_c_windowLog`). Seçimleri geri okumak ise öyle değildir: `ZSTD_getFrameHeader`, `ZSTD_STATIC_LINKING_ONLY` arkasındadır; bu yüzden JavaScript içerik boyutunu alır, ama pencereyi ya da sağlama toplamı bayrağını alamaz.',
    'Compress small messages with a dictionary': 'Küçük mesajları bir sözlükle sıkıştırın',
    'Train once with ZDICT_trainFromBuffer, digest it once with ZSTD_createCDict and ZSTD_createDDict, then compress every message against it.':
        'ZDICT_trainFromBuffer ile bir kez eğitin, ZSTD_createCDict ve ZSTD_createDDict ile bir kez hazırlayın, ardından her mesajı ona göre sıkıştırın.',
    '`ZDICT_trainFromBuffer` takes the sample sizes as a `size_t` array, written here as little-endian 32-bit numbers because `size_t` is 4 bytes in wasm32 (8 on a 64-bit phone). Contexts and dictionaries are freed by hand.':
        "`ZDICT_trainFromBuffer` örnek boyutlarını bir `size_t` dizisi olarak alır; `size_t` wasm32'de 4 bayt (64 bitlik bir telefonda 8) olduğu için burada little-endian 32 bitlik sayılar olarak yazılır. Bağlamlar ve sözlükler elle serbest bırakılır.",
    'A zstd command-line tool': 'Bir zstd komut satırı aracı',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams files through zstd in 128 KB steps.':
        "WASI'de JavaScript binding'leri yoktur: program, kütüphaneyi bağlayan, tek bir .wasm olarak derlenen ve wasmtime ile çalıştırılan bir main()'dir. Bu program dosyaları 128 KB'lık adımlarla akış hâlinde zstd'den geçirir.",
};
