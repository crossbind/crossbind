// The spatialite demo apps (src/apps/spatialite.jsx, src/apps/spatialite/shared.jsx, src/apps/spatialite/playground.jsx, src/apps/spatialite/routing.jsx, src/apps/spatialite/geopackage.jsx) in French, keyed by the English.
export default {
    'Runs SpatiaLite, licensed MPL-1.1, GPL-2.0+ or LGPL-2.1+ at your choice, with GEOS and GNU libiconv under the LGPL:':
        'Exécute SpatiaLite, sous licence MPL-1.1, GPL-2.0+ ou LGPL-2.1+ au choix, avec GEOS et GNU libiconv sous LGPL\u00a0:',
    'Points per hexagon': 'Points par hexagone',
    'Five nearest to Ankara': 'Les cinq plus proches d’Ankara',
    'Within 25 km of Istanbul': 'À moins de 25\u00a0km d’Istanbul',
    "Izmir's parks, 5 km around": 'Les parcs d’Izmir, zone tampon de 5\u00a0km',
    "Ankara's schools, Voronoi": 'Les écoles d’Ankara, Voronoï',
    'Bursa in UTM zone 35N': 'Bursa en zone UTM 35N',
    '{count} statement ran; none returned rows.': '{count} instruction exécutée\u202f; aucune n’a renvoyé de lignes.',
    '{count} statements ran; none returned rows.':
        '{count} instructions exécutées\u202f; aucune n’a renvoyé de lignes.',
    'PostGIS-style SQL in a SpatiaLite database inside this tab, over 2,000 points of interest generated around twelve Turkish cities. Pick a query or write your own: a spatial join through the R*Tree index, nearest neighbours with KNN2, buffers merged with ST_Union, Voronoi cells, a transform to UTM. Every geometry the query returns is drawn above its rows.':
        'Du SQL spatial à la manière de PostGIS dans une base de données SpatiaLite, dans cet onglet, sur 2\u202f000 points d’intérêt générés autour de douze villes turques. Choisissez une requête ou écrivez la vôtre\u00a0: une jointure spatiale via l’index R*Tree, les plus proches voisins avec KNN2, des zones tampons fusionnées avec ST_Union, des cellules de Voronoï, une transformation vers UTM. Chaque géométrie que renvoie la requête est dessinée au-dessus de ses lignes.',
    QUERIES: 'REQUÊTES',
    'Run the query': 'Exécuter la requête',
    'Tables: pois (id, kind, city, geom), hexagons (id, geom) and cities (id, name, geom), all in EPSG:4326, with spatial indexes on pois and hexagons.':
        'Tables\u00a0: pois (id, kind, city, geom), hexagons (id, geom) et cities (id, name, geom), toutes en EPSG:4326, avec des index spatiaux sur pois et hexagons.',
    '{count} geometry from the query': '{count} géométrie issue de la requête',
    '{count} geometries from the query': '{count} géométries issues de la requête',
    'Longitude and latitude; the grey dots are the 2,000 points.':
        'Longitude et latitude\u202f; les points gris sont les 2\u202f000 points.',
    'Projected coordinates, in metres.': 'Coordonnées projetées, en mètres.',
    'Shaded by {column}.': 'Teintes selon la colonne {column}.',
    'The result has no geometry to draw.': 'Le résultat n’a aucune géométrie à dessiner.',
    row: 'ligne',
    rows: 'lignes',
    'geometries drawn': 'géométries dessinées',
    'query in this tab': 'requête dans cet onglet',
    'The table shows the first {count} of {total} rows.':
        'Le tableau affiche les {count} premières lignes sur {total}.',
    'Run a query to see its rows and draw its geometries.':
        'Exécutez une requête pour voir ses lignes et dessiner ses géométries.',
    'The street grid with the fastest route and the route through the fewest streets':
        'Le quadrillage de rues avec l’itinéraire le plus rapide et celui qui passe par le moins de rues',
    'Street {id}, {minutes} min': 'Rue {id}, {minutes}\u00a0min',
    closed: 'fermée',
    'CreateRouting turns a table of streets into a routing network, and a SELECT on it returns the shortest path. This grid has 400 intersections and 718 two-way streets that take 1 to 2 minutes each; the darker a street, the slower. Click two intersections to route between them, click a street to close it: SpatiaLite rebuilds the network and the query runs again, all inside SQLite in this tab.':
        'CreateRouting transforme une table de rues en réseau routier, et un SELECT sur ce réseau renvoie le plus court chemin. Ce quadrillage compte 400 intersections et 718 rues à double sens, de 1 à 2 minutes chacune\u202f; plus une rue est sombre, plus elle est lente. Cliquez sur deux intersections pour calculer l’itinéraire entre elles, et sur une rue pour la fermer\u00a0: SpatiaLite reconstruit le réseau et la requête s’exécute à nouveau, le tout dans SQLite, dans cet onglet.',
    'A is intersection {a}, B is {b}. The next intersection you click moves {end}.':
        'A est l’intersection {a}, B l’intersection {b}. La prochaine intersection sur laquelle vous cliquez déplace {end}.',
    'The first route runs from the bottom-left corner to the top-right one.':
        'Le premier itinéraire va du coin inférieur gauche au coin supérieur droit.',
    Route: 'Calculer les itinéraires',
    'Reopen {count} street': 'Rouvrir {count} rue',
    'Reopen {count} streets': 'Rouvrir {count} rues',
    'The solid line is the fastest route, by travel time; the dashed one passes the fewest streets. Closed streets are dashed and thin.':
        'La ligne continue est l’itinéraire le plus rapide, en temps de parcours\u202f; celle en tirets passe par le moins de rues. Les rues fermées sont en tirets fins.',
    'fastest, {count} street': 'le plus rapide, {count} rue',
    'fastest, {count} streets': 'le plus rapide, {count} rues',
    '{count} street': '{count} rue',
    '{count} streets': '{count} rues',
    'fewest, {minutes} min': 'le moins de rues, {minutes}\u00a0min',
    'both routes': 'les deux itinéraires',
    'CreateRouting, twice': 'CreateRouting, deux fois',
    'No route from A to B: SpatiaLite answers "{reason}". Reopen a street next to B.':
        'Aucun itinéraire de A à B\u00a0: SpatiaLite répond «\u00a0{reason}\u00a0». Rouvrez une rue près de B.',
    'Route to draw the street grid; then click intersections and streets.':
        'Calculez les itinéraires pour dessiner le quadrillage de rues\u202f; cliquez ensuite sur des intersections et des rues.',
    '{count} point': '{count} point',
    '{count} polygon': '{count} polygone',
    '{count} polygons': '{count} polygones',
    'Pin {number}': 'Épingle {number}',
    "GeoPackage is the OGC's one-file format for vector data, which GDAL and QGIS open as it is. This writes one with SpatiaLite's gpkg functions, from the generated points, their count per hexagon and the pins you drop on the map, then opens the file again to check it. GDAL's validate_gpkg.py passes the files it writes. Nothing leaves the tab until you download.":
        'GeoPackage est le format de l’OGC qui tient en un seul fichier pour les données vectorielles, et que GDAL et QGIS ouvrent tel quel. Cette app en écrit un avec les fonctions gpkg de SpatiaLite, à partir des points générés, de leur nombre par hexagone et des épingles que vous déposez sur la carte, puis rouvre le fichier pour le vérifier. Les fichiers qu’elle écrit passent le validate_gpkg.py de GDAL. Rien ne quitte l’onglet tant que vous ne téléchargez pas.',
    'pois: the 2,000 generated points': 'pois\u00a0: les 2\u202f000 points générés',
    'hexbins: 53 hexagons with the number of points in each':
        'hexbins\u00a0: 53 hexagones avec le nombre de points dans chacun',
    'pins: {count} pin from the map': 'pins\u00a0: {count} épingle déposée sur la carte',
    'pins: {count} pins from the map': 'pins\u00a0: {count} épingles déposées sur la carte',
    'pins: click the map to drop some': 'pins\u00a0: cliquez sur la carte pour en déposer',
    "NEXT PIN'S NAME": 'NOM DE LA PROCHAINE ÉPINGLE',
    remove: 'retirer',
    'Build field.gpkg again': 'Régénérer field.gpkg',
    'Build field.gpkg': 'Générer field.gpkg',
    'The hexagons and points, with your pins; click to drop a pin':
        'Les hexagones et les points, avec vos épingles\u202f; cliquez pour déposer une épingle',
    'Click the map to drop a pin, then build again.':
        'Cliquez sur la carte pour déposer une épingle, puis régénérez le fichier.',
    '{count} layer': '{count} couche',
    '{count} layers': '{count} couches',
    '{count} feature': '{count} entité',
    '{count} features': '{count} entités',
    'written and reopened': 'écrit et rouvert',
    'every geometry a valid GeoPackage binary': 'chaque géométrie est un binaire GeoPackage valide',
    '{count} valid': 'valides\u00a0: {count}',
    'CheckGeoPackageMetaData() returned {result}. The header says {id}, the GeoPackage version SpatiaLite writes: GDAL reads it, and QGIS through GDAL.':
        'CheckGeoPackageMetaData() a renvoyé {result}. L’en-tête indique {id}, la version de GeoPackage qu’écrit SpatiaLite\u00a0: GDAL la lit, et QGIS via GDAL.',
    'Build the file to see the map, then drop pins on it and build again.':
        'Générez le fichier pour voir la carte, puis déposez-y des épingles et régénérez-le.',
};
