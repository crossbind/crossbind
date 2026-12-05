// The tiff demo apps (src/apps/tiff.jsx) in Polish, keyed by the English.
export default {
    '{compression}, predictor {predictor}': '{compression}, predyktor {predictor}',
    '{width} × {height} tiles': 'kafelki {width} × {height}',
    '{count}-row strips': '{count}-wierszowe pasy',
    'codec not in this build': 'kodeka nie ma w tej kompilacji',
    'Scans, faxes, 16-bit microscope images, float elevation models and camera TIFFs, every page with its tags. MDN lists Safari as the only browser that shows TIFF images by itself ([image file type guide]({url})); here libtiff decodes the file in the page, and greyscale data too deep for a screen is stretched to its own range.':
        'Skany, faksy, 16-bitowe obrazy mikroskopowe, zmiennoprzecinkowe modele wysokościowe i pliki TIFF z aparatów, każda strona z jej znacznikami. MDN wymienia przeglądarkę Safari jako jedyną, która sama wyświetla obrazy TIFF ([przewodnik po typach plików obrazów]({url})); tutaj libtiff dekoduje plik na stronie, a dane w skali szarości zbyt głębokie dla ekranu są rozciągane do ich własnego zakresu.',
    'Open your own TIFF': 'Otwórz własny plik TIFF',
    "The sample is a four-page TIFF the module writes itself: a CCITT Group 4 letter, a JPEG photo, 12-bit cells in 16-bit ZSTD tiles and a float elevation model with no-data. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'Przykład to czterostronicowy plik TIFF, który moduł zapisuje sam: list w CCITT Group 4, zdjęcie JPEG, 12-bitowe komórki w 16-bitowych kafelkach ZSTD i zmiennoprzecinkowy model wysokościowy z wartościami braku danych. Twój własny plik pozostaje w tej karcie: jest montowany w systemie plików w pamięci modułu i nigdy nie jest wysyłany.',
    '{count} PAGES': {
        one: '{count} STRONA',
        few: '{count} STRONY',
        many: '{count} STRON',
        other: '{count} STRONY',
    },
    'FIRST {count} SHOWN': 'POKAZANO PIERWSZE {count}',
    'Page {number} cannot be drawn': 'Nie można narysować strony {number}',
    'Page {number}': 'Strona {number}',
    PAGE: 'STRONA',
    'page {number} of {count}': 'strona {number} z {count}',
    'Page {number} of {name}': 'Strona {number} pliku {name}',
    'drawing the page…': 'rysowanie strony…',
    'Stretch between the lowest and highest sample': 'Rozciągnij między najniższą a najwyższą próbką',
    'samples from {low} to {high} spread over black to white': 'próbki od {low} do {high} rozłożone od czerni do bieli',
    'no-data ({value}) is transparent': 'wartość braku danych ({value}) jest przezroczysta',
    'drawn by TIFFRGBAImage, {width} × {height} on screen':
        'narysowane przez TIFFRGBAImage, {width} × {height} na ekranie',
    'Download this page as PNG': 'Pobierz tę stronę jako PNG',
    'ALL TAGS': 'WSZYSTKIE ZNACZNIKI',
    'Open the sample, or a TIFF of your own, to see its pages and tags.':
        'Otwórz przykład albo własny plik TIFF, aby zobaczyć jego strony i znaczniki.',
    "Otsu's, per page": 'Metoda Otsu, dla każdej strony',
    Uncompressed: 'Bez kompresji',
    "Photograph a few pages, or use the two sample photos, and get one multi-page TIFF: each page is turned black and white with Otsu's threshold, then stored with CCITT Group 4, the coding of Group 4 fax. The two sample A4 pages take 19.6 KB in all, and nothing leaves this tab.":
        'Sfotografuj kilka stron albo użyj dwóch przykładowych zdjęć i otrzymaj jeden wielostronicowy plik TIFF: każda strona jest zamieniana na czarno-białą progiem Otsu, a potem zapisywana w CCITT Group 4, kodowaniu faksów grupy 4. Dwie przykładowe strony A4 zajmują łącznie 19,6 KB, a nic nie opuszcza tej karty.',
    THRESHOLD: 'PRÓG',
    'RESOLUTION TAG': 'ZNACZNIK ROZDZIELCZOŚCI',
    'Archive the sample pages': 'Zarchiwizuj przykładowe strony',
    'Use your photos': 'Użyj swoich zdjęć',
    'Your photos are decoded by this browser, scaled to at most {count} pixels on the longer side and never uploaded. Flat, evenly lit pages work best: there is no perspective correction.': {
        one:
            'Twoje zdjęcia są dekodowane przez tę przeglądarkę, skalowane tak, aby dłuższy bok miał najwyżej {count} piksel, i nigdy nie są wysyłane. Najlepiej sprawdzają się płaskie, równo oświetlone strony: nie ma korekcji perspektywy.',
        few:
            'Twoje zdjęcia są dekodowane przez tę przeglądarkę, skalowane tak, aby dłuższy bok miał najwyżej {count} piksele, i nigdy nie są wysyłane. Najlepiej sprawdzają się płaskie, równo oświetlone strony: nie ma korekcji perspektywy.',
        many:
            'Twoje zdjęcia są dekodowane przez tę przeglądarkę, skalowane tak, aby dłuższy bok miał najwyżej {count} pikseli, i nigdy nie są wysyłane. Najlepiej sprawdzają się płaskie, równo oświetlone strony: nie ma korekcji perspektywy.',
        other:
            'Twoje zdjęcia są dekodowane przez tę przeglądarkę, skalowane tak, aby dłuższy bok miał najwyżej {count} piksela, i nigdy nie są wysyłane. Najlepiej sprawdzają się płaskie, równo oświetlone strony: nie ma korekcji perspektywy.',
    },
    '{count} pages, CCITT Group 4': {
        one: '{count} strona, CCITT Group 4',
        few: '{count} strony, CCITT Group 4',
        many: '{count} stron, CCITT Group 4',
        other: '{count} strony, CCITT Group 4',
    },
    'smaller than the same pages uncompressed': 'mniejszy niż te same strony bez kompresji',
    'smaller than your photo files': 'mniejszy niż pliki Twoich zdjęć',
    'Archived page {number}': 'Zarchiwizowana strona {number}',
    'cut {value}': 'próg {value}',
    '{share} black': '{share} czerni',
    'PAGE 1 AS A ONE-PAGE TIFF, BY CODEC': 'STRONA 1 JAKO JEDNOSTRONICOWY TIFF, WEDŁUG KODEKA',
    'Smallest for this page: {codec}. CCITT Group 3 and 4 are in the TIFF 6.0 specification; Deflate and ZSTD came later as extensions, so older TIFF readers may not open them.':
        'Najmniejszy wynik dla tej strony: {codec}. CCITT Group 3 i 4 są w specyfikacji TIFF 6.0; Deflate i ZSTD pojawiły się później jako rozszerzenia, więc starsze czytniki TIFF mogą ich nie otworzyć.',
    "Threshold: Otsu's method, chosen per page.": 'Próg: metoda Otsu, wybierany dla każdej strony.',
    'Threshold: the same fixed value on every page.': 'Próg: ta sama stała wartość na każdej stronie.',
    'Archive the sample pages, or your own photos, to see each page in black and white and what each codec makes of it.':
        'Zarchiwizuj przykładowe strony albo własne zdjęcia, aby zobaczyć każdą stronę w czerni i bieli i to, co robi z nią każdy kodek.',
    'Fluorescent cells, 12-bit in 16-bit samples': 'Komórki fluorescencyjne, 12 bitów w 16-bitowych próbkach',
    'LZW + horizontal predictor': 'LZW + predyktor poziomy',
    'Deflate + horizontal predictor': 'Deflate + predyktor poziomy',
    'ZSTD + horizontal predictor': 'ZSTD + predyktor poziomy',
    'LERC, exact': 'LERC, bez błędu',
    'LERC, error up to 8': 'LERC, błąd do 8',
    'Elevation in metres, 32-bit float': 'Wysokość w metrach, 32-bitowa liczba zmiennoprzecinkowa',
    'LZW + floating-point predictor': 'LZW + predyktor zmiennoprzecinkowy',
    'Deflate + floating-point predictor': 'Deflate + predyktor zmiennoprzecinkowy',
    'ZSTD + floating-point predictor': 'ZSTD + predyktor zmiennoprzecinkowy',
    'LERC, error up to 0.1 m': 'LERC, błąd do 0,1 m',
    'LERC, error up to 1 m': 'LERC, błąd do 1 m',
    'max error {value}': 'błąd maks. {value}',
    'There is no best TIFF codec for scientific rasters, only a best one for each dataset. The module writes one raster with every codec in this build, reads each file back and compares every sample: here the floating-point predictor makes the elevation model 40% smaller with Deflate, while the horizontal predictor makes the noisy cells bigger.':
        'Nie ma najlepszego kodeka TIFF dla rastrów naukowych, jest tylko najlepszy dla danego zbioru danych. Moduł zapisuje jeden raster każdym kodekiem z tej kompilacji, odczytuje każdy plik z powrotem i porównuje każdą próbkę: tutaj predyktor zmiennoprzecinkowy (floating-point predictor) zmniejsza model wysokościowy z Deflate o 40%, a predyktor poziomy powiększa zaszumione komórki.',
    'RASTER, 512 × 512': 'RASTER, 512 × 512',
    'Compress it every way': 'Skompresuj na wszystkie sposoby',
    "Both rasters are generated in the module, so the sizes are the same on every machine. These are this data's sizes; other data will rank the codecs differently, and the same calls measure it. LERC can keep every sample, or trade a bounded error for size.":
        'Oba rastry są generowane w module, więc rozmiary są takie same na każdym komputerze. To rozmiary dla tych danych; inne dane ułożą kodeki w innej kolejności, a te same wywołania to zmierzą. LERC może zachować każdą próbkę albo wymienić ograniczony błąd na rozmiar.',
    'smaller and exact: {codec}': 'mniejszy i bez błędu: {codec}',
    'raw, {bits}-bit {format}, {low} to {high}': 'surowe dane: {bits}-bitowe próbki {format}, od {low} do {high}',
    'Every file was read back with libtiff and compared with the original, sample by sample. Sizes include the TIFF directory.':
        'Każdy plik został odczytany z powrotem przez bibliotekę libtiff i porównany z oryginałem, próbka po próbce. Rozmiary obejmują katalog TIFF.',
    'Pick a raster and compress it with every codec, to see sizes and which ones keep every sample.':
        'Wybierz raster i skompresuj go każdym kodekiem, aby zobaczyć rozmiary i to, które z nich zachowują każdą próbkę.',
};
