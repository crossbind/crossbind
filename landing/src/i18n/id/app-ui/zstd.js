// The zstd demo apps (src/apps/zstd.jsx) in Indonesian, keyed by the English.
export default {
    file: 'file',
    directory: 'direktori',
    symlink: 'symlink',
    hardlink: 'hardlink',
    other: 'lainnya',
    'Per-record compressed sizes': 'Ukuran terkompresi per rekaman',
    'The first {count} held-out records: raw size (outline), zstd alone (grey), zstd with the dictionary (green).':
        '{count} rekaman pertama di luar data latih: ukuran mentah (garis tepi), zstd saja (abu-abu), zstd dengan kamus (hijau).',
    'A single JSON record barely compresses: there is too little of it to learn from. Train a dictionary on a thousand records and every new record compresses about four times further. The training runs here, in this tab; none of the JavaScript zstd packages we checked can train one.':
        'Satu rekaman JSON nyaris tidak terkompresi: datanya terlalu sedikit untuk dipelajari. Latih kamus pada seribu rekaman, dan setiap rekaman baru terkompresi kira-kira empat kali lebih baik. Pelatihan berjalan di sini, di tab ini; tidak satu pun paket zstd JavaScript yang kami periksa dapat melatih kamus.',
    'TRAIN ON': 'LATIH DENGAN',
    DICTIONARY: 'KAMUS',
    LEVEL: 'LEVEL',
    'Drop the content size and dictionary ID from each frame': 'Hilangkan ukuran konten dan ID kamus dari setiap frame',
    'Train and compress': 'Latih dan kompresi',
    "The records look like a public API's user objects and are generated in the module, so the numbers are the same on every machine.":
        'Rekaman ini menyerupai objek pengguna dari API publik dan dihasilkan di dalam modul, sehingga angkanya sama di setiap mesin.',
    'smaller, with the dictionary': 'lebih kecil, dengan kamus',
    'smaller, zstd alone': 'lebih kecil, zstd saja',
    '{count} record, raw': '{count} rekaman, mentah',
    '{count} records, raw': '{count} rekaman, mentah',
    'zstd, one frame per record': 'zstd, satu frame per rekaman',
    'zstd + the {size}-byte dictionary': 'zstd + kamus {size} byte',
    'WHAT THE TRAINER KEPT': 'YANG DISIMPAN PELATIHAN',
    'Download the .zdict': 'Unduh .zdict',
    'Works with `zstd -D` and every zstd binding.': 'Berfungsi dengan `zstd -D` dan setiap binding zstd.',
    'dictionary ID {id}': 'ID kamus {id}',
    'trained in {ms} ms': 'dilatih dalam {ms} ms',
    'every record decoded back byte for byte': 'setiap rekaman didekode kembali byte demi byte',
    'ROUND TRIP FAILED': 'UJI BOLAK-BALIK GAGAL',
    'Train a dictionary to compare zstd with and without it, record by record.':
        'Latih kamus untuk membandingkan zstd dengan dan tanpa kamus, rekaman demi rekaman.',
    'Version two of a 1 MB dataset changes a few numbers and adds twenty records. zstd compresses it with version one as its dictionary, and the page wraps the result in RFC 9842 dcz framing: the Compression Dictionary Transport format Chrome decodes natively over HTTP.':
        'Versi kedua dari himpunan data 1 MB mengubah beberapa angka dan menambahkan dua puluh rekaman. zstd mengompresinya dengan versi pertama sebagai kamus, dan halaman ini membungkus hasilnya dalam framing dcz RFC 9842: format Compression Dictionary Transport yang didekode Chrome secara native melalui HTTP.',
    '{value} (fast)': '{value} (cepat)',
    '{value} (smallest)': '{value} (terkecil)',
    'Long-distance matching': 'Pencocokan jarak jauh',
    'Build the update': 'Buat pembaruan',
    'Both versions are generated in the module: v1 is 2,000 records, and v2 raises every fiftieth follower count and appends 20 records.':
        'Kedua versi dihasilkan di dalam modul: v1 berisi 2.000 rekaman, dan v2 menaikkan jumlah pengikut di setiap rekaman kelima puluh serta menambahkan 20 rekaman.',
    'to ship {size} B of v2': 'untuk mengirim {size} B dari v2',
    'smaller than zstd alone': 'lebih kecil daripada zstd saja',
    "v2 with this browser's gzip": 'v2 dengan gzip browser ini',
    'v2 with zstd -{level}': 'v2 dengan zstd -{level}',
    'v2 with zstd -{level}, v1 as the dictionary': 'v2 dengan zstd -{level}, v1 sebagai kamus',
    'dcz = 40-byte header (v1 sha-256 {sha}…) + {size}-byte zstd frame':
        'dcz = header 40 byte (sha-256 v1 {sha}…) + frame zstd {size} byte',
    'decoded back to v2 byte for byte': 'didekode kembali menjadi v2 byte demi byte',
    'VERIFY FAILED': 'VERIFIKASI GAGAL',
    'Build the update to compare gzip, zstd, and zstd with the previous version as its dictionary.':
        'Buat pembaruan untuk membandingkan gzip, zstd, dan zstd dengan versi sebelumnya sebagai kamus.',
    'Open a Linux package, a backup or a dataset archive and list what is inside. zstd streams the file in 128 KB steps while the tar headers are read as they pass, so nothing is unpacked, and windows up to 1 GiB decode, far past the 32 MB that fzstd, the popular pure-JavaScript decoder, supports.':
        'Buka paket Linux, cadangan, atau arsip himpunan data dan lihat isinya. zstd membaca file secara streaming per 128 KB sementara header tar dibaca saat melintas, sehingga tidak ada yang diekstrak, dan jendela hingga 1 GiB dapat didekode, jauh melampaui 32 MB yang didukung fzstd, decoder JavaScript murni yang populer.',
    'Open your own .zst': 'Buka .zst Anda sendiri',
    "The sample is a three-file .tar.zst the module writes itself. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'Sampelnya adalah .tar.zst berisi tiga file yang ditulis modul itu sendiri. File Anda sendiri tetap di tab ini: file dipasang ke sistem file dalam memori milik modul dan tidak pernah diunggah.',
    window: 'jendela',
    'not stored': 'tidak disimpan',
    'content size': 'ukuran konten',
    checksum: 'checksum',
    plain: 'biasa',
    'files inside': 'file di dalamnya',
    'not a tar archive': 'bukan arsip tar',
    'Show the first 2 KB': 'Tampilkan 2 KB pertama',
    'FIRST 2 KB OF {name}': '2 KB PERTAMA DARI {name}',
    'FIRST 2 KB': '2 KB PERTAMA',
    '{size} B decoded in a stream': '{size} B didekode secara streaming',
    'Open the sample, or a .zst or .tar.zst of your own, to see its frame header and what is inside.':
        'Buka sampel, atau file .zst atau .tar.zst milik Anda, untuk melihat header frame dan isinya.',
};
