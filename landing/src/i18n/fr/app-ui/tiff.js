// The tiff demo apps (src/apps/tiff.jsx) in French, keyed by the English.
export default {
    '{compression}, predictor {predictor}': '{compression}, prédicteur {predictor}',
    '{width} × {height} tiles': 'tuiles de {width} × {height}',
    '{count}-row strips': 'bandes de {count} lignes',
    'codec not in this build': 'codec absent de ce build',
    'Scans, faxes, 16-bit microscope images, float elevation models and camera TIFFs, every page with its tags. MDN lists Safari as the only browser that shows TIFF images by itself ([image file type guide]({url})); here libtiff decodes the file in the page, and greyscale data too deep for a screen is stretched to its own range.':
        'Numérisations, fax, images de microscope 16 bits, modèles d’élévation en virgule flottante et TIFF d’appareils photo, chaque page avec ses tags. D’après MDN, Safari est le seul navigateur qui affiche les images TIFF de lui-même ([guide des types de fichiers image]({url}))\u202f; ici, libtiff décode le fichier dans la page, et les niveaux de gris trop profonds pour un écran sont étirés sur leur propre plage.',
    'Open your own TIFF': 'Ouvrir votre TIFF',
    "The sample is a four-page TIFF the module writes itself: a CCITT Group 4 letter, a JPEG photo, 12-bit cells in 16-bit ZSTD tiles and a float elevation model with no-data. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'L’exemple est un TIFF de quatre pages que le module écrit lui-même\u00a0: une lettre CCITT Group 4, une photo JPEG, des cellules 12 bits dans des tuiles ZSTD 16 bits et un modèle d’élévation en virgule flottante avec des valeurs NoData. Votre fichier reste dans cet onglet\u00a0: il est monté dans le système de fichiers en mémoire du module et n’est jamais envoyé.',
    '{count} PAGE': '{count} PAGE',
    '{count} PAGES': '{count} PAGES',
    'FIRST {count} SHOWN': 'LES {count} PREMIÈRES AFFICHÉES',
    'Page {number} cannot be drawn': 'Impossible de dessiner la page {number}',
    'Page {number}': 'Page {number}',
    PAGE: 'PAGE',
    'page {number} of {count}': 'page {number} sur {count}',
    'Page {number} of {name}': 'Page {number} du fichier {name}',
    'drawing the page…': 'dessin de la page…',
    'Stretch between the lowest and highest sample': 'Étirer entre le plus petit et le plus grand échantillon',
    'samples from {low} to {high} spread over black to white':
        'échantillons entre {low} et {high} répartis du noir au blanc',
    'no-data ({value}) is transparent': 'valeur NoData ({value}) transparente',
    'drawn by TIFFRGBAImage, {width} × {height} on screen': 'dessinée par TIFFRGBAImage, {width} × {height} à l’écran',
    'Download this page as PNG': 'Télécharger cette page en PNG',
    'ALL TAGS': 'TOUS LES TAGS',
    'Open the sample, or a TIFF of your own, to see its pages and tags.':
        'Ouvrez l’exemple ou votre propre TIFF pour voir ses pages et ses tags.',
    "Otsu's, per page": 'Otsu, par page',
    Uncompressed: 'Sans compression',
    "Photograph a few pages, or use the two sample photos, and get one multi-page TIFF: each page is turned black and white with Otsu's threshold, then stored with CCITT Group 4, the coding of Group 4 fax. The two sample A4 pages take 19.6 KB in all, and nothing leaves this tab.":
        'Photographiez quelques pages, ou utilisez les deux photos d’exemple, et obtenez un seul TIFF multipage\u00a0: chaque page passe en noir et blanc avec le seuil d’Otsu, puis est enregistrée en CCITT Group 4, le codage des fax du groupe 4. Les deux pages A4 d’exemple font 19,6\u00a0KB en tout, et rien ne quitte cet onglet.',
    THRESHOLD: 'SEUIL',
    'RESOLUTION TAG': 'TAG DE RÉSOLUTION',
    'Archive the sample pages': 'Archiver les pages d’exemple',
    'Use your photos': 'Utiliser vos photos',
    'Your photos are decoded by this browser, scaled to at most {count} pixel on the longer side and never uploaded. Flat, evenly lit pages work best: there is no perspective correction.':
        'Vos photos sont décodées par ce navigateur, réduites à {count} pixel au plus sur le grand côté et jamais envoyées. Les pages bien à plat et éclairées uniformément donnent les meilleurs résultats\u00a0: il n’y a pas de correction de perspective.',
    'Your photos are decoded by this browser, scaled to at most {count} pixels on the longer side and never uploaded. Flat, evenly lit pages work best: there is no perspective correction.':
        'Vos photos sont décodées par ce navigateur, réduites à {count} pixels au plus sur le grand côté et jamais envoyées. Les pages bien à plat et éclairées uniformément donnent les meilleurs résultats\u00a0: il n’y a pas de correction de perspective.',
    '{count} page, CCITT Group 4': '{count} page, CCITT Group 4',
    '{count} pages, CCITT Group 4': '{count} pages, CCITT Group 4',
    'smaller than the same pages uncompressed': 'plus petit que les mêmes pages sans compression',
    'smaller than your photo files': 'plus petit que vos fichiers photo',
    'Archived page {number}': 'Page {number} archivée',
    'cut {value}': 'seuil {value}',
    '{share} black': '{share} de noir',
    'PAGE 1 AS A ONE-PAGE TIFF, BY CODEC': 'LA PAGE 1 EN TIFF D’UNE PAGE, PAR CODEC',
    'Smallest for this page: {codec}. CCITT Group 3 and 4 are in the TIFF 6.0 specification; Deflate and ZSTD came later as extensions, so older TIFF readers may not open them.':
        'Le plus petit pour cette page\u00a0: {codec}. CCITT Group 3 et 4 font partie de la spécification TIFF 6.0\u202f; Deflate et ZSTD sont venus plus tard comme extensions, et les logiciels TIFF plus anciens peuvent ne pas les ouvrir.',
    "Threshold: Otsu's method, chosen per page.": 'Seuil\u00a0: méthode d’Otsu, choisi page par page.',
    'Threshold: the same fixed value on every page.': 'Seuil\u00a0: la même valeur fixe sur chaque page.',
    'Archive the sample pages, or your own photos, to see each page in black and white and what each codec makes of it.':
        'Archivez les pages d’exemple ou vos propres photos pour voir chaque page en noir et blanc et ce qu’en fait chaque codec.',
    'Fluorescent cells, 12-bit in 16-bit samples': 'Cellules fluorescentes, 12 bits dans des échantillons de 16 bits',
    'LZW + horizontal predictor': 'LZW + prédicteur horizontal',
    'Deflate + horizontal predictor': 'Deflate + prédicteur horizontal',
    'ZSTD + horizontal predictor': 'ZSTD + prédicteur horizontal',
    'LERC, exact': 'LERC, sans erreur',
    'LERC, error up to 8': 'LERC, erreur jusqu’à 8',
    'Elevation in metres, 32-bit float': 'Altitude en mètres, float 32 bits',
    'LZW + floating-point predictor': 'LZW + prédicteur à virgule flottante',
    'Deflate + floating-point predictor': 'Deflate + prédicteur à virgule flottante',
    'ZSTD + floating-point predictor': 'ZSTD + prédicteur à virgule flottante',
    'LERC, error up to 0.1 m': 'LERC, erreur jusqu’à 0,1\u00a0m',
    'LERC, error up to 1 m': 'LERC, erreur jusqu’à 1\u00a0m',
    'max error {value}': 'erreur max. {value}',
    'There is no best TIFF codec for scientific rasters, only a best one for each dataset. The module writes one raster with every codec in this build, reads each file back and compares every sample: here the floating-point predictor makes the elevation model 40% smaller with Deflate, while the horizontal predictor makes the noisy cells bigger.':
        'Il n’existe pas de meilleur codec TIFF pour les rasters scientifiques, seulement un meilleur pour chaque jeu de données. Le module écrit un raster avec chaque codec de ce build, relit chaque fichier et compare chaque échantillon\u00a0: ici, le prédicteur à virgule flottante réduit de 40\u00a0% le modèle d’élévation avec Deflate, tandis que le prédicteur horizontal grossit les cellules bruitées.',
    'RASTER, 512 × 512': 'RASTER, 512 × 512',
    'Compress it every way': 'Compresser de toutes les façons',
    "Both rasters are generated in the module, so the sizes are the same on every machine. These are this data's sizes; other data will rank the codecs differently, and the same calls measure it. LERC can keep every sample, or trade a bounded error for size.":
        'Les deux rasters sont générés dans le module, si bien que les tailles sont les mêmes sur toutes les machines. Ce sont les tailles de ces données\u202f; d’autres données classeront les codecs autrement, et les mêmes appels le mesurent. LERC peut garder chaque échantillon, ou accepter une erreur bornée en échange d’une taille réduite.',
    'smaller and exact: {codec}': 'plus petit et sans erreur\u00a0: {codec}',
    'raw, {bits}-bit {format}, {low} to {high}': 'brut, {format} {bits} bits, {low} à {high}',
    'Every file was read back with libtiff and compared with the original, sample by sample. Sizes include the TIFF directory.':
        'Chaque fichier a été relu avec libtiff et comparé à l’original, échantillon par échantillon. Les tailles incluent le répertoire TIFF.',
    'Pick a raster and compress it with every codec, to see sizes and which ones keep every sample.':
        'Choisissez un raster et compressez-le avec chaque codec, pour voir les tailles et ceux qui gardent chaque échantillon.',
};
