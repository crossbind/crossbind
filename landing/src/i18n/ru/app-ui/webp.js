// The webp demo apps (src/apps/webp.jsx) in Russian, keyed by the English.
export default {
    lossy: 'с потерями',
    mixed: 'смешанный',
    '{name} is not an image this browser can open.':
        '{name}\u00a0— не изображение, которое может открыть этот браузер.',
    'The decoded WebP': 'Декодированный WebP',
    'The original': 'Оригинал',
    ORIGINAL: 'ОРИГИНАЛ',
    'Move the divider between the original and the WebP': 'Перемещайте разделитель между оригиналом и WebP',
    Zoom: 'Масштаб',
    Fit: 'Вписать',
    'quality {quality}: {bytes} bytes, {psnr} dB': 'качество {quality}: {bytes} байт, {psnr} dB',
    'bytes, {low} to {high}': 'байты, от {low} до {high}',
    'PSNR, {low} to {high} dB': 'PSNR, от {low} до {high} dB',
    'Every point is a lossy encode of this image with the same preset and method. Where the curve flattens, more bytes buy little PSNR.':
        'Каждая точка\u00a0— кодирование этого изображения с потерями с тем же пресетом и методом. Там, где кривая выпрямляется, дополнительные байты почти не прибавляют PSNR.',
    Photo: 'Фото',
    Picture: 'Картинка',
    Drawing: 'Рисунок',
    Icon: 'Значок',
    'the test card': 'тестовая таблица',
    'Encode the test card or your own image with libwebp {version}, then compare the result with the original next to its size, PSNR and SSIM. A canvas can only be given a type and a quality, and Safari cannot encode WebP from a canvas at all ([caniuse]({url})). Here you also get lossless, near-lossless, content presets, effort and sharp YUV.':
        'Закодируйте тестовую таблицу или своё изображение через libwebp {version}, а затем сравните результат с оригиналом рядом с его размером, PSNR и SSIM. Canvas можно задать только тип и качество, а Safari вовсе не умеет кодировать WebP из canvas ([caniuse]({url})). Здесь же есть ещё кодирование без потерь, почти без потерь, пресеты по содержимому, усилие и sharp YUV.',
    'Encode the test card': 'Закодировать тестовую таблицу',
    'Open your own image': 'Открыть своё изображение',
    MODE: 'РЕЖИМ',
    Lossy: 'С потерями',
    Lossless: 'Без потерь',
    'Near-lossless': 'Почти без потерь',
    PRESET: 'ПРЕСЕТ',
    METHOD: 'МЕТОД',
    '{value} (default)': '{value} (по умолчанию)',
    '{value} (slowest)': '{value} (медленнее всего)',
    QUALITY: 'КАЧЕСТВО',
    EFFORT: 'УСИЛИЕ',
    'Higher keeps more detail and costs more bytes.': 'Чем выше, тем больше деталей и больше байтов.',
    'Higher searches longer for a smaller file; the pixels stay the same.':
        'Чем выше, тем дольше поиск файла поменьше; пиксели остаются теми же.',
    'NEAR-LOSSLESS': 'ПОЧТИ БЕЗ ПОТЕРЬ',
    '0 lets libwebp adjust pixel values the most before the lossless pass; 100 is plain lossless.':
        'При 0 libwebp сильнее всего меняет значения пикселей перед проходом без потерь; 100\u00a0— обычное кодирование без потерь.',
    'Sharp YUV: slower colour conversion, crisper colour edges':
        'Sharp YUV: более медленное преобразование цвета, более чёткие цветовые границы',
    'The test card is generated in the module, so its numbers are the same in every browser. Your own image stays in this tab; one longer than {side} px on a side is scaled down first. After the first run, every change encodes again.':
        'Тестовая таблица генерируется в модуле, поэтому её цифры одинаковы в любом браузере. Ваше изображение остаётся в этой вкладке; если его сторона длиннее {side} px, оно сначала уменьшается. После первого запуска каждое изменение кодирует заново.',
    "smaller than this browser's PNG ({size})": 'меньше, чем PNG этого браузера ({size})',
    identical: 'идентично',
    'Download the .webp': 'Скачать .webp',
    'Sweeping…': 'Перебор…',
    'Sweep lossy quality 0 to 100': 'Перебрать качество с потерями от 0 до 100',
    '(the file: {size})': '(файл: {size})',
    'encoded, decoded and measured in {ms} ms': 'закодировано, декодировано и измерено за {ms} ms',
    'this browser cannot encode WebP from a canvas': 'этот браузер не умеет кодировать WebP из canvas',
    "this browser's canvas.toBlob at quality {quality}: {size} B":
        'canvas.toBlob этого браузера с качеством {quality}: {size} B',
    'Encode the test card or open an image to compare it with its WebP, side by side.':
        'Закодируйте тестовую таблицу или откройте изображение, чтобы сравнить его с его WebP бок о бок.',
    'The sticker {place}': 'Стикер {place}',
    'the sample': 'образец',
    'WhatsApp asks for stickers that are WebP, exactly 512 × 512 and at most 100 KB, and recommends an 8 px white outline ([its sticker guide]({url})). libwebp crops the empty border, fits the rest into the square, keeps the transparency exact and finds the highest quality that stays under the budget.':
        'WhatsApp требует стикеры в WebP ровно 512 × 512 и не больше 100 KB и рекомендует белый контур в 8 px ([его руководство по стикерам]({url})). libwebp обрезает пустую рамку, вписывает остальное в квадрат, точно сохраняет прозрачность и находит самое высокое качество, которое укладывается в бюджет.',
    'Make the sample sticker': 'Сделать стикер из образца',
    'Use your own picture': 'Взять свою картинку',
    BUDGET: 'БЮДЖЕТ',
    'White outline, 8 px': 'Белый контур, 8 px',
    'The sample is a smiley drawn in the module on a transparent background. A PNG with transparency makes the best sticker; a photo becomes a framed square. Nothing is uploaded.':
        'Образец\u00a0— смайлик, нарисованный в модуле на прозрачном фоне. Лучший стикер получается из PNG с прозрачностью; фотография становится квадратом в рамке. Ничего никуда не загружается.',
    'ON LIGHT': 'НА СВЕТЛОМ',
    'ON DARK': 'НА ТЁМНОМ',
    'fits {size}': 'укладывается в {size}',
    'over {size}, even at quality 0': 'больше {size} даже при качестве 0',
    'highest quality that fits': 'самое высокое качество, которое укладывается',
    'the same 512 × 512 as PNG': 'тот же 512 × 512 в PNG',
    '{name}: art fitted to {width}×{height} on 512×512': '{name}: рисунок вписан в {width}×{height} на 512×512',
    'tried {list}': 'проверено: {list}',
    'Make the sample sticker, or bring a PNG with transparency, to see it on light and dark chats.':
        'Сделайте стикер из образца или возьмите PNG с прозрачностью, чтобы увидеть его в светлом и тёмном чатах.',
    '{name} does not start like a WebP file.': '{name} начинается не как файл WebP.',
    '{name} is {width}×{height}; pick one under 4 megapixels, since every step copies the whole frame.':
        '{name}\u00a0— {width}×{height}; выберите изображение меньше 4 мегапикселей, потому что каждый шаг копирует весь кадр.',
    'the test card at quality 75': 'тестовая таблица с качеством 75',
    "On a slow connection an image fills in from the top. libwebp's incremental decoder does this for WebP: give it the bytes that have arrived and it returns every row it can already finish. Play the download, or drag through the file byte by byte.":
        'При медленном соединении изображение заполняется сверху. Инкрементальный декодер libwebp делает так для WebP: дайте ему пришедшие байты, и он вернёт каждую строку, которую уже может закончить. Запустите загрузку или проведите по файлу байт за байтом.',
    'Stream the test card': 'Передать тестовую таблицу потоком',
    'Stream your own .webp': 'Передать свой .webp потоком',
    'BYTES RECEIVED': 'ПОЛУЧЕНО БАЙТОВ',
    'Play again': 'Запустить снова',
    'The sample is the WebP Studio test card at quality 75. Your own file is mounted in memory and stays in this tab. Animated files are not decoded incrementally.':
        'Образец\u00a0— тестовая таблица WebP Studio с качеством 75. Ваш файл монтируется в память и остаётся в этой вкладке. Анимированные файлы инкрементально не декодируются.',
    'The rows decoded so far': 'Строки, декодированные на данный момент',
    'rows on screen': 'строки на экране',
    'of {size} B received': 'из {size} B получено',
    'before the first row': 'до первой строки',
    complete: 'готово',
    '{size} B in, waiting for more': 'получено {size} B, ждём ещё',
    'the header gives the size within 30 bytes; a row appears once everything it depends on has arrived':
        'заголовок даёт размер в первых 30 байтах; строка появляется, когда пришло всё, от чего она зависит',
    'Stream the test card, or open a .webp of your own, to watch it decode as the bytes arrive.':
        'Передайте потоком тестовую таблицу или откройте свой .webp, чтобы посмотреть, как он декодируется по мере поступления байтов.',
};
