// The tutorial's "A class around a C API" lesson (tooling/learn/src/tutorial.js) in Indonesian, keyed by its English.
export default {
    Libraries: 'Pustaka',
    'A class around a C API': 'Kelas yang membungkus C API',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Pelajaran {number} dari tutorial crossbind.',
    'Wrap a C API in a small C++ class so JavaScript gets an object instead of pointers.':
        'Bungkus C API dalam kelas C++ kecil agar JavaScript mendapatkan objek, bukan pointer.',
    'A few lines of C++ turn a C API into a class: the constructor opens, the destructor closes, and a status code becomes an exception.':
        'Beberapa baris C++ mengubah C API menjadi kelas: konstruktor membuka, destruktor menutup, dan kode status menjadi pengecualian (exception).',
    '`database.h` includes `sqlite3.h` and keeps the `sqlite3 *` private, so JavaScript sees no pointer. `await new Database()` opens the database, `run` executes a statement, and `delete()` runs the destructor, which closes it.':
        '`database.h` menyertakan `sqlite3.h` dan menyimpan `sqlite3 *` sebagai anggota private, sehingga JavaScript tidak melihat pointer apa pun. `await new Database()` membuka database, `run` mengeksekusi pernyataan, dan `delete()` menjalankan destruktor, yang menutup database itu.',
    'This is the pattern for whatever the generator does not bind as it is, and for an API you want shaped for JavaScript. [Wrapping what does not fit](/guide/bindings/#wrapper) has more of it.':
        'Inilah pola untuk apa pun yang tidak disediakan generator di JavaScript sebagaimana adanya, dan untuk API yang ingin Anda bentuk sesuai JavaScript. [Membungkus yang tidak cocok](/guide/bindings/#wrapper) membahasnya lebih lanjut.',
    'Try it': 'Coba',
    'Run a statement with a typo in it inside a `try`, and print the error the class throws.':
        'Jalankan pernyataan yang mengandung salah ketik di dalam `try`, lalu cetak kesalahan yang dilempar kelas itu.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
