// The spatialite demo apps (src/apps/spatialite.jsx, src/apps/spatialite/shared.jsx, src/apps/spatialite/playground.jsx, src/apps/spatialite/routing.jsx, src/apps/spatialite/geopackage.jsx) in German, keyed by the English.
export default {
    'Runs SpatiaLite, licensed MPL-1.1, GPL-2.0+ or LGPL-2.1+ at your choice, with GEOS and GNU libiconv under the LGPL:':
        'Führt SpatiaLite aus, nach deiner Wahl unter MPL-1.1, GPL-2.0+ oder LGPL-2.1+ lizenziert, mit GEOS und GNU libiconv unter der LGPL:',
    'Points per hexagon': 'Punkte pro Sechseck',
    'Five nearest to Ankara': 'Fünf nächste zu Ankara',
    'Within 25 km of Istanbul': 'Im Umkreis von 25 km um Istanbul',
    "Izmir's parks, 5 km around": 'Parks in Izmir, 5 km Umkreis',
    "Ankara's schools, Voronoi": 'Schulen in Ankara, Voronoi',
    'Bursa in UTM zone 35N': 'Bursa in UTM-Zone 35N',
    '{count} statement ran; none returned rows.': '{count} Anweisung ausgeführt; keine hat Zeilen geliefert.',
    '{count} statements ran; none returned rows.': '{count} Anweisungen ausgeführt; keine hat Zeilen geliefert.',
    'PostGIS-style SQL in a SpatiaLite database inside this tab, over 2,000 points of interest generated around twelve Turkish cities. Pick a query or write your own: a spatial join through the R*Tree index, nearest neighbours with KNN2, buffers merged with ST_Union, Voronoi cells, a transform to UTM. Every geometry the query returns is drawn above its rows.':
        'SQL im Stil von PostGIS in einer SpatiaLite-Datenbank in diesem Tab, über 2.000 generierte interessante Orte rund um zwölf türkische Städte. Wähle eine Abfrage oder schreibe eine eigene: ein räumlicher Join über den R*Tree-Index, nächste Nachbarn mit KNN2, mit ST_Union vereinigte Puffer, Voronoi-Zellen, eine Transformation nach UTM. Jede Geometrie, die die Abfrage liefert, wird über ihren Zeilen gezeichnet.',
    QUERIES: 'ABFRAGEN',
    'Run the query': 'Abfrage ausführen',
    'Tables: pois (id, kind, city, geom), hexagons (id, geom) and cities (id, name, geom), all in EPSG:4326, with spatial indexes on pois and hexagons.':
        'Tabellen: pois (id, kind, city, geom), hexagons (id, geom) und cities (id, name, geom), alle in EPSG:4326, mit räumlichen Indizes auf pois und hexagons.',
    '{count} geometry from the query': '{count} Geometrie aus der Abfrage',
    '{count} geometries from the query': '{count} Geometrien aus der Abfrage',
    'Longitude and latitude; the grey dots are the 2,000 points.':
        'Länge und Breite; die grauen Punkte sind die 2.000 Orte.',
    'Projected coordinates, in metres.': 'Projizierte Koordinaten, in Metern.',
    'Shaded by {column}.': 'Eingefärbt nach {column}.',
    'The result has no geometry to draw.': 'Das Ergebnis hat keine Geometrie zum Zeichnen.',
    row: 'Zeile',
    rows: 'Zeilen',
    'geometries drawn': 'gezeichnete Geometrien',
    'query in this tab': 'Abfrage in diesem Tab',
    'The table shows the first {count} of {total} rows.': 'Die Tabelle zeigt die ersten {count} von {total} Zeilen.',
    'Run a query to see its rows and draw its geometries.':
        'Führe eine Abfrage aus, um ihre Zeilen zu sehen und ihre Geometrien zu zeichnen.',
    'The street grid with the fastest route and the route through the fewest streets':
        'Das Straßenraster mit der schnellsten Route und der Route durch die wenigsten Straßen',
    'Street {id}, {minutes} min': 'Straße {id}, {minutes} min',
    closed: 'gesperrt',
    'CreateRouting turns a table of streets into a routing network, and a SELECT on it returns the shortest path. This grid has 400 intersections and 718 two-way streets that take 1 to 2 minutes each; the darker a street, the slower. Click two intersections to route between them, click a street to close it: SpatiaLite rebuilds the network and the query runs again, all inside SQLite in this tab.':
        'CreateRouting macht aus einer Tabelle von Straßen ein Routing-Netz, und ein SELECT darauf liefert den kürzesten Weg. Dieses Raster hat 400 Kreuzungen und 718 Straßen in beide Richtungen, die je 1 bis 2 Minuten dauern; je dunkler eine Straße, desto langsamer. Klicke auf zwei Kreuzungen, um zwischen ihnen zu routen, klicke auf eine Straße, um sie zu sperren: SpatiaLite baut das Netz neu auf, und die Abfrage läuft erneut, alles in SQLite in diesem Tab.',
    'A is intersection {a}, B is {b}. The next intersection you click moves {end}.':
        'A ist Kreuzung {a}, B ist {b}. Die nächste Kreuzung, die du anklickst, versetzt {end}.',
    'The first route runs from the bottom-left corner to the top-right one.':
        'Die erste Route führt von der unteren linken Ecke zur oberen rechten.',
    Route: 'Route berechnen',
    'Reopen {count} street': '{count} Straße freigeben',
    'Reopen {count} streets': '{count} Straßen freigeben',
    'The solid line is the fastest route, by travel time; the dashed one passes the fewest streets. Closed streets are dashed and thin.':
        'Die durchgezogene Linie ist die schnellste Route nach Fahrzeit; die gestrichelte führt durch die wenigsten Straßen. Gesperrte Straßen sind gestrichelt und dünn.',
    'fastest, {count} street': 'schnellste, {count} Straße',
    'fastest, {count} streets': 'schnellste, {count} Straßen',
    '{count} street': '{count} Straße',
    '{count} streets': '{count} Straßen',
    'fewest, {minutes} min': 'wenigste Straßen, {minutes} min',
    'both routes': 'beide Routen',
    'CreateRouting, twice': 'CreateRouting, zweimal',
    'No route from A to B: SpatiaLite answers "{reason}". Reopen a street next to B.':
        'Keine Route von A nach B: SpatiaLite antwortet „{reason}“. Gib eine Straße neben B frei.',
    'Route to draw the street grid; then click intersections and streets.':
        'Berechne eine Route, um das Straßenraster zu zeichnen; klicke dann auf Kreuzungen und Straßen.',
    '{count} point': '{count} Punkt',
    '{count} polygon': '{count} Polygon',
    '{count} polygons': '{count} Polygone',
    'Pin {number}': 'Pin {number}',
    "GeoPackage is the OGC's one-file format for vector data, which GDAL and QGIS open as it is. This writes one with SpatiaLite's gpkg functions, from the generated points, their count per hexagon and the pins you drop on the map, then opens the file again to check it. GDAL's validate_gpkg.py passes the files it writes. Nothing leaves the tab until you download.":
        'GeoPackage ist das Ein-Datei-Format der OGC für Vektordaten, das GDAL und QGIS unverändert öffnen. Diese App schreibt eines mit den gpkg-Funktionen von SpatiaLite, aus den generierten Punkten, ihrer Anzahl pro Sechseck und den Pins, die du auf der Karte setzt, und öffnet die Datei dann erneut, um sie zu prüfen. validate_gpkg.py von GDAL lässt die Dateien, die sie schreibt, durch. Nichts verlässt den Tab, bis du herunterlädst.',
    'pois: the 2,000 generated points': 'pois: die 2.000 generierten Punkte',
    'hexbins: 53 hexagons with the number of points in each':
        'hexbins: 53 Sechsecke mit der Anzahl der Punkte in jedem',
    'pins: {count} pin from the map': 'pins: {count} Pin von der Karte',
    'pins: {count} pins from the map': 'pins: {count} Pins von der Karte',
    'pins: click the map to drop some': 'pins: Klicke auf die Karte, um welche zu setzen',
    "NEXT PIN'S NAME": 'NAME DES NÄCHSTEN PINS',
    remove: 'entfernen',
    'Build field.gpkg again': 'field.gpkg erneut bauen',
    'Build field.gpkg': 'field.gpkg bauen',
    'The hexagons and points, with your pins; click to drop a pin':
        'Die Sechsecke und Punkte mit deinen Pins; klicke, um einen Pin zu setzen',
    'Click the map to drop a pin, then build again.':
        'Klicke auf die Karte, um einen Pin zu setzen, und baue dann erneut.',
    '{count} layer': '{count} Layer',
    '{count} layers': '{count} Layer',
    '{count} feature': '{count} Objekt',
    '{count} features': '{count} Objekte',
    'written and reopened': 'geschrieben und wieder geöffnet',
    'every geometry a valid GeoPackage binary': 'jede Geometrie im gültigen GeoPackage-Binärformat',
    '{count} valid': '{count} gültig',
    'CheckGeoPackageMetaData() returned {result}. The header says {id}, the GeoPackage version SpatiaLite writes: GDAL reads it, and QGIS through GDAL.':
        'CheckGeoPackageMetaData() lieferte {result}. Der Header nennt {id}, die GeoPackage-Version, die SpatiaLite schreibt: GDAL liest sie, und QGIS über GDAL.',
    'Build the file to see the map, then drop pins on it and build again.':
        'Baue die Datei, um die Karte zu sehen, setze dann Pins darauf und baue erneut.',
};
