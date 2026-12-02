// The iconv library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (China),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    iconv: 'iconv',
    'Convert between UTF-8 and a legacy encoding': '在 UTF-8 和旧式编码之间转换',
    'What most iconv code does: iconv_open, iconv in a loop and iconv_close, strict in both directions. A last call without input ends stateful encodings such as ISO-2022-JP, which is where the closing `ESC ( B` comes from.':
        '大多数 iconv 代码所做的事：iconv_open、循环调用 iconv，再调用 iconv_close，两个方向都采用严格模式。最后一次不带输入的调用会结束 ISO-2022-JP 这类有状态的编码，结尾的 `ESC ( B` 就是由此而来。',
    'The same `iconv_open`, `iconv` and `iconv_close` calls the C++ makes. JavaScript builds their `char **` and `size_t *` arguments itself: a pointer slot from `allocPointer` for each buffer, a 4-byte `allocBuffer` for each counter. `errno` is a macro for `(*__errno_location())`, which is not bound, so a failed call cannot say whether the output was full (`E2BIG`) or the input stopped (`EILSEQ`, `EINVAL`): the output buffer is sized so it never fills. A failed `iconv_open` returns `(iconv_t)-1` as an ordinary handle; its address shows only when it is written to a pointer slot and read back as a number.':
        '与 C++ 版本相同的 `iconv_open`、`iconv` 和 `iconv_close` 调用。JavaScript 自己构造它们的 `char **` 和 `size_t *` 参数：每个缓冲区对应一个来自 `allocPointer` 的指针槽位，每个计数器对应一个 4 字节的 `allocBuffer`。`errno` 是 `(*__errno_location())` 的宏，而后者没有被绑定，所以调用失败时无法得知是输出已满（`E2BIG`）还是输入中断（`EILSEQ`、`EINVAL`）：因此输出缓冲区的大小足以保证它永远不会被填满。失败的 `iconv_open` 会把 `(iconv_t)-1` 作为普通句柄返回；只有把它写入指针槽位，再作为数字读回来，才能看到它的地址。',
    'Transliterate or drop what the target cannot hold': '转写或丢弃目标编码无法容纳的字符',
    'Append `//TRANSLIT` to the target and iconv approximates a missing character; append `//IGNORE` and it drops it. The return value of `iconv` counts those characters. GNU libiconv transliterates the same way in every locale, so ASCII keeps accents as marks.':
        '在目标编码后加上 `//TRANSLIT`，iconv 会用近似字符替代缺失的字符；加上 `//IGNORE`，则会丢弃它。`iconv` 的返回值会统计这些字符的数量。GNU libiconv 在所有区域设置下的转写方式都相同，所以在 ASCII 中，重音会保留为单独的符号。',
    '`//TRANSLIT` and `//IGNORE` work unchanged, and the return value of `iconv` still counts the characters approximated or dropped. `readBytes` hands the result back one character per byte, which is already how ISO-8859-1 and ASCII read, so it prints without a decode step. The output buffer is sized up front instead of grown on `E2BIG`, because `errno` is not bound.':
        '`//TRANSLIT` 和 `//IGNORE` 照常工作，`iconv` 的返回值仍会统计被近似替代或丢弃的字符数。`readBytes` 以每个字节一个字符的方式返回结果，这恰好就是 ISO-8859-1 和 ASCII 的读法，所以无需解码就能打印。因为 `errno` 没有被绑定，输出缓冲区的大小要预先确定，而不是在遇到 `E2BIG` 时再扩大。',
    'Decode a stream that cuts characters in two': '解码把字符截成两半的流',
    'Bytes from fetch, a WebSocket or a serial port arrive in pieces of any size, so a multibyte character can straddle two pieces. `iconv` stops with `EINVAL` at such a cut and the unfinished bytes wait for the next piece; `E2BIG` only means the output buffer is full.':
        '来自 fetch、WebSocket 或串口的字节会以任意大小的片段到达，因此一个多字节字符可能横跨两个片段。`iconv` 遇到这种截断时会以 `EINVAL` 停下，未完成的字节会等待下一个片段；`E2BIG` 只表示输出缓冲区已满。',
    'The stream works the same way: `iconv` stops at a piece that ends inside a character, and the bytes it leaves wait for the next piece. What JavaScript cannot see is why it stopped, because `errno` is not bound: a cut (`EINVAL`) and an invalid byte (`EILSEQ`) both return `(size_t)-1` with bytes left, so an invalid byte would also wait and show up at the end as bytes left over, not as an error at its position.':
        '流的处理方式相同：当片段在某个字符中间结束时，`iconv` 会停下，剩下的字节会等待下一个片段。JavaScript 无法知道它停下的原因，因为 `errno` 没有被绑定：截断（`EINVAL`）和无效字节（`EILSEQ`）都会返回 `(size_t)-1` 并留下剩余字节，所以无效字节也会等待，最后以剩余字节的形式出现，而不是在它所在的位置报错。',
    'List the encodings and check a name': '列出编码并检查名称',
    '`iconvlist` walks every encoding with its aliases and `iconv_canonicalize` names the canonical one, but only `iconv_open` proves a name works. GNU libiconv writes UTF-8 with its hyphen, and this build includes CP437 with the other DOS and EBCDIC code pages.':
        '`iconvlist` 会遍历每种编码及其别名，`iconv_canonicalize` 会给出规范名称，但只有 `iconv_open` 才能证明某个名称可用。GNU libiconv 写 UTF-8 时带连字符，这个构建包含 CP437 以及其他 DOS 和 EBCDIC 代码页。',
    "`_libiconv_version` is a variable, so it arrives as a handle to its `int`, read with `readNumberAt`. `iconvlist`, a macro for `libiconvlist`, binds as that function. A JavaScript function can stand in for a C callback only on the page's thread, so this example runs with `useWorker: false`; the callback runs inside the call and reads the names without `await`. A failed `iconv_open` returns `(iconv_t)-1` as an ordinary handle, so the check uses `iconv_open_into`, which returns 0 or -1 and needs no close.":
        '`_libiconv_version` 是一个变量，所以它以指向其 `int` 的句柄形式传来，用 `readNumberAt` 读取。`iconvlist` 是 `libiconvlist` 的宏，会绑定为该函数。只有在页面线程上，JavaScript 函数才能充当 C 回调函数，所以这个示例使用 `useWorker: false` 运行；回调函数在调用内部运行，无需 `await` 就能读取名称。失败的 `iconv_open` 会把 `(iconv_t)-1` 作为普通句柄返回，所以检查时使用 `iconv_open_into`，它返回 0 或 -1，而且无需关闭。',
    'An iconv command-line tool': 'iconv 命令行工具',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one converts files the way the iconv command does, in 64 KB pieces, carrying a character cut between two pieces over to the next.':
        'WASI 没有 JavaScript 绑定：程序就是一个链接了该库的 main()，构建成一个 .wasm，再用 wasmtime 运行。这个程序像 iconv 命令一样转换文件，每次处理 64 KB 的片段，并把被截断在两个片段之间的字符带到下一个片段。',
};
