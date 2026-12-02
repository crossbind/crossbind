// The GeoTIFF library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (China),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    GeoTIFF: 'GeoTIFF',
    'Find where a GeoTIFF is': '找出 GeoTIFF 的地理位置',
    'The question most GeoTIFF code answers: GTIFNew reads the GeoKeys, GTIFGetDefn turns them into a coordinate system, GTIFImageToPCS places pixels on the map and GTIFProj4ToLatLong turns map coordinates into degrees.':
        '大多数 GeoTIFF 代码要回答的问题：GTIFNew 读取 GeoKey，GTIFGetDefn 把它们转换为坐标系，GTIFImageToPCS 把像素放到地图上，GTIFProj4ToLatLong 则把地图坐标转换为以度表示的经纬度。',
    "The same calls as the C++ on a file kept in memory: `TIFFStreamOpen` takes a C++ stream, so `XTIFFClientOpen` reads, writes and seeks a `Uint8Array` through JavaScript callbacks, which keeps the module on the page's thread. The variadic `TIFFSetField` and `GTIFKeySet` bind when imported by name: the tiepoint and the pixel scale go in as a `Float64Array` copied into an `allocBuffer`, and each key and its type as members of `geokey_t` and `tagtype_t`, with a value from `modeltype_t` or `rastertype_t`, or a number for the EPSG code as in the C++. The EPSG code is the `PCS` field of `GTIFDefn`, and the version is the `LIBGEOTIFF_STRING_VERSION` macro, imported as a string.":
        '对保存在内存中的文件进行与 C++ 版本相同的调用：`TIFFStreamOpen` 接受 C++ 流，所以由 `XTIFFClientOpen` 通过 JavaScript 回调函数读取、写入和定位一个 `Uint8Array`，这让模块只能在页面线程上运行。可变参数的 `TIFFSetField` 和 `GTIFKeySet` 按名称导入时就能绑定：连接点和像素比例以复制到 `allocBuffer` 中的 `Float64Array` 形式传入，每个键及其类型以 `geokey_t` 和 `tagtype_t` 的成员形式传入，值则来自 `modeltype_t` 或 `rastertype_t`，EPSG 代码和 C++ 版本一样以数字形式传入。EPSG 代码是 `GTIFDefn` 的 `PCS` 字段，版本号是 `LIBGEOTIFF_STRING_VERSION` 宏，以字符串的形式导入。',
    'Write a compressed GeoTIFF': '写入压缩的 GeoTIFF',
    'Georeferencing is two TIFF tags and a few GeoKeys: TIFFTAG_GEOTIEPOINTS and TIFFTAG_GEOPIXELSCALE place the pixels, GTIFKeySet and GTIFWriteKeys name the coordinate system. GTIFPrint then prints the result the way listgeo does.':
        '地理参考只需要两个 TIFF 标签和几个 GeoKey：TIFFTAG_GEOTIEPOINTS 和 TIFFTAG_GEOPIXELSCALE 确定像素的位置，GTIFKeySet 和 GTIFWriteKeys 指定坐标系。然后 GTIFPrint 像 listgeo 那样输出结果。',
    "The first example's writer with Deflate, a predictor and a citation, which `GTIFKeySet` takes as a JavaScript string and copies; the EPSG codes are members of the `geographic_t` and `geounits_t` enums. `GTIFPrint` hands listgeo's text to a JavaScript function a piece at a time, as a `char *` read with `readCString`, so this callback too needs the page's thread.":
        '第一个示例的写入代码，加上 Deflate、预测器（predictor）和一段引用说明（citation），`GTIFKeySet` 把它作为 JavaScript 字符串接收并复制；EPSG 代码是 `geographic_t` 和 `geounits_t` 枚举的成员。`GTIFPrint` 把 listgeo 的文本分段交给一个 JavaScript 函数，每段都是一个用 `readCString` 读取的 `char *`，所以这个回调函数同样需要页面线程。',
    'Read the GeoKeys, the tiepoint and the pixel scale': '读取 GeoKey、连接点和像素比例',
    'GTIFDirectoryInfo counts the keys, GTIFKeyInfo and GTIFKeyGet read each one with its type, and GTIFValueNameEx names its value. The tiepoint and the pixel scale are TIFF tags, read with TIFFGetField.':
        'GTIFDirectoryInfo 统计键的数量，GTIFKeyInfo 和 GTIFKeyGet 读取每个键及其类型，GTIFValueNameEx 给出它的值的名称。连接点和像素比例是 TIFF 标签，用 TIFFGetField 读取。',
    "The file comes from the previous example's writer, and its keys are read back one at a time the way the C++ reads them: each one a member of `geokey_t`, its type compared with `tagtype_t.TYPE_ASCII.value`. The tiepoint and the pixel scale come from the variadic `TIFFGetField`, which writes the count into a 2-byte `allocBuffer` and a `double *` into an `allocPointer` slot, read with `readPointerAt` and `readNumberAt`.":
        '这个文件来自上一个示例的写入代码，它的键像 C++ 版本那样逐个读回：每个键都是 `geokey_t` 的成员，它的类型与 `tagtype_t.TYPE_ASCII.value` 进行比较。连接点和像素比例来自可变参数的 `TIFFGetField`，它把数量写入一个 2 字节的 `allocBuffer`，把一个 `double *` 写入 `allocPointer` 槽位，再用 `readPointerAt` 和 `readNumberAt` 读取。',
    'Expand an EPSG code into a full definition': '把 EPSG 代码展开为完整定义',
    "GTIFGetDefn normalises the GeoKeys through PROJ's EPSG database: from ProjectedCSTypeGeoKey alone it recovers the projection method and parameters, the datum, the ellipsoid and the unit. GTIFGetProj4Defn writes it as a PROJ string, with the scale factor rounded to six decimals.":
        'GTIFGetDefn 借助 PROJ 的 EPSG 数据库对 GeoKey 进行规范化：仅凭 ProjectedCSTypeGeoKey，它就能还原出投影方法和参数、基准面、椭球体和单位。GTIFGetProj4Defn 把它写成 PROJ 字符串，比例因子四舍五入到小数点后六位。',
    "`GTIFGetDefn` fills a `GTIFDefn` whose number fields JavaScript reads as the C++ does (`defn.PCS`, `defn.CTProjection`, `defn.SemiMajor`), and the same lookups name each code. The projection parameters are missing: they sit in the arrays `ProjParm` and `ProjParmId`, and crossbind binds no array field, so the five lines that name each parameter's GeoKey are left out. The file is written as in the first example.":
        '`GTIFGetDefn` 会填充一个 `GTIFDefn`，JavaScript 像 C++ 版本那样读取它的数字字段（`defn.PCS`、`defn.CTProjection`、`defn.SemiMajor`），并用同样的查找为每个代码命名。投影参数缺失了：它们位于数组 `ProjParm` 和 `ProjParmId` 中，而 crossbind 不会绑定数组字段，所以给出每个参数的 GeoKey 名称的那五行被省略了。文件按第一个示例的方式写入。',
    'Convert between pixels and longitude, latitude': '在像素与经纬度之间转换',
    'GTIFProj4FromLatLong and GTIFPCSToImage find the pixel under a longitude and latitude; GTIFImageToPCS and GTIFProj4ToLatLong go back from a pixel. The class keeps the file open between questions.':
        'GTIFProj4FromLatLong 和 GTIFPCSToImage 找出某个经纬度所在的像素；GTIFImageToPCS 和 GTIFProj4ToLatLong 则从像素反向转换。这个类在各次查询之间保持文件打开。',
    'The same four conversions the C++ makes, on a definition `GTIFGetDefn` fills in C and JavaScript only passes on, each point converted in place in two 8-byte `allocBuffer`s. The file is written as in the first example and stays open between the two questions, as the C++ class keeps it.':
        '与 C++ 版本相同的四种转换，作用于一个由 `GTIFGetDefn` 在 C 中填充、JavaScript 只负责传递的定义，每个点都在两个 8 字节的 `allocBuffer` 中就地转换。文件按第一个示例的方式写入，并像 C++ 类那样，在两次查询之间保持打开。',
    'A GeoTIFF command-line tool': 'GeoTIFF 命令行工具',
    "WASI has no JavaScript bindings: the program is a main() that links libgeotiff, libtiff and PROJ, built into one .wasm and run with wasmtime. It writes the first usage example's file, byte for byte, then says where it is. GTIFGetDefn looks EPSG codes up in PROJ's proj.db, which the build copies to dist/data; the last command mounts that folder and sets PROJ_DATA.":
        'WASI 没有 JavaScript 绑定：程序就是一个链接了 libgeotiff、libtiff 和 PROJ 的 main()，构建成一个 .wasm，再用 wasmtime 运行。它会逐字节地写出与第一个用法示例相同的文件，然后说明它位于何处。GTIFGetDefn 在 PROJ 的 proj.db 中查找 EPSG 代码，构建时会把 proj.db 复制到 dist/data；最后一条命令会挂载该文件夹并设置 PROJ_DATA。',
};
