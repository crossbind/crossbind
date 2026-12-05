// The LERC library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (Taiwan),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    LERC: 'LERC',
    'Compress heights to within 1 cm': '把高度壓縮到誤差 1 公分以內',
    "LERC's main job: `lerc_encode` stores a float raster so that no value moves by more than the error you allow, and `lerc_decode` reads it back. The example checks the bound on every one of the 65,536 heights.":
        'LERC 的主要工作：`lerc_encode` 儲存浮點網格時，保證每個值的偏移都不超過你容許的誤差，`lerc_decode` 再把它讀回來。這個範例會檢查全部 65,536 個高度是否都在範圍內。',
    'The same `lerc_computeCompressedSize`, `lerc_encode` and `lerc_decode` calls the C++ codec makes. JavaScript now allocates every buffer, copies the float32 bytes in and out as one character per byte, reads the `unsigned int` blob size back with `readNumberAt` and works out the error bound, one float32 step under 1 cm, itself. The version macros `LERC_VERSION_MAJOR`, `LERC_VERSION_MINOR` and `LERC_VERSION_PATCH` are imported as numbers.':
        '與 C++ 編解碼器相同的 `lerc_computeCompressedSize`、`lerc_encode` 和 `lerc_decode` 呼叫。現在由 JavaScript 配置每個緩衝區、以每個位元組一個字元的方式把 float32 位元組複製進出、用 `readNumberAt` 讀回 `unsigned int` 型別的 blob 大小，並自行算出誤差上限（比 1 公分小一個 float32 步長）。版本巨集 `LERC_VERSION_MAJOR`、`LERC_VERSION_MINOR` 和 `LERC_VERSION_PATCH` 會以數字的形式匯入。',
    "Read a blob's header without decoding it": '不解碼就讀取 blob 的標頭',
    '`lerc_getBlobInfo` answers from the header alone: size, data type, bands, valid pixels, the value range and the largest error the encoder allowed. A tile viewer uses it to size its buffers, or to skip an empty tile, before decoding. The blob comes from the codec in the first example, which asks for one float32 step less than 10 cm.':
        '`lerc_getBlobInfo` 只從標頭就能回答：大小、資料型別、波段、有效像素、值的範圍，以及編碼器容許的最大誤差。圖磚檢視器會在解碼之前用它來決定緩衝區的大小，或略過空的圖磚。這個 blob 來自第一個範例的編解碼器，它要求的誤差比 10 公分小一個 float32 步長。',
    'What the C++ wrapper packed into JSON, JavaScript reads straight from the two arrays `lerc_getBlobInfo` fills: an `unsigned int[11]` and a `double[3]` it allocates itself and reads one number at a time with `readNumberAt`, in the order of `InfoArrOrder` and `DataRangeArrOrder` in `Lerc_types.h`. Both lines print as in the C++ version.':
        'C++ 包裝函式原本打包成 JSON 的內容，JavaScript 直接從 `lerc_getBlobInfo` 填入的兩個陣列讀取：一個 `unsigned int[11]` 和一個 `double[3]`，由 JavaScript 自行配置，並依照 `Lerc_types.h` 中 `InfoArrOrder` 和 `DataRangeArrOrder` 的順序，用 `readNumberAt` 一次讀取一個數字。兩行輸出都和 C++ 版本相同。',
    'Keep integer data exact': '讓整數資料保持精確',
    'Class maps and sensor counts must not change at all. With a `maxZError` of 0, LERC stores integers exactly (it raises 0 to 0.5, which rounds back to the same whole number) and float32 bit for bit. Here, a 12-bit sensor band in 16-bit pixels.':
        '分類圖和感測器計數完全不能改變。`maxZError` 為 0 時，LERC 會精確儲存整數（它會把 0 提高到 0.5，四捨五入後仍是同一個整數），float32 則逐位元保持不變。這裡示範的是存放在 16 位元像素中的 12 位元感測器波段。',
    'A `maxZErr` of 0 through the same three calls, with data type 3 (`dt_ushort`), and the 16-bit values cross as their bytes. The C++ decoder read the type and the size from the blob header so it could decode any blob; this one already knows them and passes them straight to `lerc_decode`.':
        '透過同樣的三個呼叫，以 0 作為 `maxZErr`，資料型別為 3（`dt_ushort`），16 位元的值會以位元組的形式傳遞。C++ 解碼器會從 blob 標頭讀取型別和大小，所以能解碼任何 blob；這個版本已經知道它們，會直接傳給 `lerc_decode`。',
    'Leave out pixels that have no data': '略過沒有資料的像素',
    'Rasters mark gaps with a NoData value such as -9999. Stored as a height, it stretches the value range of every block it lands in. Passed as the validity mask (`pValidBytes` in `lerc_encode` and `lerc_decode`), it costs at most a bit per pixel, and decoding hands the mask back.':
        '網格會用 -9999 之類的 NoData 值標記空缺。如果把它當成高度儲存，它會撐大所在每個區塊的值範圍。如果把它當成有效性遮罩傳入（`lerc_encode` 和 `lerc_decode` 的 `pValidBytes`），每個像素最多只佔一個位元，解碼時也會回傳遮罩。',
    'JavaScript builds the validity mask itself, a byte per pixel written with `writeBytes`, and `lerc_decode` fills a second one on the way back. Missing pixels decode as 0, so putting -9999 back is a JavaScript loop, and the error bound, one float32 step under 1 cm at the largest value each encode stores, is worked out in JavaScript too.':
        'JavaScript 自行建構有效性遮罩，每個像素一個位元組，用 `writeBytes` 寫入；`lerc_decode` 則會在回傳時填入第二個遮罩。缺少的像素會解碼成 0，所以把 -9999 放回去是 JavaScript 的一個迴圈；誤差上限（在每次編碼儲存的最大值處比 1 公分小一個 float32 步長）也是在 JavaScript 中算出來的。',
    'A LERC command-line tool': 'LERC 命令列工具',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one compresses a float32 height grid within an error bound, reads the header back, then decodes and measures the largest difference.':
        'WASI 沒有 JavaScript 綁定：程式就是一個連結了該函式庫的 main()，建置成一個 .wasm，再用 wasmtime 執行。這個程式會在誤差上限內壓縮 float32 高度網格、讀回標頭，然後解碼並測量最大差異。',
};
