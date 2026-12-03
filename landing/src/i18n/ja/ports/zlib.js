// The zlib library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Japanese,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    zlib: 'zlib',
    'Compress and decompress a buffer': 'バッファーを圧縮して展開する',
    'The two calls most zlib code makes: compress2 at a chosen level, and uncompress with the original size the caller kept.':
        'zlib を使うコードの多くが行う 2 つの呼び出し：レベルを指定した compress2 と、呼び出し元が保持していた元のサイズを使う uncompress。',
    'The same `compress2` and `uncompress` calls as the C++. JavaScript now allocates the buffers, copies bytes in and out as one character per byte, and passes each length as a `uLongf *`: a 4-byte handle that zlib reads as the room it has and overwrites with the size it used. `Z_OK` is a macro; imported by name, it binds as a number, read with `await` over the worker.':
        'C++ と同じ `compress2` と `uncompress` の呼び出しです。ここでは JavaScript がバッファーを確保し、バイトを 1 バイトにつき 1 文字として出し入れし、各長さを `uLongf *` として渡します。これは 4 バイトのハンドルで、zlib は使える領域としてそれを読み、使ったサイズで上書きします。`Z_OK` はマクロで、名前でインポートすると数値としてバインドされ、ワーカー越しに `await` で読みます。',
    'Write a .gz that remembers its file name': 'ファイル名を記録した .gz を書き出す',
    'deflateInit2 with windowBits 15 + 16 writes gzip instead of zlib, and deflateSetHeader fills the header fields that gunzip -N restores. inflateGetHeader reads them back.':
        'windowBits を 15 + 16 にした deflateInit2 は zlib ではなく gzip を書き出し、deflateSetHeader は gunzip -N が復元するヘッダーのフィールドを埋めます。inflateGetHeader はそれを読み戻します。',
    'The same calls as the C++, macros and constants included: `z_stream` and `gz_header` cross with their fields, so JavaScript fills `name`, `time` and `os` for `deflateSetHeader`, and after `inflateGetHeader` reads `time`, `done` and the name zlib copied into the buffer `name` points at. A pointer field keeps only the address of the `allocBuffer` handle it is given, so the handles stay in variables while zlib works, and each buffer has one zero byte more to end a C string. One inflating stream reads the header with `Z_BLOCK` and then the data, where the C++ opens a second one.':
        'マクロと定数も含め、C++ と同じ呼び出しです。`z_stream` と `gz_header` はフィールドごと受け渡されるので、JavaScript は `deflateSetHeader` のために `name`、`time`、`os` を埋め、`inflateGetHeader` の後には `time`、`done` と、`name` が指すバッファーに zlib がコピーした名前を読みます。ポインターのフィールドは渡された `allocBuffer` のハンドルのアドレスしか保持しないので、zlib が処理している間、ハンドルは変数に保持し、各バッファーには C の文字列を終えるためのゼロバイトを 1 つ余分に確保します。C++ は 2 つ目のストリームを開きますが、ここでは 1 つの展開ストリームで `Z_BLOCK` を使ってヘッダーを読み、続いてデータを読みます。',
    'Stream a file through gzip': 'ファイルを gzip にストリーミングする',
    'For data you should not hold in one buffer: the deflate() and inflate() loops of zpipe.c, the example that ships with zlib, work file to file in 64 KB steps.':
        '1 つのバッファーに収めるべきでないデータ向けです。zlib に同梱されているサンプル zpipe.c の deflate() と inflate() のループが、ファイルからファイルへ 64 KB ずつ処理します。',
    'The same `deflate()` and `inflate()` loops on a `z_stream`, whose fields cross: `next_in` and `next_out` take `allocBuffer` handles and `avail_in` and `avail_out` count down as zlib reads and writes. `fread` and `fwrite` are not in `zlib.h`, so the log stays a JavaScript string: each step copies the next 64 KB slice into the input buffer and reads what zlib wrote out of the output buffer.':
        'フィールドごと受け渡される `z_stream` に対する、同じ `deflate()` と `inflate()` のループです。`next_in` と `next_out` は `allocBuffer` のハンドルを受け取り、`avail_in` と `avail_out` は zlib が読み書きするにつれて減っていきます。`fread` と `fwrite` は `zlib.h` にないので、ログは JavaScript の文字列のままです。各ステップで次の 64 KB 分を入力バッファーにコピーし、zlib が書き込んだものを出力バッファーから読みます。',
    'Compress small messages with a preset dictionary': '事前に用意した辞書で小さなメッセージを圧縮する',
    'A short message has little to refer back to. Load earlier messages with deflateSetDictionary and inflateSetDictionary, and each new one compresses against them.':
        '短いメッセージには、参照できる過去のデータがほとんどありません。deflateSetDictionary と inflateSetDictionary で以前のメッセージを読み込んでおけば、新しいメッセージはそれぞれそれを参照して圧縮されます。',
    'The same calls as the C++ on a `z_stream`, which crosses with its fields: `next_in` and `next_out` take `allocBuffer` handles, kept while zlib uses them, and `avail_out` and `total_out` read back what zlib wrote. `deflateInit2` and `inflateInit2` are macros over `deflateInit2_` and `inflateInit2_`, and `Z_DEFLATED`, `Z_FINISH` and the other constants are macros too; imported by name, each binds, and over the worker a constant is read with `await` like any other value.':
        'フィールドごと受け渡される `z_stream` に対する、C++ と同じ呼び出しです。`next_in` と `next_out` は `allocBuffer` のハンドルを受け取り、zlib が使っている間はそれを保持します。`avail_out` と `total_out` で zlib が書き込んだ内容を読み戻します。`deflateInit2` と `inflateInit2` は `deflateInit2_` と `inflateInit2_` のマクロで、`Z_DEFLATED`、`Z_FINISH` などの定数もマクロです。どれも名前でインポートするとバインドされ、ワーカー越しでは、定数もほかの値と同じく `await` で読みます。',
    'Checksum data in pieces': 'データを分割してチェックサムを求める',
    'crc32 and adler32 continue a running value across pieces, and crc32_combine and adler32_combine join the checksums of pieces computed separately.':
        'crc32 と adler32 は断片をまたいで途中の値を引き継ぎ、crc32_combine と adler32_combine は別々に計算した断片のチェックサムを結合します。',
    'The same four zlib functions. The C++ took strings; the C functions take a `const Bytef *` and a length, so each piece is copied into its own `allocBuffer` first. The length that `crc32_combine` and `adler32_combine` take is a 64-bit `z_off_t`, and a plain Number works for it.':
        '同じ 4 つの zlib の関数です。C++ は文字列を受け取っていましたが、C の関数は `const Bytef *` と長さを受け取るので、各断片をまずそれぞれの `allocBuffer` にコピーします。`crc32_combine` と `adler32_combine` が受け取る長さは 64 ビットの `z_off_t` ですが、普通の Number で渡せます。',
    'A gzip command-line tool': 'gzip のコマンドラインツール',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one uses gzopen, gzwrite and gzread, the .gz file functions zlib ships, and streams in 64 KB steps.':
        'WASI には JavaScript のバインディングはありません。プログラムはライブラリをリンクする main() で、1 つの .wasm にビルドして wasmtime で実行します。これは zlib が同梱する .gz ファイルの関数 gzopen、gzwrite、gzread を使い、64 KB ずつストリーミングします。',
};
