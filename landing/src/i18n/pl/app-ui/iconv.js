// The iconv demo apps (src/apps/iconv.jsx) in Polish, keyed by the English.
export default {
    'French saved as UTF-8, opened as Windows-1252': 'Tekst francuski zapisany w UTF-8, otwarty jako Windows-1252',
    'Russian saved as UTF-8, opened as Windows-1252': 'Tekst rosyjski zapisany w UTF-8, otwarty jako Windows-1252',
    'Turkish saved as UTF-8, opened as Windows-1252': 'Tekst turecki zapisany w UTF-8, otwarty jako Windows-1252',
    'the same mistake made twice': 'ten sam błąd popełniony dwukrotnie',
    'Japanese saved as UTF-8, opened as Windows-1252': 'Tekst japoński zapisany w UTF-8, otwarty jako Windows-1252',
    'Japanese saved as UTF-8, opened as Shift_JIS': 'Tekst japoński zapisany w UTF-8, otwarty jako Shift_JIS',
    'Japanese saved as Shift_JIS, opened as Windows-1252':
        'Tekst japoński zapisany w Shift_JIS, otwarty jako Windows-1252',
    'Russian saved as Windows-1251, opened as Windows-1252':
        'Tekst rosyjski zapisany w Windows-1251, otwarty jako Windows-1252',
    'Korean saved as EUC-KR, opened as Windows-1252': 'Tekst koreański zapisany w EUC-KR, otwarty jako Windows-1252',
    '{saved} bytes opened as {opened}': 'bajty {saved} otwarte jako {opened}',
    '{reading}, twice': '{reading}, dwukrotnie',
    '{reading}, {count} times': {
        one: '{reading}, {count} raz',
        few: '{reading}, {count} razy',
        many: '{reading}, {count} razy',
        other: '{reading}, {count} raza',
    },
    'Ã©tÃ© is été whose UTF-8 bytes were read as Windows-1252. The doctor turns garbled text back into the bytes it came from, which takes a legacy encoder browsers do not have, then reads those bytes in every likely encoding and ranks what comes out. Repairs through UTF-8 are close to certain; for older code pages it shows the three likeliest readings.':
        'Ã©tÃ© to été, którego bajty UTF-8 odczytano jako Windows-1252. To narzędzie zamienia zniekształcony tekst z powrotem na bajty, z których powstał, co wymaga starszego kodera, którego przeglądarki nie mają, a potem odczytuje te bajty w każdym prawdopodobnym kodowaniu i ocenia wyniki. Naprawy przez UTF-8 są niemal pewne; dla starszych stron kodowych narzędzie pokazuje trzy najbardziej prawdopodobne odczyty.',
    'GARBLED TEXT': 'ZNIEKSZTAŁCONY TEKST',
    Repair: 'Napraw',
    'Garble your own text first': 'Najpierw zniekształć własny tekst',
    'SAVED AS': 'ZAPISANY JAKO',
    'OPENED AS': 'OTWARTY JAKO',
    'Garble it': 'Zniekształć go',
    REPAIRED: 'NAPRAWIONY',
    'the bytes behind it: {bytes}': 'bajty, z których powstał: {bytes}',
    'OTHER READINGS': 'INNE ODCZYTY',
    '{ms} ms in this tab': '{ms} ms w tej karcie',
    'No repair found: every likely reading of these characters looks at least as odd as the text itself.':
        'Nie znaleziono naprawy: każdy prawdopodobny odczyt tych znaków wygląda co najmniej tak dziwnie jak sam tekst.',
    'Pick a sample or paste garbled text, then repair it.':
        'Wybierz przykład lub wklej zniekształcony tekst, a potem go napraw.',
    'Korean, Windows (CP949)': 'Koreański, Windows (CP949)',
    'no form in this encoding': 'brak postaci w tym kodowaniu',
    'ends in 0x5C, the backslash byte': 'kończy się bajtem 0x5C, czyli ukośnikiem wstecznym',
    'Banks, ERPs and government systems still import Shift_JIS, GB18030, Big5, EUC-KR or Windows-125x files, and TextEncoder only writes UTF-8. This exporter writes them byte for byte in this tab, names every character the target cannot hold, and pads fixed-width fields by bytes without splitting a character.':
        'Banki, systemy ERP i systemy administracji publicznej nadal importują pliki Shift_JIS, GB18030, Big5, EUC-KR lub Windows-125x, a TextEncoder zapisuje tylko UTF-8. To narzędzie eksportu zapisuje je bajt po bajcie w tej karcie, wymienia każdy znak, którego kodowanie docelowe nie może przechować, i dopełnia pola o stałej szerokości bajtami, nie dzieląc żadnego znaku.',
    'ROWS, ONE PER LINE': 'REKORDY, PO JEDNYM W WIERSZU',
    ENCODING: 'KODOWANIE',
    'CHARACTERS IT LACKS': 'ZNAKI, KTÓRYCH W NIM BRAKUJE',
    'Stop and list them': 'Zatrzymaj i wypisz je',
    'Approximate (//TRANSLIT)': 'Przybliż (//TRANSLIT)',
    'Drop (//IGNORE)': 'Pomiń (//IGNORE)',
    LAYOUT: 'UKŁAD',
    'As typed, CRLF': 'Tak jak wpisano, CRLF',
    'Fixed-width fields': 'Pola o stałej szerokości',
    'FIELD WIDTHS, BYTES': 'SZEROKOŚCI PÓL, BAJTY',
    'For Windows software in Japan pick CP932: JIS Shift_JIS has no ① and reads byte 5C as ¥, not a backslash.':
        'W przypadku oprogramowania dla systemu Windows w Japonii wybierz CP932: Shift_JIS według JIS nie ma znaku ① i odczytuje bajt 5C jako ¥, a nie jako ukośnik wsteczny.',
    'in {encoding}': 'w kodowaniu {encoding}',
    '{count} records': {
        one: '{count} rekord',
        few: '{count} rekordy',
        many: '{count} rekordów',
        other: '{count} rekordu',
    },
    'the same rows in UTF-8': 'te same rekordy w UTF-8',
    '{count} characters with no {encoding} form:': {
        one: '{count} znak bez postaci w kodowaniu {encoding}:',
        few: '{count} znaki bez postaci w kodowaniu {encoding}:',
        many: '{count} znaków bez postaci w kodowaniu {encoding}:',
        other: '{count} znaku bez postaci w kodowaniu {encoding}:',
    },
    '{character} ({code}) at line {line}, column {column}': '{character} ({code}) w wierszu {line}, kolumnie {column}',
    'Approximate or drop them, or edit the rows, to download.':
        'Przybliż je lub pomiń albo zmień rekordy, aby pobrać plik.',
    '{count} characters dropped.': {
        one: 'Pominięto {count} znak.',
        few: 'Pominięto {count} znaki.',
        many: 'Pominięto {count} znaków.',
        other: 'Pominięto {count} znaku.',
    },
    '{count} characters approximated.': {
        one: 'Przybliżono {count} znak.',
        few: 'Przybliżono {count} znaki.',
        many: 'Przybliżono {count} znaków.',
        other: 'Przybliżono {count} znaku.',
    },
    '{characters} end in byte 5C, the backslash: code that escapes or splits on "\\" breaks them.': {
        one:
            '{characters} kończy się bajtem 5C, czyli ukośnikiem wstecznym: kod, który traktuje „\\” jako znak ucieczki lub separator, psuje ten znak.',
        few:
            '{characters} kończą się bajtem 5C, czyli ukośnikiem wstecznym: kod, który traktuje „\\” jako znak ucieczki lub separator, psuje te znaki.',
        many:
            '{characters} kończą się bajtem 5C, czyli ukośnikiem wstecznym: kod, który traktuje „\\” jako znak ucieczki lub separator, psuje te znaki.',
        other:
            '{characters} kończą się bajtem 5C, czyli ukośnikiem wstecznym: kod, który traktuje „\\” jako znak ucieczki lub separator, psuje te znaki.',
    },
    '{fields} cut to fit, between characters.': 'Przycięto, aby się zmieściły, między znakami: {fields}.',
    'field {field} of line {line}': 'pole {field} w wierszu {line}',
    'LINE 1, BYTE BY BYTE': 'WIERSZ 1, BAJT PO BAJCIE',
    'Download the file': 'Pobierz plik',
    'Export the rows to see their bytes, what the encoding cannot hold, and the file.':
        'Wyeksportuj rekordy, aby zobaczyć ich bajty, to, czego kodowanie nie może przechować, i plik.',
    "TextDecoder reads the Encoding Standard's list and throws a RangeError for anything else, including ISO-2022-KR, ISO-2022-CN and HZ, which the standard maps to its replacement encoding on purpose. libiconv reads those too, plus UTF-7, UTF-32, EUC-TW and old DOS and Mac code pages, strictly, with the byte where decoding stops.":
        'TextDecoder odczytuje listę ze standardu Encoding i zgłasza RangeError dla wszystkiego innego, w tym ISO-2022-KR, ISO-2022-CN i HZ, które standard celowo mapuje na swoje kodowanie zastępcze. libiconv odczytuje także je, a do tego UTF-7, UTF-32, EUC-TW oraz stare strony kodowe systemów DOS i Mac, ściśle, podając bajt, na którym dekodowanie się zatrzymuje.',
    'Read nine samples': 'Odczytaj dziewięć przykładów',
    'Try every encoding on a sample file': 'Wypróbuj każde kodowanie na przykładowym pliku',
    'Open your own file': 'Otwórz własny plik',
    "A file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded. Only its first 64 KB are tried; a single-byte encoding accepts almost any bytes, so read the previews.":
        'Plik pozostaje w tej karcie: jest montowany w systemie plików w pamięci modułu i nigdy nie jest wysyłany. Sprawdzane są tylko jego pierwsze 64 KB; kodowanie jednobajtowe akceptuje prawie dowolne bajty, więc czytaj podglądy.',
    'the label maps to "replacement"': 'etykieta jest mapowana na „replacement”',
    'no such label': 'nie ma takiej etykiety',
    '{count} of {total} encodings read it without an error; UTF-8 stops at byte {at}.':
        'Kodowania, które odczytują go bez błędu: {count} z {total}; UTF-8 zatrzymuje się na bajcie {at}.',
    '{count} of {total} encodings read it without an error.':
        'Kodowania, które odczytują go bez błędu: {count} z {total}.',
    'AS {encoding}, STOPS AT BYTE {at} (LINE {line}, COLUMN {column})':
        'JAKO {encoding}, ZATRZYMUJE SIĘ NA BAJCIE {at} (WIERSZ {line}, KOLUMNA {column})',
    'AS {encoding}': 'JAKO {encoding}',
    'Pick an encoding to read the file with it.': 'Wybierz kodowanie, aby odczytać nim plik.',
    "Read the samples to compare this tab's TextDecoder with libiconv, or open a file to see which encodings can read it.":
        'Odczytaj przykłady, aby porównać TextDecoder tej karty z biblioteką libiconv, albo otwórz plik, aby zobaczyć, które kodowania mogą go odczytać.',
};
