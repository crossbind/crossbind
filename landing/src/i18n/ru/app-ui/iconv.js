// The iconv demo apps (src/apps/iconv.jsx) in Russian, keyed by the English.
export default {
    'French saved as UTF-8, opened as Windows-1252': 'Французский, сохранённый в UTF-8 и открытый как Windows-1252',
    'Russian saved as UTF-8, opened as Windows-1252': 'Русский, сохранённый в UTF-8 и открытый как Windows-1252',
    'Turkish saved as UTF-8, opened as Windows-1252': 'Турецкий, сохранённый в UTF-8 и открытый как Windows-1252',
    'the same mistake made twice': 'та же ошибка дважды',
    'Japanese saved as UTF-8, opened as Windows-1252': 'Японский, сохранённый в UTF-8 и открытый как Windows-1252',
    'Japanese saved as UTF-8, opened as Shift_JIS': 'Японский, сохранённый в UTF-8 и открытый как Shift_JIS',
    'Japanese saved as Shift_JIS, opened as Windows-1252':
        'Японский, сохранённый в Shift_JIS и открытый как Windows-1252',
    'Russian saved as Windows-1251, opened as Windows-1252':
        'Русский, сохранённый в Windows-1251 и открытый как Windows-1252',
    'Korean saved as EUC-KR, opened as Windows-1252': 'Корейский, сохранённый в EUC-KR и открытый как Windows-1252',
    '{saved} bytes opened as {opened}': 'байты {saved}, открытые как {opened}',
    '{reading}, twice': '{reading}, дважды',
    '{reading}, {count} times': {
        one: '{reading}, {count} раз',
        few: '{reading}, {count} раза',
        many: '{reading}, {count} раз',
        other: '{reading}, {count} раза',
    },
    'Ã©tÃ© is été whose UTF-8 bytes were read as Windows-1252. The doctor turns garbled text back into the bytes it came from, which takes a legacy encoder browsers do not have, then reads those bytes in every likely encoding and ranks what comes out. Repairs through UTF-8 are close to certain; for older code pages it shows the three likeliest readings.':
        'Ã©tÃ©\u00a0— это été, чьи байты UTF-8 прочитали как Windows-1252. «Доктор» превращает испорченный текст обратно в байты, из которых он получился,\u00a0— для этого нужен устаревший кодировщик, которого нет в браузерах,\u00a0— затем читает эти байты во всех вероятных кодировках и ранжирует результаты. Исправления через UTF-8 почти безошибочны; для старых кодовых страниц показываются три самых вероятных прочтения.',
    'GARBLED TEXT': 'ИСПОРЧЕННЫЙ ТЕКСТ',
    Repair: 'Исправить',
    'Garble your own text first': 'Сначала испортить свой текст',
    'SAVED AS': 'СОХРАНЁН КАК',
    'OPENED AS': 'ОТКРЫТ КАК',
    'Garble it': 'Испортить',
    REPAIRED: 'ИСПРАВЛЕНО',
    'the bytes behind it: {bytes}': 'байты за ним: {bytes}',
    'OTHER READINGS': 'ДРУГИЕ ПРОЧТЕНИЯ',
    '{ms} ms in this tab': '{ms} ms в этой вкладке',
    'No repair found: every likely reading of these characters looks at least as odd as the text itself.':
        'Исправление не найдено: любое вероятное прочтение этих символов выглядит не менее странно, чем сам текст.',
    'Pick a sample or paste garbled text, then repair it.':
        'Выберите образец или вставьте испорченный текст, затем исправьте его.',
    'Korean, Windows (CP949)': 'Корейский, Windows (CP949)',
    'no form in this encoding': 'в этой кодировке нет формы',
    'ends in 0x5C, the backslash byte': 'заканчивается на 0x5C, байт обратной косой черты',
    'Banks, ERPs and government systems still import Shift_JIS, GB18030, Big5, EUC-KR or Windows-125x files, and TextEncoder only writes UTF-8. This exporter writes them byte for byte in this tab, names every character the target cannot hold, and pads fixed-width fields by bytes without splitting a character.':
        'Банки, ERP и государственные системы по-прежнему импортируют файлы в Shift_JIS, GB18030, Big5, EUC-KR или Windows-125x, а TextEncoder пишет только UTF-8. Этот экспорт пишет их байт в байт в этой вкладке, называет каждый символ, которого нет в целевой кодировке, и дополняет поля фиксированной ширины по байтам, не разрезая символов.',
    'ROWS, ONE PER LINE': 'СТРОКИ, ПО ОДНОЙ НА ЛИНИЮ',
    ENCODING: 'КОДИРОВКА',
    'CHARACTERS IT LACKS': 'СИМВОЛЫ, КОТОРЫХ В НЕЙ НЕТ',
    'Stop and list them': 'Остановиться и перечислить их',
    'Approximate (//TRANSLIT)': 'Заменить приближёнными (//TRANSLIT)',
    'Drop (//IGNORE)': 'Отбросить (//IGNORE)',
    LAYOUT: 'РАСКЛАДКА',
    'As typed, CRLF': 'Как введено, CRLF',
    'Fixed-width fields': 'Поля фиксированной ширины',
    'FIELD WIDTHS, BYTES': 'ШИРИНА ПОЛЕЙ, БАЙТЫ',
    'For Windows software in Japan pick CP932: JIS Shift_JIS has no ① and reads byte 5C as ¥, not a backslash.':
        'Для программ Windows в Японии выберите CP932: в JIS Shift_JIS нет ①, а байт 5C читается как ¥, а не как обратная косая черта.',
    'in {encoding}': 'в {encoding}',
    '{count} records': {
        one: '{count} запись',
        few: '{count} записи',
        many: '{count} записей',
        other: '{count} записи',
    },
    'the same rows in UTF-8': 'те же строки в UTF-8',
    '{count} characters with no {encoding} form:': {
        one: '{count} символ без формы в {encoding}:',
        few: '{count} символа без формы в {encoding}:',
        many: '{count} символов без формы в {encoding}:',
        other: '{count} символа без формы в {encoding}:',
    },
    '{character} ({code}) at line {line}, column {column}': '{character} ({code}) в строке {line}, столбце {column}',
    'Approximate or drop them, or edit the rows, to download.':
        'Чтобы скачать файл, замените их приближёнными, отбросьте или исправьте строки.',
    '{count} characters dropped.': {
        one: 'Отброшено символов: {count}.',
        few: 'Отброшено символов: {count}.',
        many: 'Отброшено символов: {count}.',
        other: 'Отброшено символов: {count}.',
    },
    '{count} characters approximated.': {
        one: 'Заменено приближёнными символов: {count}.',
        few: 'Заменено приближёнными символов: {count}.',
        many: 'Заменено приближёнными символов: {count}.',
        other: 'Заменено приближёнными символов: {count}.',
    },
    '{characters} end in byte 5C, the backslash: code that escapes or splits on "\\" breaks them.': {
        one:
            '{characters} заканчивается байтом 5C, обратной косой чертой: код, который экранирует или разбивает по «\\», его ломает.',
        few:
            '{characters} заканчиваются байтом 5C, обратной косой чертой: код, который экранирует или разбивает по «\\», их ломает.',
        many:
            '{characters} заканчиваются байтом 5C, обратной косой чертой: код, который экранирует или разбивает по «\\», их ломает.',
        other:
            '{characters} заканчиваются байтом 5C, обратной косой чертой: код, который экранирует или разбивает по «\\», их ломает.',
    },
    '{fields} cut to fit, between characters.': 'Обрезано по ширине, между символами: {fields}.',
    'field {field} of line {line}': 'поле {field} строки {line}',
    'LINE 1, BYTE BY BYTE': 'СТРОКА 1, БАЙТ ЗА БАЙТОМ',
    'Download the file': 'Скачать файл',
    'Export the rows to see their bytes, what the encoding cannot hold, and the file.':
        'Экспортируйте строки, чтобы увидеть их байты, то, чего нет в кодировке, и файл.',
    "TextDecoder reads the Encoding Standard's list and throws a RangeError for anything else, including ISO-2022-KR, ISO-2022-CN and HZ, which the standard maps to its replacement encoding on purpose. libiconv reads those too, plus UTF-7, UTF-32, EUC-TW and old DOS and Mac code pages, strictly, with the byte where decoding stops.":
        'TextDecoder читает список из Encoding Standard и выбрасывает RangeError на всё остальное, включая ISO-2022-KR, ISO-2022-CN и HZ, которые стандарт намеренно отображает на свою кодировку-заглушку. libiconv читает и их, а также UTF-7, UTF-32, EUC-TW и старые кодовые страницы DOS и Mac\u00a0— строго, с байтом, на котором декодирование останавливается.',
    'Read nine samples': 'Прочитать девять образцов',
    'Try every encoding on a sample file': 'Попробовать все кодировки на файле-образце',
    'Open your own file': 'Открыть свой файл',
    "A file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded. Only its first 64 KB are tried; a single-byte encoding accepts almost any bytes, so read the previews.":
        'Файл остаётся в этой вкладке: он монтируется в файловую систему модуля в памяти и никуда не загружается. Проверяются только его первые 64 KB; однобайтовая кодировка принимает почти любые байты, поэтому смотрите на предпросмотр.',
    'the label maps to "replacement"': 'метка отображается на «replacement»',
    'no such label': 'такой метки нет',
    '{count} of {total} encodings read it without an error; UTF-8 stops at byte {at}.':
        'Без ошибок его читают кодировки: {count} из {total}; UTF-8 останавливается на байте {at}.',
    '{count} of {total} encodings read it without an error.': 'Без ошибок его читают кодировки: {count} из {total}.',
    'AS {encoding}, STOPS AT BYTE {at} (LINE {line}, COLUMN {column})':
        'КАК {encoding}, ОСТАНОВКА НА БАЙТЕ {at} (СТРОКА {line}, СТОЛБЕЦ {column})',
    'AS {encoding}': 'КАК {encoding}',
    'Pick an encoding to read the file with it.': 'Выберите кодировку, чтобы прочитать в ней файл.',
    "Read the samples to compare this tab's TextDecoder with libiconv, or open a file to see which encodings can read it.":
        'Прочитайте образцы, чтобы сравнить TextDecoder этой вкладки с libiconv, или откройте файл, чтобы увидеть, какие кодировки могут его прочитать.',
};
