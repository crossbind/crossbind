// The iconv demo apps (src/apps/iconv.jsx) in Brazilian Portuguese, keyed by the English.
export default {
    'French saved as UTF-8, opened as Windows-1252': 'Francês salvo como UTF-8, aberto como Windows-1252',
    'Russian saved as UTF-8, opened as Windows-1252': 'Russo salvo como UTF-8, aberto como Windows-1252',
    'Turkish saved as UTF-8, opened as Windows-1252': 'Turco salvo como UTF-8, aberto como Windows-1252',
    'the same mistake made twice': 'o mesmo erro cometido duas vezes',
    'Japanese saved as UTF-8, opened as Windows-1252': 'Japonês salvo como UTF-8, aberto como Windows-1252',
    'Japanese saved as UTF-8, opened as Shift_JIS': 'Japonês salvo como UTF-8, aberto como Shift_JIS',
    'Japanese saved as Shift_JIS, opened as Windows-1252': 'Japonês salvo como Shift_JIS, aberto como Windows-1252',
    'Russian saved as Windows-1251, opened as Windows-1252': 'Russo salvo como Windows-1251, aberto como Windows-1252',
    'Korean saved as EUC-KR, opened as Windows-1252': 'Coreano salvo como EUC-KR, aberto como Windows-1252',
    '{saved} bytes opened as {opened}': 'bytes de {saved} abertos como {opened}',
    '{reading}, twice': '{reading}, duas vezes',
    '{reading}, {count} times': '{reading}, {count} vezes',
    'Ã©tÃ© is été whose UTF-8 bytes were read as Windows-1252. The doctor turns garbled text back into the bytes it came from, which takes a legacy encoder browsers do not have, then reads those bytes in every likely encoding and ranks what comes out. Repairs through UTF-8 are close to certain; for older code pages it shows the three likeliest readings.':
        'Ã©tÃ© é été com os bytes UTF-8 lidos como Windows-1252. O reparador transforma o texto corrompido de volta nos bytes de onde ele veio, o que exige um codificador legado que os navegadores não têm, depois lê esses bytes em cada codificação provável e classifica o que sai. Reparos via UTF-8 são quase certos; para páginas de código mais antigas, ele mostra as três leituras mais prováveis.',
    'GARBLED TEXT': 'TEXTO CORROMPIDO',
    Repair: 'Reparar',
    'Garble your own text first': 'Corrompa primeiro um texto seu',
    'SAVED AS': 'SALVO COMO',
    'OPENED AS': 'ABERTO COMO',
    'Garble it': 'Corromper',
    REPAIRED: 'REPARADO',
    'the bytes behind it: {bytes}': 'os bytes por trás dele: {bytes}',
    'OTHER READINGS': 'OUTRAS LEITURAS',
    '{ms} ms in this tab': '{ms} ms nesta aba',
    'No repair found: every likely reading of these characters looks at least as odd as the text itself.':
        'Nenhum reparo encontrado: cada leitura provável destes caracteres parece pelo menos tão estranha quanto o próprio texto.',
    'Pick a sample or paste garbled text, then repair it.':
        'Escolha um exemplo ou cole um texto corrompido e depois repare-o.',
    'Korean, Windows (CP949)': 'Coreano, Windows (CP949)',
    'no form in this encoding': 'sem forma nesta codificação',
    'ends in 0x5C, the backslash byte': 'termina em 0x5C, o byte da barra invertida',
    'Banks, ERPs and government systems still import Shift_JIS, GB18030, Big5, EUC-KR or Windows-125x files, and TextEncoder only writes UTF-8. This exporter writes them byte for byte in this tab, names every character the target cannot hold, and pads fixed-width fields by bytes without splitting a character.':
        'Bancos, ERPs e sistemas de governo ainda importam arquivos Shift_JIS, GB18030, Big5, EUC-KR ou Windows-125x, e o TextEncoder só escreve UTF-8. Este exportador os escreve byte a byte nesta aba, indica cada caractere que o destino não comporta e preenche campos de largura fixa por bytes, sem dividir nenhum caractere.',
    'ROWS, ONE PER LINE': 'REGISTROS, UM POR LINHA',
    ENCODING: 'CODIFICAÇÃO',
    'CHARACTERS IT LACKS': 'CARACTERES QUE FALTAM NELA',
    'Stop and list them': 'Parar e listá-los',
    'Approximate (//TRANSLIT)': 'Aproximar (//TRANSLIT)',
    'Drop (//IGNORE)': 'Descartar (//IGNORE)',
    LAYOUT: 'FORMATO',
    'As typed, CRLF': 'Como digitado, CRLF',
    'Fixed-width fields': 'Campos de largura fixa',
    'FIELD WIDTHS, BYTES': 'LARGURAS DOS CAMPOS, EM BYTES',
    'For Windows software in Japan pick CP932: JIS Shift_JIS has no ① and reads byte 5C as ¥, not a backslash.':
        'Para software Windows no Japão, escolha CP932: o Shift_JIS do JIS não tem ① e lê o byte 5C como ¥, não como barra invertida.',
    'in {encoding}': 'em {encoding}',
    '{count} record': '{count} registro',
    '{count} records': '{count} registros',
    'the same rows in UTF-8': 'os mesmos registros em UTF-8',
    '{count} character with no {encoding} form:': '{count} caractere sem forma em {encoding}:',
    '{count} characters with no {encoding} form:': '{count} caracteres sem forma em {encoding}:',
    '{character} ({code}) at line {line}, column {column}': '{character} ({code}) na linha {line}, coluna {column}',
    'Approximate or drop them, or edit the rows, to download.':
        'Aproxime-os ou descarte-os, ou edite os registros, para baixar.',
    '{count} character dropped.': '{count} caractere descartado.',
    '{count} characters dropped.': '{count} caracteres descartados.',
    '{count} character approximated.': '{count} caractere aproximado.',
    '{count} characters approximated.': '{count} caracteres aproximados.',
    '{characters} ends in byte 5C, the backslash: code that escapes or splits on "\\" breaks it.':
        '{characters} termina no byte 5C, a barra invertida: um código que escapa ou divide em “\\” o quebra.',
    '{characters} end in byte 5C, the backslash: code that escapes or splits on "\\" breaks them.':
        '{characters} terminam no byte 5C, a barra invertida: um código que escapa ou divide em “\\” os quebra.',
    '{fields} cut to fit, between characters.': 'Corte entre caracteres para caber: {fields}.',
    'field {field} of line {line}': 'campo {field} da linha {line}',
    'LINE 1, BYTE BY BYTE': 'LINHA 1, BYTE A BYTE',
    'Download the file': 'Baixar o arquivo',
    'Export the rows to see their bytes, what the encoding cannot hold, and the file.':
        'Exporte os registros para ver os bytes deles, o que a codificação não comporta e o arquivo.',
    "TextDecoder reads the Encoding Standard's list and throws a RangeError for anything else, including ISO-2022-KR, ISO-2022-CN and HZ, which the standard maps to its replacement encoding on purpose. libiconv reads those too, plus UTF-7, UTF-32, EUC-TW and old DOS and Mac code pages, strictly, with the byte where decoding stops.":
        'O TextDecoder lê a lista do Encoding Standard e lança um RangeError para qualquer outra coisa, inclusive ISO-2022-KR, ISO-2022-CN e HZ, que o padrão mapeia de propósito para a codificação replacement dele. A libiconv também lê essas, além de UTF-7, UTF-32, EUC-TW e páginas de código antigas de DOS e Mac, de forma estrita, com o byte em que a decodificação para.',
    'Read nine samples': 'Ler nove exemplos',
    'Try every encoding on a sample file': 'Testar todas as codificações em um arquivo de exemplo',
    'Open your own file': 'Abrir um arquivo seu',
    "A file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded. Only its first 64 KB are tried; a single-byte encoding accepts almost any bytes, so read the previews.":
        'Um arquivo fica nesta aba: ele é montado no sistema de arquivos em memória do módulo e nunca é enviado. Só os primeiros 64 KB dele são testados; uma codificação de byte único aceita quase qualquer byte, então leia as pré-visualizações.',
    'the label maps to "replacement"': 'o rótulo é mapeado para “replacement”',
    'no such label': 'esse rótulo não existe',
    '{count} of {total} encodings read it without an error; UTF-8 stops at byte {at}.':
        '{count} de {total} codificações o leram sem erro; o UTF-8 para no byte {at}.',
    '{count} of {total} encodings read it without an error.': '{count} de {total} codificações o leram sem erro.',
    'AS {encoding}, STOPS AT BYTE {at} (LINE {line}, COLUMN {column})':
        'COMO {encoding}, PARA NO BYTE {at} (LINHA {line}, COLUNA {column})',
    'AS {encoding}': 'COMO {encoding}',
    'Pick an encoding to read the file with it.': 'Escolha uma codificação para ler o arquivo com ela.',
    "Read the samples to compare this tab's TextDecoder with libiconv, or open a file to see which encodings can read it.":
        'Leia os exemplos para comparar o TextDecoder desta aba com a libiconv, ou abra um arquivo para ver quais codificações conseguem lê-lo.',
};
