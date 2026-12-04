// The proj demo apps (src/apps/proj.jsx) in German, keyed by the English.
export default {
    'one every {step}': 'einer alle {step}',
    'every {lat} of latitude and {lon} of longitude': 'alle {lat} Breite und {lon} Länge',
    '{scale} everywhere': 'überall {scale}',
    'Runs PROJ {version}, which is MIT-licensed:': 'Führt PROJ {version} aus, das unter der MIT-Lizenz steht:',
    'Goode homolosine, interrupted': 'Goode-Homolosin, unterbrochen',
    'Web Mercator, the web map default': 'Web Mercator, der Standard von Webkarten',
    'Orthographic, a globe': 'Orthografisch, ein Globus',
    'A region, over its area of use': 'Eine Region, über ihrem Anwendungsbereich',
    'Europe, Lambert azimuthal equal area': 'Europa, flächentreue Azimutalprojektion nach Lambert',
    'Europe, Lambert conformal conic': 'Europa, winkeltreue Kegelprojektion nach Lambert',
    'Switzerland, LV95': 'Schweiz, LV95',
    'UTM zone 35N': 'UTM-Zone 35N',
    'Arctic polar stereographic': 'Arktis, polare stereografische Projektion',
    'Not measured': 'Nicht gemessen',
    'PROJ could not measure this projection': 'PROJ konnte diese Projektion nicht vermessen',
    'Equal-area': 'Flächentreu',
    'every region keeps its true size; shapes stretch': 'jede Region behält ihre wahre Größe; Formen werden gedehnt',
    Conformal: 'Winkeltreu',
    'small shapes keep their shape; sizes change': 'kleine Formen behalten ihre Form; Größen ändern sich',
    'Nearly conformal': 'Nahezu winkeltreu',
    'angles are off by {angle}° at most': 'Winkel weichen um höchstens {angle}° ab',
    Neither: 'Weder noch',
    'sizes and shapes both change, traded against each other':
        'Größen und Formen ändern sich beide, gegeneinander abgewogen',
    'Your projection': 'Deine Projektion',
    'Pick a world map, or any projected CRS by its EPSG or ESRI code, WKT or PROJ string. PROJ draws its graticule and a grid of circles that are all the same size on the ground, over the area the CRS is defined for, so the shapes the circles take show what the projection stretches. Click the map to measure the distortion at that point.':
        'Wähle eine Weltkarte oder ein beliebiges projiziertes CRS über seinen EPSG- oder ESRI-Code, WKT oder PROJ-String. PROJ zeichnet sein Gradnetz und ein Raster aus Kreisen, die am Boden alle gleich groß sind, über das Gebiet, für das das CRS definiert ist, sodass die Formen der Kreise zeigen, was die Projektion dehnt. Klicke auf die Karte, um die Verzerrung an diesem Punkt zu messen.',
    PROJECTION: 'PROJEKTION',
    'Your own': 'Eigene',
    'OR ANY PROJECTED CRS: A CODE, WKT OR PROJ STRING':
        'ODER EIN BELIEBIGES PROJIZIERTES CRS: EIN CODE, WKT ODER PROJ-STRING',
    'Draw with PROJ': 'Mit PROJ zeichnen',
    "The circles are geodesic circles, every point the same distance from the centre on the ellipsoid, from PROJ's geodesic.h. A code brings its area of use from the EPSG or ESRI registry; a PROJ string carries none, so the whole world is drawn.":
        'Die Kreise sind geodätische Kreise, jeder Punkt gleich weit vom Mittelpunkt auf dem Ellipsoid entfernt, aus geodesic.h von PROJ. Ein Code bringt seinen Anwendungsbereich aus dem EPSG- oder ESRI-Register mit; ein PROJ-String hat keinen, daher wird die ganze Welt gezeichnet.',
    "{name} with Tissot's circles": '{name} mit Tissot-Kreisen',
    'No reading there: {error}': 'Dort kein Messwert: {error}',
    'At {place}: areas {areal}, angles off by up to {angle}°, north-south {meridian}, east-west {parallel}':
        'Bei {place}: Flächen {areal}, Winkel um bis zu {angle}° verfälscht, Nord-Süd {meridian}, Ost-West {parallel}',
    'Click the map to measure the distortion at that point.':
        'Klicke auf die Karte, um die Verzerrung an diesem Punkt zu messen.',
    'area scale at the circle centres': 'Flächenmaßstab in den Kreismittelpunkten',
    'circle diameter on the ground, {spacing}': 'Kreisdurchmesser am Boden, {spacing}',
    'Drawn over its area of use: {name}': 'Über seinem Anwendungsbereich gezeichnet: {name}',
    'A PROJ string carries no area of use, so the whole world is drawn.':
        'Ein PROJ-String hat keinen Anwendungsbereich, daher wird die ganze Welt gezeichnet.',
    'Draw a projection to see its graticule and circles.':
        'Zeichne eine Projektion, um ihr Gradnetz und ihre Kreise zu sehen.',
    "A shapefile's .prj, UTM zone 35N": 'Die .prj eines Shapefiles, UTM-Zone 35N',
    'EPSG:27700, the British National Grid': 'EPSG:27700, das British National Grid',
    'NAD27, the old North American datum': 'NAD27, das alte nordamerikanische Datum',
    "EPSG:2180, Poland's grid, northing first": 'EPSG:2180, das Gitter Polens, Nordwert zuerst',
    'A PROJ string, which carries no names': 'Ein PROJ-String, der keine Namen enthält',
    'ESRI WKT, as in a .prj': 'ESRI-WKT, wie in einer .prj',
    'PROJ string': 'PROJ-String',
    'Area of use on a world frame': 'Anwendungsbereich auf einem Weltrahmen',
    'EVERY PATH PROJ KNOWS TO {target}': 'JEDER PFAD NACH {target}, DEN PROJ KENNT',
    ACCURACY: 'GENAUIGKEIT',
    'IN THIS BUILD': 'IN DIESEM BUILD',
    'runs, a ballpark shift': 'läuft, eine grobe Verschiebung',
    runs: 'läuft',
    'needs {grids}': 'braucht {grids}',
    'and {count} more': 'und {count} weitere',
    'At {place}, proj_trans runs: {name}. {count} path can run in this build.':
        'Bei {place} führt proj_trans aus: {name}. In diesem Build kann {count} Pfad laufen.',
    'At {place}, proj_trans runs: {name}. {count} paths can run in this build.':
        'Bei {place} führt proj_trans aus: {name}. In diesem Build können {count} Pfade laufen.',
    '{count} of {total} need a grid file. This build ships none and cannot download them, so PROJ runs the best path it can instead, often through WGS 84, with lower accuracy.':
        'Pfade mit Grid-Datei: {count} von {total}. Dieser Build liefert keine mit und kann sie nicht herunterladen, daher führt PROJ stattdessen den besten Pfad aus, den es kann, oft über WGS 84, mit geringerer Genauigkeit.',
    'OR SEARCH THE REGISTRY BY NAME OR CODE': 'ODER DAS REGISTER NACH NAME ODER CODE DURCHSUCHEN',
    'Nothing in the registry matches.': 'Nichts im Register passt.',
    'No match': 'Kein Treffer',
    '{name}, {share} match': '{name}, {share} Übereinstimmung',
    '{name}: nothing in the registry matches': '{name}: Nichts im Register passt',
    'no datum': 'kein Datum',
    'ellipsoid {name}': 'Ellipsoid {name}',
    'WHERE IT APPLIES, FROM {source}': 'WO ES GILT, LAUT {source}',
    'WHERE IT APPLIES': 'WO ES GILT',
    '{west} to {east}, {south} to {north}.': '{west} bis {east}, {south} bis {north}.',
    'No area of use: the definition carries none and no registry entry matches it well enough.':
        'Kein Anwendungsbereich: Die Definition hat keinen, und kein Registereintrag passt gut genug dazu.',
    'AXES, IN ORDER': 'ACHSEN, IN REIHENFOLGE',
    'North comes first, as EPSG defines this CRS. Software that assumes x, y swaps the two; proj_normalize_for_visualization puts east first for maps.':
        'Nord kommt zuerst, so wie EPSG dieses CRS definiert. Software, die x, y annimmt, vertauscht die beiden; proj_normalize_for_visualization stellt für Karten Ost an den Anfang.',
    "A shapefile's .prj names no EPSG code. Paste one, or any WKT, PROJJSON, PROJ string or code, and PROJ matches it against its copy of the EPSG registry: the code, where the CRS applies, its axis order, the same CRS in four formats, and every transformation path to a second CRS with its accuracy. proj4js, the JavaScript port, knows only the CRSs you define with proj4.defs() and the few it predefines, so it has no registry to match a .prj against.":
        'Die .prj eines Shapefiles nennt keinen EPSG-Code. Füge eine ein, oder ein beliebiges WKT, PROJJSON, einen PROJ-String oder Code, und PROJ gleicht die Eingabe mit seiner Kopie des EPSG-Registers ab: der Code, wo das CRS gilt, seine Achsenreihenfolge, dasselbe CRS in vier Formaten und jeder Transformationspfad zu einem zweiten CRS mit seiner Genauigkeit. proj4js, die JavaScript-Portierung, kennt nur die CRS, die du mit proj4.defs() definierst, und die wenigen, die es vordefiniert, daher hat es kein Register, mit dem es eine .prj abgleichen könnte.',
    'A .PRJ, WKT, PROJJSON, PROJ STRING OR CODE': 'EINE .PRJ, WKT, PROJJSON, EIN PROJ-STRING ODER CODE',
    'Open a .prj file': '.prj-Datei öffnen',
    'TRANSFORM TO': 'TRANSFORMIEREN NACH',
    'Identify with PROJ': 'Mit PROJ bestimmen',
    'THE SAME CRS AS': 'DASSELBE CRS ALS',
    'PROJ cannot write this CRS in that format.': 'PROJ kann dieses CRS nicht in diesem Format schreiben.',
    'No path to {target}: {error}': 'Kein Pfad nach {target}: {error}',
    'PROJ {proj}, EPSG registry {epsg} of {date}: {count} EPSG CRSs and {others} from ESRI, IAU, IGNF and others in proj.db.':
        'PROJ {proj}, EPSG-Register {epsg} vom {date}: {count} EPSG-CRS und {others} von ESRI, IAU, IGNF und anderen in proj.db.',
    'Identify a CRS to see its code, where it applies, its axes and every path to another CRS.':
        'Bestimme ein CRS, um seinen Code zu sehen, wo es gilt, seine Achsen und jeden Pfad zu einem anderen CRS.',
    'London (Heathrow)': 'London (Heathrow)',
    'Singapore (Changi)': 'Singapur (Changi)',
    'Sydney (SYD)': 'Sydney (SYD)',
    'pick two different places': 'wähle zwei verschiedene Orte',
    'The shortest route between two cities is a geodesic on the ellipsoid. On Mercator it bends toward the pole, while the straight line there is the route that keeps one compass heading, and that one is longer. Pick two cities: PROJ measures both routes on the WGS 84 ellipsoid and draws them on three maps.':
        'Die kürzeste Route zwischen zwei Städten ist eine Geodäte auf dem Ellipsoid. Auf Mercator biegt sie sich zum Pol hin, während die gerade Linie dort die Route ist, die einen Kompasskurs hält, und die ist länger. Wähle zwei Städte: PROJ misst beide Routen auf dem Ellipsoid von WGS 84 und zeichnet sie auf drei Karten.',
    FROM: 'VON',
    TO: 'NACH',
    'Draw both routes': 'Beide Routen zeichnen',
    "The shortest route comes from geod_inverse, Charles Karney's algorithm, which PROJ carries as geodesic.h. The constant heading, a rhumb line, is the straight line between the two cities on ellipsoidal Mercator, which PROJ unprojects point by point.":
        'Die kürzeste Route stammt aus geod_inverse, dem Algorithmus von Charles Karney, den PROJ als geodesic.h mitbringt. Der konstante Kurs, eine Loxodrome, ist die gerade Linie zwischen den beiden Städten auf ellipsoidischem Mercator, die PROJ Punkt für Punkt zurückprojiziert.',
    'shortest, leaving on {departure} and arriving on {arrival}':
        'kürzeste, Abflug mit Kurs {departure}, Ankunft mit Kurs {arrival}',
    'at one heading, {heading} all the way': 'mit einem Kurs, durchgehend {heading}',
    '{share} longer at one heading': '{share} länger mit einem Kurs',
    'CENTRED ON {place}': 'ZENTRIERT AUF {place}',
    'A GLOBE OVER THE MIDPOINT': 'EIN GLOBUS ÜBER DEM MITTELPUNKT',
    'The solid line is the shortest route and the dashed one keeps a single heading. On Mercator the dashed line is straight; centred on {place}, an azimuthal equidistant map, the solid one is. The shortest route reaches {latitude} at its farthest from the equator.':
        'Die durchgezogene Linie ist die kürzeste Route, und die gestrichelte hält einen einzigen Kurs. Auf Mercator ist die gestrichelte Linie gerade; zentriert auf {place}, einer mittabstandstreuen Azimutalkarte, ist es die durchgezogene. Am weitesten vom Äquator entfernt erreicht die kürzeste Route {latitude}.',
    'Pick two cities to draw the shortest route and the constant heading.':
        'Wähle zwei Städte, um die kürzeste Route und den konstanten Kurs zu zeichnen.',
};
