// The tiff demo apps (src/apps/tiff.jsx) in Spanish, keyed by the English.
export default {
    '{compression}, predictor {predictor}': '{compression}, predictor {predictor}',
    '{width} × {height} tiles': 'teselas de {width} × {height}',
    '{count}-row strips': 'tiras de {count} filas',
    'codec not in this build': 'códec no incluido en esta compilación',
    'Scans, faxes, 16-bit microscope images, float elevation models and camera TIFFs, every page with its tags. MDN lists Safari as the only browser that shows TIFF images by itself ([image file type guide]({url})); here libtiff decodes the file in the page, and greyscale data too deep for a screen is stretched to its own range.':
        'Escaneos, faxes, imágenes de microscopio de 16 bits, modelos de elevación float y TIFF de cámara, cada página con sus etiquetas. MDN indica que Safari es el único navegador que muestra imágenes TIFF por sí solo ([guía de tipos de archivo de imagen]({url})); aquí libtiff decodifica el archivo en la página, y los datos en escala de grises demasiado profundos para una pantalla se estiran a su propio rango.',
    'Open your own TIFF': 'Abrir tu propio TIFF',
    "The sample is a four-page TIFF the module writes itself: a CCITT Group 4 letter, a JPEG photo, 12-bit cells in 16-bit ZSTD tiles and a float elevation model with no-data. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'El ejemplo es un TIFF de cuatro páginas que escribe el propio módulo: una carta CCITT Group 4, una foto JPEG, células de 12 bits en teselas ZSTD de 16 bits y un modelo de elevación float con valores sin datos. Tu propio archivo se queda en esta pestaña: se monta en el sistema de archivos en memoria del módulo y nunca se sube.',
    '{count} PAGE': '{count} PÁGINA',
    '{count} PAGES': '{count} PÁGINAS',
    'FIRST {count} SHOWN': 'SE MUESTRAN LAS PRIMERAS {count}',
    'Page {number} cannot be drawn': 'La página {number} no se puede dibujar',
    'Page {number}': 'Página {number}',
    PAGE: 'PÁGINA',
    'page {number} of {count}': 'página {number} de {count}',
    'Page {number} of {name}': 'Página {number} de {name}',
    'drawing the page…': 'dibujando la página…',
    'Stretch between the lowest and highest sample': 'Estirar entre la muestra más baja y la más alta',
    'samples from {low} to {high} spread over black to white':
        'muestras de {low} a {high} repartidas de negro a blanco',
    'no-data ({value}) is transparent': 'el valor sin datos ({value}) es transparente',
    'drawn by TIFFRGBAImage, {width} × {height} on screen':
        'dibujada por TIFFRGBAImage, {width} × {height} en pantalla',
    'Download this page as PNG': 'Descargar esta página como PNG',
    'ALL TAGS': 'TODAS LAS ETIQUETAS',
    'Open the sample, or a TIFF of your own, to see its pages and tags.':
        'Abre el ejemplo, o un TIFF propio, para ver sus páginas y etiquetas.',
    "Otsu's, per page": 'Otsu, por página',
    Uncompressed: 'Sin comprimir',
    "Photograph a few pages, or use the two sample photos, and get one multi-page TIFF: each page is turned black and white with Otsu's threshold, then stored with CCITT Group 4, the coding of Group 4 fax. The two sample A4 pages take 19.6 KB in all, and nothing leaves this tab.":
        'Fotografía algunas páginas, o usa las dos fotos de ejemplo, y obtén un único TIFF multipágina: cada página se pasa a blanco y negro con el umbral de Otsu y después se guarda con CCITT Group 4, la codificación del fax de grupo 4. Las dos páginas A4 de ejemplo ocupan 19,6 KB en total, y nada sale de esta pestaña.',
    THRESHOLD: 'UMBRAL',
    'RESOLUTION TAG': 'ETIQUETA DE RESOLUCIÓN',
    'Archive the sample pages': 'Archivar las páginas de ejemplo',
    'Use your photos': 'Usar tus fotos',
    'Your photos are decoded by this browser, scaled to at most {count} pixel on the longer side and never uploaded. Flat, evenly lit pages work best: there is no perspective correction.':
        'Este navegador decodifica tus fotos, las reduce a {count} píxel como máximo en el lado más largo y nunca las sube. Funcionan mejor las páginas planas e iluminadas de forma uniforme: no hay corrección de perspectiva.',
    'Your photos are decoded by this browser, scaled to at most {count} pixels on the longer side and never uploaded. Flat, evenly lit pages work best: there is no perspective correction.':
        'Este navegador decodifica tus fotos, las reduce a {count} píxeles como máximo en el lado más largo y nunca las sube. Funcionan mejor las páginas planas e iluminadas de forma uniforme: no hay corrección de perspectiva.',
    '{count} page, CCITT Group 4': '{count} página, CCITT Group 4',
    '{count} pages, CCITT Group 4': '{count} páginas, CCITT Group 4',
    'smaller than the same pages uncompressed': 'más pequeño que las mismas páginas sin comprimir',
    'smaller than your photo files': 'más pequeño que los archivos de tus fotos',
    'Archived page {number}': 'Página archivada {number}',
    'cut {value}': 'corte {value}',
    '{share} black': '{share} negro',
    'PAGE 1 AS A ONE-PAGE TIFF, BY CODEC': 'LA PÁGINA 1 COMO TIFF DE UNA PÁGINA, POR CÓDEC',
    'Smallest for this page: {codec}. CCITT Group 3 and 4 are in the TIFF 6.0 specification; Deflate and ZSTD came later as extensions, so older TIFF readers may not open them.':
        'El más pequeño para esta página: {codec}. CCITT Group 3 y 4 están en la especificación TIFF 6.0; Deflate y ZSTD llegaron después como extensiones, así que los lectores de TIFF más antiguos pueden no abrirlos.',
    "Threshold: Otsu's method, chosen per page.": 'Umbral: método de Otsu, elegido por página.',
    'Threshold: the same fixed value on every page.': 'Umbral: el mismo valor fijo en todas las páginas.',
    'Archive the sample pages, or your own photos, to see each page in black and white and what each codec makes of it.':
        'Archiva las páginas de ejemplo, o tus propias fotos, para ver cada página en blanco y negro y lo que hace con ella cada códec.',
    'Fluorescent cells, 12-bit in 16-bit samples': 'Células fluorescentes, de 12 bits en muestras de 16 bits',
    'LZW + horizontal predictor': 'LZW + predictor horizontal',
    'Deflate + horizontal predictor': 'Deflate + predictor horizontal',
    'ZSTD + horizontal predictor': 'ZSTD + predictor horizontal',
    'LERC, exact': 'LERC, exacto',
    'LERC, error up to 8': 'LERC, error de hasta 8',
    'Elevation in metres, 32-bit float': 'Elevación en metros, float de 32 bits',
    'LZW + floating-point predictor': 'LZW + predictor de coma flotante',
    'Deflate + floating-point predictor': 'Deflate + predictor de coma flotante',
    'ZSTD + floating-point predictor': 'ZSTD + predictor de coma flotante',
    'LERC, error up to 0.1 m': 'LERC, error de hasta 0,1 m',
    'LERC, error up to 1 m': 'LERC, error de hasta 1 m',
    'max error {value}': 'error máximo {value}',
    'There is no best TIFF codec for scientific rasters, only a best one for each dataset. The module writes one raster with every codec in this build, reads each file back and compares every sample: here the floating-point predictor makes the elevation model 40% smaller with Deflate, while the horizontal predictor makes the noisy cells bigger.':
        'No hay un códec TIFF mejor para los rásteres científicos, solo uno mejor para cada conjunto de datos. El módulo escribe un ráster con cada códec de esta compilación, vuelve a leer cada archivo y compara cada muestra: aquí el predictor de coma flotante reduce un 40\u00a0% el modelo de elevación con Deflate, mientras que el predictor horizontal agranda las células con ruido.',
    'RASTER, 512 × 512': 'RÁSTER, 512 × 512',
    'Compress it every way': 'Comprimirlo de todas las formas',
    "Both rasters are generated in the module, so the sizes are the same on every machine. These are this data's sizes; other data will rank the codecs differently, and the same calls measure it. LERC can keep every sample, or trade a bounded error for size.":
        'Ambos rásteres se generan en el módulo, así que los tamaños son los mismos en cualquier equipo. Estos son los tamaños de estos datos; otros datos ordenarán los códecs de otra forma, y las mismas llamadas lo miden. LERC puede conservar cada muestra, o cambiar un error acotado por tamaño.',
    'smaller and exact: {codec}': 'más pequeño y exacto: {codec}',
    'raw, {bits}-bit {format}, {low} to {high}': 'sin comprimir, {format} de {bits} bits, de {low} a {high}',
    'Every file was read back with libtiff and compared with the original, sample by sample. Sizes include the TIFF directory.':
        'Cada archivo se volvió a leer con libtiff y se comparó con el original, muestra a muestra. Los tamaños incluyen el directorio TIFF.',
    'Pick a raster and compress it with every codec, to see sizes and which ones keep every sample.':
        'Elige un ráster y comprímelo con cada códec, para ver los tamaños y cuáles conservan todas las muestras.',
};
