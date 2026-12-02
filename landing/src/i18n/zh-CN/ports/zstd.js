// The Zstandard library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (China),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Zstandard: 'Zstandard',
    'Compress and decompress a buffer': '压缩和解压缓冲区',
    'The two calls most zstd code makes: ZSTD_compress, and ZSTD_decompress with the original size read back from the frame.':
        '大多数 zstd 代码都会用到的两个调用：ZSTD_compress，以及用从帧中读回的原始大小调用 ZSTD_decompress。',
    'The same two calls on `zstd.h` as zstd ships it. What the C++ did for you is now yours: size and allocate each buffer (`allocBuffer` memory is released with its handle), copy bytes in and out as one character per byte, and check every return with `ZSTD_isError`. `ZSTD_getFrameContentSize` returns an `unsigned long long`, so it arrives as a BigInt.':
        '直接在 zstd 原样提供的 `zstd.h` 上进行同样的两个调用。原来由 C++ 替你做的事，现在要由你自己来做：确定每个缓冲区的大小并分配它（`allocBuffer` 分配的内存会随句柄一起释放），按每个字节一个字符的方式复制字节进出，并用 `ZSTD_isError` 检查每个返回值。`ZSTD_getFrameContentSize` 返回 `unsigned long long`，所以会以 BigInt 的形式传过来。',
    'Stream a file through zstd': '以流的方式用 zstd 处理文件',
    'For data you should not hold in one buffer: ZSTD_compressStream2 and ZSTD_decompressStream work file to file in 128 KB steps.':
        '适用于不应一次性放进一个缓冲区的数据：ZSTD_compressStream2 和 ZSTD_decompressStream 以 128 KB 为一步，从文件到文件进行处理。',
    'The same two loops on `ZSTD_compressStream2` and `ZSTD_decompressStream`. `ZSTD_inBuffer` and `ZSTD_outBuffer` cross with their fields: `src` and `dst` take `allocBuffer` handles, kept while zstd uses them, and zstd moves `pos` as it reads and writes. `fread` and `fwrite` are not in `zstd.h`, so the log stays a JavaScript string: each step copies the next 128 KB slice into the input buffer and reads `pos` bytes back out of the output buffer.':
        '在 `ZSTD_compressStream2` 和 `ZSTD_decompressStream` 上运行同样的两个循环。`ZSTD_inBuffer` 和 `ZSTD_outBuffer` 连同字段一起传递：`src` 和 `dst` 接受 `allocBuffer` 句柄（在 zstd 使用期间要一直保留），zstd 会在读写时移动 `pos`。`fread` 和 `fwrite` 不在 `zstd.h` 中，所以日志保持为 JavaScript 字符串：每一步都把下一个 128 KB 片段复制到输入缓冲区，并从输出缓冲区读回 `pos` 个字节。',
    'Choose a level, a checksum and a window': '选择压缩级别、校验和与窗口',
    'A context set up with ZSTD_CCtx_setParameter decides what every frame it writes looks like; ZSTD_getFrameHeader reads the choices back.':
        '用 ZSTD_CCtx_setParameter 设置的上下文，决定了它写出的每一帧的样子；ZSTD_getFrameHeader 可以把这些选择读回来。',
    'Setting parameters and compressing work the same way; enum values cross one member at a time (`await ZSTD_cParameter.ZSTD_c_windowLog`). Reading the choices back does not: `ZSTD_getFrameHeader` is behind `ZSTD_STATIC_LINKING_ONLY`, so JavaScript gets the content size but not the window or the checksum flag.':
        '设置参数和压缩的方式相同；枚举值一次传递一个成员（`await ZSTD_cParameter.ZSTD_c_windowLog`）。读回这些选择则不同：`ZSTD_getFrameHeader` 位于 `ZSTD_STATIC_LINKING_ONLY` 之后，所以 JavaScript 能得到内容大小，却得不到窗口大小和校验和标志。',
    'Compress small messages with a dictionary': '用字典压缩短消息',
    'Train once with ZDICT_trainFromBuffer, digest it once with ZSTD_createCDict and ZSTD_createDDict, then compress every message against it.':
        '用 ZDICT_trainFromBuffer 训练一次，再用 ZSTD_createCDict 和 ZSTD_createDDict 处理一次，然后每条消息都参照它进行压缩。',
    '`ZDICT_trainFromBuffer` takes the sample sizes as a `size_t` array, written here as little-endian 32-bit numbers because `size_t` is 4 bytes in wasm32 (8 on a 64-bit phone). Contexts and dictionaries are freed by hand.':
        '`ZDICT_trainFromBuffer` 以 `size_t` 数组的形式接受样本大小，这里写成小端序的 32 位数字，因为 `size_t` 在 wasm32 中是 4 字节（在 64 位手机上是 8 字节）。上下文和字典需要手动释放。',
    'A zstd command-line tool': 'zstd 命令行工具',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams files through zstd in 128 KB steps.':
        'WASI 没有 JavaScript 绑定：程序就是一个链接了该库的 main()，构建成一个 .wasm，再用 wasmtime 运行。这个程序以 128 KB 为一步，用 zstd 流式处理文件。',
};
