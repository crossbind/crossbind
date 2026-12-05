// The tiff demo apps (src/apps/tiff.jsx) in Italian, keyed by the English.
export default {
    '{compression}, predictor {predictor}': '{compression}, predittore {predictor}',
    '{width} × {height} tiles': 'tile da {width} × {height}',
    '{count}-row strips': 'strisce da {count} righe',
    'codec not in this build': 'codec non presente in questa build',
    'Scans, faxes, 16-bit microscope images, float elevation models and camera TIFFs, every page with its tags. MDN lists Safari as the only browser that shows TIFF images by itself ([image file type guide]({url})); here libtiff decodes the file in the page, and greyscale data too deep for a screen is stretched to its own range.':
        'Scansioni, fax, immagini di microscopio a 16 bit, modelli di elevazione float e TIFF da fotocamera, ogni pagina con i suoi tag. MDN indica Safari come l’unico browser che mostra da solo le immagini TIFF ([guida ai tipi di file immagine]({url})); qui libtiff decodifica il file nella pagina, e i dati in scala di grigi troppo profondi per uno schermo vengono estesi sul loro intervallo.',
    'Open your own TIFF': 'Apri un tuo TIFF',
    "The sample is a four-page TIFF the module writes itself: a CCITT Group 4 letter, a JPEG photo, 12-bit cells in 16-bit ZSTD tiles and a float elevation model with no-data. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'L’esempio è un TIFF di quattro pagine che il modulo scrive da sé: una lettera CCITT Group 4, una foto JPEG, cellule a 12 bit in tile ZSTD a 16 bit e un modello di elevazione float con no-data. Il tuo file resta in questa scheda: viene montato nel filesystem in memoria del modulo, mai caricato.',
    '{count} PAGE': '{count} PAGINA',
    '{count} PAGES': '{count} PAGINE',
    'FIRST {count} SHOWN': 'MOSTRATE LE PRIME {count}',
    'Page {number} cannot be drawn': 'La pagina {number} non può essere disegnata',
    'Page {number}': 'Pagina {number}',
    PAGE: 'PAGINA',
    'page {number} of {count}': 'pagina {number} di {count}',
    'Page {number} of {name}': 'Pagina {number} di {name}',
    'drawing the page…': 'disegno la pagina…',
    'Stretch between the lowest and highest sample': 'Estendi tra il campione più basso e il più alto',
    'samples from {low} to {high} spread over black to white':
        'campioni da {low} a {high} distribuiti dal nero al bianco',
    'no-data ({value}) is transparent': 'il no-data ({value}) è trasparente',
    'drawn by TIFFRGBAImage, {width} × {height} on screen':
        'disegnata da TIFFRGBAImage, {width} × {height} sullo schermo',
    'Download this page as PNG': 'Scarica questa pagina come PNG',
    'ALL TAGS': 'TUTTI I TAG',
    'Open the sample, or a TIFF of your own, to see its pages and tags.':
        'Apri l’esempio, o un tuo TIFF, per vederne le pagine e i tag.',
    "Otsu's, per page": 'Otsu, per pagina',
    Uncompressed: 'Non compresso',
    "Photograph a few pages, or use the two sample photos, and get one multi-page TIFF: each page is turned black and white with Otsu's threshold, then stored with CCITT Group 4, the coding of Group 4 fax. The two sample A4 pages take 19.6 KB in all, and nothing leaves this tab.":
        'Fotografa alcune pagine, o usa le due foto di esempio, e ottieni un unico TIFF multipagina: ogni pagina viene resa in bianco e nero con la soglia di Otsu, poi memorizzata con CCITT Group 4, la codifica del fax Gruppo 4. Le due pagine A4 di esempio occupano in tutto 19,6 KB, e nulla lascia questa scheda.',
    THRESHOLD: 'SOGLIA',
    'RESOLUTION TAG': 'TAG DI RISOLUZIONE',
    'Archive the sample pages': 'Archivia le pagine di esempio',
    'Use your photos': 'Usa le tue foto',
    'Your photos are decoded by this browser, scaled to at most {count} pixel on the longer side and never uploaded. Flat, evenly lit pages work best: there is no perspective correction.':
        'Le tue foto vengono decodificate da questo browser, ridimensionate ad al massimo {count} pixel sul lato più lungo e mai caricate. Le pagine piatte e illuminate in modo uniforme danno i risultati migliori: non c’è correzione della prospettiva.',
    'Your photos are decoded by this browser, scaled to at most {count} pixels on the longer side and never uploaded. Flat, evenly lit pages work best: there is no perspective correction.':
        'Le tue foto vengono decodificate da questo browser, ridimensionate ad al massimo {count} pixel sul lato più lungo e mai caricate. Le pagine piatte e illuminate in modo uniforme danno i risultati migliori: non c’è correzione della prospettiva.',
    '{count} page, CCITT Group 4': '{count} pagina, CCITT Group 4',
    '{count} pages, CCITT Group 4': '{count} pagine, CCITT Group 4',
    'smaller than the same pages uncompressed': 'più piccolo delle stesse pagine non compresse',
    'smaller than your photo files': 'più piccolo dei file delle tue foto',
    'Archived page {number}': 'Pagina archiviata {number}',
    'cut {value}': 'taglio {value}',
    '{share} black': '{share} nero',
    'PAGE 1 AS A ONE-PAGE TIFF, BY CODEC': 'PAGINA 1 COME TIFF DI UNA PAGINA, PER CODEC',
    'Smallest for this page: {codec}. CCITT Group 3 and 4 are in the TIFF 6.0 specification; Deflate and ZSTD came later as extensions, so older TIFF readers may not open them.':
        'Il più piccolo per questa pagina: {codec}. CCITT Group 3 e 4 sono nella specifica TIFF 6.0; Deflate e ZSTD sono arrivati dopo come estensioni, quindi i lettori TIFF più vecchi potrebbero non aprirli.',
    "Threshold: Otsu's method, chosen per page.": 'Soglia: metodo di Otsu, scelta per pagina.',
    'Threshold: the same fixed value on every page.': 'Soglia: lo stesso valore fisso su ogni pagina.',
    'Archive the sample pages, or your own photos, to see each page in black and white and what each codec makes of it.':
        'Archivia le pagine di esempio, o le tue foto, per vedere ogni pagina in bianco e nero e cosa ne fa ogni codec.',
    'Fluorescent cells, 12-bit in 16-bit samples': 'Cellule fluorescenti, 12 bit in campioni a 16 bit',
    'LZW + horizontal predictor': 'LZW + predittore orizzontale',
    'Deflate + horizontal predictor': 'Deflate + predittore orizzontale',
    'ZSTD + horizontal predictor': 'ZSTD + predittore orizzontale',
    'LERC, exact': 'LERC, esatto',
    'LERC, error up to 8': 'LERC, errore fino a 8',
    'Elevation in metres, 32-bit float': 'Elevazione in metri, float a 32 bit',
    'LZW + floating-point predictor': 'LZW + predittore a virgola mobile',
    'Deflate + floating-point predictor': 'Deflate + predittore a virgola mobile',
    'ZSTD + floating-point predictor': 'ZSTD + predittore a virgola mobile',
    'LERC, error up to 0.1 m': 'LERC, errore fino a 0,1 m',
    'LERC, error up to 1 m': 'LERC, errore fino a 1 m',
    'max error {value}': 'errore massimo {value}',
    'There is no best TIFF codec for scientific rasters, only a best one for each dataset. The module writes one raster with every codec in this build, reads each file back and compares every sample: here the floating-point predictor makes the elevation model 40% smaller with Deflate, while the horizontal predictor makes the noisy cells bigger.':
        'Non esiste un codec TIFF migliore per i raster scientifici, solo uno migliore per ciascun insieme di dati. Il modulo scrive un raster con ogni codec di questa build, rilegge ogni file e confronta ogni campione: qui il predittore a virgola mobile rende il modello di elevazione più piccolo del 40% con Deflate, mentre il predittore orizzontale rende più grandi le cellule rumorose.',
    'RASTER, 512 × 512': 'RASTER, 512 × 512',
    'Compress it every way': 'Comprimilo in tutti i modi',
    "Both rasters are generated in the module, so the sizes are the same on every machine. These are this data's sizes; other data will rank the codecs differently, and the same calls measure it. LERC can keep every sample, or trade a bounded error for size.":
        'Entrambi i raster sono generati nel modulo, quindi le dimensioni sono le stesse su ogni macchina. Queste sono le dimensioni di questi dati; altri dati ordineranno i codec in modo diverso, e le stesse chiamate li misurano. LERC può mantenere ogni campione, o scambiare un errore limitato con la dimensione.',
    'smaller and exact: {codec}': 'più piccolo ed esatto: {codec}',
    'raw, {bits}-bit {format}, {low} to {high}': 'grezzo, {format} a {bits} bit, da {low} a {high}',
    'Every file was read back with libtiff and compared with the original, sample by sample. Sizes include the TIFF directory.':
        'Ogni file è stato riletto con libtiff e confrontato con l’originale, campione per campione. Le dimensioni includono la directory TIFF.',
    'Pick a raster and compress it with every codec, to see sizes and which ones keep every sample.':
        'Scegli un raster e comprimilo con ogni codec, per vedere le dimensioni e quali mantengono ogni campione.',
};
