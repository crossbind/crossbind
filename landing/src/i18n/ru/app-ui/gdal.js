// The gdal demo apps (src/apps/gdal.jsx, src/apps/gdal/shared.jsx, src/apps/gdal/converter.jsx, src/apps/gdal/terrain.jsx, src/apps/gdal/polygons.jsx) in Russian, keyed by the English.
export default {
    'GDAL is MIT; this module also links GEOS and libiconv, which are LGPL:':
        'GDAL распространяется под MIT; этот модуль также линкует GEOS и libiconv под LGPL:',
    'GEOS source': 'исходный код GEOS',
    'libiconv source': 'исходный код libiconv',
    'Keep the source CRS': 'Сохранить исходную СК',
    'WGS 84, longitude and latitude': 'WGS 84, долгота и широта',
    'Web Mercator, as web maps use': 'Web Mercator, как в веб-картах',
    'UTM zone of the data': 'Зона UTM данных',
    'Another CRS': 'Другая СК',
    'no CRS': 'без СК',
    'custom CRS': 'своя СК',
    'the data has no geometry to place in a UTM zone': 'в данных нет геометрии, которую можно поместить в зону UTM',
    'the data is not in longitude and latitude, so its UTM zone is unknown':
        'данные не в долготе и широте, поэтому их зона UTM неизвестна',
    'No geometry to draw.': 'Нечего рисовать.',
    'The layers drawn': 'Нарисованные слои',
    layer: 'слой',
    geometry: 'геометрия',
    features: 'объекты',
    fields: 'поля',
    'Drop a Shapefile (its parts or a zip), a GeoPackage, KML, GPX, GeoJSON, FlatGeobuf, DXF, CSV, an Excel or OpenDocument sheet, MapInfo TAB, GML, PMTiles or an Esri File Geodatabase, and take it away as another of them, in another coordinate system, filtered by a SQL condition. GDAL does what its ogr2ogr tool does, on this device; the file is never uploaded.':
        'Перетащите Shapefile (его части или zip), GeoPackage, KML, GPX, GeoJSON, FlatGeobuf, DXF, CSV, лист Excel или OpenDocument, MapInfo TAB, GML, PMTiles или Esri File Geodatabase и заберите его в другом из этих форматов, в другой системе координат, с фильтром по условию SQL. GDAL делает то же, что его инструмент ogr2ogr, на этом устройстве; файл никуда не загружается.',
    'Open your own files': 'Открыть свои файлы',
    'Or drop them here. Give a Shapefile all its parts (.shp, .shx, .dbf, .prj) or a zip of them. The sample is a GeoPackage the module writes: eight Turkish cities, the lines between some of them and two regions.':
        'Или перетащите их сюда. Для Shapefile дайте все его части (.shp, .shx, .dbf, .prj) или их zip. Образец\u00a0— GeoPackage, который записывает модуль: восемь городов Турции, линии между некоторыми из них и два региона.',
    'WRITE AS': 'ЗАПИСАТЬ КАК',
    'COORDINATE SYSTEM': 'СИСТЕМА КООРДИНАТ',
    'CRS AS EPSG:CODE, WKT OR PROJ': 'СК В ВИДЕ EPSG:КОД, WKT ИЛИ PROJ',
    LAYERS: 'СЛОИ',
    'All {count} layers': 'Все слои ({count})',
    'ONLY FEATURES WHERE (OPTIONAL SQL)': 'ТОЛЬКО ОБЪЕКТЫ, ГДЕ (НЕОБЯЗАТЕЛЬНЫЙ SQL)',
    'The condition applies to every layer written, so each needs the fields it names; pick one layer otherwise.':
        'Условие применяется к каждому записываемому слою, поэтому в каждом должны быть поля, которые оно называет; иначе выберите один слой.',
    Convert: 'Преобразовать',
    '{count} files zipped': {
        one: '{count} файл в zip',
        few: '{count} файла в zip',
        many: '{count} файлов в zip',
        other: '{count} файла в zip',
    },
    Download: 'Скачать',
    "Drawn in WGS 84 from GDAL's own GeoJSON output, at most {count} features a layer. Formats this page registered: {formats}.": {
        one:
            'Нарисовано в WGS 84 по собственному выводу GeoJSON из GDAL, не более {count} объекта на слой. Форматы, которые зарегистрировала эта страница: {formats}.',
        few:
            'Нарисовано в WGS 84 по собственному выводу GeoJSON из GDAL, не более {count} объектов на слой. Форматы, которые зарегистрировала эта страница: {formats}.',
        many:
            'Нарисовано в WGS 84 по собственному выводу GeoJSON из GDAL, не более {count} объектов на слой. Форматы, которые зарегистрировала эта страница: {formats}.',
        other:
            'Нарисовано в WGS 84 по собственному выводу GeoJSON из GDAL, не более {count} объекта на слой. Форматы, которые зарегистрировала эта страница: {formats}.',
    },
    'Open the sample or a file of your own to see its layers, then convert it.':
        'Откройте образец или свой файл, чтобы увидеть его слои, а затем преобразуйте его.',
    'Colour relief': 'Цветной рельеф',
    Hillshade: 'Отмывка рельефа',
    Slope: 'Уклон',
    Aspect: 'Экспозиция',
    Roughness: 'Шероховатость',
    'Height coloured from green lowlands to white peaks, then shaded by a hillshade.':
        'Высота окрашена от зелёных низин до белых вершин, а затем затенена отмывкой рельефа.',
    'gdaldem hillshade: grey levels for the light falling on each cell from the chosen direction.':
        'gdaldem hillshade: уровни серого для света, падающего на каждую ячейку с выбранного направления.',
    'gdaldem slope in degrees, from white (flat) to dark red (steep).':
        'gdaldem slope в градусах, от белого (ровно) до тёмно-красного (круто).',
    'gdaldem aspect: the compass direction each slope faces, as a colour wheel.':
        'gdaldem aspect: направление по компасу, куда обращён каждый склон, в виде цветового круга.',
    'gdaldem roughness: the largest height difference between a cell and its eight neighbours.':
        'gdaldem roughness: наибольшая разница высот между ячейкой и её восемью соседями.',
    'gdaldem TPI: a cell against the mean of its neighbours; ridges are red, valleys blue.':
        'gdaldem TPI: ячейка относительно среднего её соседей; хребты красные, долины синие.',
    None: 'Нет',
    'a person, 2 m': 'человек, 2 m',
    'a tower, 10 m': 'башня, 10 m',
    'a mast, 50 m': 'мачта, 50 m',
    "The module generates a 15 km landscape and GDAL analyses it in the page: the gdaldem products, contour lines at the interval you pick, and a viewshed from any point you click, with the Earth's curvature. Every product downloads as a georeferenced GeoTIFF.":
        'Модуль генерирует ландшафт 15 km, а GDAL анализирует его на странице: продукты gdaldem, изолинии с выбранным шагом и зона видимости из любой точки, на которую вы нажмёте, с учётом кривизны Земли. Каждый продукт скачивается как GeoTIFF с геопривязкой.',
    'Generate again': 'Сгенерировать заново',
    'Generate the terrain': 'Сгенерировать рельеф',
    'A different landscape': 'Другой ландшафт',
    Product: 'Продукт',
    'LIGHT FROM {angle}°': 'СВЕТ ПОД АЗИМУТОМ {angle}°',
    'CONTOUR LINES EVERY': 'ИЗОЛИНИИ ЧЕРЕЗ КАЖДЫЕ',
    OBSERVER: 'НАБЛЮДАТЕЛЬ',
    'Click the map to place the observer. The terrain is gradient noise from seed {seed}, 512 × 512 cells of 30 m placed in UTM zone 35N; it is not a real place.':
        'Нажмите на карту, чтобы поставить наблюдателя. Рельеф\u00a0— градиентный шум из зерна {seed}, 512 × 512 ячеек по 30 m в зоне UTM 35N; это не настоящее место.',
    'Download the elevation model': 'Скачать модель высот',
    'Download the {product}': 'Скачать: {product}',
    'The terrain; click to place an observer': 'Рельеф; нажмите, чтобы поставить наблюдателя',
    elevation: 'высота',
    'contour lines, every {step} m': 'изолинии через каждые {step} m',
    'contour lines': 'изолинии',
    click: 'нажмите',
    'of the ground is seen from {height} m': 'местности видно с высоты {height} m',
    'the map for a viewshed': 'на карту для зоны видимости',
    'render {ms} ms': 'отрисовка {ms} ms',
    'contours {ms} ms': 'изолинии {ms} ms',
    'viewshed {ms} ms': 'зона видимости {ms} ms',
    'model {ms} ms': 'модель {ms} ms',
    'Generate the terrain to see it shaded, measured and contoured.':
        'Сгенерируйте рельеф, чтобы увидеть его с отмывкой, измерениями и изолиниями.',
    'Keep every pixel': 'Сохранить каждый пиксель',
    'Under 5 pixels': 'Меньше 5 пикселей',
    'Under 20 pixels': 'Меньше 20 пикселей',
    'Under 80 pixels': 'Меньше 80 пикселей',
    'None: pixel edges': 'Нет: края пикселей',
    '0.75 pixel': '0,75 пикселя',
    '1.5 pixels': '1,5 пикселя',
    '3 pixels': '3 пикселя',
    'DXF for CAD': 'DXF для САПР',
    'Paint on the grid, or keep the sample. GDAL removes the specks below a size you pick, traces every region of ink into a polygon with its holes, simplifies the staircase edges and saves the result as GeoJSON, GeoPackage, Shapefile or DXF. The same calls turn classified satellite images and scanned maps into vector layers.':
        'Рисуйте на сетке или оставьте образец. GDAL удаляет пятнышки меньше выбранного размера, обводит каждую закрашенную область в полигон с дырами, упрощает ступенчатые края и сохраняет результат в GeoJSON, GeoPackage, Shapefile или DXF. Те же вызовы превращают классифицированные спутниковые снимки и сканы карт в векторные слои.',
    Brush: 'Кисть',
    Paint: 'Рисовать',
    Erase: 'Стирать',
    'SIZE {value}': 'РАЗМЕР {value}',
    'A 128 by 128 grid to paint on': 'Сетка 128 на 128 для рисования',
    Clear: 'Очистить',
    'REMOVE SPECKS': 'УДАЛИТЬ ПЯТНЫШКИ',
    'SIMPLIFY BY': 'УПРОСТИТЬ НА',
    'Trace the polygons': 'Обвести полигоны',
    'The traced polygons': 'Обведённые полигоны',
    polygons: {
        one: 'полигон',
        few: 'полигона',
        many: 'полигонов',
        other: 'полигона',
    },
    holes: {
        one: 'дыра',
        few: 'дыры',
        many: 'дыр',
        other: 'дыры',
    },
    'areas in pixels: {list}': 'площади в пикселях: {list}',
    'SAVE AS': 'СОХРАНИТЬ КАК',
    'Trace the polygons to see them drawn over the grid, with their areas.':
        'Обведите полигоны, чтобы увидеть их поверх сетки вместе с площадями.',
};
