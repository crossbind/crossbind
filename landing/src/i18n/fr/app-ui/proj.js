// The proj demo apps (src/apps/proj.jsx) in French, keyed by the English.
export default {
    'one every {step}': '{step} entre deux cercles',
    'every {lat} of latitude and {lon} of longitude': '{lat} de latitude et {lon} de longitude entre deux cercles',
    '{scale} everywhere': '{scale} partout',
    'Runs PROJ {version}, which is MIT-licensed:': 'Exécute PROJ {version}, sous licence MIT\u00a0:',
    'Goode homolosine, interrupted': 'Homolosine de Goode, interrompue',
    'Web Mercator, the web map default': 'Web Mercator, par défaut sur les cartes web',
    'Orthographic, a globe': 'Orthographique, un globe',
    'A region, over its area of use': 'Une région, sur sa zone d’utilisation',
    'Europe, Lambert azimuthal equal area': 'Europe, azimutale équivalente de Lambert',
    'Europe, Lambert conformal conic': 'Europe, conique conforme de Lambert',
    'Switzerland, LV95': 'Suisse, LV95',
    'UTM zone 35N': 'Zone UTM 35N',
    'Arctic polar stereographic': 'Stéréographique polaire arctique',
    'Not measured': 'Non mesurée',
    'PROJ could not measure this projection': 'PROJ n’a pas pu mesurer cette projection',
    'Equal-area': 'Équivalente',
    'every region keeps its true size; shapes stretch':
        'chaque région garde sa vraie taille\u202f; les formes s’étirent',
    Conformal: 'Conforme',
    'small shapes keep their shape; sizes change': 'les petites formes gardent leur forme\u202f; les tailles changent',
    'Nearly conformal': 'Presque conforme',
    'angles are off by {angle}° at most': 'les angles s’écartent d’au plus {angle}°',
    Neither: 'Aucune des deux',
    'sizes and shapes both change, traded against each other':
        'tailles et formes changent toutes deux, l’une compensant l’autre',
    'Your projection': 'Votre projection',
    'Pick a world map, or any projected CRS by its EPSG or ESRI code, WKT or PROJ string. PROJ draws its graticule and a grid of circles that are all the same size on the ground, over the area the CRS is defined for, so the shapes the circles take show what the projection stretches. Click the map to measure the distortion at that point.':
        'Choisissez une carte du monde, ou n’importe quel CRS projeté par son code EPSG ou ESRI, son WKT ou sa chaîne PROJ. PROJ dessine son canevas et une grille de cercles qui ont tous la même taille au sol, sur la zone où le CRS est défini\u00a0: la forme que prennent les cercles montre ce que la projection étire. Cliquez sur la carte pour mesurer la déformation en ce point.',
    PROJECTION: 'PROJECTION',
    'Your own': 'Votre définition',
    'OR ANY PROJECTED CRS: A CODE, WKT OR PROJ STRING': 'OU TOUT CRS PROJETÉ\u00a0: UN CODE, UN WKT OU UNE CHAÎNE PROJ',
    'Draw with PROJ': 'Dessiner avec PROJ',
    "The circles are geodesic circles, every point the same distance from the centre on the ellipsoid, from PROJ's geodesic.h. A code brings its area of use from the EPSG or ESRI registry; a PROJ string carries none, so the whole world is drawn.":
        'Les cercles sont des cercles géodésiques, dont chaque point est à la même distance du centre sur l’ellipsoïde, calculés avec le geodesic.h de PROJ. Un code apporte sa zone d’utilisation depuis le registre EPSG ou ESRI\u202f; une chaîne PROJ n’en porte aucune, le monde entier est donc dessiné.',
    "{name} with Tissot's circles": '{name} avec les cercles de Tissot',
    'No reading there: {error}': 'Aucune mesure ici\u00a0: {error}',
    'At {place}: areas {areal}, angles off by up to {angle}°, north-south {meridian}, east-west {parallel}':
        'Au point {place}\u00a0: surfaces {areal}, angles déformés jusqu’à {angle}°, nord-sud {meridian}, est-ouest {parallel}',
    'Click the map to measure the distortion at that point.':
        'Cliquez sur la carte pour mesurer la déformation en ce point.',
    'area scale at the circle centres': 'échelle des surfaces au centre des cercles',
    'circle diameter on the ground, {spacing}': 'diamètre des cercles au sol, {spacing}',
    'Drawn over its area of use: {name}': 'Dessiné sur sa zone d’utilisation\u00a0: {name}',
    'A PROJ string carries no area of use, so the whole world is drawn.':
        'Une chaîne PROJ ne porte aucune zone d’utilisation, le monde entier est donc dessiné.',
    'Draw a projection to see its graticule and circles.':
        'Dessinez une projection pour voir son canevas et ses cercles.',
    "A shapefile's .prj, UTM zone 35N": 'Le .prj d’un shapefile, zone UTM 35N',
    'EPSG:27700, the British National Grid': 'EPSG:27700, la British National Grid',
    'NAD27, the old North American datum': 'NAD27, l’ancien datum nord-américain',
    "EPSG:2180, Poland's grid, northing first": 'EPSG:2180, la grille polonaise, ordonnée en premier',
    'A PROJ string, which carries no names': 'Une chaîne PROJ, qui ne porte aucun nom',
    'ESRI WKT, as in a .prj': 'WKT ESRI, comme dans un .prj',
    'PROJ string': 'Chaîne PROJ',
    'Area of use on a world frame': 'Zone d’utilisation sur un planisphère',
    'EVERY PATH PROJ KNOWS TO {target}': 'TOUS LES CHEMINS CONNUS DE PROJ VERS {target}',
    ACCURACY: 'PRÉCISION',
    'IN THIS BUILD': 'DANS CE BUILD',
    'runs, a ballpark shift': 'fonctionne, décalage approximatif',
    runs: 'fonctionne',
    'needs {grids}': 'nécessite {grids}',
    'and {count} more': 'et {count} autres',
    'At {place}, proj_trans runs: {name}. {count} path can run in this build.':
        'Au point {place}, proj_trans exécute\u00a0: {name}. {count} chemin est exécutable dans ce build.',
    'At {place}, proj_trans runs: {name}. {count} paths can run in this build.':
        'Au point {place}, proj_trans exécute\u00a0: {name}. {count} chemins sont exécutables dans ce build.',
    '{count} of {total} need a grid file. This build ships none and cannot download them, so PROJ runs the best path it can instead, often through WGS 84, with lower accuracy.':
        '{count} sur {total} nécessitent un fichier de grille. Ce build n’en fournit aucun et ne peut pas les télécharger\u00a0: PROJ exécute donc à la place le meilleur chemin possible, souvent via WGS 84, avec une précision moindre.',
    'OR SEARCH THE REGISTRY BY NAME OR CODE': 'OU CHERCHER DANS LE REGISTRE PAR NOM OU PAR CODE',
    'Nothing in the registry matches.': 'Rien ne correspond dans le registre.',
    'No match': 'Aucune correspondance',
    '{name}, {share} match': '{name}, correspondance à {share}',
    '{name}: nothing in the registry matches': '{name}\u00a0: rien ne correspond dans le registre',
    'no datum': 'sans datum',
    'ellipsoid {name}': 'ellipsoïde {name}',
    'WHERE IT APPLIES, FROM {source}': 'OÙ IL S’APPLIQUE, SELON {source}',
    'WHERE IT APPLIES': 'OÙ IL S’APPLIQUE',
    '{west} to {east}, {south} to {north}.': '{west} à {east}, {south} à {north}.',
    'No area of use: the definition carries none and no registry entry matches it well enough.':
        'Aucune zone d’utilisation\u00a0: la définition n’en porte pas et aucune entrée du registre ne lui correspond assez bien.',
    'AXES, IN ORDER': 'AXES, DANS L’ORDRE',
    'North comes first, as EPSG defines this CRS. Software that assumes x, y swaps the two; proj_normalize_for_visualization puts east first for maps.':
        'Le nord vient en premier, comme EPSG définit ce CRS. Un logiciel qui suppose x, y inverse les deux\u202f; proj_normalize_for_visualization met l’est en premier pour les cartes.',
    "A shapefile's .prj names no EPSG code. Paste one, or any WKT, PROJJSON, PROJ string or code, and PROJ matches it against its copy of the EPSG registry: the code, where the CRS applies, its axis order, the same CRS in four formats, and every transformation path to a second CRS with its accuracy. proj4js, the JavaScript port, knows only the CRSs you define with proj4.defs() and the few it predefines, so it has no registry to match a .prj against.":
        'Le .prj d’un shapefile ne nomme aucun code EPSG. Collez-en un, ou n’importe quel WKT, PROJJSON, chaîne PROJ ou code, et PROJ le confronte à sa copie du registre EPSG\u00a0: le code, où le CRS s’applique, l’ordre de ses axes, le même CRS dans quatre formats, et chaque chemin de transformation vers un second CRS avec sa précision. proj4js, le portage JavaScript, ne connaît que les CRS que vous définissez avec proj4.defs() et les quelques-uns qu’il prédéfinit\u00a0: il n’a donc aucun registre auquel confronter un .prj.',
    'A .PRJ, WKT, PROJJSON, PROJ STRING OR CODE': 'UN .PRJ, UN WKT, DU PROJJSON, UNE CHAÎNE PROJ OU UN CODE',
    'Open a .prj file': 'Ouvrir un fichier .prj',
    'TRANSFORM TO': 'TRANSFORMER VERS',
    'Identify with PROJ': 'Identifier avec PROJ',
    'THE SAME CRS AS': 'LE MÊME CRS EN',
    'PROJ cannot write this CRS in that format.': 'PROJ ne peut pas écrire ce CRS dans ce format.',
    'No path to {target}: {error}': 'Aucun chemin vers {target}\u00a0: {error}',
    'PROJ {proj}, EPSG registry {epsg} of {date}: {count} EPSG CRSs and {others} from ESRI, IAU, IGNF and others in proj.db.':
        'PROJ {proj}, registre EPSG {epsg} ({date})\u00a0: {count} CRS EPSG et {others} d’ESRI, de l’IAU, de l’IGNF et d’autres sources dans proj.db.',
    'Identify a CRS to see its code, where it applies, its axes and every path to another CRS.':
        'Identifiez un CRS pour voir son code, où il s’applique, ses axes et chaque chemin vers un autre CRS.',
    'London (Heathrow)': 'Londres (Heathrow)',
    'Singapore (Changi)': 'Singapour (Changi)',
    'Sydney (SYD)': 'Sydney (SYD)',
    'pick two different places': 'choisissez deux lieux différents',
    'The shortest route between two cities is a geodesic on the ellipsoid. On Mercator it bends toward the pole, while the straight line there is the route that keeps one compass heading, and that one is longer. Pick two cities: PROJ measures both routes on the WGS 84 ellipsoid and draws them on three maps.':
        'La route la plus courte entre deux villes est une géodésique sur l’ellipsoïde. Sur Mercator, elle s’incurve vers le pôle, tandis que la ligne droite y est la route qui garde un même cap, et celle-ci est plus longue. Choisissez deux villes\u00a0: PROJ mesure les deux routes sur l’ellipsoïde WGS 84 et les dessine sur trois cartes.',
    FROM: 'DÉPART',
    TO: 'ARRIVÉE',
    'Draw both routes': 'Dessiner les deux routes',
    "The shortest route comes from geod_inverse, Charles Karney's algorithm, which PROJ carries as geodesic.h. The constant heading, a rhumb line, is the straight line between the two cities on ellipsoidal Mercator, which PROJ unprojects point by point.":
        'La route la plus courte vient de geod_inverse, l’algorithme de Charles Karney, que PROJ intègre sous le nom de geodesic.h. Le cap constant, une loxodromie, est la ligne droite entre les deux villes sur le Mercator ellipsoïdal, dont PROJ calcule la projection inverse point par point.',
    'shortest, leaving on {departure} and arriving on {arrival}':
        'la plus courte, départ au cap {departure}, arrivée au cap {arrival}',
    'at one heading, {heading} all the way': 'à cap constant, {heading} tout du long',
    '{share} longer at one heading': '{share} plus longue à cap constant',
    'CENTRED ON {place}': 'CENTRÉE SUR {place}',
    'A GLOBE OVER THE MIDPOINT': 'UN GLOBE CENTRÉ SUR LE POINT MILIEU',
    'The solid line is the shortest route and the dashed one keeps a single heading. On Mercator the dashed line is straight; centred on {place}, an azimuthal equidistant map, the solid one is. The shortest route reaches {latitude} at its farthest from the equator.':
        'La ligne continue est la route la plus courte, celle en tirets garde un cap unique. Sur Mercator, c’est la ligne en tirets qui est droite\u202f; sur la carte centrée sur {place}, une projection azimutale équidistante, c’est la ligne continue. La route la plus courte atteint {latitude} au plus loin de l’équateur.',
    'Pick two cities to draw the shortest route and the constant heading.':
        'Choisissez deux villes pour dessiner la route la plus courte et celle à cap constant.',
};
