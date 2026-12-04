// The lerc demo apps (src/apps/lerc.jsx) in French, keyed by the English.
export default {
    'Mountains, 30 m cells (15 km)': 'Montagnes, cellules de 30\u00a0m (15\u00a0km)',
    'Lowland, 2 m cells (1 km)': 'Plaine, cellules de 2\u00a0m (1\u00a0km)',
    "LERC stores a raster so that no value moves by more than the error you choose. Here a 512 × 512 elevation model is encoded at six budgets, from lossless to 5 m, then every height is decoded and compared with the original. Esri's own lerc package on npm and loaders.gl only decode it; this is Esri's C++ library, compiled by crossbind, encoding in your tab.":
        'LERC enregistre un raster de sorte qu’aucune valeur ne s’écarte de plus que l’erreur que vous choisissez. Ici, un modèle d’élévation de 512 × 512 est encodé avec six marges d’erreur, de zéro (sans perte) à 5\u00a0m, puis chaque altitude est décodée et comparée à l’original. Même le paquet lerc d’Esri sur npm, comme loaders.gl, ne fait que décoder\u202f; ce qui encode dans votre onglet, c’est la bibliothèque C++ d’Esri, compilée par crossbind.',
    TERRAIN: 'TERRAIN',
    'Compress at every budget': 'Compresser à chaque marge',
    'PICK A BUDGET': 'CHOISIR UNE MARGE',
    'float32, as stored in memory': 'float32, tel qu’en mémoire',
    'gzip in this browser (lossless)': 'gzip de ce navigateur (sans perte)',
    'LERC within {budget}': 'LERC à {budget} près',
    'LERC, lossless': 'LERC, sans perte',
    'The terrain is generated in the module from integer noise, so the sizes are the same on every machine.':
        'Le terrain est généré dans le module à partir d’un bruit en nombres entiers, si bien que les tailles sont les mêmes sur toutes les machines.',
    'smaller, within {budget}': 'plus petit, à {budget} près',
    'smaller, lossless': 'plus petit, sans perte',
    'largest error, measured': 'plus grande erreur mesurée',
    'Original relief': 'Relief original',
    'Relief after LERC, {budget}': 'Relief après LERC, {budget}',
    'Where heights moved': 'Où les altitudes ont changé',
    'Where heights moved: clear is 0, full colour is {budget}':
        'Où les altitudes ont changé\u00a0: transparent à 0, couleur pleine à {budget}',
    'Nothing moved: every bit is back': 'Rien n’a changé\u00a0: chaque bit est restitué',
    'Showing the original': 'Original affiché',
    'Compare with the original': 'Comparer à l’original',
    'Download the .lerc': 'Télécharger le .lerc',
    'all {count} heights decoded and compared': 'les {count} altitudes décodées et comparées',
    'within the budget': 'dans la marge',
    'OVER THE BUDGET': 'MARGE DÉPASSÉE',
    'maxZError {value} in the blob': 'maxZError {value} dans le blob',
    'encoded in {encode} ms, decoded in {decode} ms': 'encodé en {encode}\u00a0ms, décodé en {decode}\u00a0ms',
    'Compress the terrain to see how size and error trade off, budget by budget.':
        'Compressez le terrain pour voir le compromis entre taille et erreur, marge par marge.',
    'none: lossless': 'aucune\u00a0: sans perte',
    '0.5: exact for integers': '0,5\u00a0: exact pour les entiers',
    'ArcGIS elevation services send each tile as a LERC blob. Open one to read its header without decoding: size, data type, bands, how many pixels hold a value, the value range and the error it was stored with. Then decode a band and draw it. Legacy Lerc1 tiles, the kind ArcGIS Terrain 3D serves, open too.':
        'Les services d’altitude d’ArcGIS envoient chaque tuile sous forme de blob LERC. Ouvrez-en un pour lire son en-tête sans le décoder\u00a0: taille, type de données, bandes, nombre de pixels qui ont une valeur, plage de valeurs et erreur admise à l’encodage. Puis décodez une bande et dessinez-la. Les anciennes tuiles Lerc1, celles que sert ArcGIS Terrain 3D, s’ouvrent aussi.',
    'Open your own .lerc': 'Ouvrir votre .lerc',
    "The sample is written by the module: the lowland from the first app as an island, the sea below 56 m left out through LERC's validity mask. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'L’exemple est écrit par le module\u00a0: la plaine de la première app devenue une île, la mer sous 56\u00a0m exclue par le masque de validité de LERC. Votre fichier reste dans cet onglet\u00a0: il est monté dans le système de fichiers en mémoire du module et n’est jamais envoyé.',
    BAND: 'BANDE',
    codec: 'codec',
    '{count} value per pixel': '{count} valeur par pixel',
    '{count} values per pixel': '{count} valeurs par pixel',
    pixels: 'pixels',
    '{count} band': '{count} bande',
    '{count} bands': '{count} bandes',
    'of pixels hold a value': 'des pixels ont une valeur',
    'error it was stored with': 'erreur admise à l’encodage',
    'Band {band}: dark at {low}, light at {high}': 'Bande {band}\u00a0: sombre à {low}, clair à {high}',
    'hatched where there is no value': 'hachures là où il n’y a pas de valeur',
    'header: values {low} to {high}': 'en-tête\u00a0: valeurs entre {low} et {high}',
    'no mask': 'sans masque',
    'one validity mask': 'un masque de validité',
    '{count} validity masks': '{count} masques de validité',
    'blob {size} B': 'blob {size}\u00a0B',
    'band {band} decoded in {ms} ms, {count} value': 'bande {band} décodée en {ms}\u00a0ms, {count} valeur',
    'band {band} decoded in {ms} ms, {count} values': 'bande {band} décodée en {ms}\u00a0ms, {count} valeurs',
    'Open the sample, or a .lerc tile of your own, to read its header and draw a band.':
        'Ouvrez l’exemple ou votre propre tuile .lerc pour lire son en-tête et dessiner une bande.',
    'Terrain heights, in metres': 'Altitudes du terrain, en mètres',
    'Air temperature, read to 0.01 °C': 'Température de l’air, mesurée à 0,01\u00a0°C près',
    'Land-cover classes, whole numbers 0 to 8': 'Classes d’occupation du sol, entiers de 0 à 8',
    'Random values between 0 and 1': 'Valeurs aléatoires entre 0 et 1',
    'This browser has no CompressionStream, so there is no gzip to compare with.':
        'Ce navigateur ne prend pas en charge CompressionStream, il n’y a donc pas de gzip auquel comparer.',
    'Lossless, LERC is {share} smaller than gzip.': 'Sans perte, LERC est {share} plus petit que gzip.',
    'Lossless, gzip is {share} smaller than LERC: long runs of the same whole number are what gzip does best.':
        'Sans perte, gzip est {share} plus petit que LERC\u00a0: les longues suites d’un même entier, c’est ce que gzip compresse le mieux.',
    'Within {within}, the largest error measured was {error}: LERC found the {steps} steps in the data and stored those.':
        'À {within} près, la plus grande erreur mesurée vaut {error}\u00a0: LERC a trouvé les paliers de {steps} dans les données et les a enregistrés.',
    'Within {within}, the largest error measured was {error}.':
        'À {within} près, la plus grande erreur mesurée vaut {error}.',
    "gzip sees a float32 raster as bytes; LERC sees the values. Four 512 × 512 rasters go through this browser's own gzip and through LERC, losslessly and within a stated tolerance. Terrain and measurements come out smaller with LERC; a map of whole-number classes is where gzip wins.":
        'gzip voit un raster float32 comme des octets\u202f; LERC voit les valeurs. Quatre rasters de 512 × 512 passent par le gzip de ce navigateur et par LERC, sans perte et avec une tolérance donnée. Le terrain et les mesures ressortent plus petits avec LERC\u202f; sur une carte de classes en nombres entiers, c’est gzip qui gagne.',
    'Compress all four': 'Compresser les quatre',
    "Each raster is 1,048,576 bytes of float32, generated in the module. The gzip bars come from this browser's CompressionStream and can differ a little between browsers; the LERC numbers are the same everywhere.":
        'Chaque raster, généré dans le module, fait 1\u202f048\u202f576 octets de float32. Les barres gzip viennent du CompressionStream de ce navigateur et peuvent varier un peu d’un navigateur à l’autre\u202f; les chiffres de LERC sont les mêmes partout.',
    'gzip, lossless': 'gzip, sans perte',
    'every blob was decoded again; the lossless ones came back bit for bit':
        'chaque blob a été redécodé\u202f; les blobs sans perte sont identiques bit à bit',
    'every blob was decoded again; the lossless ones came back WITH DIFFERENCES':
        'chaque blob a été redécodé\u202f; les blobs sans perte présentent DES DIFFÉRENCES',
    'Compress the four rasters to compare gzip and LERC on each.':
        'Compressez les quatre rasters pour comparer gzip et LERC sur chacun.',
};
