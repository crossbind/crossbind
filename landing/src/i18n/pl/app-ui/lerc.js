// The lerc demo apps (src/apps/lerc.jsx) in Polish, keyed by the English.
export default {
    'Mountains, 30 m cells (15 km)': 'Góry, komórki 30 m (15 km)',
    'Lowland, 2 m cells (1 km)': 'Nizina, komórki 2 m (1 km)',
    "LERC stores a raster so that no value moves by more than the error you choose. Here a 512 × 512 elevation model is encoded at six budgets, from lossless to 5 m, then every height is decoded and compared with the original. Esri's own lerc package on npm and loaders.gl only decode it; this is Esri's C++ library, compiled by crossbind, encoding in your tab.":
        'LERC zapisuje raster tak, aby żadna wartość nie przesunęła się o więcej niż wybrany błąd. Tutaj model wysokościowy 512 × 512 jest kodowany z sześcioma wartościami dopuszczalnego błędu, od kodowania bezstratnego po 5 m, a potem każda wysokość jest dekodowana i porównywana z oryginałem. Własny pakiet lerc firmy Esri w rejestrze npm i loaders.gl tylko go dekodują; to biblioteka C++ firmy Esri, skompilowana przez crossbind, kodująca w Twojej karcie.',
    TERRAIN: 'TEREN',
    'Compress at every budget': 'Skompresuj przy każdym dopuszczalnym błędzie',
    'PICK A BUDGET': 'WYBIERZ DOPUSZCZALNY BŁĄD',
    'float32, as stored in memory': 'float32, jak w pamięci',
    'gzip in this browser (lossless)': 'gzip w tej przeglądarce (bezstratnie)',
    'LERC within {budget}': 'LERC z błędem do {budget}',
    'LERC, lossless': 'LERC, bezstratnie',
    'The terrain is generated in the module from integer noise, so the sizes are the same on every machine.':
        'Teren jest generowany w module z szumu całkowitoliczbowego, więc rozmiary są takie same na każdym komputerze.',
    'smaller, within {budget}': 'mniejszy, z błędem do {budget}',
    'smaller, lossless': 'mniejszy, bezstratnie',
    'largest error, measured': 'największy zmierzony błąd',
    'Original relief': 'Oryginalna rzeźba terenu',
    'Relief after LERC, {budget}': 'Rzeźba terenu po LERC, {budget}',
    'Where heights moved': 'Gdzie zmieniły się wysokości',
    'Where heights moved: clear is 0, full colour is {budget}':
        'Gdzie zmieniły się wysokości: przezroczyste to 0, pełny kolor to {budget}',
    'Nothing moved: every bit is back': 'Nic się nie zmieniło: każdy bit wrócił',
    'Showing the original': 'Wyświetlany jest oryginał',
    'Compare with the original': 'Porównaj z oryginałem',
    'Download the .lerc': 'Pobierz plik .lerc',
    'all {count} heights decoded and compared': 'wszystkie wysokości ({count}) zdekodowane i porównane',
    'within the budget': 'w granicach dopuszczalnego błędu',
    'OVER THE BUDGET': 'PONAD DOPUSZCZALNY BŁĄD',
    'maxZError {value} in the blob': 'maxZError {value} w blobie',
    'encoded in {encode} ms, decoded in {decode} ms': 'zakodowano w {encode} ms, zdekodowano w {decode} ms',
    'Compress the terrain to see how size and error trade off, budget by budget.':
        'Skompresuj teren, aby zobaczyć kompromis między rozmiarem a dokładnością przy każdym dopuszczalnym błędzie.',
    'none: lossless': 'brak: bezstratnie',
    '0.5: exact for integers': '0,5: dokładnie dla liczb całkowitych',
    'ArcGIS elevation services send each tile as a LERC blob. Open one to read its header without decoding: size, data type, bands, how many pixels hold a value, the value range and the error it was stored with. Then decode a band and draw it. Legacy Lerc1 tiles, the kind ArcGIS Terrain 3D serves, open too.':
        'Usługi wysokościowe ArcGIS wysyłają każdy kafelek jako blob LERC. Otwórz jeden, aby odczytać jego nagłówek bez dekodowania: rozmiar, typ danych, kanały, liczbę pikseli z wartością, zakres wartości i błąd, z jakim go zapisano. Potem zdekoduj kanał i go narysuj. Otwierają się też starsze kafelki Lerc1, takie, jakie udostępnia ArcGIS Terrain 3D.',
    'Open your own .lerc': 'Otwórz własny plik .lerc',
    "The sample is written by the module: the lowland from the first app as an island, the sea below 56 m left out through LERC's validity mask. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'Przykład zapisuje moduł: nizinę z pierwszej aplikacji jako wyspę, z morzem poniżej 56 m pominiętym przez maskę poprawności formatu LERC. Twój własny plik pozostaje w tej karcie: jest montowany w systemie plików w pamięci modułu i nigdy nie jest wysyłany.',
    BAND: 'KANAŁ',
    codec: 'kodek',
    '{count} values per pixel': {
        one: '{count} wartość na piksel',
        few: '{count} wartości na piksel',
        many: '{count} wartości na piksel',
        other: '{count} wartości na piksel',
    },
    pixels: 'piksele',
    '{count} bands': {
        one: '{count} kanał',
        few: '{count} kanały',
        many: '{count} kanałów',
        other: '{count} kanału',
    },
    'of pixels hold a value': 'pikseli ma wartość',
    'error it was stored with': 'błąd, z jakim zapisano dane',
    'Band {band}: dark at {low}, light at {high}': 'Kanał {band}: ciemny przy {low}, jasny przy {high}',
    'hatched where there is no value': 'kreskowane tam, gdzie brak wartości',
    'header: values {low} to {high}': 'nagłówek: wartości od {low} do {high}',
    'no mask': 'brak maski',
    '{count} validity masks': {
        one: '{count} maska poprawności',
        few: '{count} maski poprawności',
        many: '{count} masek poprawności',
        other: '{count} maski poprawności',
    },
    'blob {size} B': 'blob {size} B',
    'band {band} decoded in {ms} ms, {count} values': {
        one: 'kanał {band} zdekodowany w {ms} ms, {count} wartość',
        few: 'kanał {band} zdekodowany w {ms} ms, {count} wartości',
        many: 'kanał {band} zdekodowany w {ms} ms, {count} wartości',
        other: 'kanał {band} zdekodowany w {ms} ms, {count} wartości',
    },
    'Open the sample, or a .lerc tile of your own, to read its header and draw a band.':
        'Otwórz przykład albo własny kafelek .lerc, aby odczytać jego nagłówek i narysować kanał.',
    'Terrain heights, in metres': 'Wysokości terenu w metrach',
    'Air temperature, read to 0.01 °C': 'Temperatura powietrza z dokładnością do 0,01 °C',
    'Land-cover classes, whole numbers 0 to 8': 'Klasy pokrycia terenu, liczby całkowite od 0 do 8',
    'Random values between 0 and 1': 'Losowe wartości od 0 do 1',
    'This browser has no CompressionStream, so there is no gzip to compare with.':
        'Ta przeglądarka nie ma CompressionStream, więc nie ma gzip do porównania.',
    'Lossless, LERC is {share} smaller than gzip.': 'Bezstratnie LERC jest o {share} mniejszy niż gzip.',
    'Lossless, gzip is {share} smaller than LERC: long runs of the same whole number are what gzip does best.':
        'Bezstratnie gzip jest o {share} mniejszy niż LERC: długie ciągi tej samej liczby całkowitej to to, w czym gzip jest najlepszy.',
    'Within {within}, the largest error measured was {error}: LERC found the {steps} steps in the data and stored those.':
        'Przy błędzie do {within} największy zmierzony błąd wyniósł {error}: LERC wykrył w danych kroki co {steps} i zapisał właśnie je.',
    'Within {within}, the largest error measured was {error}.':
        'Przy błędzie do {within} największy zmierzony błąd wyniósł {error}.',
    "gzip sees a float32 raster as bytes; LERC sees the values. Four 512 × 512 rasters go through this browser's own gzip and through LERC, losslessly and within a stated tolerance. Terrain and measurements come out smaller with LERC; a map of whole-number classes is where gzip wins.":
        'gzip widzi raster float32 jako bajty; LERC widzi wartości. Cztery rastry 512 × 512 przechodzą przez własny gzip tej przeglądarki i przez LERC, bezstratnie i z podaną tolerancją. Teren i pomiary są mniejsze z LERC; mapa klas całkowitoliczbowych to przypadek, w którym wygrywa gzip.',
    'Compress all four': 'Skompresuj wszystkie cztery',
    "Each raster is 1,048,576 bytes of float32, generated in the module. The gzip bars come from this browser's CompressionStream and can differ a little between browsers; the LERC numbers are the same everywhere.":
        'Każdy raster to 1\u00a0048\u00a0576 bajtów danych float32, wygenerowanych w module. Paski gzip pochodzą z CompressionStream tej przeglądarki i mogą się nieco różnić między przeglądarkami; liczby LERC są wszędzie takie same.',
    'gzip, lossless': 'gzip, bezstratnie',
    'every blob was decoded again; the lossless ones came back bit for bit':
        'każdy blob został ponownie zdekodowany; bezstratne wróciły bit po bicie',
    'every blob was decoded again; the lossless ones came back WITH DIFFERENCES':
        'każdy blob został ponownie zdekodowany; bezstratne wróciły Z RÓŻNICAMI',
    'Compress the four rasters to compare gzip and LERC on each.':
        'Skompresuj cztery rastry, aby porównać gzip i LERC na każdym z nich.',
};
