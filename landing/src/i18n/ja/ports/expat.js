// The Expat library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Japanese,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Expat: 'Expat',
    'Turn XML into JavaScript objects': 'XML を JavaScript のオブジェクトに変換する',
    'The calls most Expat code makes: XML_ParserCreate, an element handler and a character data handler, then XML_Parse. A malformed document throws with the line and column where Expat stopped.':
        'Expat を使うコードの多くが行う呼び出し：XML_ParserCreate、要素ハンドラーと文字データハンドラー、そして XML_Parse。不正な文書では、Expat が止まった行と列を含む例外が投げられます。',
    "Handlers are JavaScript functions, which cannot be sent to a worker, so the module runs on the page's thread and each handler is freed with `releaseCallback` (64 can be registered at a time). Attributes arrive as a handle to walk with `readPointerAt`, and character data as a handle that `readBuffer` reads for exactly its `length` bytes; `XML_Parse` wants the UTF-8 byte count too, `xml.length` stops one byte short here and fails with `unclosed token`.":
        'ハンドラーは JavaScript の関数で、ワーカーには送れないため、モジュールはページスレッドで動き、各ハンドラーは `releaseCallback` で解放します（同時に登録できるのは 64 個です）。属性は `readPointerAt` でたどるハンドルとして届き、文字データは `readBuffer` がちょうど `length` バイト分を読むハンドルとして届きます。`XML_Parse` も UTF-8 のバイト数を求めます。ここで `xml.length` を渡すと 1 バイト足りず、`unclosed token` で失敗します。',
    'Stream a file through Expat': 'ファイルを Expat にストリーミングする',
    "For documents you should not hold in one string: XML_GetBuffer hands out Expat's own buffer, fread fills it and XML_ParseBuffer parses it, 64 KiB at a time.":
        '1 つの文字列に収めるべきでない文書向けです。XML_GetBuffer が Expat 自身のバッファーを渡し、fread がそれを満たし、XML_ParseBuffer が解析します。一度に 64 KiB ずつ処理します。',
    "`fread` is gone: JavaScript cuts the document into 64 KiB pieces and copies each one into the buffer `XML_GetBuffer` hands out with `writeBytes`, which takes one character per byte, so this ASCII sitemap goes in as it is and other text would have to become a byte string first. The start-element handler is a JavaScript function, so the module runs on the page's thread and the handler is freed with `releaseCallback` along with the parser.":
        '`fread` はありません。JavaScript が文書を 64 KiB ずつに切り、それぞれを `XML_GetBuffer` が渡すバッファーに `writeBytes` でコピーします。これは 1 バイトにつき 1 文字を受け取るので、この ASCII のサイトマップはそのまま入りますが、ほかのテキストは先にバイト文字列にする必要があります。開始ハンドラーは JavaScript の関数なので、モジュールはページスレッドで動き、ハンドラーはパーサーと一緒に `releaseCallback` で解放します。',
    'Read namespaced XML whatever the prefixes': '接頭辞に関係なく、名前空間付きの XML を読む',
    'XML_ParserCreateNS resolves every prefix to its namespace URI before your handlers see a name, and XML_SetStartNamespaceDeclHandler reports the declarations themselves.':
        'XML_ParserCreateNS は、ハンドラーが名前を受け取る前に、すべての接頭辞を名前空間 URI に解決します。XML_SetStartNamespaceDeclHandler は宣言そのものを報告します。',
    "The namespace separator is a C `char`, which takes a one-character string, so `'|'` goes in as in C. The handlers run on the page's thread as in the tree example, the default namespace's prefix arrives as `null`, and the text inside `hr` is read with `readBuffer` for the byte count Expat reports.":
        "名前空間の区切り文字は C の `char` で、1 文字の文字列を受け取るので、`'|'` は C と同じように渡せます。ハンドラーはツリーのサンプルと同じくページスレッドで動き、既定の名前空間の接頭辞は `null` として届きます。`hr` の中のテキストは、Expat が報告するバイト数だけ `readBuffer` で読みます。",
    'Expand entities without a billion laughs': 'billion laughs 攻撃を防いでエンティティを展開する',
    'Expat expands the entities a document declares and stops the ones that blow up: XML_SetBillionLaughsAttackProtectionMaximumAmplification and …ActivationThreshold set how far.':
        'Expat は文書が宣言するエンティティを展開し、爆発的に膨らむものは止めます。どこまで許すかは XML_SetBillionLaughsAttackProtectionMaximumAmplification と …ActivationThreshold で設定します。',
    'The same two limit setters the C++ calls. `expat.h` declares them only when `XML_DTD` or `XML_GE` is set, and the port binds it after `expat_config.h`, which sets both; the threshold is an `unsigned long long` and takes a Number. Each piece of character data is a call into JavaScript that reads its `length` bytes with `readBuffer`, 867,703 of them before Expat stops the 9-level document, so this version runs about 10 times longer than the C++ one.':
        'C++ が呼ぶのと同じ 2 つの上限設定関数です。`expat.h` は `XML_DTD` か `XML_GE` が設定されているときだけそれらを宣言し、ポートは両方を設定する `expat_config.h` の後にそれをバインドします。しきい値は `unsigned long long` で、Number を受け取ります。文字データの断片ごとに JavaScript が呼び出され、その `length` バイトを `readBuffer` で読みます。Expat が 9 段の文書を止めるまでにこの呼び出しは 867,703 回あるので、このバージョンの実行時間は C++ 版の約 10 倍です。',
    'An XML summary command': 'XML の要約コマンド',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams each file through Expat in 64 KiB reads and prints what is inside, or the first error with its line and column.':
        'WASI には JavaScript のバインディングはありません。プログラムはライブラリをリンクする main() で、1 つの .wasm にビルドして wasmtime で実行します。これは各ファイルを 64 KiB ずつ読みながら Expat に流し、中身の概要か、最初のエラーを行と列とともに出力します。',
};
