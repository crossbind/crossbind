// The GEOS library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (Taiwan),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    GEOS: 'GEOS',
    'Intersect, unite and subtract two polygons': '求兩個多邊形的交集、聯集和差集',
    'Overlay is the most used part of GEOS: GEOSIntersection_r, GEOSUnion_r and GEOSDifference_r on shapes read from WKT, with GEOSArea_r to measure the result.':
        '套疊是 GEOS 最常用的部分：對從 WKT 讀入的形狀呼叫 GEOSIntersection_r、GEOSUnion_r 和 GEOSDifference_r，再用 GEOSArea_r 測量結果。',
    'The same reentrant calls the C++ makes, on `geos_c.h` as GEOS ships it. What the wrapper did is now yours: the context, a WKT reader and writer (the shorter `GEOSGeomToWKT_r` pads every number to `5.0000000000000000`), the `double *` of `GEOSArea_r` as an 8-byte `allocBuffer` read with `readNumberAt`, the `char *` WKT read with `readCString` and returned to `GEOSFree_r`, and every geometry destroyed by hand. GEOS hands its error text only to a callback and a JavaScript function cannot cross into the worker, so a failed call gives only its failure value (`null` for bad WKT) and no message.':
        '與 C++ 相同的可重入呼叫，直接用在 GEOS 原樣提供的 `geos_c.h` 上。原本由包裝函式做的事，現在要由你自己來做：context、WKT 讀取器和寫入器（較短的 `GEOSGeomToWKT_r` 會把每個數字補成 `5.0000000000000000`）、`GEOSArea_r` 的 `double *`（一個用 `readNumberAt` 讀取的 8 位元組 `allocBuffer`）、用 `readCString` 讀取並交還給 `GEOSFree_r` 的 `char *` WKT，以及手動銷毀每個幾何。GEOS 只會把錯誤文字交給回呼函式，而 JavaScript 函式無法進入 worker，所以失敗的呼叫只會給出失敗值（WKT 有誤時為 `null`），沒有訊息。',
    'Test points against a prepared polygon': '用預備好的多邊形測試點',
    'Point in polygon is the most common spatial question. GEOSPrepare_r indexes the polygon once; GEOSPreparedContainsXY_r and GEOSPreparedIntersectsXY_r then answer per point and differ only on the boundary, and GEOSPreparedRelate_r gives the full DE-9IM matrix.':
        '點是否在多邊形內，是最常見的空間問題。GEOSPrepare_r 會為多邊形建立一次索引；之後 GEOSPreparedContainsXY_r 和 GEOSPreparedIntersectsXY_r 會逐點回答，兩者只在邊界上有差異，GEOSPreparedRelate_r 則會給出完整的 DE-9IM 矩陣。',
    'The prepared geometry and the `XY` predicates work as they are. Each predicate returns a C `char`, which arrives as the number 1, 0 or 2 (GEOS failed), so JavaScript turns it into a boolean itself. The DE-9IM matrix is a `char *` to read with `readCString` and return to `GEOSFree_r`, and the prepared geometry is destroyed before the polygon it indexes.':
        '預備幾何和 `XY` 述詞可以直接使用。每個述詞都回傳一個 C `char`，會以數字 1、0 或 2（GEOS 失敗）傳來，所以要由 JavaScript 自己把它轉換成布林值。DE-9IM 矩陣是一個 `char *`，要用 `readCString` 讀取並交還給 `GEOSFree_r`；預備幾何要在它所索引的多邊形之前銷毀。',
    'Measure area, length and distance': '測量面積、長度和距離',
    'GEOSArea_r, GEOSLength_r and GEOSDistance_r in the units of the coordinates, GEOSNearestPoints_r for where two shapes come closest, and GEOSGetCentroid_r. GEOS works in the plane, so project longitude and latitude before measuring.':
        'GEOSArea_r、GEOSLength_r 和 GEOSDistance_r 使用座標的單位，GEOSNearestPoints_r 會找出兩個形狀最接近的位置，另外還有 GEOSGetCentroid_r。GEOS 在平面上運算，所以測量之前要先投影經緯度。',
    "Area, length and distance come back through a `double *`: one 8-byte `allocBuffer` serves every call and `readNumberAt(out, 0, 'float64')` reads it after each. `GEOSNearestPoints_r` returns a coordinate sequence handle and `GEOSGeom_createLineString_r` takes ownership of it, so only the line is destroyed.":
        "面積、長度和距離是透過 `double *` 取得的：一個 8 位元組的 `allocBuffer` 供所有呼叫使用，每次呼叫後用 `readNumberAt(out, 0, 'float64')` 讀取。`GEOSNearestPoints_r` 會回傳一個座標序列 handle，`GEOSGeom_createLineString_r` 會取得它的擁有權，所以只需要銷毀線段。",
    'Buffer points, lines and polygons': '為點、線和多邊形建立環域',
    "GEOSBuffer_r turns a point into a circle of straight segments, GEOSBufferWithStyle_r sets the caps and joins of a line's corridor, a negative distance shrinks a polygon, and GEOSOffsetCurve_r draws a parallel line.":
        'GEOSBuffer_r 會把點變成由直線段組成的圓，GEOSBufferWithStyle_r 可以設定線段廊道的端點和接合樣式，負的距離會讓多邊形縮小，GEOSOffsetCurve_r 則會畫出一條平行線。',
    'GEOS declares the cap and join styles as `int` parameters and names their values in the `GEOSBufCapStyles` and `GEOSBufJoinStyles` enums. An `int` parameter takes an enum member as its value, so each member is read once with `await` and passed as it is.':
        'GEOS 把端點和接合樣式宣告為 `int` 參數，並在 `GEOSBufCapStyles` 和 `GEOSBufJoinStyles` 列舉中為它們的值命名。`int` 參數接受列舉成員作為值，所以每個成員都用 `await` 讀取一次，再原樣傳入。',
    'Find why a polygon is invalid and repair it': '找出多邊形無效的原因並修復它',
    'GEOSisValid_r and GEOSisValidReason_r say whether a shape breaks the OGC rules, what is wrong and where. GEOSMakeValidWithParams_r repairs it two ways, which agree on a bowtie and differ on a hole that leaks out of its shell.':
        'GEOSisValid_r 和 GEOSisValidReason_r 會說明形狀是否違反 OGC 規則、出了什麼問題，以及問題在哪裡。GEOSMakeValidWithParams_r 有兩種修復方式，對領結形的結果相同，但對漏出外殼的孔洞則不同。',
    '`GEOSMakeValidParams_setMethod_r` takes an `enum GEOSMakeValidMethods`, as a member or its number. `GEOSisValid_r` returns a C `char` (1, 0, or 2 when GEOS failed), and the reason is a `char *` to read with `readCString` and return to `GEOSFree_r`.':
        '`GEOSMakeValidParams_setMethod_r` 接受 `enum GEOSMakeValidMethods`，可以傳入成員或它的數字。`GEOSisValid_r` 回傳一個 C `char`（1、0，GEOS 失敗時為 2），原因則是一個 `char *`，要用 `readCString` 讀取並交還給 `GEOSFree_r`。',
    'A GEOS command-line tool': 'GEOS 命令列工具',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one reads shapes from WKT files and prints what GEOS makes of them.':
        'WASI 沒有 JavaScript 綁定：程式就是一個連結了該函式庫的 main()，建置成一個 .wasm，再用 wasmtime 執行。這個程式會從 WKT 檔案讀取形狀，並印出 GEOS 處理它們的結果。',
};
