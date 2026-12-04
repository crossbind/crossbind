// The spatialite demo apps (src/apps/spatialite.jsx, src/apps/spatialite/shared.jsx, src/apps/spatialite/playground.jsx, src/apps/spatialite/routing.jsx, src/apps/spatialite/geopackage.jsx) in Spanish, keyed by the English.
export default {
    'Runs SpatiaLite, licensed MPL-1.1, GPL-2.0+ or LGPL-2.1+ at your choice, with GEOS and GNU libiconv under the LGPL:':
        'Ejecuta SpatiaLite, con licencia MPL-1.1, GPL-2.0+ o LGPL-2.1+ a tu elección, con GEOS y GNU libiconv bajo la LGPL:',
    'Points per hexagon': 'Puntos por hexágono',
    'Five nearest to Ankara': 'Los cinco más cercanos a Ankara',
    'Within 25 km of Istanbul': 'A menos de 25 km de Estambul',
    "Izmir's parks, 5 km around": 'Los parques de Esmirna, en 5 km a la redonda',
    "Ankara's schools, Voronoi": 'Las escuelas de Ankara, Voronoi',
    'Bursa in UTM zone 35N': 'Bursa en la zona UTM 35N',
    '{count} statement ran; none returned rows.': 'Se ejecutó {count} sentencia; ninguna devolvió filas.',
    '{count} statements ran; none returned rows.': 'Se ejecutaron {count} sentencias; ninguna devolvió filas.',
    'PostGIS-style SQL in a SpatiaLite database inside this tab, over 2,000 points of interest generated around twelve Turkish cities. Pick a query or write your own: a spatial join through the R*Tree index, nearest neighbours with KNN2, buffers merged with ST_Union, Voronoi cells, a transform to UTM. Every geometry the query returns is drawn above its rows.':
        'SQL al estilo de PostGIS en una base de datos SpatiaLite dentro de esta pestaña, sobre 2000 puntos de interés generados alrededor de doce ciudades turcas. Elige una consulta o escribe la tuya: una unión espacial mediante el índice R*Tree, vecinos más cercanos con KNN2, búferes fusionados con ST_Union, celdas de Voronoi, una transformación a UTM. Cada geometría que devuelve la consulta se dibuja encima de sus filas.',
    QUERIES: 'CONSULTAS',
    'Run the query': 'Ejecutar la consulta',
    'Tables: pois (id, kind, city, geom), hexagons (id, geom) and cities (id, name, geom), all in EPSG:4326, with spatial indexes on pois and hexagons.':
        'Tablas: pois (id, kind, city, geom), hexagons (id, geom) y cities (id, name, geom), todas en EPSG:4326, con índices espaciales en pois y hexagons.',
    '{count} geometry from the query': '{count} geometría de la consulta',
    '{count} geometries from the query': '{count} geometrías de la consulta',
    'Longitude and latitude; the grey dots are the 2,000 points.':
        'Longitud y latitud; los puntos grises son los 2000 puntos.',
    'Projected coordinates, in metres.': 'Coordenadas proyectadas, en metros.',
    'Shaded by {column}.': 'Sombreado según {column}.',
    'The result has no geometry to draw.': 'El resultado no tiene geometría que dibujar.',
    row: 'fila',
    rows: 'filas',
    'geometries drawn': 'geometrías dibujadas',
    'query in this tab': 'consulta en esta pestaña',
    'The table shows the first {count} of {total} rows.': 'La tabla muestra las primeras {count} de {total} filas.',
    'Run a query to see its rows and draw its geometries.':
        'Ejecuta una consulta para ver sus filas y dibujar sus geometrías.',
    'The street grid with the fastest route and the route through the fewest streets':
        'La cuadrícula de calles con la ruta más rápida y la ruta que pasa por menos calles',
    'Street {id}, {minutes} min': 'Calle {id}, {minutes} min',
    closed: 'cerrada',
    'CreateRouting turns a table of streets into a routing network, and a SELECT on it returns the shortest path. This grid has 400 intersections and 718 two-way streets that take 1 to 2 minutes each; the darker a street, the slower. Click two intersections to route between them, click a street to close it: SpatiaLite rebuilds the network and the query runs again, all inside SQLite in this tab.':
        'CreateRouting convierte una tabla de calles en una red de rutas, y un SELECT sobre ella devuelve el camino más corto. Esta cuadrícula tiene 400 intersecciones y 718 calles de doble sentido que se recorren en 1 a 2 minutos cada una; cuanto más oscura es una calle, más lenta. Haz clic en dos intersecciones para calcular la ruta entre ellas, y en una calle para cerrarla: SpatiaLite reconstruye la red y la consulta se vuelve a ejecutar, todo dentro de SQLite en esta pestaña.',
    'A is intersection {a}, B is {b}. The next intersection you click moves {end}.':
        'A es la intersección {a}, B es la {b}. La próxima intersección en la que hagas clic mueve {end}.',
    'The first route runs from the bottom-left corner to the top-right one.':
        'La primera ruta va de la esquina inferior izquierda a la superior derecha.',
    Route: 'Calcular la ruta',
    'Reopen {count} street': 'Reabrir {count} calle',
    'Reopen {count} streets': 'Reabrir {count} calles',
    'The solid line is the fastest route, by travel time; the dashed one passes the fewest streets. Closed streets are dashed and thin.':
        'La línea continua es la ruta más rápida, por tiempo de recorrido; la discontinua pasa por menos calles. Las calles cerradas son discontinuas y finas.',
    'fastest, {count} street': 'la más rápida, {count} calle',
    'fastest, {count} streets': 'la más rápida, {count} calles',
    '{count} street': '{count} calle',
    '{count} streets': '{count} calles',
    'fewest, {minutes} min': 'la de menos calles, {minutes} min',
    'both routes': 'ambas rutas',
    'CreateRouting, twice': 'CreateRouting, dos veces',
    'No route from A to B: SpatiaLite answers "{reason}". Reopen a street next to B.':
        'No hay ruta de A a B: SpatiaLite responde «{reason}». Reabre una calle junto a B.',
    'Route to draw the street grid; then click intersections and streets.':
        'Calcula la ruta para dibujar la cuadrícula de calles; después haz clic en intersecciones y calles.',
    '{count} point': '{count} punto',
    '{count} polygon': '{count} polígono',
    '{count} polygons': '{count} polígonos',
    'Pin {number}': 'Marcador {number}',
    "GeoPackage is the OGC's one-file format for vector data, which GDAL and QGIS open as it is. This writes one with SpatiaLite's gpkg functions, from the generated points, their count per hexagon and the pins you drop on the map, then opens the file again to check it. GDAL's validate_gpkg.py passes the files it writes. Nothing leaves the tab until you download.":
        'GeoPackage es el formato de un solo archivo del OGC para datos vectoriales, que GDAL y QGIS abren tal cual. Esto escribe uno con las funciones gpkg de SpatiaLite, a partir de los puntos generados, su recuento por hexágono y los marcadores que sueltes en el mapa, y después vuelve a abrir el archivo para comprobarlo. Los archivos que escribe pasan validate_gpkg.py de GDAL. Nada sale de la pestaña hasta que descargas.',
    'pois: the 2,000 generated points': 'pois: los 2000 puntos generados',
    'hexbins: 53 hexagons with the number of points in each':
        'hexbins: 53 hexágonos con el número de puntos de cada uno',
    'pins: {count} pin from the map': 'pins: {count} marcador del mapa',
    'pins: {count} pins from the map': 'pins: {count} marcadores del mapa',
    'pins: click the map to drop some': 'pins: haz clic en el mapa para soltar algunos',
    "NEXT PIN'S NAME": 'NOMBRE DEL PRÓXIMO MARCADOR',
    remove: 'quitar',
    'Build field.gpkg again': 'Volver a crear field.gpkg',
    'Build field.gpkg': 'Crear field.gpkg',
    'The hexagons and points, with your pins; click to drop a pin':
        'Los hexágonos y los puntos, con tus marcadores; haz clic para soltar un marcador',
    'Click the map to drop a pin, then build again.':
        'Haz clic en el mapa para soltar un marcador y después vuelve a crear el archivo.',
    '{count} layer': '{count} capa',
    '{count} layers': '{count} capas',
    '{count} feature': '{count} objeto espacial',
    '{count} features': '{count} objetos espaciales',
    'written and reopened': 'escrito y reabierto',
    'every geometry a valid GeoPackage binary': 'cada geometría es un binario GeoPackage válido',
    '{count} valid': '{count} válidas',
    'CheckGeoPackageMetaData() returned {result}. The header says {id}, the GeoPackage version SpatiaLite writes: GDAL reads it, and QGIS through GDAL.':
        'CheckGeoPackageMetaData() devolvió {result}. El encabezado dice {id}, la versión de GeoPackage que escribe SpatiaLite: GDAL la lee, y QGIS a través de GDAL.',
    'Build the file to see the map, then drop pins on it and build again.':
        'Crea el archivo para ver el mapa, y después suelta marcadores en él y vuelve a crearlo.',
};
