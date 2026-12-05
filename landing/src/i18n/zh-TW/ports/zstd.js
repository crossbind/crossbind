// The Zstandard library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (Taiwan),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Zstandard: 'Zstandard',
    'Compress and decompress a buffer': '壓縮和解壓縮緩衝區',
    'The two calls most zstd code makes: ZSTD_compress, and ZSTD_decompress with the original size read back from the frame.':
        '大多數 zstd 程式碼都會用到的兩個呼叫：ZSTD_compress，以及使用從訊框中讀回的原始大小呼叫 ZSTD_decompress。',
    'The same two calls on `zstd.h` as zstd ships it. What the C++ did for you is now yours: size and allocate each buffer (`allocBuffer` memory is released with its handle), copy bytes in and out as one character per byte, and check every return with `ZSTD_isError`. `ZSTD_getFrameContentSize` returns an `unsigned long long`, so it arrives as a BigInt.':
        '直接在 zstd 原樣提供的 `zstd.h` 上進行同樣的兩個呼叫。原本由 C++ 替你做的事，現在要由你自己來做：決定每個緩衝區的大小並配置它（`allocBuffer` 配置的記憶體會隨 handle 一起釋放）、以每個位元組一個字元的方式把位元組複製進出，並用 `ZSTD_isError` 檢查每個回傳值。`ZSTD_getFrameContentSize` 回傳 `unsigned long long`，所以會以 BigInt 的形式傳過來。',
    'Stream a file through zstd': '用 zstd 串流處理檔案',
    'For data you should not hold in one buffer: ZSTD_compressStream2 and ZSTD_decompressStream work file to file in 128 KB steps.':
        '適用於不該一次放進一個緩衝區的資料：ZSTD_compressStream2 和 ZSTD_decompressStream 以 128 KB 為一步，從檔案到檔案進行處理。',
    'The same two loops on `ZSTD_compressStream2` and `ZSTD_decompressStream`. `ZSTD_inBuffer` and `ZSTD_outBuffer` cross with their fields: `src` and `dst` take `allocBuffer` handles, kept while zstd uses them, and zstd moves `pos` as it reads and writes. `fread` and `fwrite` are not in `zstd.h`, so the log stays a JavaScript string: each step copies the next 128 KB slice into the input buffer and reads `pos` bytes back out of the output buffer.':
        '在 `ZSTD_compressStream2` 和 `ZSTD_decompressStream` 上執行同樣的兩個迴圈。`ZSTD_inBuffer` 和 `ZSTD_outBuffer` 會連同欄位一起傳遞：`src` 和 `dst` 接受 `allocBuffer` 的 handle（在 zstd 使用期間要一直保留），zstd 則會在讀寫時移動 `pos`。`fread` 和 `fwrite` 不在 `zstd.h` 中，所以日誌會保持為 JavaScript 字串：每一步都把接下來 128 KB 的片段複製到輸入緩衝區，再從輸出緩衝區讀回 `pos` 個位元組。',
    'Choose a level, a checksum and a window': '選擇壓縮等級、檢查碼和視窗',
    'A context set up with ZSTD_CCtx_setParameter decides what every frame it writes looks like; ZSTD_getFrameHeader reads the choices back.':
        '用 ZSTD_CCtx_setParameter 設定的 context，決定了它寫出的每個訊框的樣子；ZSTD_getFrameHeader 可以把這些選擇讀回來。',
    'Setting parameters and compressing work the same way; enum values cross one member at a time (`await ZSTD_cParameter.ZSTD_c_windowLog`). Reading the choices back does not: `ZSTD_getFrameHeader` is behind `ZSTD_STATIC_LINKING_ONLY`, so JavaScript gets the content size but not the window or the checksum flag.':
        '設定參數和壓縮的方式相同；列舉值一次傳遞一個成員（`await ZSTD_cParameter.ZSTD_c_windowLog`）。讀回這些選擇則不同：`ZSTD_getFrameHeader` 位於 `ZSTD_STATIC_LINKING_ONLY` 之後，所以 JavaScript 拿得到內容大小，卻拿不到視窗大小和檢查碼旗標。',
    'Compress small messages with a dictionary': '用字典壓縮簡短訊息',
    'Train once with ZDICT_trainFromBuffer, digest it once with ZSTD_createCDict and ZSTD_createDDict, then compress every message against it.':
        '用 ZDICT_trainFromBuffer 訓練一次，再用 ZSTD_createCDict 和 ZSTD_createDDict 預先處理一次，然後每則訊息都參照它進行壓縮。',
    '`ZDICT_trainFromBuffer` takes the sample sizes as a `size_t` array, written here as little-endian 32-bit numbers because `size_t` is 4 bytes in wasm32 (8 on a 64-bit phone). Contexts and dictionaries are freed by hand.':
        '`ZDICT_trainFromBuffer` 以 `size_t` 陣列的形式接受樣本大小，這裡寫成小端序的 32 位元數字，因為 `size_t` 在 wasm32 中是 4 個位元組（在 64 位元手機上是 8 個）。context 和字典需要手動釋放。',
    'A zstd command-line tool': 'zstd 命令列工具',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams files through zstd in 128 KB steps.':
        'WASI 沒有 JavaScript 綁定：程式就是一個連結了該函式庫的 main()，建置成一個 .wasm，再用 wasmtime 執行。這個程式以 128 KB 為一步，用 zstd 串流處理檔案。',
};
