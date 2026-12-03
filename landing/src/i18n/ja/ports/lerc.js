// The LERC library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Japanese,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    LERC: 'LERC',
    'Compress heights to within 1 cm': '高さを誤差 1 cm 以内で圧縮する',
    "LERC's main job: `lerc_encode` stores a float raster so that no value moves by more than the error you allow, and `lerc_decode` reads it back. The example checks the bound on every one of the 65,536 heights.":
        'LERC の主な役割：`lerc_encode` は、どの値も許容した誤差を超えて変わらないように浮動小数点のラスターを保存し、`lerc_decode` はそれを読み戻します。このサンプルは 65,536 個の高さすべてで誤差の上限を確かめます。',
    'The same `lerc_computeCompressedSize`, `lerc_encode` and `lerc_decode` calls the C++ codec makes. JavaScript now allocates every buffer, copies the float32 bytes in and out as one character per byte, reads the `unsigned int` blob size back with `readNumberAt` and works out the error bound, one float32 step under 1 cm, itself. The version macros `LERC_VERSION_MAJOR`, `LERC_VERSION_MINOR` and `LERC_VERSION_PATCH` are imported as numbers.':
        'C++ のコーデックと同じ `lerc_computeCompressedSize`、`lerc_encode`、`lerc_decode` の呼び出しです。ここでは JavaScript がすべてのバッファーを確保し、float32 のバイトを 1 バイトにつき 1 文字として出し入れし、`unsigned int` の blob のサイズを `readNumberAt` で読み戻し、誤差の上限（1 cm より float32 の 1 ステップ小さい値）も自分で求めます。バージョンのマクロ `LERC_VERSION_MAJOR`、`LERC_VERSION_MINOR`、`LERC_VERSION_PATCH` は数値としてインポートされます。',
    "Read a blob's header without decoding it": 'デコードせずに blob のヘッダーを読む',
    '`lerc_getBlobInfo` answers from the header alone: size, data type, bands, valid pixels, the value range and the largest error the encoder allowed. A tile viewer uses it to size its buffers, or to skip an empty tile, before decoding. The blob comes from the codec in the first example, which asks for one float32 step less than 10 cm.':
        '`lerc_getBlobInfo` はヘッダーだけから答えます：サイズ、データ型、バンド、有効なピクセル、値の範囲、エンコーダーが許容した最大の誤差。タイルビューアーはこれを使って、デコードの前にバッファーの大きさを決めたり、空のタイルを飛ばしたりします。blob は最初のサンプルのコーデックで作ったもので、誤差の上限は 10 cm より float32 の 1 ステップ小さい値です。',
    'What the C++ wrapper packed into JSON, JavaScript reads straight from the two arrays `lerc_getBlobInfo` fills: an `unsigned int[11]` and a `double[3]` it allocates itself and reads one number at a time with `readNumberAt`, in the order of `InfoArrOrder` and `DataRangeArrOrder` in `Lerc_types.h`. Both lines print as in the C++ version.':
        'C++ のラッパーが JSON にまとめていた内容を、JavaScript は `lerc_getBlobInfo` が埋める 2 つの配列から直接読みます。`unsigned int[11]` と `double[3]` を自分で確保し、`Lerc_types.h` の `InfoArrOrder` と `DataRangeArrOrder` の順に、`readNumberAt` で 1 つずつ数値を読みます。どちらの行も C++ 版と同じように出力されます。',
    'Keep integer data exact': '整数データを正確に保つ',
    'Class maps and sensor counts must not change at all. With a `maxZError` of 0, LERC stores integers exactly (it raises 0 to 0.5, which rounds back to the same whole number) and float32 bit for bit. Here, a 12-bit sensor band in 16-bit pixels.':
        '分類図やセンサーのカウント値は少しも変わってはいけません。`maxZError` を 0 にすると、LERC は整数を正確に（0 を 0.5 に引き上げ、丸めると同じ整数に戻ります）、float32 をビット単位で正確に保存します。ここでは、16 ビットのピクセルに入った 12 ビットのセンサーのバンドを使います。',
    'A `maxZErr` of 0 through the same three calls, with data type 3 (`dt_ushort`), and the 16-bit values cross as their bytes. The C++ decoder read the type and the size from the blob header so it could decode any blob; this one already knows them and passes them straight to `lerc_decode`.':
        '同じ 3 つの呼び出しに、`maxZErr` を 0、データ型を 3（`dt_ushort`）として渡し、16 ビットの値はそのバイトのまま受け渡します。C++ のデコーダーは、どんな blob でもデコードできるように blob のヘッダーから型とサイズを読んでいましたが、ここではそれらがわかっているので、そのまま `lerc_decode` に渡します。',
    'Leave out pixels that have no data': 'データのないピクセルを除外する',
    'Rasters mark gaps with a NoData value such as -9999. Stored as a height, it stretches the value range of every block it lands in. Passed as the validity mask (`pValidBytes` in `lerc_encode` and `lerc_decode`), it costs at most a bit per pixel, and decoding hands the mask back.':
        'ラスターは欠損を -9999 のような NoData 値で示します。これを高さとして保存すると、その値が入ったブロックごとに値の範囲が広がります。有効マスク（`lerc_encode` と `lerc_decode` の `pValidBytes`）として渡せば、コストは 1 ピクセルあたり最大 1 ビットで、デコード時にマスクも返ってきます。',
    'JavaScript builds the validity mask itself, a byte per pixel written with `writeBytes`, and `lerc_decode` fills a second one on the way back. Missing pixels decode as 0, so putting -9999 back is a JavaScript loop, and the error bound, one float32 step under 1 cm at the largest value each encode stores, is worked out in JavaScript too.':
        '有効マスクは JavaScript が自分で作り、1 ピクセルにつき 1 バイトを `writeBytes` で書き込みます。戻りでは `lerc_decode` がもう 1 つのマスクを埋めます。欠損したピクセルは 0 としてデコードされるので、-9999 に戻すのは JavaScript のループです。誤差の上限（各エンコードが保存する最大値において 1 cm より float32 の 1 ステップ小さい値）も JavaScript で求めます。',
    'A LERC command-line tool': 'LERC のコマンドラインツール',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one compresses a float32 height grid within an error bound, reads the header back, then decodes and measures the largest difference.':
        'WASI には JavaScript のバインディングはありません。プログラムはライブラリをリンクする main() で、1 つの .wasm にビルドして wasmtime で実行します。これは float32 の高さのグリッドを誤差の上限内で圧縮し、ヘッダーを読み戻してから、デコードして最大の差を測ります。',
};
