// The spatialite demo apps (src/apps/spatialite.jsx, src/apps/spatialite/shared.jsx, src/apps/spatialite/playground.jsx, src/apps/spatialite/routing.jsx, src/apps/spatialite/geopackage.jsx) in Polish, keyed by the English.
export default {
    'Runs SpatiaLite, licensed MPL-1.1, GPL-2.0+ or LGPL-2.1+ at your choice, with GEOS and GNU libiconv under the LGPL:':
        'Uruchamia bibliotekę SpatiaLite na licencji MPL-1.1, GPL-2.0+ lub LGPL-2.1+ do wyboru, z bibliotekami GEOS i GNU libiconv na licencji LGPL:',
    'Points per hexagon': 'Punkty na sześciokąt',
    'Five nearest to Ankara': 'Pięć punktów najbliżej Ankary',
    'Within 25 km of Istanbul': 'W promieniu 25 km od Stambułu',
    "Izmir's parks, 5 km around": 'Parki Izmiru w promieniu 5 km',
    "Ankara's schools, Voronoi": 'Szkoły w Ankarze, diagram Woronoja',
    'Bursa in UTM zone 35N': 'Bursa w strefie UTM 35N',
    '{count} statements ran; none returned rows.': {
        one: 'Wykonano {count} instrukcję; żadna nie zwróciła wierszy.',
        few: 'Wykonano {count} instrukcje; żadna nie zwróciła wierszy.',
        many: 'Wykonano {count} instrukcji; żadna nie zwróciła wierszy.',
        other: 'Wykonano {count} instrukcji; żadna nie zwróciła wierszy.',
    },
    'PostGIS-style SQL in a SpatiaLite database inside this tab, over 2,000 points of interest generated around twelve Turkish cities. Pick a query or write your own: a spatial join through the R*Tree index, nearest neighbours with KNN2, buffers merged with ST_Union, Voronoi cells, a transform to UTM. Every geometry the query returns is drawn above its rows.':
        'SQL w stylu PostGIS w bazie danych SpatiaLite w tej karcie, na 2000 punktach POI wygenerowanych wokół dwunastu tureckich miast. Wybierz zapytanie albo napisz własne: złączenie przestrzenne przez indeks R*Tree, najbliższych sąsiadów przez KNN2, bufory połączone przez ST_Union, komórki Woronoja, transformację do UTM. Każda geometria zwrócona przez zapytanie jest rysowana nad jej wierszami.',
    QUERIES: 'ZAPYTANIA',
    'Run the query': 'Uruchom zapytanie',
    'Tables: pois (id, kind, city, geom), hexagons (id, geom) and cities (id, name, geom), all in EPSG:4326, with spatial indexes on pois and hexagons.':
        'Tabele: pois (id, kind, city, geom), hexagons (id, geom) i cities (id, name, geom), wszystkie w EPSG:4326, z indeksami przestrzennymi na pois i hexagons.',
    '{count} geometries from the query': {
        one: '{count} geometria z zapytania',
        few: '{count} geometrie z zapytania',
        many: '{count} geometrii z zapytania',
        other: '{count} geometrii z zapytania',
    },
    'Longitude and latitude; the grey dots are the 2,000 points.':
        'Długość i szerokość geograficzna; szare kropki to 2000 punktów.',
    'Projected coordinates, in metres.': 'Współrzędne odwzorowane, w metrach.',
    'Shaded by {column}.': 'Cieniowanie według kolumny {column}.',
    'The result has no geometry to draw.': 'Wynik nie zawiera geometrii do narysowania.',
    rows: {
        one: 'wiersz',
        few: 'wiersze',
        many: 'wierszy',
        other: 'wiersza',
    },
    'geometries drawn': 'narysowane geometrie',
    'query in this tab': 'zapytanie w tej karcie',
    'The table shows the first {count} of {total} rows.': 'Tabela pokazuje pierwsze wiersze: {count} z {total}.',
    'Run a query to see its rows and draw its geometries.':
        'Uruchom zapytanie, aby zobaczyć jego wiersze i narysować geometrie.',
    'The street grid with the fastest route and the route through the fewest streets':
        'Siatka ulic z najszybszą trasą i trasą przez najmniejszą liczbę ulic',
    'Street {id}, {minutes} min': 'Ulica {id}, {minutes} min',
    closed: 'zamknięta',
    'CreateRouting turns a table of streets into a routing network, and a SELECT on it returns the shortest path. This grid has 400 intersections and 718 two-way streets that take 1 to 2 minutes each; the darker a street, the slower. Click two intersections to route between them, click a street to close it: SpatiaLite rebuilds the network and the query runs again, all inside SQLite in this tab.':
        'CreateRouting zamienia tabelę ulic w sieć do wyznaczania tras, a SELECT na niej zwraca najkrótszą ścieżkę. Ta siatka ma 400 skrzyżowań i 718 dwukierunkowych ulic, a przejazd każdej z nich trwa od 1 do 2 minut; im ciemniejsza ulica, tym wolniejsza. Kliknij dwa skrzyżowania, aby wyznaczyć trasę między nimi, a ulicę, aby ją zamknąć: SpatiaLite przebudowuje sieć i zapytanie wykonuje się ponownie, wszystko w bazie SQLite w tej karcie.',
    'A is intersection {a}, B is {b}. The next intersection you click moves {end}.':
        'A to skrzyżowanie {a}, B to {b}. Następne kliknięte skrzyżowanie przesunie punkt {end}.',
    'The first route runs from the bottom-left corner to the top-right one.':
        'Pierwsza trasa biegnie z lewego dolnego rogu do prawego górnego.',
    Route: 'Wyznacz trasę',
    'Reopen {count} streets': {
        one: 'Otwórz ponownie {count} ulicę',
        few: 'Otwórz ponownie {count} ulice',
        many: 'Otwórz ponownie {count} ulic',
        other: 'Otwórz ponownie {count} ulicy',
    },
    'The solid line is the fastest route, by travel time; the dashed one passes the fewest streets. Closed streets are dashed and thin.':
        'Linia ciągła to najszybsza trasa według czasu przejazdu; przerywana przechodzi przez najmniej ulic. Zamknięte ulice są przerywane i cienkie.',
    'fastest, {count} streets': {
        one: 'najszybsza, {count} ulica',
        few: 'najszybsza, {count} ulice',
        many: 'najszybsza, {count} ulic',
        other: 'najszybsza, {count} ulicy',
    },
    '{count} streets': {
        one: '{count} ulica',
        few: '{count} ulice',
        many: '{count} ulic',
        other: '{count} ulicy',
    },
    'fewest, {minutes} min': 'najmniej ulic, {minutes} min',
    'both routes': 'obie trasy',
    'CreateRouting, twice': 'CreateRouting, dwukrotnie',
    'No route from A to B: SpatiaLite answers "{reason}". Reopen a street next to B.':
        'Brak trasy z A do B: SpatiaLite odpowiada „{reason}”. Otwórz ponownie ulicę obok B.',
    'Route to draw the street grid; then click intersections and streets.':
        'Wyznacz trasę, aby narysować siatkę ulic; potem klikaj skrzyżowania i ulice.',
    '{count} polygons': {
        one: '{count} poligon',
        few: '{count} poligony',
        many: '{count} poligonów',
        other: '{count} poligonu',
    },
    'Pin {number}': 'Pinezka {number}',
    "GeoPackage is the OGC's one-file format for vector data, which GDAL and QGIS open as it is. This writes one with SpatiaLite's gpkg functions, from the generated points, their count per hexagon and the pins you drop on the map, then opens the file again to check it. GDAL's validate_gpkg.py passes the files it writes. Nothing leaves the tab until you download.":
        'GeoPackage to jednoplikowy format OGC dla danych wektorowych, który GDAL i QGIS otwierają bez zmian. Ta aplikacja zapisuje go funkcjami gpkg biblioteki SpatiaLite z wygenerowanych punktów, ich liczby na sześciokąt i pinezek, które umieścisz na mapie, a potem ponownie otwiera plik, aby go sprawdzić. Pliki, które zapisuje, przechodzą walidację validate_gpkg.py biblioteki GDAL. Nic nie opuszcza karty, dopóki nie pobierzesz pliku.',
    'pois: the 2,000 generated points': 'pois: 2000 wygenerowanych punktów',
    'hexbins: 53 hexagons with the number of points in each': 'hexbins: 53 sześciokąty z liczbą punktów w każdym',
    'pins: {count} pins from the map': {
        one: 'pins: {count} pinezka z mapy',
        few: 'pins: {count} pinezki z mapy',
        many: 'pins: {count} pinezek z mapy',
        other: 'pins: {count} pinezki z mapy',
    },
    'pins: click the map to drop some': 'pins: kliknij mapę, aby dodać pinezki',
    "NEXT PIN'S NAME": 'NAZWA NASTĘPNEJ PINEZKI',
    remove: 'usuń',
    'Build field.gpkg again': 'Zbuduj ponownie plik field.gpkg',
    'Build field.gpkg': 'Zbuduj plik field.gpkg',
    'The hexagons and points, with your pins; click to drop a pin':
        'Sześciokąty i punkty z Twoimi pinezkami; kliknij, aby dodać pinezkę',
    'Click the map to drop a pin, then build again.': 'Kliknij mapę, aby dodać pinezkę, a potem zbuduj plik ponownie.',
    '{count} layers': {
        one: '{count} warstwa',
        few: '{count} warstwy',
        many: '{count} warstw',
        other: '{count} warstwy',
    },
    '{count} features': {
        one: '{count} obiekt',
        few: '{count} obiekty',
        many: '{count} obiektów',
        other: '{count} obiektu',
    },
    'written and reopened': 'zapisano i ponownie otwarto',
    'every geometry a valid GeoPackage binary': 'każda geometria jest poprawnym zapisem binarnym GeoPackage',
    '{count} valid': 'poprawne: {count}',
    'CheckGeoPackageMetaData() returned {result}. The header says {id}, the GeoPackage version SpatiaLite writes: GDAL reads it, and QGIS through GDAL.':
        'CheckGeoPackageMetaData() zwróciło {result}. Nagłówek podaje {id}, czyli wersję GeoPackage zapisywaną przez bibliotekę SpatiaLite: odczytuje ją GDAL, a QGIS – przez bibliotekę GDAL.',
    'Build the file to see the map, then drop pins on it and build again.':
        'Zbuduj plik, aby zobaczyć mapę, a potem dodaj na niej pinezki i zbuduj go ponownie.',
};
