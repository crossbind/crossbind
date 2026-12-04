// The tiff demo apps (src/apps/tiff.jsx) in German, keyed by the English.
export default {
    '{compression}, predictor {predictor}': '{compression}, Prädiktor {predictor}',
    '{width} × {height} tiles': '{width} × {height} Kacheln',
    '{count}-row strips': 'Streifen zu {count} Zeilen',
    'codec not in this build': 'Codec nicht in diesem Build',
    'Scans, faxes, 16-bit microscope images, float elevation models and camera TIFFs, every page with its tags. MDN lists Safari as the only browser that shows TIFF images by itself ([image file type guide]({url})); here libtiff decodes the file in the page, and greyscale data too deep for a screen is stretched to its own range.':
        'Scans, Faxe, 16-Bit-Mikroskopbilder, Höhenmodelle mit Gleitkommawerten und Kamera-TIFFs, jede Seite mit ihren Tags. MDN führt Safari als einzigen Browser, der TIFF-Bilder von sich aus anzeigt ([Leitfaden zu Bilddateitypen]({url})); hier dekodiert libtiff die Datei auf der Seite, und Graustufendaten, die zu tief für einen Bildschirm sind, werden auf ihren eigenen Bereich gestreckt.',
    'Open your own TIFF': 'Eigenes TIFF öffnen',
    "The sample is a four-page TIFF the module writes itself: a CCITT Group 4 letter, a JPEG photo, 12-bit cells in 16-bit ZSTD tiles and a float elevation model with no-data. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'Das Beispiel ist ein vierseitiges TIFF, das das Modul selbst schreibt: ein Brief in CCITT Group 4, ein JPEG-Foto, 12-Bit-Zellen in 16-Bit-ZSTD-Kacheln und ein Höhenmodell mit Gleitkommawerten und NoData. Deine eigene Datei bleibt in diesem Tab: Sie wird in das Dateisystem im Speicher des Moduls eingehängt, nie hochgeladen.',
    '{count} PAGE': '{count} SEITE',
    '{count} PAGES': '{count} SEITEN',
    'FIRST {count} SHOWN': 'ERSTE {count} ANGEZEIGT',
    'Page {number} cannot be drawn': 'Seite {number} kann nicht gezeichnet werden',
    'Page {number}': 'Seite {number}',
    PAGE: 'SEITE',
    'page {number} of {count}': 'Seite {number} von {count}',
    'Page {number} of {name}': 'Seite {number} von {name}',
    'drawing the page…': 'Seite wird gezeichnet…',
    'Stretch between the lowest and highest sample': 'Zwischen niedrigstem und höchstem Wert strecken',
    'samples from {low} to {high} spread over black to white':
        'Werte von {low} bis {high} auf Schwarz bis Weiß verteilt',
    'no-data ({value}) is transparent': 'NoData ({value}) ist transparent',
    'drawn by TIFFRGBAImage, {width} × {height} on screen':
        'gezeichnet von TIFFRGBAImage, {width} × {height} auf dem Bildschirm',
    'Download this page as PNG': 'Diese Seite als PNG herunterladen',
    'ALL TAGS': 'ALLE TAGS',
    'Open the sample, or a TIFF of your own, to see its pages and tags.':
        'Öffne das Beispiel oder ein eigenes TIFF, um seine Seiten und Tags zu sehen.',
    "Otsu's, per page": 'Otsu, pro Seite',
    Uncompressed: 'Unkomprimiert',
    "Photograph a few pages, or use the two sample photos, and get one multi-page TIFF: each page is turned black and white with Otsu's threshold, then stored with CCITT Group 4, the coding of Group 4 fax. The two sample A4 pages take 19.6 KB in all, and nothing leaves this tab.":
        'Fotografiere ein paar Seiten oder nutze die beiden Beispielfotos und erhalte ein einziges mehrseitiges TIFF: Jede Seite wird mit dem Schwellenwert nach Otsu schwarz-weiß gemacht und dann mit CCITT Group 4 gespeichert, der Kodierung von Fax der Gruppe 4. Die beiden A4-Beispielseiten belegen zusammen 19,6 KB, und nichts verlässt diesen Tab.',
    THRESHOLD: 'SCHWELLENWERT',
    'RESOLUTION TAG': 'AUFLÖSUNGS-TAG',
    'Archive the sample pages': 'Beispielseiten archivieren',
    'Use your photos': 'Eigene Fotos verwenden',
    'Your photos are decoded by this browser, scaled to at most {count} pixel on the longer side and never uploaded. Flat, evenly lit pages work best: there is no perspective correction.':
        'Deine Fotos werden von diesem Browser dekodiert, auf höchstens {count} Pixel an der längeren Seite skaliert und nie hochgeladen. Flache, gleichmäßig beleuchtete Seiten funktionieren am besten: Es gibt keine Perspektivkorrektur.',
    'Your photos are decoded by this browser, scaled to at most {count} pixels on the longer side and never uploaded. Flat, evenly lit pages work best: there is no perspective correction.':
        'Deine Fotos werden von diesem Browser dekodiert, auf höchstens {count} Pixel an der längeren Seite skaliert und nie hochgeladen. Flache, gleichmäßig beleuchtete Seiten funktionieren am besten: Es gibt keine Perspektivkorrektur.',
    '{count} page, CCITT Group 4': '{count} Seite, CCITT Group 4',
    '{count} pages, CCITT Group 4': '{count} Seiten, CCITT Group 4',
    'smaller than the same pages uncompressed': 'kleiner als dieselben Seiten unkomprimiert',
    'smaller than your photo files': 'kleiner als deine Fotodateien',
    'Archived page {number}': 'Archivierte Seite {number}',
    'cut {value}': 'Schwelle {value}',
    '{share} black': '{share} schwarz',
    'PAGE 1 AS A ONE-PAGE TIFF, BY CODEC': 'SEITE 1 ALS EINSEITIGES TIFF, NACH CODEC',
    'Smallest for this page: {codec}. CCITT Group 3 and 4 are in the TIFF 6.0 specification; Deflate and ZSTD came later as extensions, so older TIFF readers may not open them.':
        'Am kleinsten für diese Seite: {codec}. CCITT Group 3 und 4 stehen in der Spezifikation von TIFF 6.0; Deflate und ZSTD kamen später als Erweiterungen, daher öffnen ältere TIFF-Reader sie womöglich nicht.',
    "Threshold: Otsu's method, chosen per page.": 'Schwellenwert: Verfahren nach Otsu, pro Seite gewählt.',
    'Threshold: the same fixed value on every page.': 'Schwellenwert: derselbe feste Wert auf jeder Seite.',
    'Archive the sample pages, or your own photos, to see each page in black and white and what each codec makes of it.':
        'Archiviere die Beispielseiten oder deine eigenen Fotos, um jede Seite in Schwarz-Weiß zu sehen und was jeder Codec daraus macht.',
    'Fluorescent cells, 12-bit in 16-bit samples': 'Fluoreszierende Zellen, 12 Bit in 16-Bit-Werten',
    'LZW + horizontal predictor': 'LZW + horizontaler Prädiktor',
    'Deflate + horizontal predictor': 'Deflate + horizontaler Prädiktor',
    'ZSTD + horizontal predictor': 'ZSTD + horizontaler Prädiktor',
    'LERC, exact': 'LERC, exakt',
    'LERC, error up to 8': 'LERC, Fehler bis 8',
    'Elevation in metres, 32-bit float': 'Höhe in Metern, 32-Bit-Gleitkomma',
    'LZW + floating-point predictor': 'LZW + Gleitkomma-Prädiktor',
    'Deflate + floating-point predictor': 'Deflate + Gleitkomma-Prädiktor',
    'ZSTD + floating-point predictor': 'ZSTD + Gleitkomma-Prädiktor',
    'LERC, error up to 0.1 m': 'LERC, Fehler bis 0,1 m',
    'LERC, error up to 1 m': 'LERC, Fehler bis 1 m',
    'max error {value}': 'max. Fehler {value}',
    'There is no best TIFF codec for scientific rasters, only a best one for each dataset. The module writes one raster with every codec in this build, reads each file back and compares every sample: here the floating-point predictor makes the elevation model 40% smaller with Deflate, while the horizontal predictor makes the noisy cells bigger.':
        'Es gibt keinen besten TIFF-Codec für wissenschaftliche Raster, nur einen besten für jeden Datensatz. Das Modul schreibt ein Raster mit jedem Codec in diesem Build, liest jede Datei zurück und vergleicht jeden Wert: Hier macht der Gleitkomma-Prädiktor das Höhenmodell mit Deflate 40\u00a0% kleiner, während der horizontale Prädiktor die verrauschten Zellen größer macht.',
    'RASTER, 512 × 512': 'RASTER, 512 × 512',
    'Compress it every way': 'Auf jede Art komprimieren',
    "Both rasters are generated in the module, so the sizes are the same on every machine. These are this data's sizes; other data will rank the codecs differently, and the same calls measure it. LERC can keep every sample, or trade a bounded error for size.":
        'Beide Raster werden im Modul generiert, daher sind die Größen auf jedem Rechner gleich. Das sind die Größen dieser Daten; andere Daten ordnen die Codecs anders, und dieselben Aufrufe messen sie. LERC kann jeden Wert behalten oder einen begrenzten Fehler gegen Größe eintauschen.',
    'smaller and exact: {codec}': 'kleiner und exakt: {codec}',
    'raw, {bits}-bit {format}, {low} to {high}': 'roh, {bits} Bit, {format}, {low} bis {high}',
    'Every file was read back with libtiff and compared with the original, sample by sample. Sizes include the TIFF directory.':
        'Jede Datei wurde mit libtiff zurückgelesen und mit dem Original verglichen, Wert für Wert. Die Größen enthalten das TIFF-Verzeichnis.',
    'Pick a raster and compress it with every codec, to see sizes and which ones keep every sample.':
        'Wähle ein Raster und komprimiere es mit jedem Codec, um die Größen zu sehen und welche jeden Wert behalten.',
};
