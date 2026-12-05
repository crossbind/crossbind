// The GeoTIFF library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Chinese (Taiwan),
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    GeoTIFF: 'GeoTIFF',
    'Find where a GeoTIFF is': '找出 GeoTIFF 的位置',
    'The question most GeoTIFF code answers: GTIFNew reads the GeoKeys, GTIFGetDefn turns them into a coordinate system, GTIFImageToPCS places pixels on the map and GTIFProj4ToLatLong turns map coordinates into degrees.':
        '大多數 GeoTIFF 程式碼要回答的問題：GTIFNew 讀取 GeoKey，GTIFGetDefn 把它們轉換成座標系統，GTIFImageToPCS 把像素放到地圖上，GTIFProj4ToLatLong 則把地圖座標轉換成以度表示的經緯度。',
    "The same calls as the C++ on a file kept in memory: `TIFFStreamOpen` takes a C++ stream, so `XTIFFClientOpen` reads, writes and seeks a `Uint8Array` through JavaScript callbacks, which keeps the module on the page's thread. The variadic `TIFFSetField` and `GTIFKeySet` bind when imported by name: the tiepoint and the pixel scale go in as a `Float64Array` copied into an `allocBuffer`, and each key and its type as members of `geokey_t` and `tagtype_t`, with a value from `modeltype_t` or `rastertype_t`, or a number for the EPSG code as in the C++. The EPSG code is the `PCS` field of `GTIFDefn`, and the version is the `LIBGEOTIFF_STRING_VERSION` macro, imported as a string.":
        '對保存在記憶體中的檔案進行與 C++ 相同的呼叫：`TIFFStreamOpen` 接受 C++ 串流，所以改由 `XTIFFClientOpen` 透過 JavaScript 回呼函式讀取、寫入和定位一個 `Uint8Array`，這讓模組必須留在頁面執行緒上。可變參數的 `TIFFSetField` 和 `GTIFKeySet` 依名稱匯入時就能綁定：連結點和像素比例以複製到 `allocBuffer` 中的 `Float64Array` 傳入，每個鍵及其型別以 `geokey_t` 和 `tagtype_t` 的成員傳入，值則來自 `modeltype_t` 或 `rastertype_t`，EPSG 代碼則和 C++ 一樣傳入數字。EPSG 代碼是 `GTIFDefn` 的 `PCS` 欄位，版本則是以字串匯入的 `LIBGEOTIFF_STRING_VERSION` 巨集。',
    'Write a compressed GeoTIFF': '寫出壓縮的 GeoTIFF',
    'Georeferencing is two TIFF tags and a few GeoKeys: TIFFTAG_GEOTIEPOINTS and TIFFTAG_GEOPIXELSCALE place the pixels, GTIFKeySet and GTIFWriteKeys name the coordinate system. GTIFPrint then prints the result the way listgeo does.':
        '地理參照只需要兩個 TIFF 標籤和幾個 GeoKey：TIFFTAG_GEOTIEPOINTS 和 TIFFTAG_GEOPIXELSCALE 決定像素的位置，GTIFKeySet 和 GTIFWriteKeys 則指定座標系統。接著 GTIFPrint 會像 listgeo 一樣印出結果。',
    "The first example's writer with Deflate, a predictor and a citation, which `GTIFKeySet` takes as a JavaScript string and copies; the EPSG codes are members of the `geographic_t` and `geounits_t` enums. `GTIFPrint` hands listgeo's text to a JavaScript function a piece at a time, as a `char *` read with `readCString`, so this callback too needs the page's thread.":
        '第一個範例的寫入器，加上 Deflate、預測器（predictor）和引文；`GTIFKeySet` 會把引文當成 JavaScript 字串接收並複製；EPSG 代碼是 `geographic_t` 和 `geounits_t` 列舉的成員。`GTIFPrint` 會把 listgeo 的文字一段一段交給 JavaScript 函式，以 `char *` 的形式用 `readCString` 讀取，所以這個回呼函式也需要頁面執行緒。',
    'Read the GeoKeys, the tiepoint and the pixel scale': '讀取 GeoKey、連結點和像素比例',
    'GTIFDirectoryInfo counts the keys, GTIFKeyInfo and GTIFKeyGet read each one with its type, and GTIFValueNameEx names its value. The tiepoint and the pixel scale are TIFF tags, read with TIFFGetField.':
        'GTIFDirectoryInfo 計算鍵的數量，GTIFKeyInfo 和 GTIFKeyGet 讀取每個鍵及其型別，GTIFValueNameEx 則給出值的名稱。連結點和像素比例是 TIFF 標籤，用 TIFFGetField 讀取。',
    "The file comes from the previous example's writer, and its keys are read back one at a time the way the C++ reads them: each one a member of `geokey_t`, its type compared with `tagtype_t.TYPE_ASCII.value`. The tiepoint and the pixel scale come from the variadic `TIFFGetField`, which writes the count into a 2-byte `allocBuffer` and a `double *` into an `allocPointer` slot, read with `readPointerAt` and `readNumberAt`.":
        '檔案來自上一個範例的寫入器，它的鍵會像 C++ 一樣一次讀回一個：每個鍵都是 `geokey_t` 的成員，它的型別則和 `tagtype_t.TYPE_ASCII.value` 比較。連結點和像素比例來自可變參數的 `TIFFGetField`，它會把數量寫入一個 2 位元組的 `allocBuffer`，把 `double *` 寫入 `allocPointer` 槽位，再用 `readPointerAt` 和 `readNumberAt` 讀取。',
    'Expand an EPSG code into a full definition': '把 EPSG 代碼展開成完整定義',
    "GTIFGetDefn normalises the GeoKeys through PROJ's EPSG database: from ProjectedCSTypeGeoKey alone it recovers the projection method and parameters, the datum, the ellipsoid and the unit. GTIFGetProj4Defn writes it as a PROJ string, with the scale factor rounded to six decimals.":
        'GTIFGetDefn 會透過 PROJ 的 EPSG 資料庫正規化 GeoKey：光從 ProjectedCSTypeGeoKey，就能還原投影方法和參數、大地基準、橢球體和單位。GTIFGetProj4Defn 會把它寫成 PROJ 字串，比例因子四捨五入到小數點後六位。',
    "`GTIFGetDefn` fills a `GTIFDefn` whose number fields JavaScript reads as the C++ does (`defn.PCS`, `defn.CTProjection`, `defn.SemiMajor`), and the same lookups name each code. The projection parameters are missing: they sit in the arrays `ProjParm` and `ProjParmId`, and crossbind binds no array field, so the five lines that name each parameter's GeoKey are left out. The file is written as in the first example.":
        '`GTIFGetDefn` 會填入一個 `GTIFDefn`，JavaScript 像 C++ 一樣讀取它的數字欄位（`defn.PCS`、`defn.CTProjection`、`defn.SemiMajor`），並用同樣的查詢為每個代碼命名。投影參數沒有出現：它們位於陣列 `ProjParm` 和 `ProjParmId` 中，而 crossbind 不會綁定陣列欄位，所以省略了為每個參數的 GeoKey 命名的那五行。檔案的寫法和第一個範例相同。',
    'Convert between pixels and longitude, latitude': '在像素和經緯度之間轉換',
    'GTIFProj4FromLatLong and GTIFPCSToImage find the pixel under a longitude and latitude; GTIFImageToPCS and GTIFProj4ToLatLong go back from a pixel. The class keeps the file open between questions.':
        'GTIFProj4FromLatLong 和 GTIFPCSToImage 會找出某個經緯度下的像素；GTIFImageToPCS 和 GTIFProj4ToLatLong 則從像素轉換回去。這個類別會在兩次提問之間保持檔案開啟。',
    'The same four conversions the C++ makes, on a definition `GTIFGetDefn` fills in C and JavaScript only passes on, each point converted in place in two 8-byte `allocBuffer`s. The file is written as in the first example and stays open between the two questions, as the C++ class keeps it.':
        '與 C++ 相同的四個轉換，用在 `GTIFGetDefn` 於 C 中填入、JavaScript 只負責傳遞的定義上，每個點都在兩個 8 位元組的 `allocBuffer` 中就地轉換。檔案的寫法和第一個範例相同，並像 C++ 類別一樣，在兩次提問之間保持開啟。',
    'A GeoTIFF command-line tool': 'GeoTIFF 命令列工具',
    "WASI has no JavaScript bindings: the program is a main() that links libgeotiff, libtiff and PROJ, built into one .wasm and run with wasmtime. It writes the first usage example's file, byte for byte, then says where it is. GTIFGetDefn looks EPSG codes up in PROJ's proj.db, which the build copies to dist/data; the last command mounts that folder and sets PROJ_DATA.":
        'WASI 沒有 JavaScript 綁定：程式就是一個連結了 libgeotiff、libtiff 和 PROJ 的 main()，建置成一個 .wasm，再用 wasmtime 執行。它會逐位元組寫出與第一個使用範例相同的檔案，再說明它的位置。GTIFGetDefn 會在 PROJ 的 proj.db 中查詢 EPSG 代碼，建置時會把它複製到 dist/data；最後一個指令會掛載該資料夾並設定 PROJ_DATA。',
};
