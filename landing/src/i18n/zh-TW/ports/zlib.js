// The zlib library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (Taiwan),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    zlib: 'zlib',
    'Compress and decompress a buffer': '壓縮和解壓縮緩衝區',
    'The two calls most zlib code makes: compress2 at a chosen level, and uncompress with the original size the caller kept.':
        '大多數 zlib 程式碼都會用到的兩個呼叫：以選定的等級呼叫 compress2，以及使用呼叫端保留的原始大小呼叫 uncompress。',
    'The same `compress2` and `uncompress` calls as the C++. JavaScript now allocates the buffers, copies bytes in and out as one character per byte, and passes each length as a `uLongf *`: a 4-byte handle that zlib reads as the room it has and overwrites with the size it used. `Z_OK` is a macro; imported by name, it binds as a number, read with `await` over the worker.':
        '與 C++ 相同的 `compress2` 和 `uncompress` 呼叫。現在由 JavaScript 配置緩衝區、以每個位元組一個字元的方式把位元組複製進出，並把每個長度以 `uLongf *` 傳入：這是一個 4 位元組的 handle，zlib 會把它讀成可用的空間，再用實際使用的大小覆寫它。`Z_OK` 是一個巨集；依名稱匯入時，它會綁定成數字，透過 worker 用 `await` 讀取。',
    'Write a .gz that remembers its file name': '寫出會記住檔名的 .gz',
    'deflateInit2 with windowBits 15 + 16 writes gzip instead of zlib, and deflateSetHeader fills the header fields that gunzip -N restores. inflateGetHeader reads them back.':
        'deflateInit2 搭配 windowBits 15 + 16 會寫出 gzip 而不是 zlib，deflateSetHeader 則會填入 gunzip -N 會還原的標頭欄位。inflateGetHeader 可以把它們讀回來。',
    'The same calls as the C++, macros and constants included: `z_stream` and `gz_header` cross with their fields, so JavaScript fills `name`, `time` and `os` for `deflateSetHeader`, and after `inflateGetHeader` reads `time`, `done` and the name zlib copied into the buffer `name` points at. A pointer field keeps only the address of the `allocBuffer` handle it is given, so the handles stay in variables while zlib works, and each buffer has one zero byte more to end a C string. One inflating stream reads the header with `Z_BLOCK` and then the data, where the C++ opens a second one.':
        '與 C++ 相同的呼叫，包括巨集和常數：`z_stream` 和 `gz_header` 會連同欄位一起傳遞，所以 JavaScript 會為 `deflateSetHeader` 填入 `name`、`time` 和 `os`，並在 `inflateGetHeader` 之後讀取 `time`、`done`，以及 zlib 複製到 `name` 所指緩衝區中的名稱。指標欄位只會保留傳給它的 `allocBuffer` handle 的位址，所以在 zlib 運作期間，這些 handle 要保留在變數中，而且每個緩衝區都多一個零位元組，用來結束 C 字串。一個 inflate 串流會先用 `Z_BLOCK` 讀取標頭，再讀取資料，而 C++ 版本則會開啟第二個串流。',
    'Stream a file through gzip': '用 gzip 串流處理檔案',
    'For data you should not hold in one buffer: the deflate() and inflate() loops of zpipe.c, the example that ships with zlib, work file to file in 64 KB steps.':
        '適用於不該一次放進一個緩衝區的資料：zpipe.c（zlib 附帶的範例）中的 deflate() 和 inflate() 迴圈，以 64 KB 為一步，從檔案到檔案進行處理。',
    'The same `deflate()` and `inflate()` loops on a `z_stream`, whose fields cross: `next_in` and `next_out` take `allocBuffer` handles and `avail_in` and `avail_out` count down as zlib reads and writes. `fread` and `fwrite` are not in `zlib.h`, so the log stays a JavaScript string: each step copies the next 64 KB slice into the input buffer and reads what zlib wrote out of the output buffer.':
        '在 `z_stream` 上執行同樣的 `deflate()` 和 `inflate()` 迴圈，它的欄位會一起傳遞：`next_in` 和 `next_out` 接受 `allocBuffer` 的 handle，`avail_in` 和 `avail_out` 則會隨著 zlib 讀寫而遞減。`fread` 和 `fwrite` 不在 `zlib.h` 中，所以日誌會保持為 JavaScript 字串：每一步都把接下來 64 KB 的片段複製到輸入緩衝區，再從輸出緩衝區讀出 zlib 寫入的內容。',
    'Compress small messages with a preset dictionary': '用預先設定的字典壓縮簡短訊息',
    'A short message has little to refer back to. Load earlier messages with deflateSetDictionary and inflateSetDictionary, and each new one compresses against them.':
        '簡短的訊息沒有多少內容可以回頭參照。用 deflateSetDictionary 和 inflateSetDictionary 載入先前的訊息，每則新訊息就會參照它們進行壓縮。',
    'The same calls as the C++ on a `z_stream`, which crosses with its fields: `next_in` and `next_out` take `allocBuffer` handles, kept while zlib uses them, and `avail_out` and `total_out` read back what zlib wrote. `deflateInit2` and `inflateInit2` are macros over `deflateInit2_` and `inflateInit2_`, and `Z_DEFLATED`, `Z_FINISH` and the other constants are macros too; imported by name, each binds, and over the worker a constant is read with `await` like any other value.':
        '在 `z_stream` 上進行與 C++ 相同的呼叫，它會連同欄位一起傳遞：`next_in` 和 `next_out` 接受 `allocBuffer` 的 handle（在 zlib 使用期間要一直保留），`avail_out` 和 `total_out` 則可讀回 zlib 寫入的量。`deflateInit2` 和 `inflateInit2` 是包住 `deflateInit2_` 和 `inflateInit2_` 的巨集，`Z_DEFLATED`、`Z_FINISH` 和其他常數也都是巨集；依名稱匯入時，每一個都會綁定，而透過 worker 時，常數和其他任何值一樣要用 `await` 讀取。',
    'Checksum data in pieces': '分段計算資料的檢查碼',
    'crc32 and adler32 continue a running value across pieces, and crc32_combine and adler32_combine join the checksums of pieces computed separately.':
        'crc32 和 adler32 可以跨片段延續累計值，crc32_combine 和 adler32_combine 則可以合併分別計算的片段檢查碼。',
    'The same four zlib functions. The C++ took strings; the C functions take a `const Bytef *` and a length, so each piece is copied into its own `allocBuffer` first. The length that `crc32_combine` and `adler32_combine` take is a 64-bit `z_off_t`, and a plain Number works for it.':
        '同樣的四個 zlib 函式。C++ 接受的是字串；C 函式接受的是 `const Bytef *` 和長度，所以每個片段都要先複製到它自己的 `allocBuffer` 中。`crc32_combine` 和 `adler32_combine` 接受的長度是 64 位元的 `z_off_t`，用一般的 Number 就可以。',
    'A gzip command-line tool': 'gzip 命令列工具',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one uses gzopen, gzwrite and gzread, the .gz file functions zlib ships, and streams in 64 KB steps.':
        'WASI 沒有 JavaScript 綁定：程式就是一個連結了該函式庫的 main()，建置成一個 .wasm，再用 wasmtime 執行。這個程式使用 zlib 附帶的 .gz 檔案函式 gzopen、gzwrite 和 gzread，以 64 KB 為一步進行串流處理。',
};
