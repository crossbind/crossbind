// The Zstandard library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Russian,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Zstandard: 'Zstandard',
    'Compress and decompress a buffer': 'Сжатие и распаковка буфера',
    'The two calls most zstd code makes: ZSTD_compress, and ZSTD_decompress with the original size read back from the frame.':
        'Два вызова, которые делает большая часть кода с zstd: ZSTD_compress и ZSTD_decompress с исходным размером, прочитанным обратно из кадра.',
    'The same two calls on `zstd.h` as zstd ships it. What the C++ did for you is now yours: size and allocate each buffer (`allocBuffer` memory is released with its handle), copy bytes in and out as one character per byte, and check every return with `ZSTD_isError`. `ZSTD_getFrameContentSize` returns an `unsigned long long`, so it arrives as a BigInt.':
        'Те же два вызова над `zstd.h` в том виде, в каком его поставляет zstd. То, что делал за вас C++, теперь ваше: определить размер и выделить каждый буфер (память `allocBuffer` освобождается вместе с её дескриптором), копировать байты туда и обратно по одному символу на байт и проверять каждый возврат через `ZSTD_isError`. `ZSTD_getFrameContentSize` возвращает `unsigned long long`, поэтому он приходит как BigInt.',
    'Stream a file through zstd': 'Потоковое сжатие файла через zstd',
    'For data you should not hold in one buffer: ZSTD_compressStream2 and ZSTD_decompressStream work file to file in 128 KB steps.':
        'Для данных, которые не стоит держать в одном буфере: ZSTD_compressStream2 и ZSTD_decompressStream работают от файла к файлу шагами по 128 KB.',
    'The same two loops on `ZSTD_compressStream2` and `ZSTD_decompressStream`. `ZSTD_inBuffer` and `ZSTD_outBuffer` cross with their fields: `src` and `dst` take `allocBuffer` handles, kept while zstd uses them, and zstd moves `pos` as it reads and writes. `fread` and `fwrite` are not in `zstd.h`, so the log stays a JavaScript string: each step copies the next 128 KB slice into the input buffer and reads `pos` bytes back out of the output buffer.':
        'Те же два цикла над `ZSTD_compressStream2` и `ZSTD_decompressStream`. `ZSTD_inBuffer` и `ZSTD_outBuffer` передаются со своими полями: `src` и `dst` принимают дескрипторы `allocBuffer`, которые хранятся, пока zstd их использует, а zstd сдвигает `pos` по мере чтения и записи. `fread` и `fwrite` нет в `zstd.h`, поэтому лог остаётся строкой JavaScript: каждый шаг копирует следующий срез в 128 KB во входной буфер и читает `pos` байт обратно из выходного буфера.',
    'Choose a level, a checksum and a window': 'Выбор уровня, контрольной суммы и окна',
    'A context set up with ZSTD_CCtx_setParameter decides what every frame it writes looks like; ZSTD_getFrameHeader reads the choices back.':
        'Контекст, настроенный через ZSTD_CCtx_setParameter, решает, как выглядит каждый записываемый им кадр; ZSTD_getFrameHeader читает этот выбор обратно.',
    'Setting parameters and compressing work the same way; enum values cross one member at a time (`await ZSTD_cParameter.ZSTD_c_windowLog`). Reading the choices back does not: `ZSTD_getFrameHeader` is behind `ZSTD_STATIC_LINKING_ONLY`, so JavaScript gets the content size but not the window or the checksum flag.':
        'Задание параметров и сжатие работают так же; значения перечислений передаются по одному члену (`await ZSTD_cParameter.ZSTD_c_windowLog`). Прочитать выбор обратно не получится: `ZSTD_getFrameHeader` находится за `ZSTD_STATIC_LINKING_ONLY`, поэтому JavaScript получает размер содержимого, но не окно и не флаг контрольной суммы.',
    'Compress small messages with a dictionary': 'Сжатие коротких сообщений со словарём',
    'Train once with ZDICT_trainFromBuffer, digest it once with ZSTD_createCDict and ZSTD_createDDict, then compress every message against it.':
        'Обучите словарь один раз через ZDICT_trainFromBuffer, подготовьте его один раз через ZSTD_createCDict и ZSTD_createDDict, а затем сжимайте каждое сообщение с опорой на него.',
    '`ZDICT_trainFromBuffer` takes the sample sizes as a `size_t` array, written here as little-endian 32-bit numbers because `size_t` is 4 bytes in wasm32 (8 on a 64-bit phone). Contexts and dictionaries are freed by hand.':
        '`ZDICT_trainFromBuffer` принимает размеры образцов как массив `size_t`, записанный здесь 32-битными числами little-endian, потому что `size_t` в wasm32 занимает 4 байта (8 на 64-битном телефоне). Контексты и словари освобождаются вручную.',
    'A zstd command-line tool': 'Утилита zstd для командной строки',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams files through zstd in 128 KB steps.':
        'У WASI нет биндингов JavaScript: программа\u00a0— это main(), который линкует библиотеку, собирается в один .wasm и запускается в wasmtime. Эта обрабатывает файлы потоком через zstd шагами по 128 KB.',
};
