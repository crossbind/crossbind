// The spatialite demo apps (src/apps/spatialite.jsx, src/apps/spatialite/shared.jsx, src/apps/spatialite/playground.jsx, src/apps/spatialite/routing.jsx, src/apps/spatialite/geopackage.jsx) in Brazilian Portuguese, keyed by the English.
export default {
    'Runs SpatiaLite, licensed MPL-1.1, GPL-2.0+ or LGPL-2.1+ at your choice, with GEOS and GNU libiconv under the LGPL:':
        'Roda o SpatiaLite, licenciado sob MPL-1.1, GPL-2.0+ ou LGPL-2.1+, à sua escolha, com o GEOS e a GNU libiconv sob a LGPL:',
    'Points per hexagon': 'Pontos por hexágono',
    'Five nearest to Ankara': 'Os cinco mais próximos de Ancara',
    'Within 25 km of Istanbul': 'A até 25 km de Istambul',
    "Izmir's parks, 5 km around": 'Os parques de Esmirna, em um raio de 5 km',
    "Ankara's schools, Voronoi": 'As escolas de Ancara, Voronoi',
    'Bursa in UTM zone 35N': 'Bursa na zona UTM 35N',
    '{count} statement ran; none returned rows.': '{count} instrução rodou; nenhuma retornou linhas.',
    '{count} statements ran; none returned rows.': '{count} instruções rodaram; nenhuma retornou linhas.',
    'PostGIS-style SQL in a SpatiaLite database inside this tab, over 2,000 points of interest generated around twelve Turkish cities. Pick a query or write your own: a spatial join through the R*Tree index, nearest neighbours with KNN2, buffers merged with ST_Union, Voronoi cells, a transform to UTM. Every geometry the query returns is drawn above its rows.':
        'SQL no estilo do PostGIS em um banco de dados SpatiaLite dentro desta aba, sobre 2.000 pontos de interesse gerados em volta de doze cidades turcas. Escolha uma consulta ou escreva a sua: uma junção espacial pelo índice R*Tree, vizinhos mais próximos com KNN2, buffers unidos com ST_Union, células de Voronoi, uma transformação para UTM. Cada geometria que a consulta retorna é desenhada acima das linhas dela.',
    QUERIES: 'CONSULTAS',
    'Run the query': 'Rodar a consulta',
    'Tables: pois (id, kind, city, geom), hexagons (id, geom) and cities (id, name, geom), all in EPSG:4326, with spatial indexes on pois and hexagons.':
        'Tabelas: pois (id, kind, city, geom), hexagons (id, geom) e cities (id, name, geom), todas em EPSG:4326, com índices espaciais em pois e hexagons.',
    '{count} geometry from the query': '{count} geometria da consulta',
    '{count} geometries from the query': '{count} geometrias da consulta',
    'Longitude and latitude; the grey dots are the 2,000 points.':
        'Longitude e latitude; os pontos cinza são os 2.000 pontos.',
    'Projected coordinates, in metres.': 'Coordenadas projetadas, em metros.',
    'Shaded by {column}.': 'Sombreado por {column}.',
    'The result has no geometry to draw.': 'O resultado não tem geometria para desenhar.',
    row: 'linha',
    rows: 'linhas',
    'geometries drawn': 'geometrias desenhadas',
    'query in this tab': 'consulta nesta aba',
    'The table shows the first {count} of {total} rows.': 'A tabela mostra as primeiras {count} de {total} linhas.',
    'Run a query to see its rows and draw its geometries.':
        'Rode uma consulta para ver as linhas dela e desenhar as geometrias.',
    'The street grid with the fastest route and the route through the fewest streets':
        'A malha de ruas com a rota mais rápida e a rota pelo menor número de ruas',
    'Street {id}, {minutes} min': 'Rua {id}, {minutes} min',
    closed: 'fechada',
    'CreateRouting turns a table of streets into a routing network, and a SELECT on it returns the shortest path. This grid has 400 intersections and 718 two-way streets that take 1 to 2 minutes each; the darker a street, the slower. Click two intersections to route between them, click a street to close it: SpatiaLite rebuilds the network and the query runs again, all inside SQLite in this tab.':
        'O CreateRouting transforma uma tabela de ruas em uma rede de roteamento, e um SELECT nela retorna o caminho mais curto. Esta malha tem 400 cruzamentos e 718 ruas de mão dupla que levam de 1 a 2 minutos cada; quanto mais escura a rua, mais lenta. Clique em dois cruzamentos para traçar uma rota entre eles e clique em uma rua para fechá-la: o SpatiaLite reconstrói a rede e a consulta roda de novo, tudo dentro do SQLite nesta aba.',
    'A is intersection {a}, B is {b}. The next intersection you click moves {end}.':
        'A é o cruzamento {a}, B é o {b}. O próximo cruzamento em que você clicar move o ponto {end}.',
    'The first route runs from the bottom-left corner to the top-right one.':
        'A primeira rota vai do canto inferior esquerdo ao canto superior direito.',
    Route: 'Traçar rota',
    'Reopen {count} street': 'Reabrir {count} rua',
    'Reopen {count} streets': 'Reabrir {count} ruas',
    'The solid line is the fastest route, by travel time; the dashed one passes the fewest streets. Closed streets are dashed and thin.':
        'A linha contínua é a rota mais rápida, por tempo de viagem; a tracejada passa pelo menor número de ruas. As ruas fechadas ficam tracejadas e finas.',
    'fastest, {count} street': 'mais rápida, {count} rua',
    'fastest, {count} streets': 'mais rápida, {count} ruas',
    '{count} street': '{count} rua',
    '{count} streets': '{count} ruas',
    'fewest, {minutes} min': 'menos ruas, {minutes} min',
    'both routes': 'as duas rotas',
    'CreateRouting, twice': 'CreateRouting, duas vezes',
    'No route from A to B: SpatiaLite answers "{reason}". Reopen a street next to B.':
        'Nenhuma rota de A até B: o SpatiaLite responde “{reason}”. Reabra uma rua perto de B.',
    'Route to draw the street grid; then click intersections and streets.':
        'Trace a rota para desenhar a malha de ruas; depois clique em cruzamentos e ruas.',
    '{count} point': '{count} ponto',
    '{count} polygon': '{count} polígono',
    '{count} polygons': '{count} polígonos',
    'Pin {number}': 'Marcador {number}',
    "GeoPackage is the OGC's one-file format for vector data, which GDAL and QGIS open as it is. This writes one with SpatiaLite's gpkg functions, from the generated points, their count per hexagon and the pins you drop on the map, then opens the file again to check it. GDAL's validate_gpkg.py passes the files it writes. Nothing leaves the tab until you download.":
        'O GeoPackage é o formato de arquivo único do OGC para dados vetoriais, que a GDAL e o QGIS abrem como está. Este app escreve um com as funções gpkg do SpatiaLite, a partir dos pontos gerados, da contagem deles por hexágono e dos marcadores que você coloca no mapa, e depois abre o arquivo de novo para conferi-lo. O validate_gpkg.py da GDAL aprova os arquivos que ele escreve. Nada sai da aba até você baixar.',
    'pois: the 2,000 generated points': 'pois: os 2.000 pontos gerados',
    'hexbins: 53 hexagons with the number of points in each': 'hexbins: 53 hexágonos com o número de pontos em cada um',
    'pins: {count} pin from the map': 'pins: {count} marcador do mapa',
    'pins: {count} pins from the map': 'pins: {count} marcadores do mapa',
    'pins: click the map to drop some': 'pins: clique no mapa para colocar alguns',
    "NEXT PIN'S NAME": 'NOME DO PRÓXIMO MARCADOR',
    remove: 'remover',
    'Build field.gpkg again': 'Gerar o field.gpkg de novo',
    'Build field.gpkg': 'Gerar o field.gpkg',
    'The hexagons and points, with your pins; click to drop a pin':
        'Os hexágonos e os pontos, com seus marcadores; clique para colocar um marcador',
    'Click the map to drop a pin, then build again.': 'Clique no mapa para colocar um marcador e depois gere de novo.',
    '{count} layer': '{count} camada',
    '{count} layers': '{count} camadas',
    '{count} feature': '{count} feição',
    '{count} features': '{count} feições',
    'written and reopened': 'escrito e reaberto',
    'every geometry a valid GeoPackage binary': 'cada geometria é um binário GeoPackage válido',
    '{count} valid': '{count} válidas',
    'CheckGeoPackageMetaData() returned {result}. The header says {id}, the GeoPackage version SpatiaLite writes: GDAL reads it, and QGIS through GDAL.':
        'CheckGeoPackageMetaData() retornou {result}. O cabeçalho diz {id}, a versão de GeoPackage que o SpatiaLite escreve: a GDAL a lê, e o QGIS, pela GDAL.',
    'Build the file to see the map, then drop pins on it and build again.':
        'Gere o arquivo para ver o mapa, depois coloque marcadores nele e gere de novo.',
};
