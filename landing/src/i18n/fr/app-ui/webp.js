// The webp demo apps (src/apps/webp.jsx) in French, keyed by the English.
export default {
    lossy: 'avec perte',
    mixed: 'mixte',
    '{name} is not an image this browser can open.': '{name} n’est pas une image que ce navigateur peut ouvrir.',
    'The decoded WebP': 'Le WebP décodé',
    'The original': 'L’original',
    ORIGINAL: 'ORIGINAL',
    'Move the divider between the original and the WebP': 'Déplacer le séparateur entre l’original et le WebP',
    Zoom: 'Zoom',
    Fit: 'Ajuster',
    'quality {quality}: {bytes} bytes, {psnr} dB': 'qualité {quality}\u00a0: {bytes} octets, {psnr}\u00a0dB',
    'bytes, {low} to {high}': 'octets, {low} à {high}',
    'PSNR, {low} to {high} dB': 'PSNR, {low} à {high}\u00a0dB',
    'Every point is a lossy encode of this image with the same preset and method. Where the curve flattens, more bytes buy little PSNR.':
        'Chaque point est un encodage avec perte de cette image, avec le même preset et la même méthode. Là où la courbe s’aplatit, plus d’octets n’apportent guère de PSNR.',
    Photo: 'Photo',
    Picture: 'Image',
    Drawing: 'Dessin',
    Icon: 'Icône',
    'the test card': 'la mire',
    'Encode the test card or your own image with libwebp {version}, then compare the result with the original next to its size, PSNR and SSIM. A canvas can only be given a type and a quality, and Safari cannot encode WebP from a canvas at all ([caniuse]({url})). Here you also get lossless, near-lossless, content presets, effort and sharp YUV.':
        'Encodez la mire ou votre propre image avec libwebp {version}, puis comparez le résultat à l’original, avec sa taille, son PSNR et son SSIM. Un canvas n’accepte qu’un type et une qualité, et Safari ne sait pas du tout encoder du WebP depuis un canvas ([caniuse]({url})). Ici, vous avez aussi les modes sans perte et quasi sans perte, des presets selon le contenu, l’effort et sharp YUV.',
    'Encode the test card': 'Encoder la mire',
    'Open your own image': 'Ouvrir votre image',
    MODE: 'MODE',
    Lossy: 'Avec perte',
    Lossless: 'Sans perte',
    'Near-lossless': 'Quasi sans perte',
    PRESET: 'PRESET',
    METHOD: 'MÉTHODE',
    '{value} (default)': '{value} (par défaut)',
    '{value} (slowest)': '{value} (la plus lente)',
    QUALITY: 'QUALITÉ',
    EFFORT: 'EFFORT',
    'Higher keeps more detail and costs more bytes.':
        'Une valeur plus haute garde plus de détails et coûte plus d’octets.',
    'Higher searches longer for a smaller file; the pixels stay the same.':
        'Une valeur plus haute cherche plus longtemps un fichier plus petit\u202f; les pixels restent les mêmes.',
    'NEAR-LOSSLESS': 'QUASI SANS PERTE',
    '0 lets libwebp adjust pixel values the most before the lossless pass; 100 is plain lossless.':
        'À 0, libwebp ajuste le plus les valeurs des pixels avant la passe sans perte\u202f; 100 équivaut au mode sans perte ordinaire.',
    'Sharp YUV: slower colour conversion, crisper colour edges':
        'Sharp YUV\u00a0: conversion des couleurs plus lente, bords de couleur plus nets',
    'The test card is generated in the module, so its numbers are the same in every browser. Your own image stays in this tab; one longer than {side} px on a side is scaled down first. After the first run, every change encodes again.':
        'La mire est générée dans le module, si bien que ses chiffres sont les mêmes dans tous les navigateurs. Votre image reste dans cet onglet\u202f; si un côté dépasse {side}\u00a0px, elle est d’abord réduite. Après la première exécution, chaque modification relance l’encodage.',
    "smaller than this browser's PNG ({size})": 'plus petit que le PNG de ce navigateur ({size})',
    identical: 'identique',
    'Download the .webp': 'Télécharger le .webp',
    'Sweeping…': 'Balayage…',
    'Sweep lossy quality 0 to 100': 'Balayer la qualité avec perte de 0 à 100',
    '(the file: {size})': '(le fichier\u00a0: {size})',
    'encoded, decoded and measured in {ms} ms': 'encodé, décodé et mesuré en {ms}\u00a0ms',
    'this browser cannot encode WebP from a canvas': 'ce navigateur ne sait pas encoder du WebP depuis un canvas',
    "this browser's canvas.toBlob at quality {quality}: {size} B":
        'canvas.toBlob de ce navigateur en qualité {quality}\u00a0: {size}\u00a0B',
    'Encode the test card or open an image to compare it with its WebP, side by side.':
        'Encodez la mire ou ouvrez une image pour la comparer à son WebP, côte à côte.',
    'The sticker {place}': 'Le sticker {place}',
    'the sample': 'l’exemple',
    'WhatsApp asks for stickers that are WebP, exactly 512 × 512 and at most 100 KB, and recommends an 8 px white outline ([its sticker guide]({url})). libwebp crops the empty border, fits the rest into the square, keeps the transparency exact and finds the highest quality that stays under the budget.':
        'WhatsApp demande des stickers en WebP, de 512 × 512 exactement et de 100\u00a0KB au plus, et recommande un contour blanc de 8\u00a0px ([son guide des stickers]({url})). libwebp rogne la bordure vide, fait tenir le reste dans le carré, garde la transparence exacte et trouve la plus haute qualité qui reste sous la limite.',
    'Make the sample sticker': 'Créer le sticker d’exemple',
    'Use your own picture': 'Utiliser votre image',
    BUDGET: 'LIMITE',
    'White outline, 8 px': 'Contour blanc, 8\u00a0px',
    'The sample is a smiley drawn in the module on a transparent background. A PNG with transparency makes the best sticker; a photo becomes a framed square. Nothing is uploaded.':
        'L’exemple est un smiley dessiné dans le module sur un fond transparent. Un PNG avec transparence donne le meilleur sticker\u202f; une photo devient un carré encadré. Rien n’est envoyé.',
    'ON LIGHT': 'SUR FOND CLAIR',
    'ON DARK': 'SUR FOND SOMBRE',
    'fits {size}': 'tient dans {size}',
    'over {size}, even at quality 0': 'dépasse {size}, même en qualité 0',
    'highest quality that fits': 'plus haute qualité qui tient',
    'the same 512 × 512 as PNG': 'le même 512 × 512 en PNG',
    '{name}: art fitted to {width}×{height} on 512×512': '{name}\u00a0: dessin ajusté à {width}×{height} sur 512×512',
    'tried {list}': 'essais\u00a0: {list}',
    'Make the sample sticker, or bring a PNG with transparency, to see it on light and dark chats.':
        'Créez le sticker d’exemple, ou apportez un PNG avec transparence, pour le voir dans des conversations claires et sombres.',
    '{name} does not start like a WebP file.': '{name} ne commence pas comme un fichier WebP.',
    '{name} is {width}×{height}; pick one under 4 megapixels, since every step copies the whole frame.':
        '{name} fait {width}×{height}\u202f; choisissez-en un de moins de 4 mégapixels, car chaque étape copie toute l’image.',
    'the test card at quality 75': 'la mire en qualité 75',
    "On a slow connection an image fills in from the top. libwebp's incremental decoder does this for WebP: give it the bytes that have arrived and it returns every row it can already finish. Play the download, or drag through the file byte by byte.":
        'Sur une connexion lente, une image se remplit par le haut. Le décodeur incrémental de libwebp fait cela pour le WebP\u00a0: donnez-lui les octets arrivés et il renvoie chaque ligne qu’il peut déjà terminer. Lancez le téléchargement, ou parcourez le fichier octet par octet.',
    'Stream the test card': 'Charger la mire en flux',
    'Stream your own .webp': 'Charger votre .webp en flux',
    'BYTES RECEIVED': 'OCTETS REÇUS',
    'Play again': 'Rejouer',
    'The sample is the WebP Studio test card at quality 75. Your own file is mounted in memory and stays in this tab. Animated files are not decoded incrementally.':
        'L’exemple est la mire de WebP Studio en qualité 75. Votre fichier est monté en mémoire et reste dans cet onglet. Les fichiers animés ne sont pas décodés de façon incrémentale.',
    'The rows decoded so far': 'Les lignes décodées jusqu’ici',
    'rows on screen': 'lignes à l’écran',
    'of {size} B received': 'des {size}\u00a0B reçus',
    'before the first row': 'avant la première ligne',
    complete: 'terminé',
    '{size} B in, waiting for more': '{size}\u00a0B reçus, en attente de la suite',
    'the header gives the size within 30 bytes; a row appears once everything it depends on has arrived':
        'l’en-tête donne la taille dans les 30 premiers octets\u202f; une ligne apparaît dès que tout ce dont elle dépend est arrivé',
    'Stream the test card, or open a .webp of your own, to watch it decode as the bytes arrive.':
        'Chargez la mire en flux, ou ouvrez votre propre .webp, pour suivre son décodage à mesure que les octets arrivent.',
};
