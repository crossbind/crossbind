// The iconv demo apps (src/apps/iconv.jsx) in Spanish, keyed by the English.
export default {
    'French saved as UTF-8, opened as Windows-1252': 'Francés guardado como UTF-8, abierto como Windows-1252',
    'Russian saved as UTF-8, opened as Windows-1252': 'Ruso guardado como UTF-8, abierto como Windows-1252',
    'Turkish saved as UTF-8, opened as Windows-1252': 'Turco guardado como UTF-8, abierto como Windows-1252',
    'the same mistake made twice': 'el mismo error cometido dos veces',
    'Japanese saved as UTF-8, opened as Windows-1252': 'Japonés guardado como UTF-8, abierto como Windows-1252',
    'Japanese saved as UTF-8, opened as Shift_JIS': 'Japonés guardado como UTF-8, abierto como Shift_JIS',
    'Japanese saved as Shift_JIS, opened as Windows-1252': 'Japonés guardado como Shift_JIS, abierto como Windows-1252',
    'Russian saved as Windows-1251, opened as Windows-1252':
        'Ruso guardado como Windows-1251, abierto como Windows-1252',
    'Korean saved as EUC-KR, opened as Windows-1252': 'Coreano guardado como EUC-KR, abierto como Windows-1252',
    '{saved} bytes opened as {opened}': 'bytes {saved} abiertos como {opened}',
    '{reading}, twice': '{reading}, dos veces',
    '{reading}, {count} time': '{reading}, {count} vez',
    '{reading}, {count} times': '{reading}, {count} veces',
    'Ã©tÃ© is été whose UTF-8 bytes were read as Windows-1252. The doctor turns garbled text back into the bytes it came from, which takes a legacy encoder browsers do not have, then reads those bytes in every likely encoding and ranks what comes out. Repairs through UTF-8 are close to certain; for older code pages it shows the three likeliest readings.':
        'Ã©tÃ© es été con sus bytes UTF-8 leídos como Windows-1252. La app convierte el texto corrupto de nuevo en los bytes de los que vino, lo que requiere un codificador heredado que los navegadores no tienen, después lee esos bytes en cada codificación probable y ordena lo que sale. Las reparaciones a través de UTF-8 son casi seguras; para páginas de códigos más antiguas muestra las tres lecturas más probables.',
    'GARBLED TEXT': 'TEXTO CORRUPTO',
    Repair: 'Reparar',
    'Garble your own text first': 'Corromper primero tu propio texto',
    'SAVED AS': 'GUARDADO COMO',
    'OPENED AS': 'ABIERTO COMO',
    'Garble it': 'Corromperlo',
    REPAIRED: 'REPARADO',
    'the bytes behind it: {bytes}': 'los bytes que hay detrás: {bytes}',
    'OTHER READINGS': 'OTRAS LECTURAS',
    '{ms} ms in this tab': '{ms} ms en esta pestaña',
    'No repair found: every likely reading of these characters looks at least as odd as the text itself.':
        'No se encontró ninguna reparación: cada lectura probable de estos caracteres parece al menos tan rara como el propio texto.',
    'Pick a sample or paste garbled text, then repair it.':
        'Elige un ejemplo o pega texto corrupto, y después repáralo.',
    'Korean, Windows (CP949)': 'Coreano, Windows (CP949)',
    'no form in this encoding': 'sin forma en esta codificación',
    'ends in 0x5C, the backslash byte': 'termina en 0x5C, el byte de la barra invertida',
    'Banks, ERPs and government systems still import Shift_JIS, GB18030, Big5, EUC-KR or Windows-125x files, and TextEncoder only writes UTF-8. This exporter writes them byte for byte in this tab, names every character the target cannot hold, and pads fixed-width fields by bytes without splitting a character.':
        'Los bancos, los ERP y los sistemas de la administración pública siguen importando archivos Shift_JIS, GB18030, Big5, EUC-KR o Windows-125x, y TextEncoder solo escribe UTF-8. Este exportador los escribe byte a byte en esta pestaña, nombra cada carácter que el destino no puede contener y rellena por bytes los campos de ancho fijo sin partir ningún carácter.',
    'ROWS, ONE PER LINE': 'FILAS, UNA POR LÍNEA',
    ENCODING: 'CODIFICACIÓN',
    'CHARACTERS IT LACKS': 'CARACTERES QUE LE FALTAN',
    'Stop and list them': 'Detenerse y enumerarlos',
    'Approximate (//TRANSLIT)': 'Aproximar (//TRANSLIT)',
    'Drop (//IGNORE)': 'Descartar (//IGNORE)',
    LAYOUT: 'DISPOSICIÓN',
    'As typed, CRLF': 'Tal como se escribió, CRLF',
    'Fixed-width fields': 'Campos de ancho fijo',
    'FIELD WIDTHS, BYTES': 'ANCHOS DE CAMPO, EN BYTES',
    'For Windows software in Japan pick CP932: JIS Shift_JIS has no ① and reads byte 5C as ¥, not a backslash.':
        'Para software de Windows en Japón, elige CP932: el Shift_JIS de JIS no tiene ① y lee el byte 5C como ¥, no como barra invertida.',
    'in {encoding}': 'en {encoding}',
    '{count} record': '{count} registro',
    '{count} records': '{count} registros',
    'the same rows in UTF-8': 'las mismas filas en UTF-8',
    '{count} character with no {encoding} form:': '{count} carácter sin forma en {encoding}:',
    '{count} characters with no {encoding} form:': '{count} caracteres sin forma en {encoding}:',
    '{character} ({code}) at line {line}, column {column}': '{character} ({code}) en la línea {line}, columna {column}',
    'Approximate or drop them, or edit the rows, to download.':
        'Aproxímalos o descártalos, o edita las filas, para descargar.',
    '{count} character dropped.': '{count} carácter descartado.',
    '{count} characters dropped.': '{count} caracteres descartados.',
    '{count} character approximated.': '{count} carácter aproximado.',
    '{count} characters approximated.': '{count} caracteres aproximados.',
    '{characters} ends in byte 5C, the backslash: code that escapes or splits on "\\" breaks it.':
        '{characters} termina en el byte 5C, la barra invertida: el código que escapa o divide por «\\» lo rompe.',
    '{characters} end in byte 5C, the backslash: code that escapes or splits on "\\" breaks them.':
        '{characters} terminan en el byte 5C, la barra invertida: el código que escapa o divide por «\\» los rompe.',
    '{fields} cut to fit, between characters.': 'Recortado para que quepa, entre caracteres: {fields}.',
    'field {field} of line {line}': 'campo {field} de la línea {line}',
    'LINE 1, BYTE BY BYTE': 'LÍNEA 1, BYTE A BYTE',
    'Download the file': 'Descargar el archivo',
    'Export the rows to see their bytes, what the encoding cannot hold, and the file.':
        'Exporta las filas para ver sus bytes, lo que la codificación no puede contener y el archivo.',
    "TextDecoder reads the Encoding Standard's list and throws a RangeError for anything else, including ISO-2022-KR, ISO-2022-CN and HZ, which the standard maps to its replacement encoding on purpose. libiconv reads those too, plus UTF-7, UTF-32, EUC-TW and old DOS and Mac code pages, strictly, with the byte where decoding stops.":
        'TextDecoder lee la lista del Encoding Standard y lanza un RangeError para cualquier otra, incluidas ISO-2022-KR, ISO-2022-CN y HZ, que el estándar asigna a propósito a su codificación de reemplazo. libiconv también lee esas, además de UTF-7, UTF-32, EUC-TW y antiguas páginas de códigos de DOS y Mac, de forma estricta, con el byte donde se detiene la decodificación.',
    'Read nine samples': 'Leer nueve ejemplos',
    'Try every encoding on a sample file': 'Probar todas las codificaciones con un archivo de ejemplo',
    'Open your own file': 'Abrir tu propio archivo',
    "A file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded. Only its first 64 KB are tried; a single-byte encoding accepts almost any bytes, so read the previews.":
        'Un archivo se queda en esta pestaña: se monta en el sistema de archivos en memoria del módulo y nunca se sube. Solo se prueban sus primeros 64 KB; una codificación de un byte acepta casi cualquier byte, así que lee las vistas previas.',
    'the label maps to "replacement"': 'la etiqueta se asigna a «replacement»',
    'no such label': 'no existe esa etiqueta',
    '{count} of {total} encodings read it without an error; UTF-8 stops at byte {at}.':
        '{count} de {total} codificaciones lo leen sin errores; UTF-8 se detiene en el byte {at}.',
    '{count} of {total} encodings read it without an error.': '{count} de {total} codificaciones lo leen sin errores.',
    'AS {encoding}, STOPS AT BYTE {at} (LINE {line}, COLUMN {column})':
        'COMO {encoding}, SE DETIENE EN EL BYTE {at} (LÍNEA {line}, COLUMNA {column})',
    'AS {encoding}': 'COMO {encoding}',
    'Pick an encoding to read the file with it.': 'Elige una codificación para leer el archivo con ella.',
    "Read the samples to compare this tab's TextDecoder with libiconv, or open a file to see which encodings can read it.":
        'Lee los ejemplos para comparar el TextDecoder de esta pestaña con libiconv, o abre un archivo para ver qué codificaciones pueden leerlo.',
};
