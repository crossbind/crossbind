// The iconv demo apps (src/apps/iconv.jsx) in German, keyed by the English.
export default {
    'French saved as UTF-8, opened as Windows-1252': 'Französisch, als UTF-8 gespeichert, als Windows-1252 geöffnet',
    'Russian saved as UTF-8, opened as Windows-1252': 'Russisch, als UTF-8 gespeichert, als Windows-1252 geöffnet',
    'Turkish saved as UTF-8, opened as Windows-1252': 'Türkisch, als UTF-8 gespeichert, als Windows-1252 geöffnet',
    'the same mistake made twice': 'derselbe Fehler, zweimal gemacht',
    'Japanese saved as UTF-8, opened as Windows-1252': 'Japanisch, als UTF-8 gespeichert, als Windows-1252 geöffnet',
    'Japanese saved as UTF-8, opened as Shift_JIS': 'Japanisch, als UTF-8 gespeichert, als Shift_JIS geöffnet',
    'Japanese saved as Shift_JIS, opened as Windows-1252':
        'Japanisch, als Shift_JIS gespeichert, als Windows-1252 geöffnet',
    'Russian saved as Windows-1251, opened as Windows-1252':
        'Russisch, als Windows-1251 gespeichert, als Windows-1252 geöffnet',
    'Korean saved as EUC-KR, opened as Windows-1252': 'Koreanisch, als EUC-KR gespeichert, als Windows-1252 geöffnet',
    '{saved} bytes opened as {opened}': 'Bytes in {saved}, als {opened} geöffnet',
    '{reading}, twice': '{reading}, zweimal',
    '{reading}, {count} time': '{reading}, {count}-mal',
    '{reading}, {count} times': '{reading}, {count}-mal',
    'Ã©tÃ© is été whose UTF-8 bytes were read as Windows-1252. The doctor turns garbled text back into the bytes it came from, which takes a legacy encoder browsers do not have, then reads those bytes in every likely encoding and ranks what comes out. Repairs through UTF-8 are close to certain; for older code pages it shows the three likeliest readings.':
        'Ã©tÃ© ist été, dessen UTF-8-Bytes als Windows-1252 gelesen wurden. Der Doktor verwandelt Zeichensalat zurück in die Bytes, aus denen er stammt, wofür es einen Legacy-Encoder braucht, den Browser nicht haben, liest diese Bytes dann in jeder wahrscheinlichen Kodierung und ordnet, was herauskommt. Reparaturen über UTF-8 sind nahezu sicher; bei älteren Codepages zeigt er die drei wahrscheinlichsten Lesarten.',
    'GARBLED TEXT': 'ZEICHENSALAT',
    Repair: 'Reparieren',
    'Garble your own text first': 'Zuerst eigenen Text verstümmeln',
    'SAVED AS': 'GESPEICHERT ALS',
    'OPENED AS': 'GEÖFFNET ALS',
    'Garble it': 'Verstümmeln',
    REPAIRED: 'REPARIERT',
    'the bytes behind it: {bytes}': 'die Bytes dahinter: {bytes}',
    'OTHER READINGS': 'ANDERE LESARTEN',
    '{ms} ms in this tab': '{ms} ms in diesem Tab',
    'No repair found: every likely reading of these characters looks at least as odd as the text itself.':
        'Keine Reparatur gefunden: Jede wahrscheinliche Lesart dieser Zeichen sieht mindestens so seltsam aus wie der Text selbst.',
    'Pick a sample or paste garbled text, then repair it.':
        'Wähle ein Beispiel oder füge Zeichensalat ein und repariere ihn dann.',
    'Korean, Windows (CP949)': 'Koreanisch, Windows (CP949)',
    'no form in this encoding': 'keine Form in dieser Kodierung',
    'ends in 0x5C, the backslash byte': 'endet mit 0x5C, dem Backslash-Byte',
    'Banks, ERPs and government systems still import Shift_JIS, GB18030, Big5, EUC-KR or Windows-125x files, and TextEncoder only writes UTF-8. This exporter writes them byte for byte in this tab, names every character the target cannot hold, and pads fixed-width fields by bytes without splitting a character.':
        'Banken, ERP-Systeme und Behördensysteme importieren noch immer Dateien in Shift_JIS, GB18030, Big5, EUC-KR oder Windows-125x, und TextEncoder schreibt nur UTF-8. Dieser Exporter schreibt sie Byte für Byte in diesem Tab, nennt jedes Zeichen, das das Ziel nicht aufnehmen kann, und füllt Felder fester Breite byteweise auf, ohne ein Zeichen zu teilen.',
    'ROWS, ONE PER LINE': 'DATENSÄTZE, EINER PRO ZEILE',
    ENCODING: 'KODIERUNG',
    'CHARACTERS IT LACKS': 'FEHLENDE ZEICHEN',
    'Stop and list them': 'Anhalten und auflisten',
    'Approximate (//TRANSLIT)': 'Annähern (//TRANSLIT)',
    'Drop (//IGNORE)': 'Weglassen (//IGNORE)',
    LAYOUT: 'LAYOUT',
    'As typed, CRLF': 'Wie eingegeben, CRLF',
    'Fixed-width fields': 'Felder fester Breite',
    'FIELD WIDTHS, BYTES': 'FELDBREITEN, BYTES',
    'For Windows software in Japan pick CP932: JIS Shift_JIS has no ① and reads byte 5C as ¥, not a backslash.':
        'Für Windows-Software in Japan wähle CP932: Shift_JIS nach JIS hat kein ① und liest Byte 5C als ¥, nicht als Backslash.',
    'in {encoding}': 'in {encoding}',
    '{count} record': '{count} Datensatz',
    '{count} records': '{count} Datensätze',
    'the same rows in UTF-8': 'dieselben Datensätze in UTF-8',
    '{count} character with no {encoding} form:': '{count} Zeichen ohne Form in {encoding}:',
    '{count} characters with no {encoding} form:': '{count} Zeichen ohne Form in {encoding}:',
    '{character} ({code}) at line {line}, column {column}': '{character} ({code}) in Zeile {line}, Spalte {column}',
    'Approximate or drop them, or edit the rows, to download.':
        'Nähere sie an, lass sie weg oder bearbeite die Datensätze, um herunterzuladen.',
    '{count} character dropped.': '{count} Zeichen weggelassen.',
    '{count} characters dropped.': '{count} Zeichen weggelassen.',
    '{count} character approximated.': '{count} Zeichen angenähert.',
    '{count} characters approximated.': '{count} Zeichen angenähert.',
    '{characters} ends in byte 5C, the backslash: code that escapes or splits on "\\" breaks it.':
        '{characters} endet mit Byte 5C, dem Backslash: Code, der „\\“ maskiert oder daran trennt, beschädigt es.',
    '{characters} end in byte 5C, the backslash: code that escapes or splits on "\\" breaks them.':
        '{characters} enden mit Byte 5C, dem Backslash: Code, der „\\“ maskiert oder daran trennt, beschädigt sie.',
    '{fields} cut to fit, between characters.': '{fields} passend gekürzt, zwischen Zeichen.',
    'field {field} of line {line}': 'Feld {field} von Zeile {line}',
    'LINE 1, BYTE BY BYTE': 'ZEILE 1, BYTE FÜR BYTE',
    'Download the file': 'Datei herunterladen',
    'Export the rows to see their bytes, what the encoding cannot hold, and the file.':
        'Exportiere die Datensätze, um ihre Bytes zu sehen, was die Kodierung nicht aufnehmen kann, und die Datei.',
    "TextDecoder reads the Encoding Standard's list and throws a RangeError for anything else, including ISO-2022-KR, ISO-2022-CN and HZ, which the standard maps to its replacement encoding on purpose. libiconv reads those too, plus UTF-7, UTF-32, EUC-TW and old DOS and Mac code pages, strictly, with the byte where decoding stops.":
        'TextDecoder liest die Liste des Encoding Standard und wirft für alles andere einen RangeError, auch für ISO-2022-KR, ISO-2022-CN und HZ, die der Standard absichtlich auf seine Ersatzkodierung abbildet. libiconv liest auch diese, dazu UTF-7, UTF-32, EUC-TW und alte DOS- und Mac-Codepages, strikt, mit dem Byte, an dem das Dekodieren stoppt.',
    'Read nine samples': 'Neun Beispiele lesen',
    'Try every encoding on a sample file': 'Jede Kodierung an einer Beispieldatei ausprobieren',
    'Open your own file': 'Eigene Datei öffnen',
    "A file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded. Only its first 64 KB are tried; a single-byte encoding accepts almost any bytes, so read the previews.":
        'Eine Datei bleibt in diesem Tab: Sie wird in das Dateisystem im Speicher des Moduls eingehängt, nie hochgeladen. Nur ihre ersten 64 KB werden ausprobiert; eine Ein-Byte-Kodierung akzeptiert fast beliebige Bytes, also lies die Vorschauen.',
    'the label maps to "replacement"': 'das Label wird auf „replacement“ abgebildet',
    'no such label': 'kein solches Label',
    '{count} of {total} encodings read it without an error; UTF-8 stops at byte {at}.':
        'Fehlerfrei lesbar mit {count} von {total} Kodierungen; UTF-8 stoppt bei Byte {at}.',
    '{count} of {total} encodings read it without an error.': 'Fehlerfrei lesbar mit {count} von {total} Kodierungen.',
    'AS {encoding}, STOPS AT BYTE {at} (LINE {line}, COLUMN {column})':
        'ALS {encoding}, STOPPT BEI BYTE {at} (ZEILE {line}, SPALTE {column})',
    'AS {encoding}': 'ALS {encoding}',
    'Pick an encoding to read the file with it.': 'Wähle eine Kodierung, um die Datei damit zu lesen.',
    "Read the samples to compare this tab's TextDecoder with libiconv, or open a file to see which encodings can read it.":
        'Lies die Beispiele, um den TextDecoder dieses Tabs mit libiconv zu vergleichen, oder öffne eine Datei, um zu sehen, welche Kodierungen sie lesen können.',
};
