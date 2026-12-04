// The Zstandard library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Indonesian,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Zstandard: 'Zstandard',
    'Compress and decompress a buffer': 'Kompresi dan dekompresi buffer',
    'The two calls most zstd code makes: ZSTD_compress, and ZSTD_decompress with the original size read back from the frame.':
        'Dua panggilan yang dilakukan sebagian besar kode zstd: ZSTD_compress, dan ZSTD_decompress dengan ukuran asli yang dibaca kembali dari frame.',
    'The same two calls on `zstd.h` as zstd ships it. What the C++ did for you is now yours: size and allocate each buffer (`allocBuffer` memory is released with its handle), copy bytes in and out as one character per byte, and check every return with `ZSTD_isError`. `ZSTD_getFrameContentSize` returns an `unsigned long long`, so it arrives as a BigInt.':
        'Dua panggilan yang sama pada `zstd.h` seperti yang disertakan zstd. Apa yang dulu dikerjakan C++ untuk Anda kini menjadi tugas Anda: tentukan ukuran dan alokasikan setiap buffer (memori `allocBuffer` dilepaskan bersama handelnya), salin byte masuk dan keluar sebagai satu karakter per byte, dan periksa setiap nilai kembalian dengan `ZSTD_isError`. `ZSTD_getFrameContentSize` mengembalikan `unsigned long long`, jadi nilainya tiba sebagai BigInt.',
    'Stream a file through zstd': 'Alirkan file melalui zstd',
    'For data you should not hold in one buffer: ZSTD_compressStream2 and ZSTD_decompressStream work file to file in 128 KB steps.':
        'Untuk data yang sebaiknya tidak ditampung dalam satu buffer: ZSTD_compressStream2 dan ZSTD_decompressStream bekerja dari file ke file per 128 KB.',
    'The same two loops on `ZSTD_compressStream2` and `ZSTD_decompressStream`. `ZSTD_inBuffer` and `ZSTD_outBuffer` cross with their fields: `src` and `dst` take `allocBuffer` handles, kept while zstd uses them, and zstd moves `pos` as it reads and writes. `fread` and `fwrite` are not in `zstd.h`, so the log stays a JavaScript string: each step copies the next 128 KB slice into the input buffer and reads `pos` bytes back out of the output buffer.':
        'Dua perulangan yang sama pada `ZSTD_compressStream2` dan `ZSTD_decompressStream`. `ZSTD_inBuffer` dan `ZSTD_outBuffer` melintas beserta bidangnya: `src` dan `dst` menerima handel `allocBuffer`, yang disimpan selama zstd memakainya, dan zstd menggeser `pos` seiring membaca dan menulis. `fread` dan `fwrite` tidak ada di `zstd.h`, jadi log tetap berupa string JavaScript: setiap langkah menyalin potongan 128 KB berikutnya ke buffer masukan dan membaca kembali sebanyak `pos` byte dari buffer keluaran.',
    'Choose a level, a checksum and a window': 'Pilih level, checksum, dan window',
    'A context set up with ZSTD_CCtx_setParameter decides what every frame it writes looks like; ZSTD_getFrameHeader reads the choices back.':
        'Konteks yang diatur dengan ZSTD_CCtx_setParameter menentukan bentuk setiap frame yang ditulisnya; ZSTD_getFrameHeader membaca kembali pilihan tersebut.',
    'Setting parameters and compressing work the same way; enum values cross one member at a time (`await ZSTD_cParameter.ZSTD_c_windowLog`). Reading the choices back does not: `ZSTD_getFrameHeader` is behind `ZSTD_STATIC_LINKING_ONLY`, so JavaScript gets the content size but not the window or the checksum flag.':
        'Pengaturan parameter dan kompresi berjalan dengan cara yang sama; nilai enum melintas per anggota (`await ZSTD_cParameter.ZSTD_c_windowLog`). Membaca kembali pilihan tidak demikian: `ZSTD_getFrameHeader` berada di balik `ZSTD_STATIC_LINKING_ONLY`, jadi JavaScript mendapat ukuran konten, tetapi tidak mendapat window maupun flag checksum.',
    'Compress small messages with a dictionary': 'Kompresi pesan kecil dengan kamus',
    'Train once with ZDICT_trainFromBuffer, digest it once with ZSTD_createCDict and ZSTD_createDDict, then compress every message against it.':
        'Latih kamus sekali dengan ZDICT_trainFromBuffer, olah sekali dengan ZSTD_createCDict dan ZSTD_createDDict, lalu kompresi setiap pesan dengan kamus tersebut.',
    '`ZDICT_trainFromBuffer` takes the sample sizes as a `size_t` array, written here as little-endian 32-bit numbers because `size_t` is 4 bytes in wasm32 (8 on a 64-bit phone). Contexts and dictionaries are freed by hand.':
        '`ZDICT_trainFromBuffer` menerima ukuran sampel sebagai larik `size_t`, yang di sini ditulis sebagai angka 32-bit little-endian karena `size_t` berukuran 4 byte di wasm32 (8 byte di ponsel 64-bit). Konteks dan kamus dibebaskan secara manual.',
    'A zstd command-line tool': 'Alat baris perintah zstd',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams files through zstd in 128 KB steps.':
        'WASI tidak memiliki binding JavaScript: programnya adalah main() yang menautkan pustaka ini, dibangun menjadi satu .wasm, lalu dijalankan dengan wasmtime. Program ini mengalirkan file melalui zstd per 128 KB.',
};
