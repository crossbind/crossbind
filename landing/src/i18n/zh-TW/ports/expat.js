// The Expat library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (Taiwan),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Expat: 'Expat',
    'Turn XML into JavaScript objects': '把 XML 轉換成 JavaScript 物件',
    'The calls most Expat code makes: XML_ParserCreate, an element handler and a character data handler, then XML_Parse. A malformed document throws with the line and column where Expat stopped.':
        '大多數 Expat 程式碼都會用到的呼叫：XML_ParserCreate、一個元素處理器和一個字元資料處理器，然後是 XML_Parse。格式不正確的文件會拋出錯誤，並附上 Expat 停止處的行號和欄號。',
    "Handlers are JavaScript functions, which cannot be sent to a worker, so the module runs on the page's thread and each handler is freed with `releaseCallback` (64 can be registered at a time). Attributes arrive as a handle to walk with `readPointerAt`, and character data as a handle that `readBuffer` reads for exactly its `length` bytes; `XML_Parse` wants the UTF-8 byte count too, `xml.length` stops one byte short here and fails with `unclosed token`.":
        '處理器是 JavaScript 函式，無法傳送給 worker，所以模組會在頁面執行緒上執行，每個處理器都要用 `releaseCallback` 釋放（同一時間最多可以註冊 64 個）。屬性會以 handle 的形式傳來，要用 `readPointerAt` 逐一走訪；字元資料也會以 handle 的形式傳來，用 `readBuffer` 剛好讀取它的 `length` 個位元組。`XML_Parse` 也需要 UTF-8 的位元組數，這裡的 `xml.length` 會少一個位元組，導致以 `unclosed token` 失敗。',
    'Stream a file through Expat': '用 Expat 串流處理檔案',
    "For documents you should not hold in one string: XML_GetBuffer hands out Expat's own buffer, fread fills it and XML_ParseBuffer parses it, 64 KiB at a time.":
        '適用於不該一次放進一個字串的文件：XML_GetBuffer 交出 Expat 自己的緩衝區，fread 填入它，XML_ParseBuffer 解析它，每次 64 KiB。',
    "`fread` is gone: JavaScript cuts the document into 64 KiB pieces and copies each one into the buffer `XML_GetBuffer` hands out with `writeBytes`, which takes one character per byte, so this ASCII sitemap goes in as it is and other text would have to become a byte string first. The start-element handler is a JavaScript function, so the module runs on the page's thread and the handler is freed with `releaseCallback` along with the parser.":
        '這裡沒有 `fread`：JavaScript 把文件切成 64 KiB 的片段，再用 `writeBytes` 把每個片段複製到 `XML_GetBuffer` 交出的緩衝區中。它以每個位元組一個字元的方式接收資料，所以這份 ASCII 網站地圖可以原樣寫入，其他文字則要先轉換成位元組字串。開始元素處理器是 JavaScript 函式，所以模組會在頁面執行緒上執行，處理器會在解析器釋放時一併用 `releaseCallback` 釋放。',
    'Read namespaced XML whatever the prefixes': '無論前綴是什麼，都能讀取帶有命名空間的 XML',
    'XML_ParserCreateNS resolves every prefix to its namespace URI before your handlers see a name, and XML_SetStartNamespaceDeclHandler reports the declarations themselves.':
        '在你的處理器看到名稱之前，XML_ParserCreateNS 就會把每個前綴解析成對應的命名空間 URI，XML_SetStartNamespaceDeclHandler 則會回報宣告本身。',
    "The namespace separator is a C `char`, which takes a one-character string, so `'|'` goes in as in C. The handlers run on the page's thread as in the tree example, the default namespace's prefix arrives as `null`, and the text inside `hr` is read with `readBuffer` for the byte count Expat reports.":
        "命名空間分隔符號是 C 的 `char`，接受單一字元的字串，所以 `'|'` 可以像在 C 中一樣傳入。和樹狀範例一樣，處理器會在頁面執行緒上執行；預設命名空間的前綴會以 `null` 傳來，`hr` 中的文字則用 `readBuffer` 依 Expat 回報的位元組數讀取。",
    'Expand entities without a billion laughs': '展開實體，同時防範 billion laughs 攻擊',
    'Expat expands the entities a document declares and stops the ones that blow up: XML_SetBillionLaughsAttackProtectionMaximumAmplification and …ActivationThreshold set how far.':
        'Expat 會展開文件宣告的實體，並擋下那些急劇膨脹的實體：XML_SetBillionLaughsAttackProtectionMaximumAmplification 和 …ActivationThreshold 決定了容許的程度。',
    'The same two limit setters the C++ calls. `expat.h` declares them only when `XML_DTD` or `XML_GE` is set, and the port binds it after `expat_config.h`, which sets both; the threshold is an `unsigned long long` and takes a Number. Each piece of character data is a call into JavaScript that reads its `length` bytes with `readBuffer`, 867,703 of them before Expat stops the 9-level document, so this version runs about 10 times longer than the C++ one.':
        '與 C++ 版本呼叫的同樣兩個限制設定函式。`expat.h` 只在設定了 `XML_DTD` 或 `XML_GE` 時才會宣告它們，而這個 port 是在會同時設定這兩者的 `expat_config.h` 之後綁定它；門檻值是 `unsigned long long`，接受 Number。每一段字元資料都是一次對 JavaScript 的呼叫，用 `readBuffer` 讀取它的 `length` 個位元組；在 Expat 擋下這份 9 層的文件之前，共有 867,703 次這樣的呼叫，所以這個版本的執行時間大約是 C++ 版本的 10 倍。',
    'An XML summary command': 'XML 摘要指令',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams each file through Expat in 64 KiB reads and prints what is inside, or the first error with its line and column.':
        'WASI 沒有 JavaScript 綁定：程式就是一個連結了該函式庫的 main()，建置成一個 .wasm，再用 wasmtime 執行。這個程式每次讀取 64 KiB，用 Expat 串流處理每個檔案，並印出其中的內容，或印出第一個錯誤及其行號和欄號。',
};
