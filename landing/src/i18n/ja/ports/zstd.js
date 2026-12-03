// The Zstandard library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Japanese,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Zstandard: 'Zstandard',
    'Compress and decompress a buffer': 'バッファーを圧縮して展開する',
    'The two calls most zstd code makes: ZSTD_compress, and ZSTD_decompress with the original size read back from the frame.':
        'zstd を使うコードの多くが行う 2 つの呼び出し：ZSTD_compress と、フレームから読み戻した元のサイズを使う ZSTD_decompress。',
    'The same two calls on `zstd.h` as zstd ships it. What the C++ did for you is now yours: size and allocate each buffer (`allocBuffer` memory is released with its handle), copy bytes in and out as one character per byte, and check every return with `ZSTD_isError`. `ZSTD_getFrameContentSize` returns an `unsigned long long`, so it arrives as a BigInt.':
        'zstd が同梱するままの `zstd.h` に対する、同じ 2 つの呼び出しです。C++ が代わりにしていたことは、ここでは自分で行います：各バッファーのサイズを決めて確保し（`allocBuffer` のメモリはハンドルとともに解放されます）、バイトを 1 バイトにつき 1 文字として出し入れし、すべての戻り値を `ZSTD_isError` で確認します。`ZSTD_getFrameContentSize` は `unsigned long long` を返すので、BigInt として届きます。',
    'Stream a file through zstd': 'ファイルを zstd にストリーミングする',
    'For data you should not hold in one buffer: ZSTD_compressStream2 and ZSTD_decompressStream work file to file in 128 KB steps.':
        '1 つのバッファーに収めるべきでないデータ向けです。ZSTD_compressStream2 と ZSTD_decompressStream が、ファイルからファイルへ 128 KB ずつ処理します。',
    'The same two loops on `ZSTD_compressStream2` and `ZSTD_decompressStream`. `ZSTD_inBuffer` and `ZSTD_outBuffer` cross with their fields: `src` and `dst` take `allocBuffer` handles, kept while zstd uses them, and zstd moves `pos` as it reads and writes. `fread` and `fwrite` are not in `zstd.h`, so the log stays a JavaScript string: each step copies the next 128 KB slice into the input buffer and reads `pos` bytes back out of the output buffer.':
        '`ZSTD_compressStream2` と `ZSTD_decompressStream` による同じ 2 つのループです。`ZSTD_inBuffer` と `ZSTD_outBuffer` はフィールドごと受け渡されます。`src` と `dst` は `allocBuffer` のハンドルを受け取り、zstd が使っている間はそれを保持します。zstd は読み書きにつれて `pos` を進めます。`fread` と `fwrite` は `zstd.h` にないので、ログは JavaScript の文字列のままです。各ステップで次の 128 KB 分を入力バッファーにコピーし、出力バッファーから `pos` バイトを読み戻します。',
    'Choose a level, a checksum and a window': 'レベル、チェックサム、ウィンドウを選ぶ',
    'A context set up with ZSTD_CCtx_setParameter decides what every frame it writes looks like; ZSTD_getFrameHeader reads the choices back.':
        'ZSTD_CCtx_setParameter で設定したコンテキストが、書き出すすべてのフレームの形を決めます。ZSTD_getFrameHeader はその選択を読み戻します。',
    'Setting parameters and compressing work the same way; enum values cross one member at a time (`await ZSTD_cParameter.ZSTD_c_windowLog`). Reading the choices back does not: `ZSTD_getFrameHeader` is behind `ZSTD_STATIC_LINKING_ONLY`, so JavaScript gets the content size but not the window or the checksum flag.':
        'パラメーターの設定と圧縮は同じように動きます。列挙型の値はメンバーを 1 つずつ受け渡します（`await ZSTD_cParameter.ZSTD_c_windowLog`）。選択の読み戻しは同じようにはいきません。`ZSTD_getFrameHeader` は `ZSTD_STATIC_LINKING_ONLY` の内側にあるので、JavaScript が得られるのは内容のサイズだけで、ウィンドウやチェックサムのフラグは得られません。',
    'Compress small messages with a dictionary': '辞書で小さなメッセージを圧縮する',
    'Train once with ZDICT_trainFromBuffer, digest it once with ZSTD_createCDict and ZSTD_createDDict, then compress every message against it.':
        'ZDICT_trainFromBuffer で一度だけ学習し、ZSTD_createCDict と ZSTD_createDDict で一度だけ取り込んでから、すべてのメッセージをその辞書で圧縮します。',
    '`ZDICT_trainFromBuffer` takes the sample sizes as a `size_t` array, written here as little-endian 32-bit numbers because `size_t` is 4 bytes in wasm32 (8 on a 64-bit phone). Contexts and dictionaries are freed by hand.':
        '`ZDICT_trainFromBuffer` はサンプルのサイズを `size_t` の配列として受け取ります。wasm32 では `size_t` は 4 バイト（64 ビットのスマートフォンでは 8 バイト）なので、ここではリトルエンディアンの 32 ビットの数値として書き込みます。コンテキストと辞書は手動で解放します。',
    'A zstd command-line tool': 'zstd のコマンドラインツール',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams files through zstd in 128 KB steps.':
        'WASI には JavaScript のバインディングはありません。プログラムはライブラリをリンクする main() で、1 つの .wasm にビルドして wasmtime で実行します。これはファイルを 128 KB ずつ zstd にストリーミングします。',
};
