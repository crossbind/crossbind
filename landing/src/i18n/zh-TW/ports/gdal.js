// The GDAL library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (Taiwan),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    GDAL: 'GDAL',
    'Convert GeoJSON to GeoPackage and Shapefile, reprojected': '把 GeoJSON 轉換成 GeoPackage 和 Shapefile，並重新投影',
    'Format conversion is what GDAL is used for most, as the ogr2ogr tool: GDALVectorTranslate takes the same arguments, here -f for the format and -t_srs for the coordinate system. The input is text handed over through /vsimem/, and a zipped Shapefile is one file.':
        '格式轉換是 GDAL 最常見的用途，也就是 ogr2ogr 工具：GDALVectorTranslate 接受相同的引數，這裡用 -f 指定格式，用 -t_srs 指定座標系統。輸入是透過 /vsimem/ 交過去的文字，壓縮成 zip 的 Shapefile 則是單一檔案。',
    'The same `GDALVectorTranslate` and `GDALVectorInfo` calls the C++ makes. Their arguments are NULL-terminated string lists, which JavaScript builds with `allocPointer` and `cstring`, and flag macros such as `GDAL_OF_VECTOR` are imported as numbers. Like the C++ version, it registers only the drivers it uses, each through its own function in `gdal_frmts.h` or `ogrsf_frmts.h`: `GDALAllRegister` would link every driver GDAL was built with.':
        '與 C++ 相同的 `GDALVectorTranslate` 和 `GDALVectorInfo` 呼叫。它們的引數是以 NULL 結尾的字串清單，由 JavaScript 用 `allocPointer` 和 `cstring` 建構，`GDAL_OF_VECTOR` 等旗標巨集則以數字的形式匯入。和 C++ 版本一樣，它只註冊用到的驅動程式，每個都透過 `gdal_frmts.h` 或 `ogrsf_frmts.h` 中各自的函式註冊：`GDALAllRegister` 會連結 GDAL 建置時包含的所有驅動程式。',
    'Write a GeoTIFF and read its georeferencing back': '寫出 GeoTIFF，再讀回它的地理參照',
    'GDALCreate writes a raster with GDALSetGeoTransform and a CRS from OSRImportFromEPSG; GDALOpenEx opens it again as it opens any of the formats GDAL reads, and the size, band type, geotransform and CRS come back from the dataset. GDALInfo returns the report the gdalinfo tool prints.':
        'GDALCreate 寫出網格，並用 GDALSetGeoTransform 和來自 OSRImportFromEPSG 的 CRS 設定地理參照；GDALOpenEx 會像開啟 GDAL 能讀取的任何格式一樣再次開啟它，大小、波段型別、地理轉換參數和 CRS 都會從資料集中讀回。GDALInfo 會回傳 gdalinfo 工具印出的報告。',
    'JavaScript writes the pixels and the six geotransform numbers into `allocBuffer` memory and reads the transform and the value range back the same way. `GDALSetProjection` takes `EPSG:32635` as text.':
        'JavaScript 把像素和六個地理轉換參數寫入 `allocBuffer` 記憶體，再用同樣的方式讀回轉換參數和值的範圍。`GDALSetProjection` 接受文字形式的 `EPSG:32635`。',
    'Reproject a raster and write a Cloud-Optimized GeoTIFF': '重新投影網格，並寫出 Cloud-Optimized GeoTIFF',
    'GDALWarp reprojects as the gdalwarp tool does, here into a virtual raster that is computed while it is read; GDALTranslate with -of COG then writes it tiled, compressed and with overviews, the layout web maps read with HTTP range requests.':
        'GDALWarp 會像 gdalwarp 工具一樣重新投影，這裡輸出到一個在讀取時才計算的虛擬網格；接著 GDALTranslate 搭配 -of COG 會把它寫成分塊、壓縮並帶有概觀（overview）的檔案，這正是網路地圖透過 HTTP 範圍請求讀取的配置。',
    '`GDALWarp` and `GDALTranslate` take their arguments as NULL-terminated string lists that JavaScript builds with `allocPointer` and `cstring`; the block size comes back through two 4-byte out-parameters. The COG driver calls zstd even when it writes Deflate, so zstd has to stay in the link (see the configuration above).':
        '`GDALWarp` 和 `GDALTranslate` 的引數是以 NULL 結尾的字串清單，由 JavaScript 用 `allocPointer` 和 `cstring` 建構；區塊大小會透過兩個 4 位元組的輸出參數取得。即使寫的是 Deflate，COG 驅動程式也會呼叫 zstd，所以 zstd 必須保留在連結中（請參閱上方的設定）。',
    'Hillshade, slope and contour lines from an elevation model': '從高程模型產生山體陰影、坡度和等高線',
    'GDALDEMProcessing is the gdaldem tool: hillshade, slope, aspect, roughness, TRI and TPI by name. GDALContourGenerateEx draws the contour lines gdal_contour draws, into any vector layer; here an in-memory one, measured with OGR_G_Length.':
        'GDALDEMProcessing 就是 gdaldem 工具：依名稱產生山體陰影、坡度、坡向、粗糙度、TRI 和 TPI。GDALContourGenerateEx 會像 gdal_contour 一樣，把等高線畫到任何向量圖層中；這裡是一個記憶體中的圖層，並用 OGR_G_Length 測量。',
    '`GDALDEMProcessing` and `GDALContourGenerateEx` are called as in C++. The options are string lists built with `allocPointer` and `cstring`, the statistics come back through four 8-byte out-parameters, and the `CPLErr` that `GDALContourGenerateEx` returns is compared with the member `CE_None`.':
        '`GDALDEMProcessing` 和 `GDALContourGenerateEx` 的呼叫方式和在 C++ 中相同。選項是用 `allocPointer` 和 `cstring` 建構的字串清單，統計資料會透過四個 8 位元組的輸出參數取得，`GDALContourGenerateEx` 回傳的 `CPLErr` 則會和成員 `CE_None` 比較。',
    'Read features and filter them by attribute and area': '讀取圖徵，並依屬性和區域篩選',
    'OGR reads every vector format through one API: the schema from OGR_L_GetLayerDefn, then OGR_L_GetNextFeature over the features that pass OGR_L_SetAttributeFilter, a SQL WHERE clause, and OGR_L_SetSpatialFilterRect. Open options turn the lon and lat columns of a CSV into points.':
        'OGR 透過同一套 API 讀取所有向量格式：先用 OGR_L_GetLayerDefn 取得結構描述，再用 OGR_L_GetNextFeature 走訪通過 OGR_L_SetAttributeFilter（一個 SQL WHERE 子句）和 OGR_L_SetSpatialFilterRect 的圖徵。開啟選項會把 CSV 的 lon 和 lat 欄轉換成點。',
    'The same OGR calls the C++ makes. The CSV goes into `/vsimem` with `VSIFileFromMemBuffer` over an `allocBuffer` block that JavaScript keeps until the file is unlinked, `OGR_L_GetFeatureCount` returns a `GIntBig` that arrives as a BigInt, and `OGR_G_ExportToWkt` writes its `char *` into an `allocPointer` slot, read with `readCString` and freed with `VSIFree`, which `CPLFree` names. The spatial filter builds a GEOS prepared geometry, so this module links GEOS (see the configuration above).':
        '與 C++ 相同的 OGR 呼叫。CSV 透過 `VSIFileFromMemBuffer` 放進 `/vsimem`，底層是一個 JavaScript 會保留到檔案取消連結為止的 `allocBuffer` 區塊；`OGR_L_GetFeatureCount` 回傳 `GIntBig`，會以 BigInt 的形式傳來；`OGR_G_ExportToWkt` 會把它的 `char *` 寫入 `allocPointer` 槽位，用 `readCString` 讀取，再用 `VSIFree`（也就是 `CPLFree` 所指的函式）釋放。空間篩選會建立 GEOS 預備幾何，所以這個模組會連結 GEOS（請參閱上方的設定）。',
    'A GDAL command-line tool': 'GDAL 命令列工具',
    "WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one is a small ogrinfo and ogr2ogr. The build copies GDAL's and PROJ's data files to dist/data, and the GDAL_DATA and PROJ_DATA variables tell GDAL and PROJ where they are; PROJ reads its coordinate systems from proj.db there.":
        'WASI 沒有 JavaScript 綁定：程式就是一個連結了該函式庫的 main()，建置成一個 .wasm，再用 wasmtime 執行。這個程式是小型的 ogrinfo 和 ogr2ogr。建置時會把 GDAL 和 PROJ 的資料檔複製到 dist/data，GDAL_DATA 和 PROJ_DATA 變數則告訴 GDAL 和 PROJ 它們在哪裡；PROJ 會從那裡的 proj.db 讀取座標系統。',
};
