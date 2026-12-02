// The GEOS library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (China),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    GEOS: 'GEOS',
    'Intersect, unite and subtract two polygons': '求两个多边形的交集、并集和差集',
    'Overlay is the most used part of GEOS: GEOSIntersection_r, GEOSUnion_r and GEOSDifference_r on shapes read from WKT, with GEOSArea_r to measure the result.':
        '叠加分析是 GEOS 中最常用的部分：对从 WKT 读取的形状调用 GEOSIntersection_r、GEOSUnion_r 和 GEOSDifference_r，再用 GEOSArea_r 测量结果。',
    'The same reentrant calls the C++ makes, on `geos_c.h` as GEOS ships it. What the wrapper did is now yours: the context, a WKT reader and writer (the shorter `GEOSGeomToWKT_r` pads every number to `5.0000000000000000`), the `double *` of `GEOSArea_r` as an 8-byte `allocBuffer` read with `readNumberAt`, the `char *` WKT read with `readCString` and returned to `GEOSFree_r`, and every geometry destroyed by hand. GEOS hands its error text only to a callback and a JavaScript function cannot cross into the worker, so a failed call gives only its failure value (`null` for bad WKT) and no message.':
        '与 C++ 版本相同的可重入调用，直接在 GEOS 原样提供的 `geos_c.h` 上进行。原来由包装代码做的事，现在要由你自己来做：上下文、WKT 读取器和写入器（更简短的 `GEOSGeomToWKT_r` 会把每个数字都补齐成 `5.0000000000000000` 这样的形式）、`GEOSArea_r` 的 `double *`（一个用 `readNumberAt` 读取的 8 字节 `allocBuffer`）、用 `readCString` 读取并交还给 `GEOSFree_r` 的 `char *` WKT，以及手动销毁每个几何对象。GEOS 只把错误文本交给回调函数，而 JavaScript 函数无法传入 worker，所以调用失败时只能得到失败值（WKT 无效时为 `null`），没有错误消息。',
    'Test points against a prepared polygon': '用预处理的多边形检测点',
    'Point in polygon is the most common spatial question. GEOSPrepare_r indexes the polygon once; GEOSPreparedContainsXY_r and GEOSPreparedIntersectsXY_r then answer per point and differ only on the boundary, and GEOSPreparedRelate_r gives the full DE-9IM matrix.':
        '点是否在多边形内是最常见的空间问题。GEOSPrepare_r 只为多边形建立一次索引；之后 GEOSPreparedContainsXY_r 和 GEOSPreparedIntersectsXY_r 逐点作答，两者只在边界上有所不同；GEOSPreparedRelate_r 则给出完整的 DE-9IM 矩阵。',
    'The prepared geometry and the `XY` predicates work as they are. Each predicate returns a C `char`, which arrives as the number 1, 0 or 2 (GEOS failed), so JavaScript turns it into a boolean itself. The DE-9IM matrix is a `char *` to read with `readCString` and return to `GEOSFree_r`, and the prepared geometry is destroyed before the polygon it indexes.':
        '预处理几何对象和 `XY` 谓词都可以直接使用。每个谓词都返回一个 C `char`，它以数字 1、0 或 2（GEOS 失败）的形式传来，所以要由 JavaScript 自己把它转换为布尔值。DE-9IM 矩阵是一个 `char *`，要用 `readCString` 读取，再交还给 `GEOSFree_r`；预处理几何对象要在它所索引的多边形之前销毁。',
    'Measure area, length and distance': '测量面积、长度和距离',
    'GEOSArea_r, GEOSLength_r and GEOSDistance_r in the units of the coordinates, GEOSNearestPoints_r for where two shapes come closest, and GEOSGetCentroid_r. GEOS works in the plane, so project longitude and latitude before measuring.':
        'GEOSArea_r、GEOSLength_r 和 GEOSDistance_r 以坐标的单位计算，GEOSNearestPoints_r 找出两个形状最接近的位置，还有 GEOSGetCentroid_r。GEOS 在平面上计算，所以测量之前要先对经纬度进行投影。',
    "Area, length and distance come back through a `double *`: one 8-byte `allocBuffer` serves every call and `readNumberAt(out, 0, 'float64')` reads it after each. `GEOSNearestPoints_r` returns a coordinate sequence handle and `GEOSGeom_createLineString_r` takes ownership of it, so only the line is destroyed.":
        "面积、长度和距离通过 `double *` 返回：一个 8 字节的 `allocBuffer` 供所有调用使用，每次调用后用 `readNumberAt(out, 0, 'float64')` 读取。`GEOSNearestPoints_r` 返回一个坐标序列句柄，`GEOSGeom_createLineString_r` 会接管它的所有权，所以只需销毁这条线。",
    'Buffer points, lines and polygons': '为点、线和多边形生成缓冲区',
    "GEOSBuffer_r turns a point into a circle of straight segments, GEOSBufferWithStyle_r sets the caps and joins of a line's corridor, a negative distance shrinks a polygon, and GEOSOffsetCurve_r draws a parallel line.":
        'GEOSBuffer_r 把一个点变成由直线段组成的圆，GEOSBufferWithStyle_r 设置线状缓冲区的端点样式和拐角样式，负的距离会让多边形收缩，GEOSOffsetCurve_r 则绘制一条平行线。',
    'GEOS declares the cap and join styles as `int` parameters and names their values in the `GEOSBufCapStyles` and `GEOSBufJoinStyles` enums. An `int` parameter takes an enum member as its value, so each member is read once with `await` and passed as it is.':
        'GEOS 把端点样式和拐角样式声明为 `int` 参数，并在 `GEOSBufCapStyles` 和 `GEOSBufJoinStyles` 枚举中为它们的值命名。`int` 参数可以接受枚举成员作为值，所以每个成员都用 `await` 读取一次，再原样传入。',
    'Find why a polygon is invalid and repair it': '找出多边形无效的原因并修复它',
    'GEOSisValid_r and GEOSisValidReason_r say whether a shape breaks the OGC rules, what is wrong and where. GEOSMakeValidWithParams_r repairs it two ways, which agree on a bowtie and differ on a hole that leaks out of its shell.':
        'GEOSisValid_r 和 GEOSisValidReason_r 会说明形状是否违反 OGC 规则、问题是什么、出在哪里。GEOSMakeValidWithParams_r 可以用两种方式修复它：两种方式对蝴蝶结形多边形的修复结果相同，对超出外环的洞则不同。',
    '`GEOSMakeValidParams_setMethod_r` takes an `enum GEOSMakeValidMethods`, as a member or its number. `GEOSisValid_r` returns a C `char` (1, 0, or 2 when GEOS failed), and the reason is a `char *` to read with `readCString` and return to `GEOSFree_r`.':
        '`GEOSMakeValidParams_setMethod_r` 接受一个 `enum GEOSMakeValidMethods`，可以传入成员，也可以传入它的数值。`GEOSisValid_r` 返回一个 C `char`（1、0，或者在 GEOS 失败时为 2），原因则是一个 `char *`，要用 `readCString` 读取，再交还给 `GEOSFree_r`。',
    'A GEOS command-line tool': 'GEOS 命令行工具',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one reads shapes from WKT files and prints what GEOS makes of them.':
        'WASI 没有 JavaScript 绑定：程序就是一个链接了该库的 main()，构建成一个 .wasm，再用 wasmtime 运行。这个程序从 WKT 文件中读取形状，并输出 GEOS 对它们的分析结果。',
};
