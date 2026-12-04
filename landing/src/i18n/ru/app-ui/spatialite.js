// The spatialite demo apps (src/apps/spatialite.jsx, src/apps/spatialite/shared.jsx, src/apps/spatialite/playground.jsx, src/apps/spatialite/routing.jsx, src/apps/spatialite/geopackage.jsx) in Russian, keyed by the English.
export default {
    'Runs SpatiaLite, licensed MPL-1.1, GPL-2.0+ or LGPL-2.1+ at your choice, with GEOS and GNU libiconv under the LGPL:':
        'Запускает SpatiaLite под лицензией MPL-1.1, GPL-2.0+ или LGPL-2.1+ на ваш выбор, с GEOS и GNU libiconv под LGPL:',
    'Points per hexagon': 'Точки по шестиугольникам',
    'Five nearest to Ankara': 'Пять ближайших к Анкаре',
    'Within 25 km of Istanbul': 'В пределах 25 km от Стамбула',
    "Izmir's parks, 5 km around": 'Парки Измира в радиусе 5 km',
    "Ankara's schools, Voronoi": 'Школы Анкары, Вороной',
    'Bursa in UTM zone 35N': 'Бурса в зоне UTM 35N',
    '{count} statements ran; none returned rows.': {
        one: 'Выполнен {count} запрос; ни один не вернул строк.',
        few: 'Выполнено {count} запроса; ни один не вернул строк.',
        many: 'Выполнено {count} запросов; ни один не вернул строк.',
        other: 'Выполнено {count} запроса; ни один не вернул строк.',
    },
    'PostGIS-style SQL in a SpatiaLite database inside this tab, over 2,000 points of interest generated around twelve Turkish cities. Pick a query or write your own: a spatial join through the R*Tree index, nearest neighbours with KNN2, buffers merged with ST_Union, Voronoi cells, a transform to UTM. Every geometry the query returns is drawn above its rows.':
        'SQL в стиле PostGIS в базе данных SpatiaLite внутри этой вкладки, по 2\u00a0000 точек интереса, сгенерированных вокруг двенадцати городов Турции. Выберите запрос или напишите свой: пространственное соединение через индекс R*Tree, ближайшие соседи через KNN2, буферы, объединённые ST_Union, ячейки Вороного, преобразование в UTM. Каждая геометрия, которую возвращает запрос, рисуется над его строками.',
    QUERIES: 'ЗАПРОСЫ',
    'Run the query': 'Выполнить запрос',
    'Tables: pois (id, kind, city, geom), hexagons (id, geom) and cities (id, name, geom), all in EPSG:4326, with spatial indexes on pois and hexagons.':
        'Таблицы: pois (id, kind, city, geom), hexagons (id, geom) и cities (id, name, geom), все в EPSG:4326, с пространственными индексами на pois и hexagons.',
    '{count} geometries from the query': {
        one: '{count} геометрия из запроса',
        few: '{count} геометрии из запроса',
        many: '{count} геометрий из запроса',
        other: '{count} геометрии из запроса',
    },
    'Longitude and latitude; the grey dots are the 2,000 points.':
        'Долгота и широта; серые точки\u00a0— это 2\u00a0000 точек.',
    'Projected coordinates, in metres.': 'Проецированные координаты в метрах.',
    'Shaded by {column}.': 'Окраска по {column}.',
    'The result has no geometry to draw.': 'В результате нет геометрии для рисования.',
    rows: {
        one: 'строка',
        few: 'строки',
        many: 'строк',
        other: 'строки',
    },
    'geometries drawn': 'нарисованные геометрии',
    'query in this tab': 'запрос в этой вкладке',
    'The table shows the first {count} of {total} rows.': 'В таблице показаны первые {count} из {total} строк.',
    'Run a query to see its rows and draw its geometries.':
        'Выполните запрос, чтобы увидеть его строки и нарисовать его геометрии.',
    'The street grid with the fastest route and the route through the fewest streets':
        'Сетка улиц с самым быстрым маршрутом и маршрутом через наименьшее число улиц',
    'Street {id}, {minutes} min': 'Улица {id}, {minutes} min',
    closed: 'закрыта',
    'CreateRouting turns a table of streets into a routing network, and a SELECT on it returns the shortest path. This grid has 400 intersections and 718 two-way streets that take 1 to 2 minutes each; the darker a street, the slower. Click two intersections to route between them, click a street to close it: SpatiaLite rebuilds the network and the query runs again, all inside SQLite in this tab.':
        'CreateRouting превращает таблицу улиц в сеть маршрутизации, а SELECT по ней возвращает кратчайший путь. В этой сетке 400 перекрёстков и 718 улиц с двусторонним движением, проезд по каждой занимает от 1 до 2 минут; чем темнее улица, тем она медленнее. Нажмите на два перекрёстка, чтобы проложить маршрут между ними, нажмите на улицу, чтобы закрыть её: SpatiaLite перестраивает сеть, и запрос выполняется снова\u00a0— всё внутри SQLite в этой вкладке.',
    'A is intersection {a}, B is {b}. The next intersection you click moves {end}.':
        'A\u00a0— перекрёсток {a}, B\u00a0— {b}. Следующий выбранный перекрёсток переместит {end}.',
    'The first route runs from the bottom-left corner to the top-right one.':
        'Первый маршрут идёт из левого нижнего угла в правый верхний.',
    Route: 'Проложить маршрут',
    'Reopen {count} streets': {
        one: 'Открыть снова {count} улицу',
        few: 'Открыть снова {count} улицы',
        many: 'Открыть снова {count} улиц',
        other: 'Открыть снова {count} улицы',
    },
    'The solid line is the fastest route, by travel time; the dashed one passes the fewest streets. Closed streets are dashed and thin.':
        'Сплошная линия\u00a0— самый быстрый маршрут по времени в пути; пунктирная проходит через наименьшее число улиц. Закрытые улицы показаны тонким пунктиром.',
    'fastest, {count} streets': {
        one: 'самый быстрый, {count} улица',
        few: 'самый быстрый, {count} улицы',
        many: 'самый быстрый, {count} улиц',
        other: 'самый быстрый, {count} улицы',
    },
    '{count} streets': {
        one: '{count} улица',
        few: '{count} улицы',
        many: '{count} улиц',
        other: '{count} улицы',
    },
    'fewest, {minutes} min': 'меньше всего улиц, {minutes} min',
    'both routes': 'оба маршрута',
    'CreateRouting, twice': 'CreateRouting, дважды',
    'No route from A to B: SpatiaLite answers "{reason}". Reopen a street next to B.':
        'Маршрута из A в B нет: SpatiaLite отвечает «{reason}». Откройте снова улицу рядом с B.',
    'Route to draw the street grid; then click intersections and streets.':
        'Проложите маршрут, чтобы нарисовать сетку улиц; затем нажимайте на перекрёстки и улицы.',
    '{count} polygons': {
        one: '{count} полигон',
        few: '{count} полигона',
        many: '{count} полигонов',
        other: '{count} полигона',
    },
    'Pin {number}': 'Метка {number}',
    "GeoPackage is the OGC's one-file format for vector data, which GDAL and QGIS open as it is. This writes one with SpatiaLite's gpkg functions, from the generated points, their count per hexagon and the pins you drop on the map, then opens the file again to check it. GDAL's validate_gpkg.py passes the files it writes. Nothing leaves the tab until you download.":
        'GeoPackage\u00a0— однофайловый формат OGC для векторных данных, который GDAL и QGIS открывают как есть. Это приложение записывает его функциями gpkg из SpatiaLite\u00a0— из сгенерированных точек, их количества в каждом шестиугольнике и меток, которые вы ставите на карте,\u00a0— а затем снова открывает файл, чтобы проверить его. Записанные им файлы проходят validate_gpkg.py из GDAL. Ничего не покидает вкладку, пока вы не скачаете файл.',
    'pois: the 2,000 generated points': 'pois: 2\u00a0000 сгенерированных точек',
    'hexbins: 53 hexagons with the number of points in each': 'hexbins: 53 шестиугольника с числом точек в каждом',
    'pins: {count} pins from the map': {
        one: 'pins: {count} метка с карты',
        few: 'pins: {count} метки с карты',
        many: 'pins: {count} меток с карты',
        other: 'pins: {count} метки с карты',
    },
    'pins: click the map to drop some': 'pins: нажмите на карту, чтобы поставить метки',
    "NEXT PIN'S NAME": 'ИМЯ СЛЕДУЮЩЕЙ МЕТКИ',
    remove: 'удалить',
    'Build field.gpkg again': 'Собрать field.gpkg заново',
    'Build field.gpkg': 'Собрать field.gpkg',
    'The hexagons and points, with your pins; click to drop a pin':
        'Шестиугольники и точки с вашими метками; нажмите, чтобы поставить метку',
    'Click the map to drop a pin, then build again.': 'Нажмите на карту, чтобы поставить метку, затем соберите заново.',
    '{count} layers': {
        one: '{count} слой',
        few: '{count} слоя',
        many: '{count} слоёв',
        other: '{count} слоя',
    },
    '{count} features': {
        one: '{count} объект',
        few: '{count} объекта',
        many: '{count} объектов',
        other: '{count} объекта',
    },
    'written and reopened': 'записан и открыт заново',
    'every geometry a valid GeoPackage binary': 'каждая геометрия\u00a0— валидный двоичный GeoPackage',
    '{count} valid': 'валидны: {count}',
    'CheckGeoPackageMetaData() returned {result}. The header says {id}, the GeoPackage version SpatiaLite writes: GDAL reads it, and QGIS through GDAL.':
        'CheckGeoPackageMetaData() вернула {result}. Заголовок указывает {id}\u00a0— версию GeoPackage, которую пишет SpatiaLite: GDAL её читает, а QGIS\u00a0— через GDAL.',
    'Build the file to see the map, then drop pins on it and build again.':
        'Соберите файл, чтобы увидеть карту, затем поставьте на неё метки и соберите заново.',
};
