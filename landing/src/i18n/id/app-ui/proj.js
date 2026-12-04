// The proj demo apps (src/apps/proj.jsx) in Indonesian, keyed by the English.
export default {
    'one every {step}': 'satu setiap {step}',
    'every {lat} of latitude and {lon} of longitude': 'setiap {lat} lintang dan {lon} bujur',
    '{scale} everywhere': '{scale} di semua tempat',
    'Runs PROJ {version}, which is MIT-licensed:': 'Menjalankan PROJ {version}, berlisensi MIT:',
    'Goode homolosine, interrupted': 'Goode homolosine, terputus',
    'Web Mercator, the web map default': 'Web Mercator, default peta web',
    'Orthographic, a globe': 'Ortografis, bola dunia',
    'A region, over its area of use': 'Wilayah, pada area penggunaannya',
    'Europe, Lambert azimuthal equal area': 'Eropa, azimutal sama luas Lambert',
    'Europe, Lambert conformal conic': 'Eropa, kerucut konformal Lambert',
    'Switzerland, LV95': 'Swiss, LV95',
    'UTM zone 35N': 'UTM zona 35N',
    'Arctic polar stereographic': 'Stereografis kutub Arktik',
    'Not measured': 'Tidak terukur',
    'PROJ could not measure this projection': 'PROJ tidak dapat mengukur proyeksi ini',
    'Equal-area': 'Sama luas',
    'every region keeps its true size; shapes stretch':
        'setiap wilayah mempertahankan ukuran sebenarnya; bentuk meregang',
    Conformal: 'Konformal',
    'small shapes keep their shape; sizes change': 'bentuk kecil mempertahankan bentuknya; ukuran berubah',
    'Nearly conformal': 'Hampir konformal',
    'angles are off by {angle}° at most': 'sudut meleset paling banyak {angle}°',
    Neither: 'Bukan keduanya',
    'sizes and shapes both change, traded against each other':
        'ukuran dan bentuk sama-sama berubah, dengan tarik-ulur di antara keduanya',
    'Your projection': 'Proyeksi Anda',
    'Pick a world map, or any projected CRS by its EPSG or ESRI code, WKT or PROJ string. PROJ draws its graticule and a grid of circles that are all the same size on the ground, over the area the CRS is defined for, so the shapes the circles take show what the projection stretches. Click the map to measure the distortion at that point.':
        'Pilih peta dunia, atau CRS terproyeksi apa pun berdasarkan kode EPSG atau ESRI, WKT, atau string PROJ. PROJ menggambar jaring koordinat (graticule) dan kisi lingkaran yang semuanya berukuran sama di permukaan bumi, di atas area tempat CRS tersebut didefinisikan, sehingga bentuk yang diambil lingkaran-lingkaran itu menunjukkan apa yang diregangkan proyeksi. Klik peta untuk mengukur distorsi di titik tersebut.',
    PROJECTION: 'PROYEKSI',
    'Your own': 'Milik Anda',
    'OR ANY PROJECTED CRS: A CODE, WKT OR PROJ STRING': 'ATAU CRS TERPROYEKSI APA PUN: KODE, WKT, ATAU STRING PROJ',
    'Draw with PROJ': 'Gambar dengan PROJ',
    "The circles are geodesic circles, every point the same distance from the centre on the ellipsoid, from PROJ's geodesic.h. A code brings its area of use from the EPSG or ESRI registry; a PROJ string carries none, so the whole world is drawn.":
        'Lingkaran-lingkaran ini adalah lingkaran geodesik, yang setiap titiknya berjarak sama dari pusat pada elipsoid, dari geodesic.h milik PROJ. Kode membawa area penggunaannya dari registri EPSG atau ESRI; string PROJ tidak membawanya, sehingga seluruh dunia digambar.',
    "{name} with Tissot's circles": '{name} dengan lingkaran Tissot',
    'No reading there: {error}': 'Tidak ada hasil pengukuran di sana: {error}',
    'At {place}: areas {areal}, angles off by up to {angle}°, north-south {meridian}, east-west {parallel}':
        'Di {place}: luas {areal}, sudut meleset hingga {angle}°, utara-selatan {meridian}, timur-barat {parallel}',
    'Click the map to measure the distortion at that point.': 'Klik peta untuk mengukur distorsi di titik tersebut.',
    'area scale at the circle centres': 'skala luas di pusat lingkaran',
    'circle diameter on the ground, {spacing}': 'diameter lingkaran di permukaan bumi, {spacing}',
    'Drawn over its area of use: {name}': 'Digambar pada area penggunaannya: {name}',
    'A PROJ string carries no area of use, so the whole world is drawn.':
        'String PROJ tidak membawa area penggunaan, sehingga seluruh dunia digambar.',
    'Draw a projection to see its graticule and circles.':
        'Gambar proyeksi untuk melihat jaring koordinat dan lingkarannya.',
    "A shapefile's .prj, UTM zone 35N": '.prj dari shapefile, UTM zona 35N',
    'EPSG:27700, the British National Grid': 'EPSG:27700, British National Grid',
    'NAD27, the old North American datum': 'NAD27, datum Amerika Utara yang lama',
    "EPSG:2180, Poland's grid, northing first": 'EPSG:2180, grid Polandia, sumbu utara lebih dulu',
    'A PROJ string, which carries no names': 'String PROJ, yang tidak membawa nama',
    'ESRI WKT, as in a .prj': 'ESRI WKT, seperti dalam .prj',
    'PROJ string': 'String PROJ',
    'Area of use on a world frame': 'Area penggunaan pada bingkai dunia',
    'EVERY PATH PROJ KNOWS TO {target}': 'SETIAP JALUR KE {target} YANG DIKETAHUI PROJ',
    ACCURACY: 'AKURASI',
    'IN THIS BUILD': 'DI BUILD INI',
    'runs, a ballpark shift': 'berjalan, pergeseran kasar',
    runs: 'berjalan',
    'needs {grids}': 'memerlukan {grids}',
    'and {count} more': 'dan {count} lainnya',
    'At {place}, proj_trans runs: {name}. {count} path can run in this build.':
        'Di {place}, proj_trans menjalankan: {name}. {count} jalur dapat berjalan di build ini.',
    'At {place}, proj_trans runs: {name}. {count} paths can run in this build.':
        'Di {place}, proj_trans menjalankan: {name}. {count} jalur dapat berjalan di build ini.',
    '{count} of {total} need a grid file. This build ships none and cannot download them, so PROJ runs the best path it can instead, often through WGS 84, with lower accuracy.':
        '{count} dari {total} memerlukan file grid. Build ini tidak menyertakannya dan tidak dapat mengunduhnya, sehingga PROJ menjalankan jalur terbaik yang dapat dijalankannya, sering kali melalui WGS 84, dengan akurasi yang lebih rendah.',
    'OR SEARCH THE REGISTRY BY NAME OR CODE': 'ATAU CARI DI REGISTRI BERDASARKAN NAMA ATAU KODE',
    'Nothing in the registry matches.': 'Tidak ada yang cocok di registri.',
    'No match': 'Tidak cocok',
    '{name}, {share} match': '{name}, cocok {share}',
    '{name}: nothing in the registry matches': '{name}: tidak ada yang cocok di registri',
    'no datum': 'tanpa datum',
    'ellipsoid {name}': 'elipsoid {name}',
    'WHERE IT APPLIES, FROM {source}': 'WILAYAH BERLAKU, DARI {source}',
    'WHERE IT APPLIES': 'WILAYAH BERLAKU',
    '{west} to {east}, {south} to {north}.': '{west} hingga {east}; {south} hingga {north}.',
    'No area of use: the definition carries none and no registry entry matches it well enough.':
        'Tidak ada area penggunaan: definisinya tidak membawanya dan tidak ada entri registri yang cukup cocok.',
    'AXES, IN ORDER': 'SUMBU, SESUAI URUTAN',
    'North comes first, as EPSG defines this CRS. Software that assumes x, y swaps the two; proj_normalize_for_visualization puts east first for maps.':
        'Utara berada di urutan pertama, sebagaimana EPSG mendefinisikan CRS ini. Perangkat lunak yang mengasumsikan x, y menukar keduanya; proj_normalize_for_visualization menempatkan timur di urutan pertama untuk peta.',
    "A shapefile's .prj names no EPSG code. Paste one, or any WKT, PROJJSON, PROJ string or code, and PROJ matches it against its copy of the EPSG registry: the code, where the CRS applies, its axis order, the same CRS in four formats, and every transformation path to a second CRS with its accuracy. proj4js, the JavaScript port, knows only the CRSs you define with proj4.defs() and the few it predefines, so it has no registry to match a .prj against.":
        '.prj dari shapefile tidak menyebutkan kode EPSG. Tempelkan salah satunya, atau WKT, PROJJSON, string PROJ, atau kode apa pun, dan PROJ mencocokkannya dengan salinan registri EPSG miliknya: kode, wilayah tempat CRS berlaku, urutan sumbu, CRS yang sama dalam empat format, dan setiap jalur transformasi ke CRS kedua beserta akurasinya. proj4js, port JavaScript dari PROJ, hanya mengenal CRS yang Anda definisikan dengan proj4.defs() dan beberapa yang sudah didefinisikannya, sehingga tidak memiliki registri untuk mencocokkan .prj.',
    'A .PRJ, WKT, PROJJSON, PROJ STRING OR CODE': '.PRJ, WKT, PROJJSON, STRING PROJ, ATAU KODE',
    'Open a .prj file': 'Buka file .prj',
    'TRANSFORM TO': 'TRANSFORMASIKAN KE',
    'Identify with PROJ': 'Identifikasi dengan PROJ',
    'THE SAME CRS AS': 'CRS YANG SAMA SEBAGAI',
    'PROJ cannot write this CRS in that format.': 'PROJ tidak dapat menulis CRS ini dalam format tersebut.',
    'No path to {target}: {error}': 'Tidak ada jalur ke {target}: {error}',
    'PROJ {proj}, EPSG registry {epsg} of {date}: {count} EPSG CRSs and {others} from ESRI, IAU, IGNF and others in proj.db.':
        'PROJ {proj}, registri EPSG {epsg} tanggal {date}: {count} CRS EPSG dan {others} dari ESRI, IAU, IGNF, dan lainnya di proj.db.',
    'Identify a CRS to see its code, where it applies, its axes and every path to another CRS.':
        'Identifikasi CRS untuk melihat kode, wilayah berlaku, sumbu, dan setiap jalur ke CRS lain.',
    'London (Heathrow)': 'London (Heathrow)',
    'Singapore (Changi)': 'Singapura (Changi)',
    'Sydney (SYD)': 'Sydney (SYD)',
    'pick two different places': 'pilih dua tempat yang berbeda',
    'The shortest route between two cities is a geodesic on the ellipsoid. On Mercator it bends toward the pole, while the straight line there is the route that keeps one compass heading, and that one is longer. Pick two cities: PROJ measures both routes on the WGS 84 ellipsoid and draws them on three maps.':
        'Rute terpendek antara dua kota adalah geodesik pada elipsoid. Di Mercator, rute ini melengkung ke arah kutub, sedangkan garis lurus di sana adalah rute yang mempertahankan satu arah kompas, dan rute itu lebih panjang. Pilih dua kota: PROJ mengukur kedua rute pada elipsoid WGS 84 dan menggambarnya di tiga peta.',
    FROM: 'DARI',
    TO: 'KE',
    'Draw both routes': 'Gambar kedua rute',
    "The shortest route comes from geod_inverse, Charles Karney's algorithm, which PROJ carries as geodesic.h. The constant heading, a rhumb line, is the straight line between the two cities on ellipsoidal Mercator, which PROJ unprojects point by point.":
        'Rute terpendek berasal dari geod_inverse, algoritma Charles Karney, yang disertakan PROJ sebagai geodesic.h. Arah tetap, yaitu loksodrom, adalah garis lurus antara kedua kota pada Mercator elipsoidal, yang diproyeksikan balik oleh PROJ titik demi titik.',
    'shortest, leaving on {departure} and arriving on {arrival}':
        'terpendek, arah berangkat {departure}, arah tiba {arrival}',
    'at one heading, {heading} all the way': 'satu arah, {heading} sepanjang jalan',
    '{share} longer at one heading': '{share} lebih panjang dengan satu arah',
    'CENTRED ON {place}': 'BERPUSAT DI {place}',
    'A GLOBE OVER THE MIDPOINT': 'BOLA DUNIA DI ATAS TITIK TENGAH',
    'The solid line is the shortest route and the dashed one keeps a single heading. On Mercator the dashed line is straight; centred on {place}, an azimuthal equidistant map, the solid one is. The shortest route reaches {latitude} at its farthest from the equator.':
        'Garis utuh adalah rute terpendek dan garis putus-putus mempertahankan satu arah. Di Mercator, garis putus-putus itu lurus; pada peta azimutal ekuidistan yang berpusat di {place}, garis utuhlah yang lurus. Rute terpendek mencapai {latitude} di titik terjauhnya dari ekuator.',
    'Pick two cities to draw the shortest route and the constant heading.':
        'Pilih dua kota untuk menggambar rute terpendek dan rute dengan arah tetap.',
};
