// The spatialite demo apps (src/apps/spatialite.jsx, src/apps/spatialite/shared.jsx, src/apps/spatialite/playground.jsx, src/apps/spatialite/routing.jsx, src/apps/spatialite/geopackage.jsx) in Indonesian, keyed by the English.
export default {
    'Runs SpatiaLite, licensed MPL-1.1, GPL-2.0+ or LGPL-2.1+ at your choice, with GEOS and GNU libiconv under the LGPL:':
        'Menjalankan SpatiaLite, berlisensi MPL-1.1, GPL-2.0+, atau LGPL-2.1+ sesuai pilihan Anda, bersama GEOS dan GNU libiconv di bawah LGPL:',
    'Points per hexagon': 'Titik per heksagon',
    'Five nearest to Ankara': 'Lima terdekat dari Ankara',
    'Within 25 km of Istanbul': 'Dalam radius 25 km dari Istanbul',
    "Izmir's parks, 5 km around": 'Taman di Izmir, radius 5 km',
    "Ankara's schools, Voronoi": 'Sekolah di Ankara, Voronoi',
    'Bursa in UTM zone 35N': 'Bursa di UTM zona 35N',
    '{count} statement ran; none returned rows.': '{count} pernyataan dijalankan; tidak ada yang mengembalikan baris.',
    '{count} statements ran; none returned rows.': '{count} pernyataan dijalankan; tidak ada yang mengembalikan baris.',
    'PostGIS-style SQL in a SpatiaLite database inside this tab, over 2,000 points of interest generated around twelve Turkish cities. Pick a query or write your own: a spatial join through the R*Tree index, nearest neighbours with KNN2, buffers merged with ST_Union, Voronoi cells, a transform to UTM. Every geometry the query returns is drawn above its rows.':
        'SQL bergaya PostGIS dalam database SpatiaLite di tab ini, pada 2.000 titik minat yang dihasilkan di sekitar dua belas kota di Turki. Pilih kueri atau tulis sendiri: join spasial melalui indeks R*Tree, tetangga terdekat dengan KNN2, buffer yang digabung dengan ST_Union, sel Voronoi, transformasi ke UTM. Setiap geometri yang dikembalikan kueri digambar di atas baris-barisnya.',
    QUERIES: 'KUERI',
    'Run the query': 'Jalankan kueri',
    'Tables: pois (id, kind, city, geom), hexagons (id, geom) and cities (id, name, geom), all in EPSG:4326, with spatial indexes on pois and hexagons.':
        'Tabel: pois (id, kind, city, geom), hexagons (id, geom), dan cities (id, name, geom), semuanya dalam EPSG:4326, dengan indeks spasial pada pois dan hexagons.',
    '{count} geometry from the query': '{count} geometri dari kueri',
    '{count} geometries from the query': '{count} geometri dari kueri',
    'Longitude and latitude; the grey dots are the 2,000 points.':
        'Bujur dan lintang; titik abu-abu adalah 2.000 titik tersebut.',
    'Projected coordinates, in metres.': 'Koordinat terproyeksi, dalam meter.',
    'Shaded by {column}.': 'Diwarnai menurut {column}.',
    'The result has no geometry to draw.': 'Hasilnya tidak memiliki geometri untuk digambar.',
    row: 'baris',
    rows: 'baris',
    'geometries drawn': 'geometri digambar',
    'query in this tab': 'kueri di tab ini',
    'The table shows the first {count} of {total} rows.': 'Tabel menampilkan {count} baris pertama dari {total}.',
    'Run a query to see its rows and draw its geometries.':
        'Jalankan kueri untuk melihat barisnya dan menggambar geometrinya.',
    'The street grid with the fastest route and the route through the fewest streets':
        'Grid jalan dengan rute tercepat dan rute yang melewati jalan paling sedikit',
    'Street {id}, {minutes} min': 'Jalan {id}, {minutes} mnt',
    closed: 'ditutup',
    'CreateRouting turns a table of streets into a routing network, and a SELECT on it returns the shortest path. This grid has 400 intersections and 718 two-way streets that take 1 to 2 minutes each; the darker a street, the slower. Click two intersections to route between them, click a street to close it: SpatiaLite rebuilds the network and the query runs again, all inside SQLite in this tab.':
        'CreateRouting mengubah tabel jalan menjadi jaringan perutean, dan SELECT padanya mengembalikan jalur terpendek. Grid ini memiliki 400 persimpangan dan 718 jalan dua arah yang masing-masing ditempuh dalam 1 hingga 2 menit; makin gelap sebuah jalan, makin lambat. Klik dua persimpangan untuk membuat rute di antara keduanya, klik sebuah jalan untuk menutupnya: SpatiaLite membangun ulang jaringan dan kueri dijalankan lagi, semuanya di dalam SQLite di tab ini.',
    'A is intersection {a}, B is {b}. The next intersection you click moves {end}.':
        'A adalah persimpangan {a}, B adalah {b}. Persimpangan berikutnya yang Anda klik memindahkan {end}.',
    'The first route runs from the bottom-left corner to the top-right one.':
        'Rute pertama berjalan dari sudut kiri bawah ke sudut kanan atas.',
    Route: 'Buat rute',
    'Reopen {count} street': 'Buka kembali {count} jalan',
    'Reopen {count} streets': 'Buka kembali {count} jalan',
    'The solid line is the fastest route, by travel time; the dashed one passes the fewest streets. Closed streets are dashed and thin.':
        'Garis utuh adalah rute tercepat menurut waktu tempuh; garis putus-putus melewati jalan paling sedikit. Jalan yang ditutup digambar putus-putus dan tipis.',
    'fastest, {count} street': 'tercepat, {count} jalan',
    'fastest, {count} streets': 'tercepat, {count} jalan',
    '{count} street': '{count} jalan',
    '{count} streets': '{count} jalan',
    'fewest, {minutes} min': 'jalan tersedikit, {minutes} mnt',
    'both routes': 'kedua rute',
    'CreateRouting, twice': 'CreateRouting, dua kali',
    'No route from A to B: SpatiaLite answers "{reason}". Reopen a street next to B.':
        'Tidak ada rute dari A ke B: SpatiaLite menjawab “{reason}”. Buka kembali jalan di dekat B.',
    'Route to draw the street grid; then click intersections and streets.':
        'Buat rute untuk menggambar grid jalan; lalu klik persimpangan dan jalan.',
    '{count} point': '{count} titik',
    '{count} polygon': '{count} poligon',
    '{count} polygons': '{count} poligon',
    'Pin {number}': 'Pin {number}',
    "GeoPackage is the OGC's one-file format for vector data, which GDAL and QGIS open as it is. This writes one with SpatiaLite's gpkg functions, from the generated points, their count per hexagon and the pins you drop on the map, then opens the file again to check it. GDAL's validate_gpkg.py passes the files it writes. Nothing leaves the tab until you download.":
        'GeoPackage adalah format satu file dari OGC untuk data vektor, yang dapat dibuka GDAL dan QGIS apa adanya. Aplikasi ini menulis GeoPackage dengan fungsi gpkg milik SpatiaLite, dari titik-titik yang dihasilkan, jumlahnya per heksagon, dan pin yang Anda letakkan di peta, lalu membuka file itu lagi untuk memeriksanya. validate_gpkg.py milik GDAL meloloskan file yang ditulisnya. Tidak ada yang keluar dari tab sampai Anda mengunduh.',
    'pois: the 2,000 generated points': 'pois: 2.000 titik yang dihasilkan',
    'hexbins: 53 hexagons with the number of points in each':
        'hexbins: 53 heksagon beserta jumlah titik di masing-masing',
    'pins: {count} pin from the map': 'pins: {count} pin dari peta',
    'pins: {count} pins from the map': 'pins: {count} pin dari peta',
    'pins: click the map to drop some': 'pins: klik peta untuk meletakkan pin',
    "NEXT PIN'S NAME": 'NAMA PIN BERIKUTNYA',
    remove: 'hapus',
    'Build field.gpkg again': 'Buat field.gpkg lagi',
    'Build field.gpkg': 'Buat field.gpkg',
    'The hexagons and points, with your pins; click to drop a pin':
        'Heksagon dan titik, beserta pin Anda; klik untuk meletakkan pin',
    'Click the map to drop a pin, then build again.': 'Klik peta untuk meletakkan pin, lalu buat lagi.',
    '{count} layer': '{count} lapisan',
    '{count} layers': '{count} lapisan',
    '{count} feature': '{count} fitur',
    '{count} features': '{count} fitur',
    'written and reopened': 'ditulis dan dibuka kembali',
    'every geometry a valid GeoPackage binary': 'setiap geometri berupa biner GeoPackage yang valid',
    '{count} valid': '{count} valid',
    'CheckGeoPackageMetaData() returned {result}. The header says {id}, the GeoPackage version SpatiaLite writes: GDAL reads it, and QGIS through GDAL.':
        'CheckGeoPackageMetaData() mengembalikan {result}. Header menyatakan {id}, versi GeoPackage yang ditulis SpatiaLite: GDAL membacanya, begitu pula QGIS melalui GDAL.',
    'Build the file to see the map, then drop pins on it and build again.':
        'Buat file untuk melihat peta, lalu letakkan pin di atasnya dan buat lagi.',
};
