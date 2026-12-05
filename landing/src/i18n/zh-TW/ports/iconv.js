// The iconv library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (Taiwan),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    iconv: 'iconv',
    'Convert between UTF-8 and a legacy encoding': '在 UTF-8 和舊式編碼之間轉換',
    'What most iconv code does: iconv_open, iconv in a loop and iconv_close, strict in both directions. A last call without input ends stateful encodings such as ISO-2022-JP, which is where the closing `ESC ( B` comes from.':
        '大多數 iconv 程式碼所做的事：iconv_open、在迴圈中呼叫 iconv，再呼叫 iconv_close，兩個方向都採用嚴格模式。最後一次不帶輸入的呼叫，會結束 ISO-2022-JP 這類有狀態的編碼，結尾的 `ESC ( B` 就是這樣來的。',
    'The same `iconv_open`, `iconv` and `iconv_close` calls the C++ makes. JavaScript builds their `char **` and `size_t *` arguments itself: a pointer slot from `allocPointer` for each buffer, a 4-byte `allocBuffer` for each counter. `errno` is a macro for `(*__errno_location())`, which is not bound, so a failed call cannot say whether the output was full (`E2BIG`) or the input stopped (`EILSEQ`, `EINVAL`): the output buffer is sized so it never fills. A failed `iconv_open` returns `(iconv_t)-1` as an ordinary handle; its address shows only when it is written to a pointer slot and read back as a number.':
        '與 C++ 版本相同的 `iconv_open`、`iconv` 和 `iconv_close` 呼叫。JavaScript 要自己建構它們的 `char **` 和 `size_t *` 引數：每個緩衝區對應一個來自 `allocPointer` 的指標槽位，每個計數器對應一個 4 位元組的 `allocBuffer`。`errno` 是 `(*__errno_location())` 的巨集，而後者沒有被綁定，所以呼叫失敗時無法得知是輸出已滿（`E2BIG`）還是輸入中斷（`EILSEQ`、`EINVAL`）：因此輸出緩衝區的大小要足以讓它永遠不會被填滿。失敗的 `iconv_open` 會把 `(iconv_t)-1` 當成一般的 handle 回傳；只有把它寫入指標槽位，再當成數字讀回來，才看得到它的位址。',
    'Transliterate or drop what the target cannot hold': '轉寫或捨棄目標編碼容納不了的字元',
    'Append `//TRANSLIT` to the target and iconv approximates a missing character; append `//IGNORE` and it drops it. The return value of `iconv` counts those characters. GNU libiconv transliterates the same way in every locale, so ASCII keeps accents as marks.':
        '在目標編碼後面加上 `//TRANSLIT`，iconv 就會用近似字元取代缺少的字元；加上 `//IGNORE`，則會捨棄它。`iconv` 的回傳值會計算這些字元的數量。GNU libiconv 在所有地區設定下的轉寫方式都相同，所以在 ASCII 中，重音會保留成獨立的符號。',
    '`//TRANSLIT` and `//IGNORE` work unchanged, and the return value of `iconv` still counts the characters approximated or dropped. `readBytes` hands the result back one character per byte, which is already how ISO-8859-1 and ASCII read, so it prints without a decode step. The output buffer is sized up front instead of grown on `E2BIG`, because `errno` is not bound.':
        '`//TRANSLIT` 和 `//IGNORE` 照常運作，`iconv` 的回傳值仍會計算被近似取代或捨棄的字元數。`readBytes` 以每個位元組一個字元的方式回傳結果，這剛好就是 ISO-8859-1 和 ASCII 的讀法，所以不需要解碼就能印出。因為 `errno` 沒有被綁定，輸出緩衝區的大小要預先決定，而不是在遇到 `E2BIG` 時再擴大。',
    'Decode a stream that cuts characters in two': '解碼會把字元切成兩半的串流',
    'Bytes from fetch, a WebSocket or a serial port arrive in pieces of any size, so a multibyte character can straddle two pieces. `iconv` stops with `EINVAL` at such a cut and the unfinished bytes wait for the next piece; `E2BIG` only means the output buffer is full.':
        '來自 fetch、WebSocket 或序列埠的位元組，會以任意大小的片段抵達，所以一個多位元組字元可能橫跨兩個片段。`iconv` 遇到這種切斷時會以 `EINVAL` 停下，未完成的位元組會等待下一個片段；`E2BIG` 只表示輸出緩衝區已滿。',
    'The stream works the same way: `iconv` stops at a piece that ends inside a character, and the bytes it leaves wait for the next piece. What JavaScript cannot see is why it stopped, because `errno` is not bound: a cut (`EINVAL`) and an invalid byte (`EILSEQ`) both return `(size_t)-1` with bytes left, so an invalid byte would also wait and show up at the end as bytes left over, not as an error at its position.':
        '串流的處理方式相同：當片段在某個字元的中間結束時，`iconv` 會停下，留下的位元組會等待下一個片段。JavaScript 無法知道它停下的原因，因為 `errno` 沒有被綁定：切斷（`EINVAL`）和無效位元組（`EILSEQ`）都會回傳 `(size_t)-1` 並留下剩餘的位元組，所以無效位元組也會等待，最後以剩餘位元組的形式出現，而不是在它所在的位置報錯。',
    'List the encodings and check a name': '列出編碼並檢查名稱',
    '`iconvlist` walks every encoding with its aliases and `iconv_canonicalize` names the canonical one, but only `iconv_open` proves a name works. GNU libiconv writes UTF-8 with its hyphen, and this build includes CP437 with the other DOS and EBCDIC code pages.':
        '`iconvlist` 會逐一走訪每種編碼及其別名，`iconv_canonicalize` 會給出標準名稱，但只有 `iconv_open` 才能證明某個名稱可用。GNU libiconv 寫 UTF-8 時會帶連字號，這個建置包含 CP437 以及其他 DOS 和 EBCDIC 字碼頁。',
    "`_libiconv_version` is a variable, so it arrives as a handle to its `int`, read with `readNumberAt`. `iconvlist`, a macro for `libiconvlist`, binds as that function. A JavaScript function can stand in for a C callback only on the page's thread, so this example runs with `useWorker: false`; the callback runs inside the call and reads the names without `await`. A failed `iconv_open` returns `(iconv_t)-1` as an ordinary handle, so the check uses `iconv_open_into`, which returns 0 or -1 and needs no close.":
        '`_libiconv_version` 是一個變數，所以它會以指向其 `int` 的 handle 形式傳來，用 `readNumberAt` 讀取。`iconvlist` 是 `libiconvlist` 的巨集，會綁定成該函式。只有在頁面執行緒上，JavaScript 函式才能代替 C 回呼函式，所以這個範例以 `useWorker: false` 執行；回呼函式會在呼叫內部執行，不需要 `await` 就能讀取名稱。失敗的 `iconv_open` 會把 `(iconv_t)-1` 當成一般的 handle 回傳，所以檢查時使用 `iconv_open_into`，它會回傳 0 或 -1，而且不需要關閉。',
    'An iconv command-line tool': 'iconv 命令列工具',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one converts files the way the iconv command does, in 64 KB pieces, carrying a character cut between two pieces over to the next.':
        'WASI 沒有 JavaScript 綁定：程式就是一個連結了該函式庫的 main()，建置成一個 .wasm，再用 wasmtime 執行。這個程式像 iconv 指令一樣轉換檔案，每次處理 64 KB 的片段，並把被切在兩個片段之間的字元帶到下一個片段。',
};
