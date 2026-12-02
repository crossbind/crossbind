// The demo apps' shared frame (src/apps/AppCard.jsx, src/apps/LibraryApps.jsx, src/apps/registry.jsx, src/apps/controls.jsx) in Chinese (China), keyed by the English.
export default {
    'App {number}': '应用 {number}',
    'Show the code': '查看代码',
    '{name} apps': '{name} 应用',
    'The first run downloads {size} of WebAssembly once; every app on this page shares it, and nothing is uploaded.':
        '首次运行时会下载一次 {size} 的 WebAssembly；本页的所有应用都共用它，而且不会上传任何内容。',
    "libcurl's own parsers in your browser, next to the browser's": '在浏览器中运行 libcurl 自己的解析器，与浏览器自带的解析器并排对照',
    "In a browser this port hands curl_easy_perform to fetch, so curl's own transfers do not run here; its parsers do. These apps run libcurl {version}, compiled by crossbind, beside the browser's URL and Date.parse: they find URLs that pass a JavaScript allowlist yet send libcurl to another host, take any URL apart both ways, and read HTTP dates the way curl does.":
        '在浏览器中，这个 port 会把 curl_easy_perform 交给 fetch，所以 curl 自己的传输不会在这里运行，但它的解析器会。这些应用运行由 crossbind 编译的 libcurl {version}，并与浏览器的 URL 和 Date.parse 并排对照：它们能找出那些通过了 JavaScript 允许列表、却会让 libcurl 访问另一台主机的 URL，用两种方式拆解任意 URL，并像 curl 那样读取 HTTP 日期。',
    'Expat in your browser, for XML that DOMParser cannot take': '在浏览器中运行 Expat，处理 DOMParser 无法处理的 XML',
    'Browsers parse XML with DOMParser, which needs the whole document as one string and does not exist in Web Workers. These apps run the upstream Expat C library, compiled by crossbind, inside the Worker: they stream a gigabyte with flat memory, stop billion laughs at a line and column, and read GPS tracks by namespace.':
        '浏览器用 DOMParser 解析 XML，它需要把整个文档作为一个字符串传入，而且在 Web Worker 中不可用。这些应用在 Worker 中运行由 crossbind 编译的上游 Expat C 库：它们能以恒定的内存占用流式处理 1 GB 的数据，在具体的行和列上拦下 billion laughs 攻击，并按命名空间读取 GPS 轨迹。',
    'GDAL in your browser: twenty vector formats, terrain analysis and pixels to polygons':
        '在浏览器中运行 GDAL：二十种矢量格式、地形分析，以及从像素到多边形',
    "GDAL is the format library behind QGIS, PostGIS, MapServer and rasterio. These apps run GDAL {version}, compiled by crossbind: they read twenty vector formats and write seventeen, with reprojection, from zipped Shapefiles to Esri File Geodatabases; they shade and contour a terrain and compute what is seen from a point; and they trace painted pixels into polygons. The page registers 25 of the port's 180 drivers, one by one. GDAL is MIT; the module also contains GEOS and libiconv, which are LGPL, and every app links their sources.":
        'GDAL 是 QGIS、PostGIS、MapServer 和 rasterio 背后的格式库。这些应用运行由 crossbind 编译的 GDAL {version}：它们能读取二十种矢量格式、写入其中十七种，并支持重投影，从压缩成 zip 的 Shapefile 到 Esri File Geodatabase 都能处理；它们能为地形生成山体阴影和等高线，并计算某一点的可视域；还能把绘制的像素描绘成多边形。本页从这个 port 的 180 个驱动程序中逐个注册了 25 个。GDAL 采用 MIT 许可证；模块中还包含采用 LGPL 许可证的 GEOS 和 libiconv，每个应用都提供了它们源代码的链接。',
    'The geometry engine behind PostGIS, in your browser': 'PostGIS 背后的几何引擎，在你的浏览器中运行',
    'GEOS is the C++ library PostGIS, QGIS, GDAL and Shapely call for overlays, validity checks and simplification. These apps run it, compiled by crossbind, on shapes you type: fifteen operations with the DE-9IM relation of two shapes, a diagnosis and two repairs for broken polygons, and a map simplified without opening gaps between regions. GEOS is LGPL-2.1; every app links its source.':
        'GEOS 是 PostGIS、QGIS、GDAL 和 Shapely 在进行叠加分析、有效性检查和简化时调用的 C++ 库。这些应用运行由 crossbind 编译的 GEOS，处理你输入的形状：十五种运算以及两个形状之间的 DE-9IM 关系，针对损坏多边形的诊断和两种修复，以及一幅在简化时不会在区域之间产生缝隙的地图。GEOS 采用 LGPL-2.1 许可证；每个应用都提供了它源代码的链接。',
    'libgeotiff in your browser: where a GeoTIFF is, and GeoTIFFs that GDAL places':
        '在浏览器中运行 libgeotiff：找出 GeoTIFF 的位置，并生成 GDAL 能正确定位的 GeoTIFF',
    "libgeotiff is the GeoTIFF library GDAL's GTiff driver is built on. These apps run libgeotiff {version} with libtiff and PROJ, compiled by crossbind: they name any GeoTIFF's coordinate system and draw its footprint on a map, turn a picture and a bounding box into a compressed GeoTIFF that GDAL places where you said, and read heights and degrees off an elevation model. Most of the first run's download is PROJ's data, 10.2 MB, chiefly the EPSG database proj.db, which libgeotiff reads to name coordinate systems.":
        'libgeotiff 是 GDAL 的 GTiff 驱动程序所依赖的 GeoTIFF 库。这些应用运行由 crossbind 编译的 libgeotiff {version} 以及 libtiff 和 PROJ：它们能说出任意 GeoTIFF 的坐标系，并在地图上绘制它的覆盖范围；能把一张图片和一个边界框转换为压缩的 GeoTIFF，GDAL 会把它放在你指定的位置；还能从高程模型中读取高度和经纬度。首次运行下载的大部分内容是 PROJ 的数据（10.2 MB），主要是 EPSG 数据库 proj.db，libgeotiff 会读取它来给坐标系命名。',
    'libiconv in your browser: write what TextEncoder cannot, read what TextDecoder refuses':
        '在浏览器中运行 libiconv：写出 TextEncoder 写不出的编码，读取 TextDecoder 拒绝的编码',
    "TextDecoder reads the Encoding Standard's list and TextEncoder writes only UTF-8. These apps run GNU libiconv {version}, compiled by crossbind: they repair text opened with the wrong encoding, write byte-exact Shift_JIS, GB18030 or Windows-125x files, and read ISO-2022-KR, UTF-7, EUC-TW and the rest of its 112 encodings. libiconv is LGPL-2.1-or-later.":
        'TextDecoder 只能读取 Encoding Standard 列出的编码，TextEncoder 只能写出 UTF-8。这些应用运行由 crossbind 编译的 GNU libiconv {version}：它们能修复用错误编码打开的文本，写出逐字节精确的 Shift_JIS、GB18030 或 Windows-125x 文件，并读取 ISO-2022-KR、UTF-7、EUC-TW 以及它支持的 112 种编码中的其余编码。libiconv 采用 LGPL-2.1-or-later 许可证。',
    'libjpeg-turbo in your browser: the JPEG controls canvas does not give you':
        '在浏览器中运行 libjpeg-turbo：canvas 不提供的 JPEG 控制选项',
    "Browsers decode JPEG, and encode it through canvas.toBlob with a single quality number. These apps run the reference JPEG library, compiled by crossbind: they strip a photo's location and camera data without re-encoding it, expose every encoder setting next to this browser's own, and decode a 12 MP photo straight to a thumbnail.":
        '浏览器能解码 JPEG，也能通过 canvas.toBlob 编码 JPEG，但只能设置一个质量数值。这些应用运行由 crossbind 编译的 JPEG 参考库：它们能在不重新编码的情况下去除照片中的位置和相机数据，把编码器的每项设置与当前浏览器自己的编码器并排展示，并把一张 1200 万像素的照片直接解码为缩略图。',
    'LERC in your browser: rasters stored to the error you choose': '在浏览器中运行 LERC：按你选择的误差存储栅格',
    "LERC, from Esri, stores rasters such as elevation so that no value moves by more than the error you pick; ArcGIS elevation services send their tiles in it, and GDAL's GeoTIFF and MRF drivers read and write it. Esri's own lerc package on npm and loaders.gl only decode it. These apps run Esri's C++ library, compiled by crossbind: they encode a terrain at six error budgets and check every height, open LERC tiles, and compare LERC with the browser's gzip.":
        'LERC 由 Esri 开发，用于存储高程等栅格数据，使任何值的变化都不超过你选择的误差；ArcGIS 高程服务用它发送瓦片，GDAL 的 GeoTIFF 和 MRF 驱动程序都能读写它。Esri 自己在 npm 上的 lerc 包和 loaders.gl 都只能解码它。这些应用运行由 crossbind 编译的 Esri C++ 库：它们能按六种误差上限编码地形并检查每个高度值，打开 LERC 瓦片，并把 LERC 与浏览器的 gzip 进行比较。',
    'OpenSSL {major} in your browser: certificates, TLS and .p12 files that WebCrypto does not handle':
        '在浏览器中运行 OpenSSL {major}：处理 WebCrypto 不支持的证书、TLS 和 .p12 文件',
    "WebCrypto hashes, signs and encrypts, but it reads no certificates, opens no .p12 files and speaks no TLS. These apps run OpenSSL {version} itself, compiled by crossbind: they make keys and certificates, post-quantum ML-DSA ones included, run a TLS 1.3 handshake between two OpenSSL endpoints in the tab with OpenSSL's default hybrid ML-KEM key exchange and Encrypted Client Hello, and open .p12 files, old RC2-40 ones too. OpenSSL is Apache-2.0.":
        'WebCrypto 能计算哈希、签名和加密，但它不能读取证书，不能打开 .p12 文件，也不支持 TLS。这些应用运行由 crossbind 编译的 OpenSSL {version} 本身：它们能生成密钥和证书（包括后量子的 ML-DSA 密钥和证书），在标签页中的两个 OpenSSL 端点之间，使用 OpenSSL 默认的混合 ML-KEM 密钥交换和 Encrypted Client Hello 完成 TLS 1.3 握手，还能打开 .p12 文件，包括旧式的 RC2-40 文件。OpenSSL 采用 Apache-2.0 许可证。',
    'The coordinate engine behind QGIS and PostGIS, in your browser': 'QGIS 和 PostGIS 背后的坐标引擎，在你的浏览器中运行',
    "PROJ is the library GDAL, QGIS, PostGIS and pyproj call to convert coordinates between reference systems. These apps run PROJ {version}, compiled by crossbind, with the EPSG registry in its proj.db: any projected CRS drawn with what it distorts, a .prj traced to its EPSG code and to every transformation path PROJ knows, and the shortest flight route next to the one that holds a compass heading. proj.db, PROJ's 10-megabyte database, is most of the download.":
        'PROJ 是 GDAL、QGIS、PostGIS 和 pyproj 在参考系之间转换坐标时调用的库。这些应用运行由 crossbind 编译的 PROJ {version}，并带有 proj.db 中的 EPSG 注册表：绘制任意投影坐标系及其变形情况，把 .prj 追溯到它的 EPSG 代码以及 PROJ 所知的每条转换路径，并把最短的飞行航线与保持罗盘方位不变的航线并排展示。下载内容的大部分是 PROJ 的 10 MB 数据库 proj.db。',
    'SpatiaLite in your browser: spatial SQL, routing and GeoPackage, with no server':
        '在浏览器中运行 SpatiaLite：空间 SQL、路径规划和 GeoPackage，无需服务器',
    "SpatiaLite adds PostGIS-style spatial SQL to SQLite: spatial indexes, joins, reprojection and routing in one database file. These apps run SpatiaLite {version}, compiled by crossbind with GEOS, PROJ and SQLite: a SQL playground that draws what each query returns, shortest paths around the streets you close, and a GeoPackage that GDAL and QGIS open. PROJ's database, which ST_Transform reads, is 10.2 MB of the download. This build leaves out RTTOPO, which would make SpatiaLite GPL-only, so ST_MakeValid is GeosMakeValid here.":
        'SpatiaLite 为 SQLite 加入了 PostGIS 风格的空间 SQL：在一个数据库文件中实现空间索引、连接、重投影和路径规划。这些应用运行由 crossbind 与 GEOS、PROJ 和 SQLite 一起编译的 SpatiaLite {version}：一个能把每个查询的返回结果绘制出来的 SQL 演练场，一个能绕开你所封闭街道的最短路径功能，以及一个 GDAL 和 QGIS 都能打开的 GeoPackage。ST_Transform 读取的 PROJ 数据库占下载内容中的 10.2 MB。这个构建没有包含 RTTOPO，因为它会让 SpatiaLite 只能以 GPL 许可证使用，所以这里的 ST_MakeValid 就是 GeosMakeValid。',
    'SQLite in your browser, with your C++ running beside it': '在浏览器中运行 SQLite，你的 C++ 代码也在旁边运行',
    'These apps run SQLite {version}, compiled by crossbind, next to small C++ wrappers: a BM25 ranking function that FTS4 lacks, an R*Tree timed against a B-tree and a table scan, and a read-only explorer for database files you open.':
        '这些应用运行由 crossbind 编译的 SQLite {version}，以及几个小型 C++ 包装代码：一个 FTS4 所缺少的 BM25 排序函数，一个与 B 树和全表扫描进行计时对比的 R*Tree，以及一个用于浏览你所打开数据库文件的只读浏览器。',
    'TIFF in any browser, from fax pages to float elevation models': '在任何浏览器中查看 TIFF：从传真页面到浮点高程模型',
    'MDN lists Safari as the only browser that shows TIFF images by itself. These apps run libtiff, compiled by crossbind: they open multi-page, 16-bit and float TIFFs with their tags, turn page photos into one fax-grade archive, and compare every codec on scientific rasters.':
        '根据 MDN 的列表，Safari 是唯一能自行显示 TIFF 图像的浏览器。这些应用运行由 crossbind 编译的 libtiff：它们能打开多页、16 位和浮点 TIFF 并显示它们的标签，把页面照片转换为一份传真级的归档文件，并在科学栅格数据上比较每种编解码器。',
    'WebP encoding with the controls a canvas does not have': '带有 canvas 所没有的控制选项的 WebP 编码',
    "Every current browser displays WebP, but a canvas can only encode it at a quality, and Safari's canvas cannot encode it at all. These apps run libwebp {version} itself, compiled by crossbind: they show what each quality costs and gives away, fit a sticker under a byte budget, and decode a file as its bytes arrive.":
        '当前所有浏览器都能显示 WebP，但 canvas 只能按一个质量值编码它，而 Safari 的 canvas 根本无法编码 WebP。这些应用运行由 crossbind 编译的 libwebp {version} 本身：它们能展示每种质量的代价和损失，把贴纸压缩到字节上限以内，并在文件的字节到达时就开始解码。',
    'zlib in your browser, with the controls CompressionStream leaves out':
        '在浏览器中运行 zlib，提供 CompressionStream 所缺少的控制选项',
    'Browsers gzip and gunzip with CompressionStream, but it takes no level, no dictionary and no header fields, and it can only start at the first byte. These apps run the upstream zlib {version}, compiled by crossbind: they jump into the middle of a big .gz, shrink PNGs without touching a pixel, and read ZIP-based files one entry at a time.':
        '浏览器用 CompressionStream 进行 gzip 压缩和解压，但它不接受压缩级别、字典和头字段，而且只能从第一个字节开始。这些应用运行由 crossbind 编译的上游 zlib {version}：它们能直接跳到大型 .gz 文件的中间，在不改动任何像素的情况下缩小 PNG，并逐个条目地读取基于 ZIP 的文件。',
    'zstd in your browser, including what no browser API does': '在浏览器中运行 zstd，包括任何浏览器 API 都做不到的事',
    'Browsers decode zstd on the network, but none gives JavaScript a zstd compressor by default. These apps run the upstream C library, compiled by crossbind: they train dictionaries, send an update as its difference from the last version, and stream .tar.zst archives.':
        '浏览器会在网络传输中解码 zstd，但默认情况下没有任何浏览器为 JavaScript 提供 zstd 压缩器。这些应用运行由 crossbind 编译的上游 C 库：它们能训练字典，以与上一版本之间的差异形式发送更新，并以流的方式处理 .tar.zst 归档。',
    '{x}, {y}': '{x}, {y}',
};
