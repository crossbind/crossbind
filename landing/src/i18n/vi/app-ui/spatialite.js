// The spatialite demo apps (src/apps/spatialite.jsx, src/apps/spatialite/shared.jsx, src/apps/spatialite/playground.jsx, src/apps/spatialite/routing.jsx, src/apps/spatialite/geopackage.jsx) in Vietnamese, keyed by the English.
export default {
    'Runs SpatiaLite, licensed MPL-1.1, GPL-2.0+ or LGPL-2.1+ at your choice, with GEOS and GNU libiconv under the LGPL:':
        'Chạy SpatiaLite, dùng giấy phép MPL-1.1, GPL-2.0+ hoặc LGPL-2.1+ tùy bạn chọn, cùng GEOS và GNU libiconv theo LGPL:',
    'Points per hexagon': 'Số điểm mỗi hình lục giác',
    'Five nearest to Ankara': 'Năm điểm gần Ankara nhất',
    'Within 25 km of Istanbul': 'Trong phạm vi 25 km quanh Istanbul',
    "Izmir's parks, 5 km around": 'Công viên ở Izmir, bán kính 5 km',
    "Ankara's schools, Voronoi": 'Trường học ở Ankara, Voronoi',
    'Bursa in UTM zone 35N': 'Bursa trong múi UTM 35N',
    '{count} statement ran; none returned rows.': 'Đã chạy {count} câu lệnh; không câu lệnh nào trả về dòng dữ liệu.',
    '{count} statements ran; none returned rows.': 'Đã chạy {count} câu lệnh; không câu lệnh nào trả về dòng dữ liệu.',
    'PostGIS-style SQL in a SpatiaLite database inside this tab, over 2,000 points of interest generated around twelve Turkish cities. Pick a query or write your own: a spatial join through the R*Tree index, nearest neighbours with KNN2, buffers merged with ST_Union, Voronoi cells, a transform to UTM. Every geometry the query returns is drawn above its rows.':
        'SQL kiểu PostGIS trong một cơ sở dữ liệu SpatiaLite ngay trong tab này, trên hơn 2.000 điểm quan tâm được tạo quanh mười hai thành phố của Thổ Nhĩ Kỳ. Hãy chọn một truy vấn hoặc tự viết: một phép nối không gian qua chỉ mục R*Tree, các điểm lân cận gần nhất bằng KNN2, các vùng đệm được hợp nhất bằng ST_Union, các ô Voronoi, một phép chuyển sang UTM. Mọi hình học mà truy vấn trả về đều được vẽ phía trên các dòng của nó.',
    QUERIES: 'TRUY VẤN',
    'Run the query': 'Chạy truy vấn',
    'Tables: pois (id, kind, city, geom), hexagons (id, geom) and cities (id, name, geom), all in EPSG:4326, with spatial indexes on pois and hexagons.':
        'Các bảng: pois (id, kind, city, geom), hexagons (id, geom) và cities (id, name, geom), tất cả ở EPSG:4326, với chỉ mục không gian trên pois và hexagons.',
    '{count} geometry from the query': '{count} hình học từ truy vấn',
    '{count} geometries from the query': '{count} hình học từ truy vấn',
    'Longitude and latitude; the grey dots are the 2,000 points.': 'Kinh độ và vĩ độ; các chấm xám là 2.000 điểm.',
    'Projected coordinates, in metres.': 'Tọa độ phẳng, tính bằng mét.',
    'Shaded by {column}.': 'Tô màu theo {column}.',
    'The result has no geometry to draw.': 'Kết quả không có hình học nào để vẽ.',
    row: 'dòng',
    rows: 'dòng',
    'geometries drawn': 'hình học đã vẽ',
    'query in this tab': 'truy vấn trong tab này',
    'The table shows the first {count} of {total} rows.':
        'Bảng hiển thị {count} dòng đầu tiên trên tổng số {total} dòng.',
    'Run a query to see its rows and draw its geometries.':
        'Chạy một truy vấn để xem các dòng của nó và vẽ các hình học của nó.',
    'The street grid with the fastest route and the route through the fewest streets':
        'Lưới đường phố với tuyến nhanh nhất và tuyến đi qua ít con phố nhất',
    'Street {id}, {minutes} min': 'Phố {id}, {minutes} phút',
    closed: 'đã chặn',
    'CreateRouting turns a table of streets into a routing network, and a SELECT on it returns the shortest path. This grid has 400 intersections and 718 two-way streets that take 1 to 2 minutes each; the darker a street, the slower. Click two intersections to route between them, click a street to close it: SpatiaLite rebuilds the network and the query runs again, all inside SQLite in this tab.':
        'CreateRouting biến một bảng đường phố thành một mạng lưới tìm đường, và một câu SELECT trên đó trả về đường đi ngắn nhất. Lưới này có 400 giao lộ và 718 con phố hai chiều, mỗi phố mất 1 đến 2 phút; phố càng sẫm màu càng chậm. Nhấp vào hai giao lộ để tìm đường giữa chúng, nhấp vào một con phố để chặn nó: SpatiaLite dựng lại mạng lưới và truy vấn chạy lại, tất cả bên trong SQLite ngay trong tab này.',
    'A is intersection {a}, B is {b}. The next intersection you click moves {end}.':
        'A là giao lộ {a}, B là {b}. Giao lộ tiếp theo bạn nhấp sẽ di chuyển {end}.',
    'The first route runs from the bottom-left corner to the top-right one.':
        'Tuyến đầu tiên chạy từ góc dưới bên trái đến góc trên bên phải.',
    Route: 'Tìm đường',
    'Reopen {count} street': 'Mở lại {count} con phố',
    'Reopen {count} streets': 'Mở lại {count} con phố',
    'The solid line is the fastest route, by travel time; the dashed one passes the fewest streets. Closed streets are dashed and thin.':
        'Đường liền là tuyến nhanh nhất, theo thời gian di chuyển; đường nét đứt đi qua ít con phố nhất. Các con phố bị chặn có nét đứt và mảnh.',
    'fastest, {count} street': 'nhanh nhất, {count} con phố',
    'fastest, {count} streets': 'nhanh nhất, {count} con phố',
    '{count} street': '{count} con phố',
    '{count} streets': '{count} con phố',
    'fewest, {minutes} min': 'ít phố nhất, {minutes} phút',
    'both routes': 'cả hai tuyến',
    'CreateRouting, twice': 'CreateRouting, hai lần',
    'No route from A to B: SpatiaLite answers "{reason}". Reopen a street next to B.':
        'Không có đường từ A đến B: SpatiaLite trả lời "{reason}". Hãy mở lại một con phố cạnh B.',
    'Route to draw the street grid; then click intersections and streets.':
        'Tìm đường để vẽ lưới đường phố; sau đó nhấp vào giao lộ và con phố.',
    '{count} point': '{count} điểm',
    '{count} polygon': '{count} đa giác',
    '{count} polygons': '{count} đa giác',
    'Pin {number}': 'Ghim {number}',
    "GeoPackage is the OGC's one-file format for vector data, which GDAL and QGIS open as it is. This writes one with SpatiaLite's gpkg functions, from the generated points, their count per hexagon and the pins you drop on the map, then opens the file again to check it. GDAL's validate_gpkg.py passes the files it writes. Nothing leaves the tab until you download.":
        'GeoPackage là định dạng một file của OGC cho dữ liệu vector, thứ mà GDAL và QGIS mở được ngay. Công cụ này ghi một file bằng các hàm gpkg của SpatiaLite, từ các điểm được tạo ra, số điểm của chúng trong mỗi hình lục giác và các ghim bạn thả lên bản đồ, rồi mở lại file để kiểm tra. validate_gpkg.py của GDAL chấp nhận các file mà nó ghi. Không có gì rời khỏi tab cho đến khi bạn tải về.',
    'pois: the 2,000 generated points': 'pois: 2.000 điểm được tạo ra',
    'hexbins: 53 hexagons with the number of points in each': 'hexbins: 53 hình lục giác cùng số điểm trong mỗi hình',
    'pins: {count} pin from the map': 'pins: {count} ghim từ bản đồ',
    'pins: {count} pins from the map': 'pins: {count} ghim từ bản đồ',
    'pins: click the map to drop some': 'pins: nhấp vào bản đồ để thả vài ghim',
    "NEXT PIN'S NAME": 'TÊN CỦA GHIM TIẾP THEO',
    remove: 'xóa',
    'Build field.gpkg again': 'Build lại field.gpkg',
    'Build field.gpkg': 'Build field.gpkg',
    'The hexagons and points, with your pins; click to drop a pin':
        'Các hình lục giác và điểm, cùng các ghim của bạn; nhấp để thả một ghim',
    'Click the map to drop a pin, then build again.': 'Nhấp vào bản đồ để thả một ghim, rồi build lại.',
    '{count} layer': '{count} lớp',
    '{count} layers': '{count} lớp',
    '{count} feature': '{count} đối tượng',
    '{count} features': '{count} đối tượng',
    'written and reopened': 'đã ghi và mở lại',
    'every geometry a valid GeoPackage binary': 'mọi hình học đều là GeoPackage binary hợp lệ',
    '{count} valid': '{count} hợp lệ',
    'CheckGeoPackageMetaData() returned {result}. The header says {id}, the GeoPackage version SpatiaLite writes: GDAL reads it, and QGIS through GDAL.':
        'CheckGeoPackageMetaData() trả về {result}. Header ghi {id}, phiên bản GeoPackage mà SpatiaLite ghi: GDAL đọc được nó, và QGIS đọc qua GDAL.',
    'Build the file to see the map, then drop pins on it and build again.':
        'Build file để xem bản đồ, rồi thả ghim lên đó và build lại.',
};
