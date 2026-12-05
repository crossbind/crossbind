// The spatialite demo apps (src/apps/spatialite.jsx, src/apps/spatialite/shared.jsx, src/apps/spatialite/playground.jsx, src/apps/spatialite/routing.jsx, src/apps/spatialite/geopackage.jsx) in Italian, keyed by the English.
export default {
    'Runs SpatiaLite, licensed MPL-1.1, GPL-2.0+ or LGPL-2.1+ at your choice, with GEOS and GNU libiconv under the LGPL:':
        'Esegue SpatiaLite, con licenza MPL-1.1, GPL-2.0+ o LGPL-2.1+ a tua scelta, con GEOS e GNU libiconv sotto LGPL:',
    'Points per hexagon': 'Punti per esagono',
    'Five nearest to Ankara': 'I cinque più vicini ad Ankara',
    'Within 25 km of Istanbul': 'Entro 25 km da Istanbul',
    "Izmir's parks, 5 km around": 'I parchi di Smirne, 5 km intorno',
    "Ankara's schools, Voronoi": 'Le scuole di Ankara, Voronoi',
    'Bursa in UTM zone 35N': 'Bursa nella zona UTM 35N',
    '{count} statement ran; none returned rows.': 'È stata eseguita {count} istruzione; nessuna ha restituito righe.',
    '{count} statements ran; none returned rows.':
        'Sono state eseguite {count} istruzioni; nessuna ha restituito righe.',
    'PostGIS-style SQL in a SpatiaLite database inside this tab, over 2,000 points of interest generated around twelve Turkish cities. Pick a query or write your own: a spatial join through the R*Tree index, nearest neighbours with KNN2, buffers merged with ST_Union, Voronoi cells, a transform to UTM. Every geometry the query returns is drawn above its rows.':
        'SQL in stile PostGIS in un database SpatiaLite dentro questa scheda, su 2000 punti di interesse generati attorno a dodici città turche. Scegli una query o scrivine una tua: un join spaziale tramite l’indice R*Tree, i vicini più prossimi con KNN2, buffer uniti con ST_Union, celle di Voronoi, una trasformazione in UTM. Ogni geometria restituita dalla query viene disegnata sopra le sue righe.',
    QUERIES: 'QUERY',
    'Run the query': 'Esegui la query',
    'Tables: pois (id, kind, city, geom), hexagons (id, geom) and cities (id, name, geom), all in EPSG:4326, with spatial indexes on pois and hexagons.':
        'Tabelle: pois (id, kind, city, geom), hexagons (id, geom) e cities (id, name, geom), tutte in EPSG:4326, con indici spaziali su pois e hexagons.',
    '{count} geometry from the query': '{count} geometria dalla query',
    '{count} geometries from the query': '{count} geometrie dalla query',
    'Longitude and latitude; the grey dots are the 2,000 points.':
        'Longitudine e latitudine; i puntini grigi sono i 2000 punti.',
    'Projected coordinates, in metres.': 'Coordinate proiettate, in metri.',
    'Shaded by {column}.': 'Colorato in base a {column}.',
    'The result has no geometry to draw.': 'Il risultato non ha geometrie da disegnare.',
    row: 'riga',
    rows: 'righe',
    'geometries drawn': 'geometrie disegnate',
    'query in this tab': 'query in questa scheda',
    'The table shows the first {count} of {total} rows.': 'La tabella mostra le prime {count} righe su {total}.',
    'Run a query to see its rows and draw its geometries.':
        'Esegui una query per vederne le righe e disegnarne le geometrie.',
    'The street grid with the fastest route and the route through the fewest streets':
        'La griglia stradale con il percorso più veloce e quello che attraversa meno strade',
    'Street {id}, {minutes} min': 'Strada {id}, {minutes} min',
    closed: 'chiusa',
    'CreateRouting turns a table of streets into a routing network, and a SELECT on it returns the shortest path. This grid has 400 intersections and 718 two-way streets that take 1 to 2 minutes each; the darker a street, the slower. Click two intersections to route between them, click a street to close it: SpatiaLite rebuilds the network and the query runs again, all inside SQLite in this tab.':
        'CreateRouting trasforma una tabella di strade in una rete per il calcolo dei percorsi, e una SELECT su di essa restituisce il percorso più breve. Questa griglia ha 400 incroci e 718 strade a doppio senso che richiedono da 1 a 2 minuti ciascuna; più una strada è scura, più è lenta. Fai clic su due incroci per calcolare il percorso tra loro, fai clic su una strada per chiuderla: SpatiaLite ricostruisce la rete e la query viene eseguita di nuovo, tutto dentro SQLite in questa scheda.',
    'A is intersection {a}, B is {b}. The next intersection you click moves {end}.':
        'A è l’incrocio {a}, B è {b}. Il prossimo incrocio su cui fai clic sposta {end}.',
    'The first route runs from the bottom-left corner to the top-right one.':
        'Il primo percorso va dall’angolo in basso a sinistra a quello in alto a destra.',
    Route: 'Calcola il percorso',
    'Reopen {count} street': 'Riapri {count} strada',
    'Reopen {count} streets': 'Riapri {count} strade',
    'The solid line is the fastest route, by travel time; the dashed one passes the fewest streets. Closed streets are dashed and thin.':
        'La linea continua è il percorso più veloce, per tempo di percorrenza; quella tratteggiata attraversa meno strade. Le strade chiuse sono tratteggiate e sottili.',
    'fastest, {count} street': 'il più veloce, {count} strada',
    'fastest, {count} streets': 'il più veloce, {count} strade',
    '{count} street': '{count} strada',
    '{count} streets': '{count} strade',
    'fewest, {minutes} min': 'con meno strade, {minutes} min',
    'both routes': 'entrambi i percorsi',
    'CreateRouting, twice': 'CreateRouting, due volte',
    'No route from A to B: SpatiaLite answers "{reason}". Reopen a street next to B.':
        'Nessun percorso da A a B: SpatiaLite risponde «{reason}». Riapri una strada vicino a B.',
    'Route to draw the street grid; then click intersections and streets.':
        'Calcola il percorso per disegnare la griglia stradale; poi fai clic su incroci e strade.',
    '{count} point': '{count} punto',
    '{count} polygon': '{count} poligono',
    '{count} polygons': '{count} poligoni',
    'Pin {number}': 'Segnaposto {number}',
    "GeoPackage is the OGC's one-file format for vector data, which GDAL and QGIS open as it is. This writes one with SpatiaLite's gpkg functions, from the generated points, their count per hexagon and the pins you drop on the map, then opens the file again to check it. GDAL's validate_gpkg.py passes the files it writes. Nothing leaves the tab until you download.":
        'GeoPackage è il formato a file singolo dell’OGC per i dati vettoriali, che GDAL e QGIS aprono così com’è. Questa app ne scrive uno con le funzioni gpkg di SpatiaLite, dai punti generati, dal loro conteggio per esagono e dai segnaposto che metti sulla mappa, poi riapre il file per verificarlo. I file che scrive superano validate_gpkg.py di GDAL. Nulla lascia la scheda finché non scarichi.',
    'pois: the 2,000 generated points': 'pois: i 2000 punti generati',
    'hexbins: 53 hexagons with the number of points in each': 'hexbins: 53 esagoni con il numero di punti in ciascuno',
    'pins: {count} pin from the map': 'pins: {count} segnaposto dalla mappa',
    'pins: {count} pins from the map': 'pins: {count} segnaposto dalla mappa',
    'pins: click the map to drop some': 'pins: fai clic sulla mappa per metterne qualcuno',
    "NEXT PIN'S NAME": 'NOME DEL PROSSIMO SEGNAPOSTO',
    remove: 'rimuovi',
    'Build field.gpkg again': 'Crea di nuovo field.gpkg',
    'Build field.gpkg': 'Crea field.gpkg',
    'The hexagons and points, with your pins; click to drop a pin':
        'Gli esagoni e i punti, con i tuoi segnaposto; fai clic per mettere un segnaposto',
    'Click the map to drop a pin, then build again.':
        'Fai clic sulla mappa per mettere un segnaposto, poi crea di nuovo il file.',
    '{count} layer': '{count} layer',
    '{count} layers': '{count} layer',
    '{count} feature': '{count} elemento',
    '{count} features': '{count} elementi',
    'written and reopened': 'scritto e riaperto',
    'every geometry a valid GeoPackage binary': 'ogni geometria è un binario GeoPackage valido',
    '{count} valid': 'valide: {count}',
    'CheckGeoPackageMetaData() returned {result}. The header says {id}, the GeoPackage version SpatiaLite writes: GDAL reads it, and QGIS through GDAL.':
        'CheckGeoPackageMetaData() ha restituito {result}. L’intestazione dice {id}, la versione di GeoPackage che scrive SpatiaLite: GDAL la legge, e QGIS tramite GDAL.',
    'Build the file to see the map, then drop pins on it and build again.':
        'Crea il file per vedere la mappa, poi mettici dei segnaposto e crealo di nuovo.',
};
