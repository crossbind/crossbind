// The Expat library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (China),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Expat: 'Expat',
    'Turn XML into JavaScript objects': '把 XML 变成 JavaScript 对象',
    'The calls most Expat code makes: XML_ParserCreate, an element handler and a character data handler, then XML_Parse. A malformed document throws with the line and column where Expat stopped.':
        '大多数 Expat 代码都会用到的调用：XML_ParserCreate、一个元素处理器和一个字符数据处理器，然后是 XML_Parse。格式错误的文档会抛出异常，并给出 Expat 停止处的行号和列号。',
    "Handlers are JavaScript functions, which cannot be sent to a worker, so the module runs on the page's thread and each handler is freed with `releaseCallback` (64 can be registered at a time). Attributes arrive as a handle to walk with `readPointerAt`, and character data as a handle that `readBuffer` reads for exactly its `length` bytes; `XML_Parse` wants the UTF-8 byte count too, `xml.length` stops one byte short here and fails with `unclosed token`.":
        '处理器是 JavaScript 函数，无法发送给 worker，所以模块在页面线程上运行，每个处理器都要用 `releaseCallback` 释放（同一时间最多可以注册 64 个）。属性以句柄的形式传来，需要用 `readPointerAt` 遍历；字符数据也以句柄的形式传来，用 `readBuffer` 正好读取它的 `length` 个字节。`XML_Parse` 同样需要 UTF-8 字节数，而这里的 `xml.length` 会少一个字节，导致以 `unclosed token` 失败。',
    'Stream a file through Expat': '以流的方式用 Expat 处理文件',
    "For documents you should not hold in one string: XML_GetBuffer hands out Expat's own buffer, fread fills it and XML_ParseBuffer parses it, 64 KiB at a time.":
        '适用于不应一次性放进一个字符串的文档：XML_GetBuffer 交出 Expat 自己的缓冲区，fread 填充它，XML_ParseBuffer 解析它，每次 64 KiB。',
    "`fread` is gone: JavaScript cuts the document into 64 KiB pieces and copies each one into the buffer `XML_GetBuffer` hands out with `writeBytes`, which takes one character per byte, so this ASCII sitemap goes in as it is and other text would have to become a byte string first. The start-element handler is a JavaScript function, so the module runs on the page's thread and the handler is freed with `releaseCallback` along with the parser.":
        '这里没有 `fread`：JavaScript 把文档切成 64 KiB 的片段，再用 `writeBytes` 把每个片段复制到 `XML_GetBuffer` 交出的缓冲区中。它按每个字节一个字符的方式接收数据，所以这个 ASCII 站点地图可以原样写入，其他文本则需要先转换成字节串。开始元素处理器是 JavaScript 函数，所以模块在页面线程上运行，处理器会用 `releaseCallback` 释放，解析器也随之释放。',
    'Read namespaced XML whatever the prefixes': '无论前缀是什么，都能读取带命名空间的 XML',
    'XML_ParserCreateNS resolves every prefix to its namespace URI before your handlers see a name, and XML_SetStartNamespaceDeclHandler reports the declarations themselves.':
        '在你的处理器看到名称之前，XML_ParserCreateNS 就会把每个前缀解析为对应的命名空间 URI，XML_SetStartNamespaceDeclHandler 则会报告声明本身。',
    "The namespace separator is a C `char`, which takes a one-character string, so `'|'` goes in as in C. The handlers run on the page's thread as in the tree example, the default namespace's prefix arrives as `null`, and the text inside `hr` is read with `readBuffer` for the byte count Expat reports.":
        "命名空间分隔符是 C 的 `char`，接受单个字符的字符串，所以 `'|'` 可以像在 C 中一样传入。和树形示例一样，处理器在页面线程上运行；默认命名空间的前缀以 `null` 的形式传来，`hr` 中的文本则用 `readBuffer` 按 Expat 报告的字节数读取。",
    'Expand entities without a billion laughs': '展开实体，防范 billion laughs 攻击',
    'Expat expands the entities a document declares and stops the ones that blow up: XML_SetBillionLaughsAttackProtectionMaximumAmplification and …ActivationThreshold set how far.':
        'Expat 会展开文档声明的实体，并阻止那些急剧膨胀的实体：XML_SetBillionLaughsAttackProtectionMaximumAmplification 和 …ActivationThreshold 决定了允许膨胀到什么程度。',
    'The same two limit setters the C++ calls. `expat.h` declares them only when `XML_DTD` or `XML_GE` is set, and the port binds it after `expat_config.h`, which sets both; the threshold is an `unsigned long long` and takes a Number. Each piece of character data is a call into JavaScript that reads its `length` bytes with `readBuffer`, 867,703 of them before Expat stops the 9-level document, so this version runs about 10 times longer than the C++ one.':
        '与 C++ 版本调用的同样两个限制设置函数。`expat.h` 只在设置了 `XML_DTD` 或 `XML_GE` 时才声明它们，而这个 port 先包含会同时设置这两个宏的 `expat_config.h`，再绑定它；阈值是 `unsigned long long`，接受 Number。每一段字符数据都是一次对 JavaScript 的调用，用 `readBuffer` 读取它的 `length` 个字节；在 Expat 阻止这个 9 层文档之前，共有 867,703 次这样的调用，所以这个版本的运行时间大约是 C++ 版本的 10 倍。',
    'An XML summary command': 'XML 摘要命令',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams each file through Expat in 64 KiB reads and prints what is inside, or the first error with its line and column.':
        'WASI 没有 JavaScript 绑定：程序就是一个链接了该库的 main()，构建成一个 .wasm，再用 wasmtime 运行。这个程序以每次读取 64 KiB 的方式，用 Expat 流式处理每个文件，并输出其中的内容，或者输出第一个错误及其行号和列号。',
};
