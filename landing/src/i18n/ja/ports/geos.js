// The GEOS library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Japanese,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    GEOS: 'GEOS',
    'Intersect, unite and subtract two polygons': '2 つのポリゴンの交差、結合、差分を求める',
    'Overlay is the most used part of GEOS: GEOSIntersection_r, GEOSUnion_r and GEOSDifference_r on shapes read from WKT, with GEOSArea_r to measure the result.':
        'GEOS で最もよく使われるのはオーバーレイです。WKT から読んだ図形に GEOSIntersection_r、GEOSUnion_r、GEOSDifference_r を適用し、GEOSArea_r で結果を測ります。',
    'The same reentrant calls the C++ makes, on `geos_c.h` as GEOS ships it. What the wrapper did is now yours: the context, a WKT reader and writer (the shorter `GEOSGeomToWKT_r` pads every number to `5.0000000000000000`), the `double *` of `GEOSArea_r` as an 8-byte `allocBuffer` read with `readNumberAt`, the `char *` WKT read with `readCString` and returned to `GEOSFree_r`, and every geometry destroyed by hand. GEOS hands its error text only to a callback and a JavaScript function cannot cross into the worker, so a failed call gives only its failure value (`null` for bad WKT) and no message.':
        'C++ と同じリエントラントな呼び出しを、GEOS が同梱するままの `geos_c.h` で行います。ラッパーが担っていたことは、ここではすべて自分で行います：コンテキスト、WKT のリーダーとライター（短い `GEOSGeomToWKT_r` はすべての数値を `5.0000000000000000` のように埋めます）、`readNumberAt` で読む 8 バイトの `allocBuffer` としての `GEOSArea_r` の `double *`、`readCString` で読んで `GEOSFree_r` に返す `char *` の WKT、そしてすべてのジオメトリの手動での破棄。GEOS はエラーのテキストをコールバックにしか渡さず、JavaScript の関数はワーカーに渡せないため、失敗した呼び出しは失敗の値（不正な WKT では `null`）を返すだけで、メッセージはありません。',
    'Test points against a prepared polygon': '準備済みのポリゴンで点を判定する',
    'Point in polygon is the most common spatial question. GEOSPrepare_r indexes the polygon once; GEOSPreparedContainsXY_r and GEOSPreparedIntersectsXY_r then answer per point and differ only on the boundary, and GEOSPreparedRelate_r gives the full DE-9IM matrix.':
        '点がポリゴンの中にあるかは、最もよくある空間の問いです。GEOSPrepare_r はポリゴンのインデックスを一度だけ作ります。その後 GEOSPreparedContainsXY_r と GEOSPreparedIntersectsXY_r が点ごとに答え、両者が異なるのは境界上の点だけです。GEOSPreparedRelate_r は DE-9IM の行列全体を返します。',
    'The prepared geometry and the `XY` predicates work as they are. Each predicate returns a C `char`, which arrives as the number 1, 0 or 2 (GEOS failed), so JavaScript turns it into a boolean itself. The DE-9IM matrix is a `char *` to read with `readCString` and return to `GEOSFree_r`, and the prepared geometry is destroyed before the polygon it indexes.':
        '準備済みジオメトリと `XY` の述語はそのまま使えます。各述語は C の `char` を返し、それは数値の 1、0、2（GEOS が失敗）として届くので、JavaScript 側で真偽値に変換します。DE-9IM の行列は `readCString` で読んで `GEOSFree_r` に返す `char *` で、準備済みジオメトリは、それがインデックスを作ったポリゴンより先に破棄します。',
    'Measure area, length and distance': '面積、長さ、距離を測る',
    'GEOSArea_r, GEOSLength_r and GEOSDistance_r in the units of the coordinates, GEOSNearestPoints_r for where two shapes come closest, and GEOSGetCentroid_r. GEOS works in the plane, so project longitude and latitude before measuring.':
        '座標の単位で測る GEOSArea_r、GEOSLength_r、GEOSDistance_r、2 つの図形が最も近づく位置を求める GEOSNearestPoints_r、そして GEOSGetCentroid_r。GEOS は平面上で計算するので、経度と緯度は測る前に投影します。',
    "Area, length and distance come back through a `double *`: one 8-byte `allocBuffer` serves every call and `readNumberAt(out, 0, 'float64')` reads it after each. `GEOSNearestPoints_r` returns a coordinate sequence handle and `GEOSGeom_createLineString_r` takes ownership of it, so only the line is destroyed.":
        "面積、長さ、距離は `double *` を通して戻ってきます。8 バイトの `allocBuffer` 1 つをすべての呼び出しで使い、毎回その後に `readNumberAt(out, 0, 'float64')` で読みます。`GEOSNearestPoints_r` は座標シーケンスのハンドルを返し、`GEOSGeom_createLineString_r` がその所有権を引き継ぐので、破棄するのは線のジオメトリだけです。",
    'Buffer points, lines and polygons': '点、線、ポリゴンのバッファーを作る',
    "GEOSBuffer_r turns a point into a circle of straight segments, GEOSBufferWithStyle_r sets the caps and joins of a line's corridor, a negative distance shrinks a polygon, and GEOSOffsetCurve_r draws a parallel line.":
        'GEOSBuffer_r は点を直線の線分でできた円に変え、GEOSBufferWithStyle_r は線の周りの帯の、端と曲がり角の形を設定します。負の距離を指定するとポリゴンが縮み、GEOSOffsetCurve_r は平行な線を描きます。',
    'GEOS declares the cap and join styles as `int` parameters and names their values in the `GEOSBufCapStyles` and `GEOSBufJoinStyles` enums. An `int` parameter takes an enum member as its value, so each member is read once with `await` and passed as it is.':
        'GEOS は端と曲がり角のスタイルを `int` の引数として宣言し、その値に `GEOSBufCapStyles` 列挙型と `GEOSBufJoinStyles` 列挙型で名前を付けています。`int` の引数は列挙型のメンバーを値として受け取るので、各メンバーを `await` で一度だけ読み、そのまま渡します。',
    'Find why a polygon is invalid and repair it': 'ポリゴンが無効な理由を調べて修復する',
    'GEOSisValid_r and GEOSisValidReason_r say whether a shape breaks the OGC rules, what is wrong and where. GEOSMakeValidWithParams_r repairs it two ways, which agree on a bowtie and differ on a hole that leaks out of its shell.':
        'GEOSisValid_r と GEOSisValidReason_r は、図形が OGC の規則に反しているか、何がどこで問題かを示します。GEOSMakeValidWithParams_r は 2 つの方法で修復します。蝶ネクタイ形では両者の結果が一致し、外殻からはみ出した穴では異なります。',
    '`GEOSMakeValidParams_setMethod_r` takes an `enum GEOSMakeValidMethods`, as a member or its number. `GEOSisValid_r` returns a C `char` (1, 0, or 2 when GEOS failed), and the reason is a `char *` to read with `readCString` and return to `GEOSFree_r`.':
        '`GEOSMakeValidParams_setMethod_r` は `enum GEOSMakeValidMethods` を、メンバーかその数値で受け取ります。`GEOSisValid_r` は C の `char`（1、0、GEOS が失敗したときは 2）を返し、理由は `readCString` で読んで `GEOSFree_r` に返す `char *` です。',
    'A GEOS command-line tool': 'GEOS のコマンドラインツール',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one reads shapes from WKT files and prints what GEOS makes of them.':
        'WASI には JavaScript のバインディングはありません。プログラムはライブラリをリンクする main() で、1 つの .wasm にビルドして wasmtime で実行します。これは WKT ファイルから図形を読み、GEOS による解析結果を出力します。',
};
