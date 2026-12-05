// The gdal demo apps (src/apps/gdal.jsx, src/apps/gdal/shared.jsx, src/apps/gdal/converter.jsx, src/apps/gdal/terrain.jsx, src/apps/gdal/polygons.jsx) in Polish, keyed by the English.
export default {
    'GDAL is MIT; this module also links GEOS and libiconv, which are LGPL:':
        'GDAL jest na licencji MIT; ten moduł linkuje też biblioteki GEOS i libiconv na licencji LGPL:',
    'GEOS source': 'Kod źródłowy biblioteki GEOS',
    'libiconv source': 'Kod źródłowy biblioteki libiconv',
    'Keep the source CRS': 'Zachowaj źródłowy układ współrzędnych',
    'WGS 84, longitude and latitude': 'WGS 84, długość i szerokość geograficzna',
    'Web Mercator, as web maps use': 'Web Mercator, jak w mapach internetowych',
    'UTM zone of the data': 'Strefa UTM danych',
    'Another CRS': 'Inny układ współrzędnych',
    'no CRS': 'brak układu współrzędnych',
    'custom CRS': 'niestandardowy układ współrzędnych',
    'the data has no geometry to place in a UTM zone': 'dane nie mają geometrii, którą można umieścić w strefie UTM',
    'the data is not in longitude and latitude, so its UTM zone is unknown':
        'dane nie są zapisane w długości i szerokości geograficznej, więc ich strefa UTM jest nieznana',
    'No geometry to draw.': 'Brak geometrii do narysowania.',
    'The layers drawn': 'Narysowane warstwy',
    layer: 'warstwa',
    geometry: 'geometria',
    features: 'obiekty',
    fields: 'pola',
    'Drop a Shapefile (its parts or a zip), a GeoPackage, KML, GPX, GeoJSON, FlatGeobuf, DXF, CSV, an Excel or OpenDocument sheet, MapInfo TAB, GML, PMTiles or an Esri File Geodatabase, and take it away as another of them, in another coordinate system, filtered by a SQL condition. GDAL does what its ogr2ogr tool does, on this device; the file is never uploaded.':
        'Upuść plik Shapefile (jego części lub archiwum zip), GeoPackage, KML, GPX, GeoJSON, FlatGeobuf, DXF lub CSV, arkusz Excel lub OpenDocument, plik MapInfo TAB, GML lub PMTiles albo bazę Esri File Geodatabase i pobierz wynik w innym z tych formatów, w innym układzie współrzędnych, przefiltrowany warunkiem SQL. GDAL robi to samo co jego narzędzie ogr2ogr, na tym urządzeniu; plik nigdy nie jest wysyłany.',
    'Open your own files': 'Otwórz własne pliki',
    'Or drop them here. Give a Shapefile all its parts (.shp, .shx, .dbf, .prj) or a zip of them. The sample is a GeoPackage the module writes: eight Turkish cities, the lines between some of them and two regions.':
        'Albo upuść je tutaj. Plik Shapefile wymaga wszystkich części (.shp, .shx, .dbf, .prj) lub ich archiwum zip. Przykład to plik GeoPackage zapisywany przez moduł: osiem tureckich miast, linie między niektórymi z nich i dwa regiony.',
    'WRITE AS': 'ZAPISZ JAKO',
    'COORDINATE SYSTEM': 'UKŁAD WSPÓŁRZĘDNYCH',
    'CRS AS EPSG:CODE, WKT OR PROJ': 'UKŁAD WSPÓŁRZĘDNYCH JAKO EPSG:KOD, WKT LUB PROJ',
    LAYERS: 'WARSTWY',
    'All {count} layers': 'Wszystkie warstwy ({count})',
    'ONLY FEATURES WHERE (OPTIONAL SQL)': 'TYLKO OBIEKTY SPEŁNIAJĄCE WARUNEK (OPCJONALNY SQL)',
    'The condition applies to every layer written, so each needs the fields it names; pick one layer otherwise.':
        'Warunek dotyczy każdej zapisywanej warstwy, więc każda musi mieć pola, które on wymienia; w przeciwnym razie wybierz jedną warstwę.',
    Convert: 'Konwertuj',
    '{count} files zipped': {
        one: '{count} plik w archiwum zip',
        few: '{count} pliki w archiwum zip',
        many: '{count} plików w archiwum zip',
        other: '{count} pliku w archiwum zip',
    },
    Download: 'Pobierz',
    "Drawn in WGS 84 from GDAL's own GeoJSON output, at most {count} features a layer. Formats this page registered: {formats}.": {
        one:
            'Narysowano w układzie WGS 84 na podstawie wyjścia GeoJSON samej biblioteki GDAL, najwyżej {count} obiekt na warstwę. Formaty zarejestrowane przez tę stronę: {formats}.',
        few:
            'Narysowano w układzie WGS 84 na podstawie wyjścia GeoJSON samej biblioteki GDAL, najwyżej {count} obiekty na warstwę. Formaty zarejestrowane przez tę stronę: {formats}.',
        many:
            'Narysowano w układzie WGS 84 na podstawie wyjścia GeoJSON samej biblioteki GDAL, najwyżej {count} obiektów na warstwę. Formaty zarejestrowane przez tę stronę: {formats}.',
        other:
            'Narysowano w układzie WGS 84 na podstawie wyjścia GeoJSON samej biblioteki GDAL, najwyżej {count} obiektu na warstwę. Formaty zarejestrowane przez tę stronę: {formats}.',
    },
    'Open the sample or a file of your own to see its layers, then convert it.':
        'Otwórz przykład lub własny plik, aby zobaczyć jego warstwy, a potem go skonwertuj.',
    'Colour relief': 'Barwna rzeźba terenu',
    Hillshade: 'Cieniowanie',
    Slope: 'Nachylenie',
    Aspect: 'Ekspozycja',
    Roughness: 'Szorstkość',
    'Height coloured from green lowlands to white peaks, then shaded by a hillshade.':
        'Wysokość w barwach od zielonych nizin po białe szczyty, z nałożonym cieniowaniem.',
    'gdaldem hillshade: grey levels for the light falling on each cell from the chosen direction.':
        'gdaldem hillshade: odcienie szarości dla światła padającego na każdą komórkę z wybranego kierunku.',
    'gdaldem slope in degrees, from white (flat) to dark red (steep).':
        'gdaldem slope w stopniach, od bieli (płasko) po ciemną czerwień (stromo).',
    'gdaldem aspect: the compass direction each slope faces, as a colour wheel.':
        'gdaldem aspect: kierunek geograficzny, w który zwrócony jest każdy stok, jako koło barw.',
    'gdaldem roughness: the largest height difference between a cell and its eight neighbours.':
        'gdaldem roughness: największa różnica wysokości między komórką a jej ośmioma sąsiadami.',
    'gdaldem TPI: a cell against the mean of its neighbours; ridges are red, valleys blue.':
        'gdaldem TPI: komórka względem średniej jej sąsiadów; grzbiety są czerwone, doliny niebieskie.',
    None: 'Brak',
    'a person, 2 m': 'osoba, 2 m',
    'a tower, 10 m': 'wieża, 10 m',
    'a mast, 50 m': 'maszt, 50 m',
    "The module generates a 15 km landscape and GDAL analyses it in the page: the gdaldem products, contour lines at the interval you pick, and a viewshed from any point you click, with the Earth's curvature. Every product downloads as a georeferenced GeoTIFF.":
        'Moduł generuje 15-kilometrowy krajobraz, a GDAL analizuje go na stronie: produkty gdaldem, warstwice w wybranym odstępie i pole widzenia z dowolnego klikniętego punktu, z uwzględnieniem krzywizny Ziemi. Każdy produkt można pobrać jako GeoTIFF z georeferencją.',
    'Generate again': 'Wygeneruj ponownie',
    'Generate the terrain': 'Wygeneruj teren',
    'A different landscape': 'Inny krajobraz',
    Product: 'Produkt',
    'LIGHT FROM {angle}°': 'ŚWIATŁO Z KIERUNKU {angle}°',
    'CONTOUR LINES EVERY': 'WARSTWICE CO',
    OBSERVER: 'OBSERWATOR',
    'Click the map to place the observer. The terrain is gradient noise from seed {seed}, 512 × 512 cells of 30 m placed in UTM zone 35N; it is not a real place.':
        'Kliknij mapę, aby umieścić obserwatora. Teren to szum gradientowy z ziarna {seed}, 512 × 512 komórek po 30 m umieszczonych w strefie UTM 35N; to nie jest prawdziwe miejsce.',
    'Download the elevation model': 'Pobierz model wysokościowy',
    'Download the {product}': 'Pobierz raster: {product}',
    'The terrain; click to place an observer': 'Teren; kliknij, aby umieścić obserwatora',
    elevation: 'wysokość',
    'contour lines, every {step} m': 'warstwice co {step} m',
    'contour lines': 'warstwice',
    click: 'kliknij',
    'of the ground is seen from {height} m': 'terenu widać z wysokości {height} m',
    'the map for a viewshed': 'mapę, aby wyznaczyć pole widzenia',
    'render {ms} ms': 'renderowanie {ms} ms',
    'contours {ms} ms': 'warstwice {ms} ms',
    'viewshed {ms} ms': 'pole widzenia {ms} ms',
    'model {ms} ms': 'model {ms} ms',
    'Generate the terrain to see it shaded, measured and contoured.':
        'Wygeneruj teren, aby zobaczyć go z cieniowaniem, pomiarami i warstwicami.',
    'Keep every pixel': 'Zachowaj każdy piksel',
    'Under 5 pixels': 'Poniżej 5 pikseli',
    'Under 20 pixels': 'Poniżej 20 pikseli',
    'Under 80 pixels': 'Poniżej 80 pikseli',
    'None: pixel edges': 'Brak: krawędzie pikseli',
    '0.75 pixel': '0,75 piksela',
    '1.5 pixels': '1,5 piksela',
    '3 pixels': '3 piksele',
    'DXF for CAD': 'DXF dla CAD',
    'Paint on the grid, or keep the sample. GDAL removes the specks below a size you pick, traces every region of ink into a polygon with its holes, simplifies the staircase edges and saves the result as GeoJSON, GeoPackage, Shapefile or DXF. The same calls turn classified satellite images and scanned maps into vector layers.':
        'Maluj na siatce albo zostaw przykład. GDAL usuwa plamki mniejsze niż wybrany rozmiar, zamienia każdy obszar tuszu w poligon z jego dziurami, upraszcza schodkowe krawędzie i zapisuje wynik jako GeoJSON, GeoPackage, Shapefile lub DXF. Te same wywołania zamieniają sklasyfikowane zdjęcia satelitarne i zeskanowane mapy w warstwy wektorowe.',
    Brush: 'Pędzel',
    Paint: 'Maluj',
    Erase: 'Wymaż',
    'SIZE {value}': 'ROZMIAR {value}',
    'A 128 by 128 grid to paint on': 'Siatka 128 na 128 do malowania',
    Clear: 'Wyczyść',
    'REMOVE SPECKS': 'USUŃ PLAMKI',
    'SIMPLIFY BY': 'UPROŚĆ O',
    'Trace the polygons': 'Wyznacz poligony',
    'The traced polygons': 'Wyznaczone poligony',
    polygons: {
        one: 'poligon',
        few: 'poligony',
        many: 'poligonów',
        other: 'poligonu',
    },
    holes: {
        one: 'dziura',
        few: 'dziury',
        many: 'dziur',
        other: 'dziury',
    },
    'areas in pixels: {list}': 'powierzchnie w pikselach: {list}',
    'SAVE AS': 'ZAPISZ JAKO',
    'Trace the polygons to see them drawn over the grid, with their areas.':
        'Wyznacz poligony, aby zobaczyć je narysowane na siatce wraz z ich powierzchniami.',
};
