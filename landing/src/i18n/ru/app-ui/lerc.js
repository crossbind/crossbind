// The lerc demo apps (src/apps/lerc.jsx) in Russian, keyed by the English.
export default {
    'Mountains, 30 m cells (15 km)': 'Горы, ячейки 30 m (15 km)',
    'Lowland, 2 m cells (1 km)': 'Низменность, ячейки 2 m (1 km)',
    "LERC stores a raster so that no value moves by more than the error you choose. Here a 512 × 512 elevation model is encoded at six budgets, from lossless to 5 m, then every height is decoded and compared with the original. Esri's own lerc package on npm and loaders.gl only decode it; this is Esri's C++ library, compiled by crossbind, encoding in your tab.":
        'LERC хранит растр так, чтобы ни одно значение не сдвинулось больше выбранной вами погрешности. Здесь модель рельефа 512 × 512 кодируется с шестью допусками, от кодирования без потерь до 5 m, затем каждая высота декодируется и сравнивается с оригиналом. Собственный пакет lerc от Esri в npm и loaders.gl его только декодируют; здесь же библиотека Esri на C++, скомпилированная crossbind, кодирует в вашей вкладке.',
    TERRAIN: 'РЕЛЬЕФ',
    'Compress at every budget': 'Сжать со всеми допусками',
    'PICK A BUDGET': 'ВЫБЕРИТЕ ДОПУСК',
    'float32, as stored in memory': 'float32, как в памяти',
    'gzip in this browser (lossless)': 'gzip в этом браузере (без потерь)',
    'LERC within {budget}': 'LERC в пределах {budget}',
    'LERC, lossless': 'LERC без потерь',
    'The terrain is generated in the module from integer noise, so the sizes are the same on every machine.':
        'Рельеф генерируется в модуле из целочисленного шума, поэтому размеры одинаковы на любой машине.',
    'smaller, within {budget}': 'меньше, в пределах {budget}',
    'smaller, lossless': 'меньше, без потерь',
    'largest error, measured': 'наибольшая измеренная погрешность',
    'Original relief': 'Исходный рельеф',
    'Relief after LERC, {budget}': 'Рельеф после LERC, {budget}',
    'Where heights moved': 'Где сдвинулись высоты',
    'Where heights moved: clear is 0, full colour is {budget}':
        'Где сдвинулись высоты: прозрачный\u00a0— 0, полный цвет\u00a0— {budget}',
    'Nothing moved: every bit is back': 'Ничего не сдвинулось: вернулся каждый бит',
    'Showing the original': 'Показан оригинал',
    'Compare with the original': 'Сравнить с оригиналом',
    'Download the .lerc': 'Скачать .lerc',
    'all {count} heights decoded and compared': 'все высоты ({count}) декодированы и сравнены',
    'within the budget': 'в пределах допуска',
    'OVER THE BUDGET': 'ПРЕВЫШЕН ДОПУСК',
    'maxZError {value} in the blob': 'maxZError {value} в блобе',
    'encoded in {encode} ms, decoded in {decode} ms': 'закодировано за {encode} ms, декодировано за {decode} ms',
    'Compress the terrain to see how size and error trade off, budget by budget.':
        'Сожмите рельеф, чтобы увидеть, как размер и погрешность меняются от допуска к допуску.',
    'none: lossless': 'нет: без потерь',
    '0.5: exact for integers': '0,5: точно для целых чисел',
    'ArcGIS elevation services send each tile as a LERC blob. Open one to read its header without decoding: size, data type, bands, how many pixels hold a value, the value range and the error it was stored with. Then decode a band and draw it. Legacy Lerc1 tiles, the kind ArcGIS Terrain 3D serves, open too.':
        'Сервисы высот ArcGIS отдают каждый тайл как блоб LERC. Откройте его, чтобы прочитать заголовок без декодирования: размер, тип данных, каналы, сколько пикселей содержат значение, диапазон значений и погрешность, с которой он сохранён. Затем декодируйте канал и нарисуйте его. Открываются и старые тайлы Lerc1, которые отдаёт ArcGIS Terrain 3D.',
    'Open your own .lerc': 'Открыть свой .lerc',
    "The sample is written by the module: the lowland from the first app as an island, the sea below 56 m left out through LERC's validity mask. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'Образец записывает модуль: низменность из первого приложения в виде острова, а море ниже 56 m исключено маской валидности LERC. Ваш собственный файл остаётся в этой вкладке: он монтируется в файловую систему модуля в памяти и никуда не загружается.',
    BAND: 'КАНАЛ',
    codec: 'кодек',
    '{count} values per pixel': {
        one: '{count} значение на пиксель',
        few: '{count} значения на пиксель',
        many: '{count} значений на пиксель',
        other: '{count} значения на пиксель',
    },
    pixels: 'пиксели',
    '{count} bands': {
        one: '{count} канал',
        few: '{count} канала',
        many: '{count} каналов',
        other: '{count} канала',
    },
    'of pixels hold a value': 'пикселей содержат значение',
    'error it was stored with': 'погрешность при сохранении',
    'Band {band}: dark at {low}, light at {high}': 'Канал {band}: тёмный\u00a0— {low}, светлый\u00a0— {high}',
    'hatched where there is no value': 'штриховка там, где значения нет',
    'header: values {low} to {high}': 'заголовок: значения от {low} до {high}',
    'no mask': 'без маски',
    '{count} validity masks': {
        one: '{count} маска валидности',
        few: '{count} маски валидности',
        many: '{count} масок валидности',
        other: '{count} маски валидности',
    },
    'blob {size} B': 'блоб {size} B',
    'band {band} decoded in {ms} ms, {count} values': {
        one: 'канал {band} декодирован за {ms} ms, {count} значение',
        few: 'канал {band} декодирован за {ms} ms, {count} значения',
        many: 'канал {band} декодирован за {ms} ms, {count} значений',
        other: 'канал {band} декодирован за {ms} ms, {count} значения',
    },
    'Open the sample, or a .lerc tile of your own, to read its header and draw a band.':
        'Откройте образец или свой тайл .lerc, чтобы прочитать его заголовок и нарисовать канал.',
    'Terrain heights, in metres': 'Высоты рельефа в метрах',
    'Air temperature, read to 0.01 °C': 'Температура воздуха с точностью до 0,01 °C',
    'Land-cover classes, whole numbers 0 to 8': 'Классы land cover, целые числа от 0 до 8',
    'Random values between 0 and 1': 'Случайные значения от 0 до 1',
    'This browser has no CompressionStream, so there is no gzip to compare with.':
        'В этом браузере нет CompressionStream, поэтому сравнить с gzip нельзя.',
    'Lossless, LERC is {share} smaller than gzip.': 'Без потерь LERC на {share} меньше, чем gzip.',
    'Lossless, gzip is {share} smaller than LERC: long runs of the same whole number are what gzip does best.':
        'Без потерь gzip на {share} меньше, чем LERC: длинные серии одного и того же целого числа\u00a0— то, что gzip умеет лучше всего.',
    'Within {within}, the largest error measured was {error}: LERC found the {steps} steps in the data and stored those.':
        'В пределах {within} наибольшая измеренная погрешность составила {error}: LERC нашёл в данных шаг {steps} и сохранил его.',
    'Within {within}, the largest error measured was {error}.':
        'В пределах {within} наибольшая измеренная погрешность составила {error}.',
    "gzip sees a float32 raster as bytes; LERC sees the values. Four 512 × 512 rasters go through this browser's own gzip and through LERC, losslessly and within a stated tolerance. Terrain and measurements come out smaller with LERC; a map of whole-number classes is where gzip wins.":
        'gzip видит растр float32 как байты; LERC видит значения. Четыре растра 512 × 512 проходят через собственный gzip этого браузера и через LERC\u00a0— без потерь и с заданным допуском. Рельеф и измерения с LERC получаются меньше; карта целочисленных классов\u00a0— там, где выигрывает gzip.',
    'Compress all four': 'Сжать все четыре',
    "Each raster is 1,048,576 bytes of float32, generated in the module. The gzip bars come from this browser's CompressionStream and can differ a little between browsers; the LERC numbers are the same everywhere.":
        'Каждый растр\u00a0— 1\u00a0048\u00a0576 байт float32, сгенерированных в модуле. Столбцы gzip получены из CompressionStream этого браузера и могут немного отличаться в разных браузерах; цифры LERC одинаковы везде.',
    'gzip, lossless': 'gzip без потерь',
    'every blob was decoded again; the lossless ones came back bit for bit':
        'каждый блоб был снова декодирован; данные без потерь вернулись бит в бит',
    'every blob was decoded again; the lossless ones came back WITH DIFFERENCES':
        'каждый блоб был снова декодирован; данные без потерь вернулись С РАЗЛИЧИЯМИ',
    'Compress the four rasters to compare gzip and LERC on each.':
        'Сожмите четыре растра, чтобы сравнить на каждом gzip и LERC.',
};
