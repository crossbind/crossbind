// The GDAL library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (China),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    GDAL: 'GDAL',
    'Convert GeoJSON to GeoPackage and Shapefile, reprojected': '把 GeoJSON 转换为 GeoPackage 和 Shapefile，并进行重投影',
    'Format conversion is what GDAL is used for most, as the ogr2ogr tool: GDALVectorTranslate takes the same arguments, here -f for the format and -t_srs for the coordinate system. The input is text handed over through /vsimem/, and a zipped Shapefile is one file.':
        '格式转换是 GDAL 最常见的用途，就像 ogr2ogr 工具那样：GDALVectorTranslate 接受同样的参数，这里用 -f 指定格式，用 -t_srs 指定坐标系。输入是通过 /vsimem/ 传入的文本，压缩成 zip 的 Shapefile 是一个文件。',
    'The same `GDALVectorTranslate` and `GDALVectorInfo` calls the C++ makes. Their arguments are NULL-terminated string lists, which JavaScript builds with `allocPointer` and `cstring`, and flag macros such as `GDAL_OF_VECTOR` are imported as numbers. Like the C++ version, it registers only the drivers it uses, each through its own function in `gdal_frmts.h` or `ogrsf_frmts.h`: `GDALAllRegister` would link every driver GDAL was built with.':
        '与 C++ 版本相同的 `GDALVectorTranslate` 和 `GDALVectorInfo` 调用。它们的参数是以 NULL 结尾的字符串列表，由 JavaScript 用 `allocPointer` 和 `cstring` 构造；`GDAL_OF_VECTOR` 等标志宏以数字的形式导入。和 C++ 版本一样，它只注册自己用到的驱动程序，每个驱动程序都通过 `gdal_frmts.h` 或 `ogrsf_frmts.h` 中各自的函数注册：`GDALAllRegister` 会链接 GDAL 构建时包含的所有驱动程序。',
    'Write a GeoTIFF and read its georeferencing back': '写入 GeoTIFF 并读回它的地理参考',
    'GDALCreate writes a raster with GDALSetGeoTransform and a CRS from OSRImportFromEPSG; GDALOpenEx opens it again as it opens any of the formats GDAL reads, and the size, band type, geotransform and CRS come back from the dataset. GDALInfo returns the report the gdalinfo tool prints.':
        'GDALCreate 用 GDALSetGeoTransform 和来自 OSRImportFromEPSG 的 CRS 写入栅格；GDALOpenEx 像打开 GDAL 能读取的任何格式一样再次打开它，尺寸、波段类型、地理变换和 CRS 都从数据集中读回。GDALInfo 返回 gdalinfo 工具输出的报告。',
    'JavaScript writes the pixels and the six geotransform numbers into `allocBuffer` memory and reads the transform and the value range back the same way. `GDALSetProjection` takes `EPSG:32635` as text.':
        'JavaScript 把像素和地理变换的六个数字写入 `allocBuffer` 内存，再用同样的方式读回变换参数和值的范围。`GDALSetProjection` 以文本形式接受 `EPSG:32635`。',
    'Reproject a raster and write a Cloud-Optimized GeoTIFF': '重投影栅格并写出云优化 GeoTIFF',
    'GDALWarp reprojects as the gdalwarp tool does, here into a virtual raster that is computed while it is read; GDALTranslate with -of COG then writes it tiled, compressed and with overviews, the layout web maps read with HTTP range requests.':
        'GDALWarp 像 gdalwarp 工具那样进行重投影，这里投影到一个在读取时才计算的虚拟栅格中；然后 GDALTranslate 配合 -of COG 把它写成分块、压缩并带有概视图（overview）的形式，这正是 Web 地图通过 HTTP 范围请求读取的布局。',
    '`GDALWarp` and `GDALTranslate` take their arguments as NULL-terminated string lists that JavaScript builds with `allocPointer` and `cstring`; the block size comes back through two 4-byte out-parameters. The COG driver calls zstd even when it writes Deflate, so zstd has to stay in the link (see the configuration above).':
        '`GDALWarp` 和 `GDALTranslate` 的参数是以 NULL 结尾的字符串列表，由 JavaScript 用 `allocPointer` 和 `cstring` 构造；块大小通过两个 4 字节的输出参数返回。即使写入的是 Deflate，COG 驱动程序也会调用 zstd，所以 zstd 必须保留在链接中（见上面的配置）。',
    'Hillshade, slope and contour lines from an elevation model': '由高程模型生成山体阴影、坡度和等高线',
    'GDALDEMProcessing is the gdaldem tool: hillshade, slope, aspect, roughness, TRI and TPI by name. GDALContourGenerateEx draws the contour lines gdal_contour draws, into any vector layer; here an in-memory one, measured with OGR_G_Length.':
        'GDALDEMProcessing 就是 gdaldem 工具：按名称生成山体阴影、坡度、坡向、粗糙度、TRI 和 TPI。GDALContourGenerateEx 会像 gdal_contour 那样把等高线绘制到任意矢量图层中；这里是一个内存中的图层，并用 OGR_G_Length 测量。',
    '`GDALDEMProcessing` and `GDALContourGenerateEx` are called as in C++. The options are string lists built with `allocPointer` and `cstring`, the statistics come back through four 8-byte out-parameters, and the `CPLErr` that `GDALContourGenerateEx` returns is compared with the member `CE_None`.':
        '`GDALDEMProcessing` 和 `GDALContourGenerateEx` 的调用方式与 C++ 中相同。选项是用 `allocPointer` 和 `cstring` 构造的字符串列表，统计数据通过四个 8 字节的输出参数返回，`GDALContourGenerateEx` 返回的 `CPLErr` 与成员 `CE_None` 进行比较。',
    'Read features and filter them by attribute and area': '读取要素，并按属性和区域过滤',
    'OGR reads every vector format through one API: the schema from OGR_L_GetLayerDefn, then OGR_L_GetNextFeature over the features that pass OGR_L_SetAttributeFilter, a SQL WHERE clause, and OGR_L_SetSpatialFilterRect. Open options turn the lon and lat columns of a CSV into points.':
        'OGR 通过同一套 API 读取所有矢量格式：先用 OGR_L_GetLayerDefn 获取结构，再用 OGR_L_GetNextFeature 遍历通过 OGR_L_SetAttributeFilter（一个 SQL WHERE 子句）和 OGR_L_SetSpatialFilterRect 过滤的要素。打开选项可以把 CSV 的 lon 和 lat 列转换为点。',
    'The same OGR calls the C++ makes. The CSV goes into `/vsimem` with `VSIFileFromMemBuffer` over an `allocBuffer` block that JavaScript keeps until the file is unlinked, `OGR_L_GetFeatureCount` returns a `GIntBig` that arrives as a BigInt, and `OGR_G_ExportToWkt` writes its `char *` into an `allocPointer` slot, read with `readCString` and freed with `VSIFree`, which `CPLFree` names. The spatial filter builds a GEOS prepared geometry, so this module links GEOS (see the configuration above).':
        '与 C++ 版本相同的 OGR 调用。CSV 通过 `VSIFileFromMemBuffer` 放入 `/vsimem`，底层是一个 `allocBuffer` 内存块，JavaScript 会一直保留它，直到文件被取消链接；`OGR_L_GetFeatureCount` 返回一个 `GIntBig`，以 BigInt 的形式传来；`OGR_G_ExportToWkt` 把它的 `char *` 写入 `allocPointer` 槽位，用 `readCString` 读取，再用 `VSIFree`（`CPLFree` 指向的就是它）释放。空间过滤会构建一个 GEOS 预处理几何对象，所以这个模块要链接 GEOS（见上面的配置）。',
    'A GDAL command-line tool': 'GDAL 命令行工具',
    "WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one is a small ogrinfo and ogr2ogr. The build copies GDAL's and PROJ's data files to dist/data, and the GDAL_DATA and PROJ_DATA variables tell GDAL and PROJ where they are; PROJ reads its coordinate systems from proj.db there.":
        'WASI 没有 JavaScript 绑定：程序就是一个链接了该库的 main()，构建成一个 .wasm，再用 wasmtime 运行。这个程序是一个小型的 ogrinfo 和 ogr2ogr。构建时会把 GDAL 和 PROJ 的数据文件复制到 dist/data，GDAL_DATA 和 PROJ_DATA 变量告诉 GDAL 和 PROJ 它们在哪里；PROJ 从那里的 proj.db 中读取坐标系。',
};
