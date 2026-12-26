// The tutorial's "A C API from JavaScript" lesson (tooling/learn/src/tutorial.js) in Indonesian, keyed by its English.
export default {
    Libraries: 'Pustaka',
    'A C API from JavaScript': 'C API dari JavaScript',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Pelajaran {number} dari tutorial crossbind.',
    "Call a C library's own functions from JavaScript: handles, out-parameters and constants.":
        'Panggil langsung fungsi pustaka C dari JavaScript: handel, parameter keluaran, dan konstanta.',
    "A C library's own functions are callable as they are. Its handles, its out-parameters and its constants cross too.":
        'Fungsi pustaka (library) C dapat dipanggil apa adanya. Handel, parameter keluaran, dan konstanta milik pustaka itu juga melintas.',
    '`sqlite3_open` returns the database through a `sqlite3 **`. `allocPointer(1)` makes room for that pointer and `readPointerAt` reads it back as a handle, which later calls take as their `sqlite3 *`. `SQLITE_OK` is a `#define`, bound because `main.js` imports it.':
        '`sqlite3_open` mengembalikan database melalui `sqlite3 **`. `allocPointer(1)` menyediakan ruang untuk pointer itu dan `readPointerAt` membacanya kembali sebagai handel, yang diterima panggilan berikutnya sebagai `sqlite3 *`. `SQLITE_OK` adalah `#define`, yang tersedia di JavaScript karena `main.js` mengimpornya.',
    '`null` stands for a C `NULL`, here for the callback and the two pointers `sqlite3_exec` can do without. Nothing closes the database for you: a C API is tidied up by hand, as `sqlite3_close` does here.':
        '`null` mewakili `NULL` di C, di sini untuk callback dan dua pointer yang tidak diperlukan `sqlite3_exec`. Tidak ada yang menutup database untuk Anda: C API dibersihkan secara manual, seperti yang dilakukan `sqlite3_close` di sini.',
    'Try it': 'Coba',
    'Insert three more rows with another `sqlite3_exec` and print `sqlite3_changes` again.':
        'Sisipkan tiga baris tambahan dengan `sqlite3_exec` lain, lalu cetak `sqlite3_changes` lagi.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
