// The iconv demo apps (src/apps/iconv.jsx) in Indonesian, keyed by the English.
export default {
    'French saved as UTF-8, opened as Windows-1252': 'Teks Prancis disimpan sebagai UTF-8, dibuka sebagai Windows-1252',
    'Russian saved as UTF-8, opened as Windows-1252': 'Teks Rusia disimpan sebagai UTF-8, dibuka sebagai Windows-1252',
    'Turkish saved as UTF-8, opened as Windows-1252': 'Teks Turki disimpan sebagai UTF-8, dibuka sebagai Windows-1252',
    'the same mistake made twice': 'kesalahan yang sama dilakukan dua kali',
    'Japanese saved as UTF-8, opened as Windows-1252':
        'Teks Jepang disimpan sebagai UTF-8, dibuka sebagai Windows-1252',
    'Japanese saved as UTF-8, opened as Shift_JIS': 'Teks Jepang disimpan sebagai UTF-8, dibuka sebagai Shift_JIS',
    'Japanese saved as Shift_JIS, opened as Windows-1252':
        'Teks Jepang disimpan sebagai Shift_JIS, dibuka sebagai Windows-1252',
    'Russian saved as Windows-1251, opened as Windows-1252':
        'Teks Rusia disimpan sebagai Windows-1251, dibuka sebagai Windows-1252',
    'Korean saved as EUC-KR, opened as Windows-1252': 'Teks Korea disimpan sebagai EUC-KR, dibuka sebagai Windows-1252',
    '{saved} bytes opened as {opened}': 'Byte {saved} dibuka sebagai {opened}',
    '{reading}, twice': '{reading}, dua kali',
    '{reading}, {count} time': '{reading}, {count} kali',
    '{reading}, {count} times': '{reading}, {count} kali',
    'Ã©tÃ© is été whose UTF-8 bytes were read as Windows-1252. The doctor turns garbled text back into the bytes it came from, which takes a legacy encoder browsers do not have, then reads those bytes in every likely encoding and ranks what comes out. Repairs through UTF-8 are close to certain; for older code pages it shows the three likeliest readings.':
        'Ã©tÃ© adalah été dengan byte UTF-8 yang dibaca sebagai Windows-1252. Dokter ini mengembalikan teks yang kacau ke byte asalnya, yang memerlukan encoder lama yang tidak dimiliki browser, lalu membaca byte tersebut dalam setiap pengodean yang mungkin dan memeringkat hasilnya. Perbaikan melalui UTF-8 hampir pasti benar; untuk halaman kode yang lebih lama, aplikasi ini menampilkan tiga pembacaan yang paling mungkin.',
    'GARBLED TEXT': 'TEKS KACAU',
    Repair: 'Perbaiki',
    'Garble your own text first': 'Kacaukan teks Anda sendiri terlebih dahulu',
    'SAVED AS': 'DISIMPAN SEBAGAI',
    'OPENED AS': 'DIBUKA SEBAGAI',
    'Garble it': 'Kacaukan',
    REPAIRED: 'HASIL PERBAIKAN',
    'the bytes behind it: {bytes}': 'byte di baliknya: {bytes}',
    'OTHER READINGS': 'PEMBACAAN LAIN',
    '{ms} ms in this tab': '{ms} ms di tab ini',
    'No repair found: every likely reading of these characters looks at least as odd as the text itself.':
        'Tidak ditemukan perbaikan: setiap pembacaan yang mungkin atas karakter ini tampak setidaknya sama anehnya dengan teks itu sendiri.',
    'Pick a sample or paste garbled text, then repair it.': 'Pilih sampel atau tempelkan teks kacau, lalu perbaiki.',
    'Korean, Windows (CP949)': 'Korea, Windows (CP949)',
    'no form in this encoding': 'tidak memiliki bentuk dalam pengodean ini',
    'ends in 0x5C, the backslash byte': 'berakhir dengan 0x5C, byte garis miring terbalik',
    'Banks, ERPs and government systems still import Shift_JIS, GB18030, Big5, EUC-KR or Windows-125x files, and TextEncoder only writes UTF-8. This exporter writes them byte for byte in this tab, names every character the target cannot hold, and pads fixed-width fields by bytes without splitting a character.':
        'Bank, ERP, dan sistem pemerintahan masih mengimpor file Shift_JIS, GB18030, Big5, EUC-KR, atau Windows-125x, sedangkan TextEncoder hanya menulis UTF-8. Pengekspor ini menulis file tersebut byte demi byte di tab ini, menyebutkan setiap karakter yang tidak dapat ditampung target, dan mengisi bidang lebar tetap berdasarkan jumlah byte tanpa memecah karakter.',
    'ROWS, ONE PER LINE': 'BARIS DATA, SATU PER BARIS',
    ENCODING: 'PENGODEAN',
    'CHARACTERS IT LACKS': 'KARAKTER YANG TIDAK TERSEDIA',
    'Stop and list them': 'Berhenti dan cantumkan',
    'Approximate (//TRANSLIT)': 'Gunakan padanan (//TRANSLIT)',
    'Drop (//IGNORE)': 'Buang (//IGNORE)',
    LAYOUT: 'TATA LETAK',
    'As typed, CRLF': 'Sesuai ketikan, CRLF',
    'Fixed-width fields': 'Bidang lebar tetap',
    'FIELD WIDTHS, BYTES': 'LEBAR BIDANG, BYTE',
    'For Windows software in Japan pick CP932: JIS Shift_JIS has no ① and reads byte 5C as ¥, not a backslash.':
        'Untuk perangkat lunak Windows di Jepang, pilih CP932: Shift_JIS versi JIS tidak memiliki ① dan membaca byte 5C sebagai ¥, bukan garis miring terbalik.',
    'in {encoding}': 'dalam {encoding}',
    '{count} record': '{count} rekaman',
    '{count} records': '{count} rekaman',
    'the same rows in UTF-8': 'baris yang sama dalam UTF-8',
    '{count} character with no {encoding} form:': '{count} karakter tanpa bentuk {encoding}:',
    '{count} characters with no {encoding} form:': '{count} karakter tanpa bentuk {encoding}:',
    '{character} ({code}) at line {line}, column {column}': '{character} ({code}) di baris {line}, kolom {column}',
    'Approximate or drop them, or edit the rows, to download.':
        'Ganti dengan padanan terdekat atau buang karakter tersebut, atau edit baris datanya, agar dapat mengunduh.',
    '{count} character dropped.': '{count} karakter dibuang.',
    '{count} characters dropped.': '{count} karakter dibuang.',
    '{count} character approximated.': '{count} karakter diganti dengan padanan terdekat.',
    '{count} characters approximated.': '{count} karakter diganti dengan padanan terdekat.',
    '{characters} ends in byte 5C, the backslash: code that escapes or splits on "\\" breaks it.':
        '{characters} berakhir dengan byte 5C, garis miring terbalik: kode yang melakukan escape atau memisahkan pada “\\” akan merusaknya.',
    '{characters} end in byte 5C, the backslash: code that escapes or splits on "\\" breaks them.':
        '{characters} berakhir dengan byte 5C, garis miring terbalik: kode yang melakukan escape atau memisahkan pada “\\” akan merusaknya.',
    '{fields} cut to fit, between characters.': '{fields} dipotong agar muat, di antara karakter.',
    'field {field} of line {line}': 'bidang {field} di baris {line}',
    'LINE 1, BYTE BY BYTE': 'BARIS 1, BYTE DEMI BYTE',
    'Download the file': 'Unduh file',
    'Export the rows to see their bytes, what the encoding cannot hold, and the file.':
        'Ekspor baris data untuk melihat byte, apa yang tidak dapat ditampung pengodean, dan file hasilnya.',
    "TextDecoder reads the Encoding Standard's list and throws a RangeError for anything else, including ISO-2022-KR, ISO-2022-CN and HZ, which the standard maps to its replacement encoding on purpose. libiconv reads those too, plus UTF-7, UTF-32, EUC-TW and old DOS and Mac code pages, strictly, with the byte where decoding stops.":
        'TextDecoder membaca daftar dalam Encoding Standard dan memunculkan RangeError untuk pengodean lain, termasuk ISO-2022-KR, ISO-2022-CN, dan HZ, yang sengaja dipetakan oleh standar tersebut ke pengodean “replacement”. libiconv juga membaca semuanya, ditambah UTF-7, UTF-32, EUC-TW, serta halaman kode DOS dan Mac lama, secara ketat, beserta byte tempat dekode berhenti.',
    'Read nine samples': 'Baca sembilan sampel',
    'Try every encoding on a sample file': 'Coba setiap pengodean pada file sampel',
    'Open your own file': 'Buka file Anda sendiri',
    "A file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded. Only its first 64 KB are tried; a single-byte encoding accepts almost any bytes, so read the previews.":
        'File tetap di tab ini: file dipasang ke sistem file dalam memori milik modul dan tidak pernah diunggah. Hanya 64 KB pertamanya yang dicoba; pengodean byte tunggal menerima hampir semua byte, jadi periksa pratinjaunya.',
    'the label maps to "replacement"': 'label dipetakan ke “replacement”',
    'no such label': 'label tidak ada',
    '{count} of {total} encodings read it without an error; UTF-8 stops at byte {at}.':
        '{count} dari {total} pengodean dapat membacanya tanpa kesalahan; UTF-8 berhenti di byte {at}.',
    '{count} of {total} encodings read it without an error.':
        '{count} dari {total} pengodean dapat membacanya tanpa kesalahan.',
    'AS {encoding}, STOPS AT BYTE {at} (LINE {line}, COLUMN {column})':
        'SEBAGAI {encoding}, BERHENTI DI BYTE {at} (BARIS {line}, KOLOM {column})',
    'AS {encoding}': 'SEBAGAI {encoding}',
    'Pick an encoding to read the file with it.': 'Pilih pengodean yang akan dipakai untuk membaca file.',
    "Read the samples to compare this tab's TextDecoder with libiconv, or open a file to see which encodings can read it.":
        'Baca sampel untuk membandingkan TextDecoder tab ini dengan libiconv, atau buka file untuk melihat pengodean mana yang dapat membacanya.',
};
