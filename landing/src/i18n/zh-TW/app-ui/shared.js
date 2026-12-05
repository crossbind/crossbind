// The demo apps' shared frame (src/apps/AppCard.jsx, src/apps/LibraryApps.jsx, src/apps/registry.jsx, src/apps/controls.jsx) in Chinese (Taiwan), keyed by the English.
export default {
    'App {number}': '應用程式 {number}',
    'Show the code': '查看程式碼',
    '{name} apps': '{name} 應用程式',
    'The first run downloads {size} of WebAssembly once; every app on this page shares it, and nothing is uploaded.':
        '第一次執行時會下載一次 {size} 的 WebAssembly；這個頁面上的所有應用程式都共用它，而且不會上傳任何內容。',
    "libcurl's own parsers in your browser, next to the browser's": '在瀏覽器中執行 libcurl 自己的解析器，與瀏覽器內建的並排比較',
    "In a browser this port hands curl_easy_perform to fetch, so curl's own transfers do not run here; its parsers do. These apps run libcurl {version}, compiled by crossbind, beside the browser's URL and Date.parse: they find URLs that pass a JavaScript allowlist yet send libcurl to another host, take any URL apart both ways, and read HTTP dates the way curl does.":
        '在瀏覽器中，這個 port 會把 curl_easy_perform 交給 fetch，所以 curl 自己的傳輸不會在這裡執行，但它的解析器會。這些應用程式執行由 crossbind 編譯的 libcurl {version}，並與瀏覽器的 URL 和 Date.parse 並排比較：它們會找出通過 JavaScript 允許清單、卻讓 libcurl 連到另一台主機的 URL，用兩種方式拆解任何 URL，並像 curl 一樣讀取 HTTP 日期。',
    'Expat in your browser, for XML that DOMParser cannot take': '在瀏覽器中執行 Expat，處理 DOMParser 處理不了的 XML',
    'Browsers parse XML with DOMParser, which needs the whole document as one string and does not exist in Web Workers. These apps run the upstream Expat C library, compiled by crossbind, inside the Worker: they stream a gigabyte with flat memory, stop billion laughs at a line and column, and read GPS tracks by namespace.':
        '瀏覽器用 DOMParser 解析 XML，它需要把整份文件當成一個字串，而且在 Web Worker 中無法使用。這些應用程式在 Worker 中執行由 crossbind 編譯的上游 Expat C 函式庫：它們能以固定的記憶體用量串流處理 1 GB 的資料，在確切的行和欄擋下 billion laughs 攻擊，並依命名空間讀取 GPS 軌跡。',
    'GDAL in your browser: twenty vector formats, terrain analysis and pixels to polygons':
        '在瀏覽器中執行 GDAL：二十種向量格式、地形分析，以及從像素到多邊形',
    "GDAL is the format library behind QGIS, PostGIS, MapServer and rasterio. These apps run GDAL {version}, compiled by crossbind: they read twenty vector formats and write seventeen, with reprojection, from zipped Shapefiles to Esri File Geodatabases; they shade and contour a terrain and compute what is seen from a point; and they trace painted pixels into polygons. The page registers 25 of the port's 180 drivers, one by one. GDAL is MIT; the module also contains GEOS and libiconv, which are LGPL, and every app links their sources.":
        'GDAL 是 QGIS、PostGIS、MapServer 和 rasterio 背後的格式函式庫。這些應用程式執行由 crossbind 編譯的 GDAL {version}：它們能讀取二十種向量格式、寫入其中十七種，並支援重新投影，從壓縮成 zip 的 Shapefile 到 Esri File Geodatabase 都能處理；它們能為地形產生山體陰影和等高線，並計算從某一點能看見的範圍；還能把繪製的像素描繪成多邊形。這個頁面從 port 的 180 個驅動程式中逐一註冊了 25 個。GDAL 採用 MIT 授權條款；模組中還包含採用 LGPL 授權條款的 GEOS 和 libiconv，每個應用程式都附有它們原始碼的連結。',
    'The geometry engine behind PostGIS, in your browser': 'PostGIS 背後的幾何引擎，在你的瀏覽器中執行',
    'GEOS is the C++ library PostGIS, QGIS, GDAL and Shapely call for overlays, validity checks and simplification. These apps run it, compiled by crossbind, on shapes you type: fifteen operations with the DE-9IM relation of two shapes, a diagnosis and two repairs for broken polygons, and a map simplified without opening gaps between regions. GEOS is LGPL-2.1; every app links its source.':
        'GEOS 是 PostGIS、QGIS、GDAL 和 Shapely 在進行套疊、有效性檢查和簡化時呼叫的 C++ 函式庫。這些應用程式執行由 crossbind 編譯的 GEOS，處理你輸入的形狀：十五種運算以及兩個形狀之間的 DE-9IM 關係、針對損壞多邊形的診斷和兩種修復方式，以及一張簡化時不會在區域之間產生縫隙的地圖。GEOS 採用 LGPL-2.1 授權條款；每個應用程式都附有它原始碼的連結。',
    'libgeotiff in your browser: where a GeoTIFF is, and GeoTIFFs that GDAL places':
        '在瀏覽器中執行 libgeotiff：找出 GeoTIFF 的位置，並製作 GDAL 能正確定位的 GeoTIFF',
    "libgeotiff is the GeoTIFF library GDAL's GTiff driver is built on. These apps run libgeotiff {version} with libtiff and PROJ, compiled by crossbind: they name any GeoTIFF's coordinate system and draw its footprint on a map, turn a picture and a bounding box into a compressed GeoTIFF that GDAL places where you said, and read heights and degrees off an elevation model. Most of the first run's download is PROJ's data, 10.2 MB, chiefly the EPSG database proj.db, which libgeotiff reads to name coordinate systems.":
        'libgeotiff 是 GDAL 的 GTiff 驅動程式所依據的 GeoTIFF 函式庫。這些應用程式執行由 crossbind 編譯的 libgeotiff {version}，以及 libtiff 和 PROJ：它們能說出任何 GeoTIFF 的座標系統，並在地圖上畫出它的涵蓋範圍；能把一張圖片和一個邊界框轉換成壓縮的 GeoTIFF，讓 GDAL 把它放在你指定的位置；還能從高程模型讀取高度和經緯度。第一次執行時下載的內容大部分是 PROJ 的資料（10.2 MB），主要是 EPSG 資料庫 proj.db，libgeotiff 會讀取它來為座標系統命名。',
    'libiconv in your browser: write what TextEncoder cannot, read what TextDecoder refuses':
        '在瀏覽器中執行 libiconv：寫出 TextEncoder 寫不出的編碼，讀取 TextDecoder 拒絕的編碼',
    "TextDecoder reads the Encoding Standard's list and TextEncoder writes only UTF-8. These apps run GNU libiconv {version}, compiled by crossbind: they repair text opened with the wrong encoding, write byte-exact Shift_JIS, GB18030 or Windows-125x files, and read ISO-2022-KR, UTF-7, EUC-TW and the rest of its 112 encodings. libiconv is LGPL-2.1-or-later.":
        'TextDecoder 只讀取 Encoding Standard 列出的編碼，TextEncoder 只能寫出 UTF-8。這些應用程式執行由 crossbind 編譯的 GNU libiconv {version}：它們能修復用錯誤編碼開啟的文字，寫出逐位元組精確的 Shift_JIS、GB18030 或 Windows-125x 檔案，並讀取 ISO-2022-KR、UTF-7、EUC-TW 以及它支援的 112 種編碼中的其餘編碼。libiconv 採用 LGPL-2.1-or-later 授權條款。',
    'libjpeg-turbo in your browser: the JPEG controls canvas does not give you':
        '在瀏覽器中執行 libjpeg-turbo：canvas 不提供的 JPEG 控制選項',
    "Browsers decode JPEG, and encode it through canvas.toBlob with a single quality number. These apps run the reference JPEG library, compiled by crossbind: they strip a photo's location and camera data without re-encoding it, expose every encoder setting next to this browser's own, and decode a 12 MP photo straight to a thumbnail.":
        '瀏覽器能解碼 JPEG，也能透過 canvas.toBlob 編碼 JPEG，但只能設定一個品質數值。這些應用程式執行由 crossbind 編譯的 JPEG 參考函式庫：它們能在不重新編碼的情況下移除照片中的位置和相機資料，把編碼器的每項設定和這個瀏覽器自己的編碼器並排呈現，並把一張 1200 萬像素的照片直接解碼成縮圖。',
    'LERC in your browser: rasters stored to the error you choose': '在瀏覽器中執行 LERC：依你選擇的誤差儲存網格',
    "LERC, from Esri, stores rasters such as elevation so that no value moves by more than the error you pick; ArcGIS elevation services send their tiles in it, and GDAL's GeoTIFF and MRF drivers read and write it. Esri's own lerc package on npm and loaders.gl only decode it. These apps run Esri's C++ library, compiled by crossbind: they encode a terrain at six error budgets and check every height, open LERC tiles, and compare LERC with the browser's gzip.":
        'LERC 由 Esri 開發，用來儲存高程等網格資料，讓每個值的偏移都不超過你選擇的誤差；ArcGIS 高程服務用它傳送圖磚，GDAL 的 GeoTIFF 和 MRF 驅動程式都能讀寫它。Esri 自己在 npm 上的 lerc 套件和 loaders.gl 都只能解碼它。這些應用程式執行由 crossbind 編譯的 Esri C++ 函式庫：它們能以六種誤差上限編碼地形並檢查每個高度，開啟 LERC 圖磚，並把 LERC 和瀏覽器的 gzip 進行比較。',
    'OpenSSL {major} in your browser: certificates, TLS and .p12 files that WebCrypto does not handle':
        '在瀏覽器中執行 OpenSSL {major}：處理 WebCrypto 不支援的憑證、TLS 和 .p12 檔案',
    "WebCrypto hashes, signs and encrypts, but it reads no certificates, opens no .p12 files and speaks no TLS. These apps run OpenSSL {version} itself, compiled by crossbind: they make keys and certificates, post-quantum ML-DSA ones included, run a TLS 1.3 handshake between two OpenSSL endpoints in the tab with OpenSSL's default hybrid ML-KEM key exchange and Encrypted Client Hello, and open .p12 files, old RC2-40 ones too. OpenSSL is Apache-2.0.":
        'WebCrypto 能計算雜湊、簽署和加密，但它不能讀取憑證、不能開啟 .p12 檔案，也不支援 TLS。這些應用程式執行由 crossbind 編譯的 OpenSSL {version} 本身：它們能產生金鑰和憑證（包括後量子的 ML-DSA 金鑰和憑證），在分頁中的兩個 OpenSSL 端點之間，用 OpenSSL 預設的混合式 ML-KEM 金鑰交換和 Encrypted Client Hello 完成 TLS 1.3 交握，還能開啟 .p12 檔案，連舊式的 RC2-40 檔案也可以。OpenSSL 採用 Apache-2.0 授權條款。',
    'The coordinate engine behind QGIS and PostGIS, in your browser': 'QGIS 和 PostGIS 背後的座標引擎，在你的瀏覽器中執行',
    "PROJ is the library GDAL, QGIS, PostGIS and pyproj call to convert coordinates between reference systems. These apps run PROJ {version}, compiled by crossbind, with the EPSG registry in its proj.db: any projected CRS drawn with what it distorts, a .prj traced to its EPSG code and to every transformation path PROJ knows, and the shortest flight route next to the one that holds a compass heading. proj.db, PROJ's 10-megabyte database, is most of the download.":
        'PROJ 是 GDAL、QGIS、PostGIS 和 pyproj 在參考系統之間轉換座標時呼叫的函式庫。這些應用程式執行由 crossbind 編譯的 PROJ {version}，並帶有 proj.db 中的 EPSG 登錄資料：畫出任何投影 CRS 及其造成的變形，把 .prj 追溯到它的 EPSG 代碼和 PROJ 所知的每條轉換路徑，並把最短的飛行航線和保持固定羅盤方位的航線並排呈現。PROJ 的 10 MB 資料庫 proj.db 佔了下載內容的大部分。',
    'SpatiaLite in your browser: spatial SQL, routing and GeoPackage, with no server':
        '在瀏覽器中執行 SpatiaLite：空間 SQL、路徑規劃和 GeoPackage，不需要伺服器',
    "SpatiaLite adds PostGIS-style spatial SQL to SQLite: spatial indexes, joins, reprojection and routing in one database file. These apps run SpatiaLite {version}, compiled by crossbind with GEOS, PROJ and SQLite: a SQL playground that draws what each query returns, shortest paths around the streets you close, and a GeoPackage that GDAL and QGIS open. PROJ's database, which ST_Transform reads, is 10.2 MB of the download. This build leaves out RTTOPO, which would make SpatiaLite GPL-only, so ST_MakeValid is GeosMakeValid here.":
        'SpatiaLite 為 SQLite 加入 PostGIS 風格的空間 SQL：在一個資料庫檔案中提供空間索引、聯結、重新投影和路徑規劃。這些應用程式執行由 crossbind 與 GEOS、PROJ 和 SQLite 一起編譯的 SpatiaLite {version}：一個會畫出每個查詢結果的 SQL playground、一個會繞開你封閉的街道的最短路徑功能，以及一個 GDAL 和 QGIS 都能開啟的 GeoPackage。ST_Transform 讀取的 PROJ 資料庫佔了下載內容中的 10.2 MB。這個建置省略了 RTTOPO，因為它會讓 SpatiaLite 只能以 GPL 授權使用，所以這裡的 ST_MakeValid 就是 GeosMakeValid。',
    'SQLite in your browser, with your C++ running beside it': '在瀏覽器中執行 SQLite，你的 C++ 也在旁邊執行',
    'These apps run SQLite {version}, compiled by crossbind, next to small C++ wrappers: a BM25 ranking function that FTS4 lacks, an R*Tree timed against a B-tree and a table scan, and a read-only explorer for database files you open.':
        '這些應用程式執行由 crossbind 編譯的 SQLite {version}，旁邊還有幾個小型 C++ 包裝函式：一個 FTS4 所缺少的 BM25 排序函式、一個和 B 樹及全表掃描比較耗時的 R*Tree，以及一個唯讀的檢視器，用來查看你開啟的資料庫檔案。',
    'TIFF in any browser, from fax pages to float elevation models': '在任何瀏覽器中查看 TIFF：從傳真頁面到浮點高程模型',
    'MDN lists Safari as the only browser that shows TIFF images by itself. These apps run libtiff, compiled by crossbind: they open multi-page, 16-bit and float TIFFs with their tags, turn page photos into one fax-grade archive, and compare every codec on scientific rasters.':
        'MDN 列出 Safari 是唯一能自行顯示 TIFF 影像的瀏覽器。這些應用程式執行由 crossbind 編譯的 libtiff：它們能開啟多頁、16 位元和浮點 TIFF 並顯示其標籤，把頁面照片轉換成一份傳真等級的封存檔，並在科學網格資料上比較每種編解碼器。',
    'WebP encoding with the controls a canvas does not have': '具備 canvas 所沒有的控制選項的 WebP 編碼',
    "Every current browser displays WebP, but a canvas can only encode it at a quality, and Safari's canvas cannot encode it at all. These apps run libwebp {version} itself, compiled by crossbind: they show what each quality costs and gives away, fit a sticker under a byte budget, and decode a file as its bytes arrive.":
        '目前所有瀏覽器都能顯示 WebP，但 canvas 只能以某個品質編碼它，Safari 的 canvas 則完全無法編碼。這些應用程式執行由 crossbind 編譯的 libwebp {version} 本身：它們能呈現每種品質的代價和損失，把貼圖壓到位元組上限以內，並在檔案的位元組陸續抵達時就開始解碼。',
    'zlib in your browser, with the controls CompressionStream leaves out': '在瀏覽器中執行 zlib，提供 CompressionStream 缺少的控制選項',
    'Browsers gzip and gunzip with CompressionStream, but it takes no level, no dictionary and no header fields, and it can only start at the first byte. These apps run the upstream zlib {version}, compiled by crossbind: they jump into the middle of a big .gz, shrink PNGs without touching a pixel, and read ZIP-based files one entry at a time.':
        '瀏覽器用 CompressionStream 進行 gzip 壓縮和解壓縮，但它不接受壓縮等級、字典和標頭欄位，而且只能從第一個位元組開始。這些應用程式執行由 crossbind 編譯的上游 zlib {version}：它們能直接跳到大型 .gz 檔案的中間，在不改動任何像素的情況下縮小 PNG，並一次一個項目地讀取以 ZIP 為基礎的檔案。',
    'zstd in your browser, including what no browser API does': '在瀏覽器中執行 zstd，包括任何瀏覽器 API 都做不到的事',
    'Browsers decode zstd on the network, but none gives JavaScript a zstd compressor by default. These apps run the upstream C library, compiled by crossbind: they train dictionaries, send an update as its difference from the last version, and stream .tar.zst archives.':
        '瀏覽器會在網路傳輸時解碼 zstd，但預設都不會為 JavaScript 提供 zstd 壓縮器。這些應用程式執行由 crossbind 編譯的上游 C 函式庫：它們能訓練字典、以與上一版的差異形式傳送更新，並串流處理 .tar.zst 封存檔。',
    '{x}, {y}': '{x}, {y}',
};
