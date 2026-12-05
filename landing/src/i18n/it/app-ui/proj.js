// The proj demo apps (src/apps/proj.jsx) in Italian, keyed by the English.
export default {
    'one every {step}': 'uno ogni {step}',
    'every {lat} of latitude and {lon} of longitude': 'ogni {lat} di latitudine e {lon} di longitudine',
    '{scale} everywhere': '{scale} ovunque',
    'Runs PROJ {version}, which is MIT-licensed:': 'Esegue PROJ {version}, con licenza MIT:',
    'Goode homolosine, interrupted': 'Omolosina di Goode, interrotta',
    'Web Mercator, the web map default': 'Web Mercator, il predefinito delle mappe web',
    'Orthographic, a globe': 'Ortografica, un globo',
    'A region, over its area of use': 'Una regione, sulla sua area di utilizzo',
    'Europe, Lambert azimuthal equal area': 'Europa, azimutale equivalente di Lambert',
    'Europe, Lambert conformal conic': 'Europa, conica conforme di Lambert',
    'Switzerland, LV95': 'Svizzera, LV95',
    'UTM zone 35N': 'Zona UTM 35N',
    'Arctic polar stereographic': 'Stereografica polare artica',
    'Not measured': 'Non misurata',
    'PROJ could not measure this projection': 'PROJ non è riuscito a misurare questa proiezione',
    'Equal-area': 'Equivalente',
    'every region keeps its true size; shapes stretch':
        'ogni regione mantiene la sua vera dimensione; le forme si deformano',
    Conformal: 'Conforme',
    'small shapes keep their shape; sizes change': 'le forme piccole mantengono la loro forma; le dimensioni cambiano',
    'Nearly conformal': 'Quasi conforme',
    'angles are off by {angle}° at most': 'gli angoli si discostano al massimo di {angle}°',
    Neither: 'Nessuna delle due',
    'sizes and shapes both change, traded against each other':
        'dimensioni e forme cambiano entrambe, compensandosi a vicenda',
    'Your projection': 'La tua proiezione',
    'Pick a world map, or any projected CRS by its EPSG or ESRI code, WKT or PROJ string. PROJ draws its graticule and a grid of circles that are all the same size on the ground, over the area the CRS is defined for, so the shapes the circles take show what the projection stretches. Click the map to measure the distortion at that point.':
        'Scegli una mappa del mondo, o qualsiasi CRS proiettato tramite il suo codice EPSG o ESRI, WKT o stringa PROJ. PROJ ne disegna il reticolo e una griglia di cerchi tutti della stessa dimensione sul terreno, sull’area per cui il CRS è definito, così le forme che prendono i cerchi mostrano cosa deforma la proiezione. Fai clic sulla mappa per misurare la distorsione in quel punto.',
    PROJECTION: 'PROIEZIONE',
    'Your own': 'La tua',
    'OR ANY PROJECTED CRS: A CODE, WKT OR PROJ STRING': 'O QUALSIASI CRS PROIETTATO: UN CODICE, WKT O UNA STRINGA PROJ',
    'Draw with PROJ': 'Disegna con PROJ',
    "The circles are geodesic circles, every point the same distance from the centre on the ellipsoid, from PROJ's geodesic.h. A code brings its area of use from the EPSG or ESRI registry; a PROJ string carries none, so the whole world is drawn.":
        'I cerchi sono cerchi geodetici, con ogni punto alla stessa distanza dal centro sull’ellissoide, da geodesic.h di PROJ. Un codice porta con sé la sua area di utilizzo dal registro EPSG o ESRI; una stringa PROJ non ne porta, quindi viene disegnato il mondo intero.',
    "{name} with Tissot's circles": '{name} con i cerchi di Tissot',
    'No reading there: {error}': 'Nessuna lettura in quel punto: {error}',
    'At {place}: areas {areal}, angles off by up to {angle}°, north-south {meridian}, east-west {parallel}':
        'In {place}: aree {areal}, angoli sfasati fino a {angle}°, nord-sud {meridian}, est-ovest {parallel}',
    'Click the map to measure the distortion at that point.':
        'Fai clic sulla mappa per misurare la distorsione in quel punto.',
    'area scale at the circle centres': 'scala delle aree al centro dei cerchi',
    'circle diameter on the ground, {spacing}': 'diametro dei cerchi sul terreno, {spacing}',
    'Drawn over its area of use: {name}': 'Disegnato sulla sua area di utilizzo: {name}',
    'A PROJ string carries no area of use, so the whole world is drawn.':
        'Una stringa PROJ non porta un’area di utilizzo, quindi viene disegnato il mondo intero.',
    'Draw a projection to see its graticule and circles.': 'Disegna una proiezione per vederne il reticolo e i cerchi.',
    "A shapefile's .prj, UTM zone 35N": 'Il .prj di uno shapefile, zona UTM 35N',
    'EPSG:27700, the British National Grid': 'EPSG:27700, la British National Grid',
    'NAD27, the old North American datum': 'NAD27, il vecchio datum nordamericano',
    "EPSG:2180, Poland's grid, northing first": 'EPSG:2180, la griglia della Polonia, prima la coordinata nord',
    'A PROJ string, which carries no names': 'Una stringa PROJ, che non porta nomi',
    'ESRI WKT, as in a .prj': 'WKT ESRI, come in un .prj',
    'PROJ string': 'Stringa PROJ',
    'Area of use on a world frame': 'Area di utilizzo su un riquadro del mondo',
    'EVERY PATH PROJ KNOWS TO {target}': 'OGNI PERCORSO CHE PROJ CONOSCE VERSO {target}',
    ACCURACY: 'ACCURATEZZA',
    'IN THIS BUILD': 'IN QUESTA BUILD',
    'runs, a ballpark shift': 'funziona, uno spostamento approssimativo',
    runs: 'funziona',
    'needs {grids}': 'richiede {grids}',
    'and {count} more': 'e altri {count}',
    'At {place}, proj_trans runs: {name}. {count} path can run in this build.':
        'In {place}, proj_trans esegue: {name}. In questa build può funzionare {count} percorso.',
    'At {place}, proj_trans runs: {name}. {count} paths can run in this build.':
        'In {place}, proj_trans esegue: {name}. In questa build possono funzionare {count} percorsi.',
    '{count} of {total} need a grid file. This build ships none and cannot download them, so PROJ runs the best path it can instead, often through WGS 84, with lower accuracy.':
        '{count} su {total} richiedono un file di griglia. Questa build non ne include e non può scaricarli, quindi PROJ esegue invece il percorso migliore che può, spesso tramite WGS 84, con un’accuratezza minore.',
    'OR SEARCH THE REGISTRY BY NAME OR CODE': 'O CERCA NEL REGISTRO PER NOME O CODICE',
    'Nothing in the registry matches.': 'Nulla nel registro corrisponde.',
    'No match': 'Nessuna corrispondenza',
    '{name}, {share} match': '{name}, corrispondenza del {share}',
    '{name}: nothing in the registry matches': '{name}: nulla nel registro corrisponde',
    'no datum': 'nessun datum',
    'ellipsoid {name}': 'ellissoide {name}',
    'WHERE IT APPLIES, FROM {source}': 'DOVE SI APPLICA, SECONDO {source}',
    'WHERE IT APPLIES': 'DOVE SI APPLICA',
    '{west} to {east}, {south} to {north}.': 'Da {west} a {east}, da {south} a {north}.',
    'No area of use: the definition carries none and no registry entry matches it well enough.':
        'Nessuna area di utilizzo: la definizione non ne porta e nessuna voce del registro le corrisponde abbastanza.',
    'AXES, IN ORDER': 'ASSI, IN ORDINE',
    'North comes first, as EPSG defines this CRS. Software that assumes x, y swaps the two; proj_normalize_for_visualization puts east first for maps.':
        'Il nord viene prima, come EPSG definisce questo CRS. Il software che presume x, y scambia i due; proj_normalize_for_visualization mette prima l’est per le mappe.',
    "A shapefile's .prj names no EPSG code. Paste one, or any WKT, PROJJSON, PROJ string or code, and PROJ matches it against its copy of the EPSG registry: the code, where the CRS applies, its axis order, the same CRS in four formats, and every transformation path to a second CRS with its accuracy. proj4js, the JavaScript port, knows only the CRSs you define with proj4.defs() and the few it predefines, so it has no registry to match a .prj against.":
        'Il .prj di uno shapefile non nomina alcun codice EPSG. Incollane uno, o qualsiasi WKT, PROJJSON, stringa PROJ o codice, e PROJ lo confronta con la sua copia del registro EPSG: il codice, dove si applica il CRS, il suo ordine degli assi, lo stesso CRS in quattro formati, e ogni percorso di trasformazione verso un secondo CRS con la sua accuratezza. proj4js, il port JavaScript, conosce solo i CRS che definisci con proj4.defs() e i pochi che predefinisce, quindi non ha un registro con cui confrontare un .prj.',
    'A .PRJ, WKT, PROJJSON, PROJ STRING OR CODE': 'UN .PRJ, WKT, PROJJSON, STRINGA PROJ O CODICE',
    'Open a .prj file': 'Apri un file .prj',
    'TRANSFORM TO': 'TRASFORMA IN',
    'Identify with PROJ': 'Identifica con PROJ',
    'THE SAME CRS AS': 'LO STESSO CRS IN',
    'PROJ cannot write this CRS in that format.': 'PROJ non può scrivere questo CRS in quel formato.',
    'No path to {target}: {error}': 'Nessun percorso verso {target}: {error}',
    'PROJ {proj}, EPSG registry {epsg} of {date}: {count} EPSG CRSs and {others} from ESRI, IAU, IGNF and others in proj.db.':
        'PROJ {proj}, registro EPSG {epsg} del {date}: {count} CRS EPSG e {others} di ESRI, IAU, IGNF e altri in proj.db.',
    'Identify a CRS to see its code, where it applies, its axes and every path to another CRS.':
        'Identifica un CRS per vederne il codice, dove si applica, gli assi e ogni percorso verso un altro CRS.',
    'London (Heathrow)': 'Londra (Heathrow)',
    'Singapore (Changi)': 'Singapore (Changi)',
    'Sydney (SYD)': 'Sydney (SYD)',
    'pick two different places': 'scegli due luoghi diversi',
    'The shortest route between two cities is a geodesic on the ellipsoid. On Mercator it bends toward the pole, while the straight line there is the route that keeps one compass heading, and that one is longer. Pick two cities: PROJ measures both routes on the WGS 84 ellipsoid and draws them on three maps.':
        'La rotta più breve tra due città è una geodetica sull’ellissoide. Sulla proiezione di Mercatore si piega verso il polo, mentre lì la linea retta è la rotta che mantiene una sola direzione di bussola, e quella è più lunga. Scegli due città: PROJ misura entrambe le rotte sull’ellissoide WGS 84 e le disegna su tre mappe.',
    FROM: 'DA',
    TO: 'A',
    'Draw both routes': 'Disegna entrambe le rotte',
    "The shortest route comes from geod_inverse, Charles Karney's algorithm, which PROJ carries as geodesic.h. The constant heading, a rhumb line, is the straight line between the two cities on ellipsoidal Mercator, which PROJ unprojects point by point.":
        'La rotta più breve viene da geod_inverse, l’algoritmo di Charles Karney, che PROJ include come geodesic.h. La rotta a direzione costante, una lossodromia, è la linea retta tra le due città sulla proiezione di Mercatore ellissoidica, che PROJ deproietta punto per punto.',
    'shortest, leaving on {departure} and arriving on {arrival}':
        'la più breve, in partenza con rotta {departure} e in arrivo con rotta {arrival}',
    'at one heading, {heading} all the way': 'a direzione costante, {heading} per tutto il tragitto',
    '{share} longer at one heading': 'più lunga del {share} a direzione costante',
    'CENTRED ON {place}': 'CENTRATA SU {place}',
    'A GLOBE OVER THE MIDPOINT': 'UN GLOBO SUL PUNTO MEDIO',
    'The solid line is the shortest route and the dashed one keeps a single heading. On Mercator the dashed line is straight; centred on {place}, an azimuthal equidistant map, the solid one is. The shortest route reaches {latitude} at its farthest from the equator.':
        'La linea continua è la rotta più breve e quella tratteggiata mantiene una sola direzione. Sulla proiezione di Mercatore è dritta la linea tratteggiata; sulla mappa centrata su {place}, azimutale equidistante, lo è quella continua. La rotta più breve raggiunge {latitude} nel punto più lontano dall’equatore.',
    'Pick two cities to draw the shortest route and the constant heading.':
        'Scegli due città per disegnare la rotta più breve e quella a direzione costante.',
};
