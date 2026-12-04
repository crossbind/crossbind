// The curl demo apps (src/apps/curl.jsx) in Indonesian, keyed by the English.
export default {
    'No request is made: these are libcurl {version} parsers running in this tab.':
        'Tidak ada permintaan yang dikirim: ini adalah parser libcurl {version} yang berjalan di tab ini.',
    'A backslash before @': 'Garis miring terbalik sebelum @',
    'A port, then a backslash': 'Port, lalu garis miring terbalik',
    'The same trick on ftp://': 'Trik yang sama pada ftp://',
    'The allowed host as a user name': 'Host yang diizinkan sebagai nama pengguna',
    'The allowed host after #': 'Host yang diizinkan setelah #',
    'An @ after ?': 'Tanda @ setelah ?',
    'The backslash trick the other way round': 'Trik garis miring terbalik dengan urutan dibalik',
    'A backslash inside the host': 'Garis miring terbalik di dalam host',
    'No slashes after the scheme': 'Tanpa garis miring setelah skema',
    'The check rejects it: this browser cannot parse it': 'Pemeriksaan menolaknya: browser ini tidak dapat mengurainya',
    'The check stops it': 'Pemeriksaan menghentikannya',
    'Passes the check; libcurl refuses it: {error}': 'Lolos pemeriksaan; libcurl menolaknya: {error}',
    'Passes the check; libcurl goes to {host} too': 'Lolos pemeriksaan; libcurl juga menuju {host}',
    'Passes the check, and libcurl connects to {host}': 'Lolos pemeriksaan, dan libcurl terhubung ke {host}',
    'Enter two host names, such as example.com.': 'Masukkan dua nama host, seperti example.com.',
    'Enter two different host names.': 'Masukkan dua nama host yang berbeda.',
    "A server that checks a URL with JavaScript's URL parser and then fetches it with libcurl runs two parsers. Where they disagree, a URL can pass the check and send libcurl to a host the check never saw. Enter the host your check allows and one it must keep out: each URL below is parsed by libcurl {version}, with the flags curl_easy_perform uses, beside this browser's URL.":
        'Server yang memeriksa URL dengan parser URL JavaScript lalu mengambilnya dengan libcurl menjalankan dua parser. Saat keduanya tidak sepakat, sebuah URL dapat lolos pemeriksaan dan mengirim libcurl ke host yang tidak pernah dilihat pemeriksaan. Masukkan host yang diizinkan pemeriksaan Anda dan host yang harus ditolaknya: setiap URL di bawah diurai oleh libcurl {version}, dengan flag yang digunakan curl_easy_perform, di samping URL milik browser ini.',
    'THE CHECK ALLOWS': 'PEMERIKSAAN MENGIZINKAN',
    'AND MUST KEEP OUT': 'DAN HARUS MENOLAK',
    'Run both parsers': 'Jalankan kedua parser',
    'The check is the usual one: new URL(input).hostname must equal the allowed host. libcurl parses CURLOPT_URL with CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, so the host below is the one a transfer would connect to.':
        'Pemeriksaannya adalah yang lazim: new URL(input).hostname harus sama dengan host yang diizinkan. libcurl mengurai CURLOPT_URL dengan CURLU_GUESS_SCHEME dan CURLU_NON_SUPPORT_SCHEME, sehingga host di bawah adalah host yang akan dihubungi oleh transfer.',
    '{count} of {total}': '{count} dari {total}',
    'pass the check and send libcurl away from {host}': 'lolos pemeriksaan dan mengirim libcurl menjauh dari {host}',
    'stopped by the check': 'dihentikan pemeriksaan',
    'pass the check, refused by libcurl': 'lolos pemeriksaan, ditolak libcurl',
    'no URL': 'tidak ada URL',
    refused: 'ditolak',
    'libcurl ends the host part at the first /, ? or # and reads what comes before its first @ as user information, so a backslash stays inside it. WHATWG URL parsers read a backslash in an http, https or ftp URL as a slash, which ends the host.':
        'libcurl mengakhiri bagian host pada /, ?, atau # pertama dan membaca apa yang ada sebelum @ pertamanya sebagai informasi pengguna, sehingga garis miring terbalik tetap berada di dalamnya. Parser URL WHATWG membaca garis miring terbalik dalam URL http, https, atau ftp sebagai garis miring, yang mengakhiri host.',
    'Run both parsers to see which URLs pass the check and where libcurl would go.':
        'Jalankan kedua parser untuk melihat URL mana yang lolos pemeriksaan dan ke mana libcurl akan pergi.',
    'libcurl reads example.com\\ as a user name and connects to attacker.example. A WHATWG parser reads the backslash as a slash.':
        'libcurl membaca example.com\\ sebagai nama pengguna dan terhubung ke attacker.example. Parser WHATWG membaca garis miring terbalik sebagai garis miring.',
    'Capitals and the default port': 'Huruf kapital dan port default',
    'libcurl lowercases the scheme but keeps the host as written and keeps :443. A WHATWG parser lowercases the host and drops a default port.':
        'libcurl mengubah skema menjadi huruf kecil tetapi mempertahankan host seperti yang ditulis dan mempertahankan :443. Parser WHATWG mengubah host menjadi huruf kecil dan menghapus port default.',
    'A backslash in the path': 'Garis miring terbalik di jalur',
    'libcurl keeps the backslash in the path. A WHATWG parser turns it into a second slash.':
        'libcurl mempertahankan garis miring terbalik di jalur. Parser WHATWG mengubahnya menjadi garis miring kedua.',
    'A host name in Japanese': 'Nama host dalam bahasa Jepang',
    'This libcurl is built without IDN support, so it keeps the name in UTF-8. Browsers convert it to punycode.':
        'libcurl ini dibangun tanpa dukungan IDN, sehingga mempertahankan nama dalam UTF-8. Browser mengonversinya ke punycode.',
    'An IPv4 address in hex shorthand': 'Alamat IPv4 dalam bentuk singkat heksadesimal',
    'Both parsers read 0x7f.1 as 127.0.0.1, a loopback address that a filter on the text 127.0.0.1 would miss.':
        'Kedua parser membaca 0x7f.1 sebagai 127.0.0.1, alamat loopback yang akan terlewat oleh filter pada teks 127.0.0.1.',
    'A host of five numbers': 'Host berisi lima angka',
    'libcurl takes 1.2.3.4.5 as a host name. The URL standard tries it as an IPv4 address and fails.':
        'libcurl menganggap 1.2.3.4.5 sebagai nama host. Standar URL mencobanya sebagai alamat IPv4 dan gagal.',
    'A space in the host': 'Spasi di dalam host',
    'libcurl refuses it, and so does the URL standard; Chromium accepts it as a%20b.com.':
        'libcurl menolaknya, begitu pula standar URL; Chromium menerimanya sebagai a%20b.com.',
    'An IPv6 address with a zone id': 'Alamat IPv6 dengan ID zona',
    'libcurl reads the zone id, eth0. WHATWG URLs have no zone ids. This build has IPv6 off, so it parses the address but cannot connect to it.':
        'libcurl membaca ID zona, eth0. URL WHATWG tidak memiliki ID zona. Build ini menonaktifkan IPv6, sehingga dapat mengurai alamat tersebut tetapi tidak dapat terhubung ke sana.',
    'Dot segments': 'Segmen titik',
    'Both parsers remove them. CURLOPT_PATH_AS_IS keeps them in libcurl.':
        'Kedua parser menghapusnya. CURLOPT_PATH_AS_IS mempertahankannya di libcurl.',
    'No scheme at all': 'Tanpa skema sama sekali',
    'libcurl guesses a scheme from the host name, as it does for any URL set with CURLOPT_URL: a name starting with ftp. gets ftp://, one without a known prefix gets http://. A browser needs a scheme.':
        'libcurl menebak skema dari nama host, seperti yang dilakukannya untuk setiap URL yang diatur dengan CURLOPT_URL: nama yang diawali ftp. mendapat ftp://, nama tanpa prefiks yang dikenal mendapat http://. Browser memerlukan skema.',
    'A redirect to ..\\evil': 'Pengalihan ke ..\\evil',
    'Following a Location header, libcurl keeps the backslash in the path. A WHATWG parser reads it as a slash and climbs a directory.':
        'Saat mengikuti header Location, libcurl mempertahankan garis miring terbalik di jalur. Parser WHATWG membacanya sebagai garis miring dan naik satu direktori.',
    'A reference from RFC 3986': 'Referensi dari RFC 3986',
    'The example from RFC 3986, section 5.4.1: both parsers give http://a/g.':
        'Contoh dari RFC 3986, bagian 5.4.1: kedua parser menghasilkan http://a/g.',
    scheme: 'skema',
    user: 'pengguna',
    password: 'kata sandi',
    host: 'host',
    port: 'port',
    'connects to port': 'terhubung ke port',
    path: 'jalur',
    query: 'kueri',
    fragment: 'fragmen',
    'zone id': 'ID zona',
    'refused: {error}': 'ditolak: {error}',
    'no such part': 'bagian ini tidak ada',
    none: 'tidak ada',
    PART: 'BAGIAN',
    'THIS BROWSER': 'BROWSER INI',
    'Enter a URL.': 'Masukkan URL.',
    "Paste a URL, and a Location header to follow if you like, to see every part libcurl reads next to what this browser's URL reads. Parts that differ are marked. The examples are known differences: backslashes, capitals and default ports, host names in other scripts, IPv4 shorthand, zone ids and redirects.":
        'Tempelkan URL, dan jika mau, header Location untuk diikuti, untuk melihat setiap bagian yang dibaca libcurl di samping yang dibaca URL milik browser ini. Bagian yang berbeda ditandai. Contoh-contohnya adalah perbedaan yang sudah dikenal: garis miring terbalik, huruf kapital dan port default, nama host dalam aksara lain, singkatan IPv4, ID zona, dan pengalihan.',
    EXAMPLES: 'CONTOH',
    'LOCATION HEADER TO FOLLOW (OPTIONAL)': 'HEADER LOCATION UNTUK DIIKUTI (OPSIONAL)',
    'Parse with libcurl': 'Urai dengan libcurl',
    'libcurl parses the URL with the flags it uses for CURLOPT_URL, CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, and a Location header with the ones it uses when it follows a redirect, CURLU_URLENCODE and CURLU_ALLOW_SPACE.':
        'libcurl mengurai URL dengan flag yang digunakannya untuk CURLOPT_URL, yaitu CURLU_GUESS_SCHEME dan CURLU_NON_SUPPORT_SCHEME, dan header Location dengan flag yang digunakannya saat mengikuti pengalihan, yaitu CURLU_URLENCODE dan CURLU_ALLOW_SPACE.',
    'LIBCURL FOLLOWS THE REDIRECT TO': 'LIBCURL MENGIKUTI PENGALIHAN KE',
    'THIS BROWSER RESOLVES IT TO': 'BROWSER INI MENGARAHKANNYA KE',
    'Only one parser accepts this URL.': 'Hanya satu parser yang menerima URL ini.',
    '{count} of {total} parts differ.': '{count} dari {total} bagian berbeda.',
    'Both parsers read every part the same way.': 'Kedua parser membaca setiap bagian dengan cara yang sama.',
    'Parse a URL to see each part as libcurl and this browser read it.':
        'Urai URL untuk melihat setiap bagian seperti yang dibaca libcurl dan browser ini.',
    'The format HTTP servers send (RFC 9110)': 'Format yang dikirim server HTTP (RFC 9110)',
    'The obsolete RFC 850 format, with a two-digit year': 'Format RFC 850 yang usang, dengan tahun dua digit',
    "C's asctime format, which has no zone: curl takes GMT":
        'Format asctime milik C, yang tidak memiliki zona: curl menganggapnya GMT',
    'A date servers send to delete a cookie. curl reads a two-digit 70 as 2070, RFC 6265 as 1970':
        'Tanggal yang dikirim server untuk menghapus cookie. curl membaca 70 dua digit sebagai 2070, RFC 6265 sebagai 1970',
    'A zone written as its name: curl knows CEST, UTC+2': 'Zona yang ditulis dengan namanya: curl mengenal CEST, UTC+2',
    'An offset after GMT: curl reads the time as plain GMT':
        'Offset setelah GMT: curl membaca waktunya sebagai GMT biasa',
    'ISO 8601, which curl_getdate does not read': 'ISO 8601, yang tidak dibaca curl_getdate',
    'A day February does not have: curl rolls it over to 2 March':
        'Hari yang tidak ada di bulan Februari: curl menggesernya ke 2 Maret',
    '{count} year': '{count} tahun',
    '{count} years': '{count} tahun',
    '{count} day': '{count} hari',
    '{count} days': '{count} hari',
    '{count} hour': '{count} jam',
    '{count} hours': '{count} jam',
    '{count} minute': '{count} menit',
    '{count} minutes': '{count} menit',
    'Neither reads it': 'Keduanya tidak membacanya',
    'Only this browser reads it': 'Hanya browser ini yang membacanya',
    'Only curl reads it': 'Hanya curl yang membacanya',
    'Same instant': 'Waktu sama',
    '{gap} apart': 'Selisih {gap}',
    'Enter at least one date.': 'Masukkan setidaknya satu tanggal.',
    'Enter at most {count} date.': 'Masukkan paling banyak {count} tanggal.',
    'Enter at most {count} dates.': 'Masukkan paling banyak {count} tanggal.',
    'not a date': 'bukan tanggal',
    'an unknown zone': 'zona yang tidak dikenal',
    "curl_getdate is how libcurl reads Last-Modified, Expires and cookie dates. Paste dates, one per line, to see what it makes of each next to this browser's Date.parse. They part ways on dates without a zone, on two-digit years such as 70, on zone names Date.parse does not know, and on ISO 8601.":
        'curl_getdate adalah cara libcurl membaca tanggal Last-Modified, Expires, dan cookie. Tempelkan tanggal, satu per baris, untuk melihat hasil bacaannya untuk setiap tanggal di samping Date.parse milik browser ini. Keduanya berbeda pada tanggal tanpa zona, pada tahun dua digit seperti 70, pada nama zona yang tidak dikenal Date.parse, dan pada ISO 8601.',
    'DATES, ONE PER LINE': 'TANGGAL, SATU PER BARIS',
    'Read the dates': 'Baca tanggal',
    "read differently by curl_getdate and this browser's Date.parse":
        'dibaca berbeda oleh curl_getdate dan Date.parse milik browser ini',
    'Both columns are UTC. Date.parse reads a date without a zone as local time, here {zone}; curl_getdate reads it as GMT.':
        'Kedua kolom dalam UTC. Date.parse membaca tanggal tanpa zona sebagai waktu lokal, di sini {zone}; curl_getdate membacanya sebagai GMT.',
    'Read the dates to see each one through curl_getdate and through Date.parse.':
        'Baca tanggal untuk melihat masing-masing melalui curl_getdate dan melalui Date.parse.',
};
