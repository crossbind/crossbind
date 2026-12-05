// The iconv demo apps (src/apps/iconv.jsx) in Italian, keyed by the English.
export default {
    'French saved as UTF-8, opened as Windows-1252': 'Francese salvato come UTF-8, aperto come Windows-1252',
    'Russian saved as UTF-8, opened as Windows-1252': 'Russo salvato come UTF-8, aperto come Windows-1252',
    'Turkish saved as UTF-8, opened as Windows-1252': 'Turco salvato come UTF-8, aperto come Windows-1252',
    'the same mistake made twice': 'lo stesso errore fatto due volte',
    'Japanese saved as UTF-8, opened as Windows-1252': 'Giapponese salvato come UTF-8, aperto come Windows-1252',
    'Japanese saved as UTF-8, opened as Shift_JIS': 'Giapponese salvato come UTF-8, aperto come Shift_JIS',
    'Japanese saved as Shift_JIS, opened as Windows-1252':
        'Giapponese salvato come Shift_JIS, aperto come Windows-1252',
    'Russian saved as Windows-1251, opened as Windows-1252':
        'Russo salvato come Windows-1251, aperto come Windows-1252',
    'Korean saved as EUC-KR, opened as Windows-1252': 'Coreano salvato come EUC-KR, aperto come Windows-1252',
    '{saved} bytes opened as {opened}': 'byte {saved} aperti come {opened}',
    '{reading}, twice': '{reading}, due volte',
    '{reading}, {count} time': '{reading}, {count} volta',
    '{reading}, {count} times': '{reading}, {count} volte',
    'Ã©tÃ© is été whose UTF-8 bytes were read as Windows-1252. The doctor turns garbled text back into the bytes it came from, which takes a legacy encoder browsers do not have, then reads those bytes in every likely encoding and ranks what comes out. Repairs through UTF-8 are close to certain; for older code pages it shows the three likeliest readings.':
        'Ã©tÃ© è été i cui byte UTF-8 sono stati letti come Windows-1252. Lo strumento riporta il testo corrotto ai byte da cui proviene, cosa che richiede un codificatore legacy che i browser non hanno, poi legge quei byte in ogni codifica probabile e ordina ciò che ne esce. Le riparazioni tramite UTF-8 sono quasi certe; per le tabelle codici più vecchie mostra le tre letture più probabili.',
    'GARBLED TEXT': 'TESTO CORROTTO',
    Repair: 'Ripara',
    'Garble your own text first': 'Prima corrompi un tuo testo',
    'SAVED AS': 'SALVATO COME',
    'OPENED AS': 'APERTO COME',
    'Garble it': 'Corrompilo',
    REPAIRED: 'RIPARATO',
    'the bytes behind it: {bytes}': 'i byte da cui proviene: {bytes}',
    'OTHER READINGS': 'ALTRE LETTURE',
    '{ms} ms in this tab': '{ms} ms in questa scheda',
    'No repair found: every likely reading of these characters looks at least as odd as the text itself.':
        'Nessuna riparazione trovata: ogni lettura probabile di questi caratteri sembra strana almeno quanto il testo stesso.',
    'Pick a sample or paste garbled text, then repair it.':
        'Scegli un esempio o incolla un testo corrotto, poi riparalo.',
    'Korean, Windows (CP949)': 'Coreano, Windows (CP949)',
    'no form in this encoding': 'nessuna forma in questa codifica',
    'ends in 0x5C, the backslash byte': 'termina con 0x5C, il byte della barra rovesciata',
    'Banks, ERPs and government systems still import Shift_JIS, GB18030, Big5, EUC-KR or Windows-125x files, and TextEncoder only writes UTF-8. This exporter writes them byte for byte in this tab, names every character the target cannot hold, and pads fixed-width fields by bytes without splitting a character.':
        'Banche, ERP e sistemi della pubblica amministrazione importano ancora file Shift_JIS, GB18030, Big5, EUC-KR o Windows-125x, e TextEncoder scrive solo UTF-8. Questo strumento di esportazione li scrive byte per byte in questa scheda, nomina ogni carattere che la destinazione non può contenere, e riempie i campi a larghezza fissa per byte senza spezzare un carattere.',
    'ROWS, ONE PER LINE': 'RECORD, UNO PER RIGA',
    ENCODING: 'CODIFICA',
    'CHARACTERS IT LACKS': 'CARATTERI CHE LE MANCANO',
    'Stop and list them': 'Fermati ed elencali',
    'Approximate (//TRANSLIT)': 'Approssima (//TRANSLIT)',
    'Drop (//IGNORE)': 'Scarta (//IGNORE)',
    LAYOUT: 'LAYOUT',
    'As typed, CRLF': 'Come digitato, CRLF',
    'Fixed-width fields': 'Campi a larghezza fissa',
    'FIELD WIDTHS, BYTES': 'LARGHEZZE DEI CAMPI, IN BYTE',
    'For Windows software in Japan pick CP932: JIS Shift_JIS has no ① and reads byte 5C as ¥, not a backslash.':
        'Per il software Windows in Giappone scegli CP932: lo Shift_JIS JIS non ha ① e legge il byte 5C come ¥, non come barra rovesciata.',
    'in {encoding}': 'in {encoding}',
    '{count} record': '{count} record',
    '{count} records': '{count} record',
    'the same rows in UTF-8': 'gli stessi record in UTF-8',
    '{count} character with no {encoding} form:': '{count} carattere senza forma in {encoding}:',
    '{count} characters with no {encoding} form:': '{count} caratteri senza forma in {encoding}:',
    '{character} ({code}) at line {line}, column {column}': '{character} ({code}) alla riga {line}, colonna {column}',
    'Approximate or drop them, or edit the rows, to download.':
        'Approssimali o scartali, o modifica i record, per scaricare il file.',
    '{count} character dropped.': '{count} carattere scartato.',
    '{count} characters dropped.': '{count} caratteri scartati.',
    '{count} character approximated.': '{count} carattere approssimato.',
    '{count} characters approximated.': '{count} caratteri approssimati.',
    '{characters} ends in byte 5C, the backslash: code that escapes or splits on "\\" breaks it.':
        '{characters} termina con il byte 5C, la barra rovesciata: il codice che fa l’escape o divide su «\\» lo rompe.',
    '{characters} end in byte 5C, the backslash: code that escapes or splits on "\\" breaks them.':
        '{characters} terminano con il byte 5C, la barra rovesciata: il codice che fa l’escape o divide su «\\» li rompe.',
    '{fields} cut to fit, between characters.': 'Testo tagliato per starci, tra un carattere e l’altro: {fields}.',
    'field {field} of line {line}': 'campo {field} della riga {line}',
    'LINE 1, BYTE BY BYTE': 'RIGA 1, BYTE PER BYTE',
    'Download the file': 'Scarica il file',
    'Export the rows to see their bytes, what the encoding cannot hold, and the file.':
        'Esporta i record per vederne i byte, ciò che la codifica non può contenere, e il file.',
    "TextDecoder reads the Encoding Standard's list and throws a RangeError for anything else, including ISO-2022-KR, ISO-2022-CN and HZ, which the standard maps to its replacement encoding on purpose. libiconv reads those too, plus UTF-7, UTF-32, EUC-TW and old DOS and Mac code pages, strictly, with the byte where decoding stops.":
        'TextDecoder legge l’elenco dell’Encoding Standard e lancia un RangeError per qualsiasi altra codifica, comprese ISO-2022-KR, ISO-2022-CN e HZ, che lo standard associa di proposito alla sua codifica replacement. libiconv legge anche quelle, oltre a UTF-7, UTF-32, EUC-TW e le vecchie tabelle codici DOS e Mac, in modo rigoroso, indicando il byte in cui si ferma la decodifica.',
    'Read nine samples': 'Leggi nove esempi',
    'Try every encoding on a sample file': 'Prova ogni codifica su un file di esempio',
    'Open your own file': 'Apri un tuo file',
    "A file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded. Only its first 64 KB are tried; a single-byte encoding accepts almost any bytes, so read the previews.":
        'Un file resta in questa scheda: viene montato nel filesystem in memoria del modulo, mai caricato. Vengono provati solo i suoi primi 64 KB; una codifica a byte singolo accetta quasi qualsiasi byte, quindi leggi le anteprime.',
    'the label maps to "replacement"': 'l’etichetta corrisponde a «replacement»',
    'no such label': 'etichetta inesistente',
    '{count} of {total} encodings read it without an error; UTF-8 stops at byte {at}.':
        '{count} codifiche su {total} lo leggono senza errori; UTF-8 si ferma al byte {at}.',
    '{count} of {total} encodings read it without an error.': '{count} codifiche su {total} lo leggono senza errori.',
    'AS {encoding}, STOPS AT BYTE {at} (LINE {line}, COLUMN {column})':
        'COME {encoding}, SI FERMA AL BYTE {at} (RIGA {line}, COLONNA {column})',
    'AS {encoding}': 'COME {encoding}',
    'Pick an encoding to read the file with it.': 'Scegli una codifica con cui leggere il file.',
    "Read the samples to compare this tab's TextDecoder with libiconv, or open a file to see which encodings can read it.":
        'Leggi gli esempi per confrontare il TextDecoder di questa scheda con libiconv, o apri un file per vedere quali codifiche riescono a leggerlo.',
};
