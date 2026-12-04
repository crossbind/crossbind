// The iconv demo apps (src/apps/iconv.jsx) in French, keyed by the English.
export default {
    'French saved as UTF-8, opened as Windows-1252': 'Français enregistré en UTF-8, ouvert en Windows-1252',
    'Russian saved as UTF-8, opened as Windows-1252': 'Russe enregistré en UTF-8, ouvert en Windows-1252',
    'Turkish saved as UTF-8, opened as Windows-1252': 'Turc enregistré en UTF-8, ouvert en Windows-1252',
    'the same mistake made twice': 'la même erreur commise deux fois',
    'Japanese saved as UTF-8, opened as Windows-1252': 'Japonais enregistré en UTF-8, ouvert en Windows-1252',
    'Japanese saved as UTF-8, opened as Shift_JIS': 'Japonais enregistré en UTF-8, ouvert en Shift_JIS',
    'Japanese saved as Shift_JIS, opened as Windows-1252': 'Japonais enregistré en Shift_JIS, ouvert en Windows-1252',
    'Russian saved as Windows-1251, opened as Windows-1252': 'Russe enregistré en Windows-1251, ouvert en Windows-1252',
    'Korean saved as EUC-KR, opened as Windows-1252': 'Coréen enregistré en EUC-KR, ouvert en Windows-1252',
    '{saved} bytes opened as {opened}': 'Octets {saved} ouverts en {opened}',
    '{reading}, twice': '{reading}, deux fois',
    '{reading}, {count} time': '{reading}, {count} fois',
    '{reading}, {count} times': '{reading}, {count} fois',
    'Ã©tÃ© is été whose UTF-8 bytes were read as Windows-1252. The doctor turns garbled text back into the bytes it came from, which takes a legacy encoder browsers do not have, then reads those bytes in every likely encoding and ranks what comes out. Repairs through UTF-8 are close to certain; for older code pages it shows the three likeliest readings.':
        'Ã©tÃ©, c’est le mot «\u00a0été\u00a0» dont on a lu les octets UTF-8 en Windows-1252. L’outil retrouve les octets d’où vient le texte illisible, ce que les navigateurs ne savent pas faire faute d’encodeur pour les encodages historiques, puis lit ces octets dans chaque encodage probable et classe ce qui en sort. Les réparations qui passent par UTF-8 sont quasi certaines\u202f; pour les pages de code plus anciennes, il montre les trois lectures les plus probables.',
    'GARBLED TEXT': 'TEXTE ILLISIBLE',
    Repair: 'Réparer',
    'Garble your own text first': 'Rendre d’abord votre propre texte illisible',
    'SAVED AS': 'ENREGISTRÉ EN',
    'OPENED AS': 'OUVERT EN',
    'Garble it': 'Le rendre illisible',
    REPAIRED: 'RÉPARÉ',
    'the bytes behind it: {bytes}': 'les octets d’origine\u00a0: {bytes}',
    'OTHER READINGS': 'AUTRES LECTURES',
    '{ms} ms in this tab': '{ms}\u00a0ms dans cet onglet',
    'No repair found: every likely reading of these characters looks at least as odd as the text itself.':
        'Aucune réparation trouvée\u00a0: chaque lecture probable de ces caractères paraît au moins aussi étrange que le texte lui-même.',
    'Pick a sample or paste garbled text, then repair it.':
        'Choisissez un exemple ou collez un texte illisible, puis réparez-le.',
    'Korean, Windows (CP949)': 'Coréen, Windows (CP949)',
    'no form in this encoding': 'sans équivalent dans cet encodage',
    'ends in 0x5C, the backslash byte': 'se termine par 0x5C, l’octet de l’antislash',
    'Banks, ERPs and government systems still import Shift_JIS, GB18030, Big5, EUC-KR or Windows-125x files, and TextEncoder only writes UTF-8. This exporter writes them byte for byte in this tab, names every character the target cannot hold, and pads fixed-width fields by bytes without splitting a character.':
        'Les banques, les ERP et les systèmes des administrations importent encore des fichiers Shift_JIS, GB18030, Big5, EUC-KR ou Windows-125x, et TextEncoder n’écrit que de l’UTF-8. Cet outil d’export les écrit octet par octet dans cet onglet, nomme chaque caractère que la cible ne peut pas contenir et complète en octets les champs à largeur fixe, sans couper de caractère.',
    'ROWS, ONE PER LINE': 'ENREGISTREMENTS, UN PAR LIGNE',
    ENCODING: 'ENCODAGE',
    'CHARACTERS IT LACKS': 'CARACTÈRES SANS ÉQUIVALENT',
    'Stop and list them': 'S’arrêter et les lister',
    'Approximate (//TRANSLIT)': 'Approximer (//TRANSLIT)',
    'Drop (//IGNORE)': 'Supprimer (//IGNORE)',
    LAYOUT: 'DISPOSITION',
    'As typed, CRLF': 'Tel que saisi, CRLF',
    'Fixed-width fields': 'Champs à largeur fixe',
    'FIELD WIDTHS, BYTES': 'LARGEURS DES CHAMPS, EN OCTETS',
    'For Windows software in Japan pick CP932: JIS Shift_JIS has no ① and reads byte 5C as ¥, not a backslash.':
        'Pour les logiciels Windows au Japon, choisissez CP932\u00a0: le Shift_JIS de la norme JIS n’a pas de ① et lit l’octet 5C comme ¥, pas comme un antislash.',
    'in {encoding}': 'en {encoding}',
    '{count} record': '{count} enregistrement',
    '{count} records': '{count} enregistrements',
    'the same rows in UTF-8': 'les mêmes enregistrements en UTF-8',
    '{count} character with no {encoding} form:': '{count} caractère sans équivalent en {encoding}\u00a0:',
    '{count} characters with no {encoding} form:': '{count} caractères sans équivalent en {encoding}\u00a0:',
    '{character} ({code}) at line {line}, column {column}': '{character} ({code}) à la ligne {line}, colonne {column}',
    'Approximate or drop them, or edit the rows, to download.':
        'Approximez-les, supprimez-les ou modifiez les enregistrements pour pouvoir télécharger.',
    '{count} character dropped.': '{count} caractère supprimé.',
    '{count} characters dropped.': '{count} caractères supprimés.',
    '{count} character approximated.': '{count} caractère approximé.',
    '{count} characters approximated.': '{count} caractères approximés.',
    '{characters} ends in byte 5C, the backslash: code that escapes or splits on "\\" breaks it.':
        '{characters} se termine par l’octet 5C, l’antislash\u00a0: tout code qui échappe «\u00a0\\\u00a0» ou s’en sert comme séparateur le corrompt.',
    '{characters} end in byte 5C, the backslash: code that escapes or splits on "\\" breaks them.':
        '{characters} se terminent par l’octet 5C, l’antislash\u00a0: tout code qui échappe «\u00a0\\\u00a0» ou s’en sert comme séparateur les corrompt.',
    '{fields} cut to fit, between characters.':
        'Troncature entre deux caractères, pour tenir dans la largeur\u00a0: {fields}.',
    'field {field} of line {line}': 'champ {field} de la ligne {line}',
    'LINE 1, BYTE BY BYTE': 'LIGNE 1, OCTET PAR OCTET',
    'Download the file': 'Télécharger le fichier',
    'Export the rows to see their bytes, what the encoding cannot hold, and the file.':
        'Exportez les enregistrements pour voir leurs octets, ce que l’encodage ne peut pas contenir, et le fichier.',
    "TextDecoder reads the Encoding Standard's list and throws a RangeError for anything else, including ISO-2022-KR, ISO-2022-CN and HZ, which the standard maps to its replacement encoding on purpose. libiconv reads those too, plus UTF-7, UTF-32, EUC-TW and old DOS and Mac code pages, strictly, with the byte where decoding stops.":
        'TextDecoder lit la liste de l’Encoding Standard et lève une exception RangeError pour tout le reste, y compris ISO-2022-KR, ISO-2022-CN et HZ, que le standard associe volontairement à son encodage «\u00a0replacement\u00a0». libiconv les lit aussi, tout comme UTF-7, UTF-32, EUC-TW et les anciennes pages de code DOS et Mac, de façon stricte, en indiquant l’octet où le décodage s’arrête.',
    'Read nine samples': 'Lire neuf exemples',
    'Try every encoding on a sample file': 'Essayer chaque encodage sur un fichier d’exemple',
    'Open your own file': 'Ouvrir votre fichier',
    "A file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded. Only its first 64 KB are tried; a single-byte encoding accepts almost any bytes, so read the previews.":
        'Un fichier reste dans cet onglet\u00a0: il est monté dans le système de fichiers en mémoire du module et n’est jamais envoyé. Seul son début, 64\u00a0KB, est essayé\u202f; un encodage à un octet accepte presque n’importe quels octets\u00a0: lisez donc les aperçus.',
    'the label maps to "replacement"': 'l’étiquette correspond à «\u00a0replacement\u00a0»',
    'no such label': 'étiquette inconnue',
    '{count} of {total} encodings read it without an error; UTF-8 stops at byte {at}.':
        'Encodages qui le lisent sans erreur\u00a0: {count} sur {total}\u202f; UTF-8 s’arrête à l’octet {at}.',
    '{count} of {total} encodings read it without an error.':
        'Encodages qui le lisent sans erreur\u00a0: {count} sur {total}.',
    'AS {encoding}, STOPS AT BYTE {at} (LINE {line}, COLUMN {column})':
        'LU EN {encoding}, ARRÊT À L’OCTET {at} (LIGNE {line}, COLONNE {column})',
    'AS {encoding}': 'LU EN {encoding}',
    'Pick an encoding to read the file with it.': 'Choisissez l’encodage dans lequel lire le fichier.',
    "Read the samples to compare this tab's TextDecoder with libiconv, or open a file to see which encodings can read it.":
        'Lisez les exemples pour comparer le TextDecoder de cet onglet à libiconv, ou ouvrez un fichier pour voir quels encodages peuvent le lire.',
};
