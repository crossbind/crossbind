// The webp demo apps (src/apps/webp.jsx) in Polish, keyed by the English.
export default {
    lossy: 'stratnie',
    mixed: 'w trybie mieszanym',
    '{name} is not an image this browser can open.':
        'Plik {name} nie jest obrazem, który ta przeglądarka potrafi otworzyć.',
    'The decoded WebP': 'Zdekodowany WebP',
    'The original': 'Oryginał',
    ORIGINAL: 'ORYGINAŁ',
    'Move the divider between the original and the WebP': 'Przesuń separator między oryginałem a WebP',
    Zoom: 'Powiększ',
    Fit: 'Dopasuj',
    'quality {quality}: {bytes} bytes, {psnr} dB': 'jakość {quality}: {bytes} B, {psnr} dB',
    'bytes, {low} to {high}': 'bajty, od {low} do {high}',
    'PSNR, {low} to {high} dB': 'PSNR, od {low} do {high} dB',
    'Every point is a lossy encode of this image with the same preset and method. Where the curve flattens, more bytes buy little PSNR.':
        'Każdy punkt to stratne kodowanie tego obrazu z tym samym ustawieniem wstępnym i metodą. Tam, gdzie krzywa się spłaszcza, więcej bajtów daje niewiele PSNR.',
    Photo: 'Zdjęcie',
    Picture: 'Obraz',
    Drawing: 'Rysunek',
    Icon: 'Ikona',
    'the test card': 'plansza testowa',
    'Encode the test card or your own image with libwebp {version}, then compare the result with the original next to its size, PSNR and SSIM. A canvas can only be given a type and a quality, and Safari cannot encode WebP from a canvas at all ([caniuse]({url})). Here you also get lossless, near-lossless, content presets, effort and sharp YUV.':
        'Zakoduj planszę testową albo własny obraz biblioteką libwebp {version}, a potem porównaj wynik z oryginałem obok jego rozmiaru, PSNR i SSIM. Elementowi canvas można podać tylko typ i jakość, a Safari w ogóle nie potrafi zakodować WebP z elementu canvas ([caniuse]({url})). Tutaj masz też tryb bezstratny, prawie bezstratny, ustawienia wstępne dla rodzaju treści, wysiłek i sharp YUV.',
    'Encode the test card': 'Zakoduj planszę testową',
    'Open your own image': 'Otwórz własny obraz',
    MODE: 'TRYB',
    Lossy: 'Stratny',
    Lossless: 'Bezstratny',
    'Near-lossless': 'Prawie bezstratny',
    PRESET: 'USTAWIENIE WSTĘPNE',
    METHOD: 'METODA',
    '{value} (default)': '{value} (domyślnie)',
    '{value} (slowest)': '{value} (najwolniejsza)',
    QUALITY: 'JAKOŚĆ',
    EFFORT: 'WYSIŁEK',
    'Higher keeps more detail and costs more bytes.': 'Wyższa zachowuje więcej szczegółów i kosztuje więcej bajtów.',
    'Higher searches longer for a smaller file; the pixels stay the same.':
        'Wyższy dłużej szuka mniejszego pliku; piksele pozostają takie same.',
    'NEAR-LOSSLESS': 'PRAWIE BEZSTRATNY',
    '0 lets libwebp adjust pixel values the most before the lossless pass; 100 is plain lossless.':
        '0 pozwala bibliotece libwebp najbardziej zmienić wartości pikseli przed przebiegiem bezstratnym; 100 to zwykły tryb bezstratny.',
    'Sharp YUV: slower colour conversion, crisper colour edges':
        'Sharp YUV: wolniejsza konwersja kolorów, ostrzejsze krawędzie kolorów',
    'The test card is generated in the module, so its numbers are the same in every browser. Your own image stays in this tab; one longer than {side} px on a side is scaled down first. After the first run, every change encodes again.':
        'Plansza testowa jest generowana w module, więc jej liczby są takie same w każdej przeglądarce. Twój własny obraz pozostaje w tej karcie; obraz o boku dłuższym niż {side} px jest najpierw pomniejszany. Po pierwszym uruchomieniu każda zmiana koduje obraz ponownie.',
    "smaller than this browser's PNG ({size})": 'mniejszy niż PNG tej przeglądarki ({size})',
    identical: 'identyczny',
    'Download the .webp': 'Pobierz plik .webp',
    'Sweeping…': 'Skanowanie jakości…',
    'Sweep lossy quality 0 to 100': 'Przeskanuj jakość stratną od 0 do 100',
    '(the file: {size})': '(plik: {size})',
    'encoded, decoded and measured in {ms} ms': 'zakodowano, zdekodowano i zmierzono w {ms} ms',
    'this browser cannot encode WebP from a canvas': 'ta przeglądarka nie potrafi zakodować WebP z elementu canvas',
    "this browser's canvas.toBlob at quality {quality}: {size} B":
        'canvas.toBlob tej przeglądarki z jakością {quality}: {size} B',
    'Encode the test card or open an image to compare it with its WebP, side by side.':
        'Zakoduj planszę testową albo otwórz obraz, aby porównać go z jego wersją WebP obok siebie.',
    'The sticker {place}': 'Naklejka {place}',
    'the sample': 'przykład',
    'WhatsApp asks for stickers that are WebP, exactly 512 × 512 and at most 100 KB, and recommends an 8 px white outline ([its sticker guide]({url})). libwebp crops the empty border, fits the rest into the square, keeps the transparency exact and finds the highest quality that stays under the budget.':
        'WhatsApp wymaga naklejek w formacie WebP, dokładnie 512 × 512 i najwyżej 100 KB, i zaleca 8-pikselowy biały kontur ([wytyczne dotyczące naklejek]({url})). libwebp przycina pusty margines, dopasowuje resztę do kwadratu, zachowuje dokładną przezroczystość i znajduje najwyższą jakość, która mieści się w limicie rozmiaru.',
    'Make the sample sticker': 'Utwórz przykładową naklejkę',
    'Use your own picture': 'Użyj własnego obrazu',
    BUDGET: 'LIMIT ROZMIARU',
    'White outline, 8 px': 'Biały kontur, 8 px',
    'The sample is a smiley drawn in the module on a transparent background. A PNG with transparency makes the best sticker; a photo becomes a framed square. Nothing is uploaded.':
        'Przykład to uśmiechnięta buźka narysowana w module na przezroczystym tle. Najlepszą naklejką jest PNG z przezroczystością; zdjęcie staje się kwadratem w ramce. Nic nie jest wysyłane.',
    'ON LIGHT': 'NA JASNYM TLE',
    'ON DARK': 'NA CIEMNYM TLE',
    'fits {size}': 'mieści się w {size}',
    'over {size}, even at quality 0': 'ponad {size}, nawet przy jakości 0',
    'highest quality that fits': 'najwyższa jakość, która się mieści',
    'the same 512 × 512 as PNG': 'to samo 512 × 512 jako PNG',
    '{name}: art fitted to {width}×{height} on 512×512': '{name}: grafika dopasowana do {width}×{height} na 512×512',
    'tried {list}': 'wypróbowano: {list}',
    'Make the sample sticker, or bring a PNG with transparency, to see it on light and dark chats.':
        'Utwórz przykładową naklejkę albo dodaj PNG z przezroczystością, aby zobaczyć ją w jasnych i ciemnych czatach.',
    '{name} does not start like a WebP file.': 'Plik {name} nie zaczyna się jak plik WebP.',
    '{name} is {width}×{height}; pick one under 4 megapixels, since every step copies the whole frame.':
        'Plik {name} ma {width}×{height}; wybierz plik poniżej 4 megapikseli, ponieważ każdy krok kopiuje całą klatkę.',
    'the test card at quality 75': 'plansza testowa z jakością 75',
    "On a slow connection an image fills in from the top. libwebp's incremental decoder does this for WebP: give it the bytes that have arrived and it returns every row it can already finish. Play the download, or drag through the file byte by byte.":
        'Przy wolnym połączeniu obraz wypełnia się od góry. Przyrostowy dekoder biblioteki libwebp robi to dla WebP: podaj mu bajty, które już dotarły, a zwróci każdy wiersz, który może już dokończyć. Odtwórz pobieranie albo przeciągnij przez plik bajt po bajcie.',
    'Stream the test card': 'Prześlij strumieniowo planszę testową',
    'Stream your own .webp': 'Prześlij strumieniowo własny plik .webp',
    'BYTES RECEIVED': 'ODEBRANE BAJTY',
    'Play again': 'Odtwórz ponownie',
    'The sample is the WebP Studio test card at quality 75. Your own file is mounted in memory and stays in this tab. Animated files are not decoded incrementally.':
        'Przykład to plansza testowa WebP Studio z jakością 75. Twój własny plik jest montowany w pamięci i pozostaje w tej karcie. Pliki animowane nie są dekodowane przyrostowo.',
    'The rows decoded so far': 'Wiersze zdekodowane do tej pory',
    'rows on screen': 'wiersze na ekranie',
    'of {size} B received': 'z {size} B odebrano',
    'before the first row': 'przed pierwszym wierszem',
    complete: 'ukończono',
    '{size} B in, waiting for more': 'odebrano {size} B, oczekiwanie na więcej',
    'the header gives the size within 30 bytes; a row appears once everything it depends on has arrived':
        'nagłówek podaje rozmiar w ciągu pierwszych 30 bajtów; wiersz pojawia się, gdy dotrze wszystko, od czego zależy',
    'Stream the test card, or open a .webp of your own, to watch it decode as the bytes arrive.':
        'Prześlij strumieniowo planszę testową albo otwórz własny plik .webp, aby zobaczyć, jak dekoduje się w miarę napływania bajtów.',
};
