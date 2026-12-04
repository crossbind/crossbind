// The tiff demo apps (src/apps/tiff.jsx) in Russian, keyed by the English.
export default {
    '{compression}, predictor {predictor}': '{compression}, предиктор {predictor}',
    '{width} × {height} tiles': 'тайлы {width} × {height}',
    '{count}-row strips': 'полосы (строк в каждой: {count})',
    'codec not in this build': 'кодека нет в этой сборке',
    'Scans, faxes, 16-bit microscope images, float elevation models and camera TIFFs, every page with its tags. MDN lists Safari as the only browser that shows TIFF images by itself ([image file type guide]({url})); here libtiff decodes the file in the page, and greyscale data too deep for a screen is stretched to its own range.':
        'Сканы, факсы, 16-битные изображения с микроскопа, модели высот во float и TIFF с камер\u00a0— каждая страница со своими тегами. По данным MDN, Safari\u00a0— единственный браузер, который сам показывает изображения TIFF ([руководство по типам файлов изображений]({url})); здесь libtiff декодирует файл на странице, а полутоновые данные, слишком глубокие для экрана, растягиваются на собственный диапазон.',
    'Open your own TIFF': 'Открыть свой TIFF',
    "The sample is a four-page TIFF the module writes itself: a CCITT Group 4 letter, a JPEG photo, 12-bit cells in 16-bit ZSTD tiles and a float elevation model with no-data. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'Образец\u00a0— четырёхстраничный TIFF, который модуль записывает сам: письмо в CCITT Group 4, фотография в JPEG, 12-битные клетки в 16-битных тайлах ZSTD и модель высот во float с no-data. Ваш собственный файл остаётся в этой вкладке: он монтируется в файловую систему модуля в памяти и никуда не загружается.',
    '{count} PAGES': {
        one: '{count} СТРАНИЦА',
        few: '{count} СТРАНИЦЫ',
        many: '{count} СТРАНИЦ',
        other: '{count} СТРАНИЦЫ',
    },
    'FIRST {count} SHOWN': 'ПОКАЗАНЫ ПЕРВЫЕ {count}',
    'Page {number} cannot be drawn': 'Страницу {number} нельзя нарисовать',
    'Page {number}': 'Страница {number}',
    PAGE: 'СТРАНИЦА',
    'page {number} of {count}': 'страница {number} из {count}',
    'Page {number} of {name}': 'Страница {number} файла {name}',
    'drawing the page…': 'рисуем страницу…',
    'Stretch between the lowest and highest sample': 'Растянуть между наименьшим и наибольшим отсчётом',
    'samples from {low} to {high} spread over black to white':
        'отсчёты от {low} до {high} растянуты от чёрного до белого',
    'no-data ({value}) is transparent': 'no-data ({value}) прозрачны',
    'drawn by TIFFRGBAImage, {width} × {height} on screen': 'нарисовано TIFFRGBAImage, {width} × {height} на экране',
    'Download this page as PNG': 'Скачать эту страницу в PNG',
    'ALL TAGS': 'ВСЕ ТЕГИ',
    'Open the sample, or a TIFF of your own, to see its pages and tags.':
        'Откройте образец или свой TIFF, чтобы увидеть его страницы и теги.',
    "Otsu's, per page": 'Оцу, для каждой страницы',
    Uncompressed: 'Без сжатия',
    "Photograph a few pages, or use the two sample photos, and get one multi-page TIFF: each page is turned black and white with Otsu's threshold, then stored with CCITT Group 4, the coding of Group 4 fax. The two sample A4 pages take 19.6 KB in all, and nothing leaves this tab.":
        'Сфотографируйте несколько страниц или возьмите две фотографии-образца и получите один многостраничный TIFF: каждая страница переводится в чёрно-белую по порогу Оцу, а затем сохраняется в CCITT Group 4\u00a0— кодировании факса Group 4. Две страницы A4 из образца занимают всего 19,6 KB, и ничего не покидает эту вкладку.',
    THRESHOLD: 'ПОРОГ',
    'RESOLUTION TAG': 'ТЕГ РАЗРЕШЕНИЯ',
    'Archive the sample pages': 'Архивировать страницы образца',
    'Use your photos': 'Взять свои фотографии',
    'Your photos are decoded by this browser, scaled to at most {count} pixels on the longer side and never uploaded. Flat, evenly lit pages work best: there is no perspective correction.': {
        one:
            'Ваши фотографии декодирует этот браузер, уменьшает до {count} пикселя по длинной стороне и никуда не загружает. Лучше всего работают ровные, равномерно освещённые страницы: коррекции перспективы нет.',
        few:
            'Ваши фотографии декодирует этот браузер, уменьшает до {count} пикселей по длинной стороне и никуда не загружает. Лучше всего работают ровные, равномерно освещённые страницы: коррекции перспективы нет.',
        many:
            'Ваши фотографии декодирует этот браузер, уменьшает до {count} пикселей по длинной стороне и никуда не загружает. Лучше всего работают ровные, равномерно освещённые страницы: коррекции перспективы нет.',
        other:
            'Ваши фотографии декодирует этот браузер, уменьшает до {count} пикселя по длинной стороне и никуда не загружает. Лучше всего работают ровные, равномерно освещённые страницы: коррекции перспективы нет.',
    },
    '{count} pages, CCITT Group 4': {
        one: '{count} страница, CCITT Group 4',
        few: '{count} страницы, CCITT Group 4',
        many: '{count} страниц, CCITT Group 4',
        other: '{count} страницы, CCITT Group 4',
    },
    'smaller than the same pages uncompressed': 'меньше, чем те же страницы без сжатия',
    'smaller than your photo files': 'меньше, чем ваши файлы фотографий',
    'Archived page {number}': 'Архивированная страница {number}',
    'cut {value}': 'порог {value}',
    '{share} black': '{share} чёрного',
    'PAGE 1 AS A ONE-PAGE TIFF, BY CODEC': 'СТРАНИЦА 1 КАК ОДНОСТРАНИЧНЫЙ TIFF, ПО КОДЕКАМ',
    'Smallest for this page: {codec}. CCITT Group 3 and 4 are in the TIFF 6.0 specification; Deflate and ZSTD came later as extensions, so older TIFF readers may not open them.':
        'Меньше всего для этой страницы: {codec}. CCITT Group 3 и 4 входят в спецификацию TIFF 6.0; Deflate и ZSTD появились позже как расширения, поэтому старые программы чтения TIFF могут их не открыть.',
    "Threshold: Otsu's method, chosen per page.": 'Порог: метод Оцу, выбранный для каждой страницы.',
    'Threshold: the same fixed value on every page.': 'Порог: одно и то же фиксированное значение на каждой странице.',
    'Archive the sample pages, or your own photos, to see each page in black and white and what each codec makes of it.':
        'Архивируйте страницы образца или свои фотографии, чтобы увидеть каждую страницу в чёрно-белом виде и что из неё делает каждый кодек.',
    'Fluorescent cells, 12-bit in 16-bit samples': 'Флуоресцентные клетки, 12 бит в 16-битных отсчётах',
    'LZW + horizontal predictor': 'LZW + горизонтальный предиктор',
    'Deflate + horizontal predictor': 'Deflate + горизонтальный предиктор',
    'ZSTD + horizontal predictor': 'ZSTD + горизонтальный предиктор',
    'LERC, exact': 'LERC, точно',
    'LERC, error up to 8': 'LERC, погрешность до 8',
    'Elevation in metres, 32-bit float': 'Высоты в метрах, 32-битный float',
    'LZW + floating-point predictor': 'LZW + предиктор для чисел с плавающей точкой',
    'Deflate + floating-point predictor': 'Deflate + предиктор для чисел с плавающей точкой',
    'ZSTD + floating-point predictor': 'ZSTD + предиктор для чисел с плавающей точкой',
    'LERC, error up to 0.1 m': 'LERC, погрешность до 0,1 m',
    'LERC, error up to 1 m': 'LERC, погрешность до 1 m',
    'max error {value}': 'макс. погрешность {value}',
    'There is no best TIFF codec for scientific rasters, only a best one for each dataset. The module writes one raster with every codec in this build, reads each file back and compares every sample: here the floating-point predictor makes the elevation model 40% smaller with Deflate, while the horizontal predictor makes the noisy cells bigger.':
        'Лучшего кодека TIFF для научных растров нет\u00a0— есть лучший для каждого набора данных. Модуль записывает один растр каждым кодеком из этой сборки, читает каждый файл обратно и сравнивает все отсчёты: здесь предиктор для чисел с плавающей точкой делает модель высот на 40\u00a0% меньше с Deflate, а горизонтальный предиктор делает шумные клетки больше.',
    'RASTER, 512 × 512': 'РАСТР, 512 × 512',
    'Compress it every way': 'Сжать всеми способами',
    "Both rasters are generated in the module, so the sizes are the same on every machine. These are this data's sizes; other data will rank the codecs differently, and the same calls measure it. LERC can keep every sample, or trade a bounded error for size.":
        'Оба растра генерируются в модуле, поэтому размеры одинаковы на любой машине. Это размеры для этих данных; на других данных кодеки выстроятся иначе, и те же вызовы это измерят. LERC может сохранить каждый отсчёт или обменять ограниченную погрешность на размер.',
    'smaller and exact: {codec}': 'меньше и точно: {codec}',
    'raw, {bits}-bit {format}, {low} to {high}': 'без сжатия, {bits}-битный {format}, от {low} до {high}',
    'Every file was read back with libtiff and compared with the original, sample by sample. Sizes include the TIFF directory.':
        'Каждый файл прочитан обратно через libtiff и сравнён с оригиналом отсчёт за отсчётом. Размеры включают каталог TIFF.',
    'Pick a raster and compress it with every codec, to see sizes and which ones keep every sample.':
        'Выберите растр и сожмите его каждым кодеком, чтобы увидеть размеры и какие из них сохраняют каждый отсчёт.',
};
