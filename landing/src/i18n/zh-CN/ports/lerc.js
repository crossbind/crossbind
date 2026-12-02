// The LERC library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (China),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    LERC: 'LERC',
    'Compress heights to within 1 cm': '把高程压缩到 1 cm 以内的误差',
    "LERC's main job: `lerc_encode` stores a float raster so that no value moves by more than the error you allow, and `lerc_decode` reads it back. The example checks the bound on every one of the 65,536 heights.":
        'LERC 的主要工作：`lerc_encode` 存储浮点栅格，使任何值的变化都不超过你允许的误差，`lerc_decode` 再把它读回来。这个示例会在全部 65,536 个高程值上检查这个误差上限。',
    'The same `lerc_computeCompressedSize`, `lerc_encode` and `lerc_decode` calls the C++ codec makes. JavaScript now allocates every buffer, copies the float32 bytes in and out as one character per byte, reads the `unsigned int` blob size back with `readNumberAt` and works out the error bound, one float32 step under 1 cm, itself. The version macros `LERC_VERSION_MAJOR`, `LERC_VERSION_MINOR` and `LERC_VERSION_PATCH` are imported as numbers.':
        '与 C++ 编解码器相同的 `lerc_computeCompressedSize`、`lerc_encode` 和 `lerc_decode` 调用。现在由 JavaScript 分配每个缓冲区，按每个字节一个字符的方式复制 float32 字节进出，用 `readNumberAt` 读回 `unsigned int` 类型的 blob 大小，并自行算出误差上限（比 1 cm 小一个 float32 步长）。版本宏 `LERC_VERSION_MAJOR`、`LERC_VERSION_MINOR` 和 `LERC_VERSION_PATCH` 以数字的形式导入。',
    "Read a blob's header without decoding it": '不解码就读取 blob 的头',
    '`lerc_getBlobInfo` answers from the header alone: size, data type, bands, valid pixels, the value range and the largest error the encoder allowed. A tile viewer uses it to size its buffers, or to skip an empty tile, before decoding. The blob comes from the codec in the first example, which asks for one float32 step less than 10 cm.':
        '`lerc_getBlobInfo` 只根据头信息就能给出答案：大小、数据类型、波段、有效像素、值的范围，以及编码器允许的最大误差。瓦片查看器会在解码之前用它来确定缓冲区大小，或者跳过空瓦片。这个 blob 来自第一个示例中的编解码器，它要求的误差比 10 cm 小一个 float32 步长。',
    'What the C++ wrapper packed into JSON, JavaScript reads straight from the two arrays `lerc_getBlobInfo` fills: an `unsigned int[11]` and a `double[3]` it allocates itself and reads one number at a time with `readNumberAt`, in the order of `InfoArrOrder` and `DataRangeArrOrder` in `Lerc_types.h`. Both lines print as in the C++ version.':
        'C++ 包装代码打包成 JSON 的内容，JavaScript 直接从 `lerc_getBlobInfo` 填充的两个数组中读取：一个 `unsigned int[11]` 和一个 `double[3]`，由 JavaScript 自己分配，并按照 `Lerc_types.h` 中 `InfoArrOrder` 和 `DataRangeArrOrder` 的顺序，用 `readNumberAt` 一次读取一个数字。两行输出都与 C++ 版本相同。',
    'Keep integer data exact': '保持整数数据精确',
    'Class maps and sensor counts must not change at all. With a `maxZError` of 0, LERC stores integers exactly (it raises 0 to 0.5, which rounds back to the same whole number) and float32 bit for bit. Here, a 12-bit sensor band in 16-bit pixels.':
        '分类图和传感器计数值一点都不能变。`maxZError` 为 0 时，LERC 会精确存储整数（它会把 0 提高到 0.5，四舍五入后仍是同一个整数），并逐位精确地存储 float32。这里是一个存放在 16 位像素中的 12 位传感器波段。',
    'A `maxZErr` of 0 through the same three calls, with data type 3 (`dt_ushort`), and the 16-bit values cross as their bytes. The C++ decoder read the type and the size from the blob header so it could decode any blob; this one already knows them and passes them straight to `lerc_decode`.':
        '通过同样的三个调用传入为 0 的 `maxZErr`，数据类型为 3（`dt_ushort`），16 位的值以其字节的形式传递。C++ 解码器从 blob 头中读取类型和大小，以便解码任意 blob；这个版本已经知道它们，就直接传给 `lerc_decode`。',
    'Leave out pixels that have no data': '排除没有数据的像素',
    'Rasters mark gaps with a NoData value such as -9999. Stored as a height, it stretches the value range of every block it lands in. Passed as the validity mask (`pValidBytes` in `lerc_encode` and `lerc_decode`), it costs at most a bit per pixel, and decoding hands the mask back.':
        '栅格用 -9999 这样的 NoData 值标记空缺。如果把它当作高程存储，它会拉大所在每个块的值范围。如果把它作为有效性掩码传入（`lerc_encode` 和 `lerc_decode` 中的 `pValidBytes`），每个像素最多只占一位，解码时还会把掩码交还给你。',
    'JavaScript builds the validity mask itself, a byte per pixel written with `writeBytes`, and `lerc_decode` fills a second one on the way back. Missing pixels decode as 0, so putting -9999 back is a JavaScript loop, and the error bound, one float32 step under 1 cm at the largest value each encode stores, is worked out in JavaScript too.':
        'JavaScript 自己构造有效性掩码，每个像素一个字节，用 `writeBytes` 写入；`lerc_decode` 在解码时会填充第二个掩码。缺失的像素会解码为 0，所以要用一个 JavaScript 循环把 -9999 放回去；误差上限（在每次编码存储的最大值处比 1 cm 小一个 float32 步长）也在 JavaScript 中计算。',
    'A LERC command-line tool': 'LERC 命令行工具',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one compresses a float32 height grid within an error bound, reads the header back, then decodes and measures the largest difference.':
        'WASI 没有 JavaScript 绑定：程序就是一个链接了该库的 main()，构建成一个 .wasm，再用 wasmtime 运行。这个程序在误差上限内压缩一个 float32 高程网格，读回头信息，然后解码并测量最大差值。',
};
