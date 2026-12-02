// The zlib library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (China),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    zlib: 'zlib',
    'Compress and decompress a buffer': '压缩和解压缓冲区',
    'The two calls most zlib code makes: compress2 at a chosen level, and uncompress with the original size the caller kept.':
        '大多数 zlib 代码都会用到的两个调用：以指定级别调用 compress2，以及用调用方保存的原始大小调用 uncompress。',
    'The same `compress2` and `uncompress` calls as the C++. JavaScript now allocates the buffers, copies bytes in and out as one character per byte, and passes each length as a `uLongf *`: a 4-byte handle that zlib reads as the room it has and overwrites with the size it used. `Z_OK` is a macro; imported by name, it binds as a number, read with `await` over the worker.':
        '与 C++ 版本相同的 `compress2` 和 `uncompress` 调用。现在由 JavaScript 分配缓冲区，按每个字节一个字符的方式复制字节进出，并把每个长度作为 `uLongf *` 传入：这是一个 4 字节的句柄，zlib 把它读作可用空间，并用实际使用的大小覆盖它。`Z_OK` 是一个宏；按名称导入时，它会绑定为一个数字，在 worker 模式下要用 `await` 读取。',
    'Write a .gz that remembers its file name': '写入一个记住自身文件名的 .gz',
    'deflateInit2 with windowBits 15 + 16 writes gzip instead of zlib, and deflateSetHeader fills the header fields that gunzip -N restores. inflateGetHeader reads them back.':
        'windowBits 为 15 + 16 的 deflateInit2 会写出 gzip 而不是 zlib 格式，deflateSetHeader 会填写 gunzip -N 恢复的头字段。inflateGetHeader 会把它们读回来。',
    'The same calls as the C++, macros and constants included: `z_stream` and `gz_header` cross with their fields, so JavaScript fills `name`, `time` and `os` for `deflateSetHeader`, and after `inflateGetHeader` reads `time`, `done` and the name zlib copied into the buffer `name` points at. A pointer field keeps only the address of the `allocBuffer` handle it is given, so the handles stay in variables while zlib works, and each buffer has one zero byte more to end a C string. One inflating stream reads the header with `Z_BLOCK` and then the data, where the C++ opens a second one.':
        '与 C++ 版本相同的调用，包括宏和常量：`z_stream` 和 `gz_header` 连同字段一起传递，因此 JavaScript 为 `deflateSetHeader` 填写 `name`、`time` 和 `os`，并在 `inflateGetHeader` 之后读取 `time`、`done`，以及 zlib 复制到 `name` 所指缓冲区中的文件名。指针字段只保存传给它的 `allocBuffer` 句柄的地址，因此在 zlib 工作期间，这些句柄要一直保存在变量中，而且每个缓冲区都多留一个零字节，用于结束 C 字符串。这里用一个解压流先以 `Z_BLOCK` 读取头，再读取数据，而 C++ 版本则打开了第二个流。',
    'Stream a file through gzip': '以流的方式用 gzip 处理文件',
    'For data you should not hold in one buffer: the deflate() and inflate() loops of zpipe.c, the example that ships with zlib, work file to file in 64 KB steps.':
        '适用于不应一次性放进一个缓冲区的数据：zlib 自带示例 zpipe.c 中的 deflate() 和 inflate() 循环，以 64 KB 为一步，从文件到文件进行处理。',
    'The same `deflate()` and `inflate()` loops on a `z_stream`, whose fields cross: `next_in` and `next_out` take `allocBuffer` handles and `avail_in` and `avail_out` count down as zlib reads and writes. `fread` and `fwrite` are not in `zlib.h`, so the log stays a JavaScript string: each step copies the next 64 KB slice into the input buffer and reads what zlib wrote out of the output buffer.':
        '在 `z_stream` 上运行相同的 `deflate()` 和 `inflate()` 循环，它的字段可以传递：`next_in` 和 `next_out` 接受 `allocBuffer` 句柄，`avail_in` 和 `avail_out` 会随着 zlib 的读写递减。`fread` 和 `fwrite` 不在 `zlib.h` 中，所以日志保持为 JavaScript 字符串：每一步都把下一个 64 KB 片段复制到输入缓冲区，并从输出缓冲区读出 zlib 写入的内容。',
    'Compress small messages with a preset dictionary': '用预设字典压缩短消息',
    'A short message has little to refer back to. Load earlier messages with deflateSetDictionary and inflateSetDictionary, and each new one compresses against them.':
        '短消息中可供回溯引用的内容很少。用 deflateSetDictionary 和 inflateSetDictionary 载入之前的消息，每条新消息都会参照它们进行压缩。',
    'The same calls as the C++ on a `z_stream`, which crosses with its fields: `next_in` and `next_out` take `allocBuffer` handles, kept while zlib uses them, and `avail_out` and `total_out` read back what zlib wrote. `deflateInit2` and `inflateInit2` are macros over `deflateInit2_` and `inflateInit2_`, and `Z_DEFLATED`, `Z_FINISH` and the other constants are macros too; imported by name, each binds, and over the worker a constant is read with `await` like any other value.':
        '在 `z_stream` 上进行与 C++ 版本相同的调用，它连同字段一起传递：`next_in` 和 `next_out` 接受 `allocBuffer` 句柄（在 zlib 使用期间要一直保留），`avail_out` 和 `total_out` 则读回 zlib 写入的内容。`deflateInit2` 和 `inflateInit2` 是基于 `deflateInit2_` 和 `inflateInit2_` 的宏，`Z_DEFLATED`、`Z_FINISH` 等常量也是宏；按名称导入时，每个都会被绑定，在 worker 模式下，常量和其他任何值一样要用 `await` 读取。',
    'Checksum data in pieces': '分段计算数据的校验和',
    'crc32 and adler32 continue a running value across pieces, and crc32_combine and adler32_combine join the checksums of pieces computed separately.':
        'crc32 和 adler32 可以在多个分段之间延续累计值，crc32_combine 和 adler32_combine 则可以合并分别计算出的各段校验和。',
    'The same four zlib functions. The C++ took strings; the C functions take a `const Bytef *` and a length, so each piece is copied into its own `allocBuffer` first. The length that `crc32_combine` and `adler32_combine` take is a 64-bit `z_off_t`, and a plain Number works for it.':
        '同样的四个 zlib 函数。C++ 版本接受的是字符串；而 C 函数接受 `const Bytef *` 和长度，所以每个分段都要先复制到各自的 `allocBuffer` 中。`crc32_combine` 和 `adler32_combine` 接受的长度是 64 位的 `z_off_t`，传入普通的 Number 即可。',
    'A gzip command-line tool': 'gzip 命令行工具',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one uses gzopen, gzwrite and gzread, the .gz file functions zlib ships, and streams in 64 KB steps.':
        'WASI 没有 JavaScript 绑定：程序就是一个链接了该库的 main()，构建成一个 .wasm，再用 wasmtime 运行。这个程序使用 zlib 自带的 .gz 文件函数 gzopen、gzwrite 和 gzread，以 64 KB 为一步进行流式处理。',
};
