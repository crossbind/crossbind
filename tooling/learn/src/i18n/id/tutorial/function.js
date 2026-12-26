// The tutorial's "A function" lesson (tooling/learn/src/tutorial.js) in Indonesian, keyed by its English.
export default {
    Start: 'Memulai',
    'A function': 'Fungsi',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Pelajaran {number} dari tutorial crossbind.',
    'Declare a function in a C++ header and call it from JavaScript.':
        'Deklarasikan fungsi di file header C++ dan panggil dari JavaScript.',
    'crossbind reads your C++ header and binds what it declares: no glue code and no binding file.':
        'crossbind membaca file header C++ Anda dan menyediakan apa yang dideklarasikannya di JavaScript: tanpa kode perekat (glue code) dan tanpa file binding.',
    '`native.h` declares two functions and `native.cpp` defines them. `main.js` imports them from the header like any module, and `await initNative()` loads the native code once.':
        '`native.h` mendeklarasikan dua fungsi dan `native.cpp` mendefinisikannya. `main.js` mengimpor keduanya dari file header seperti modul lain, dan `await initNative()` memuat kode native satu kali.',
    "Each call has an `await`: a browser app runs the module in a Web Worker by default, where every call returns a promise. On the playground's page thread the `await` changes nothing, so the same code runs in both.":
        'Setiap panggilan memakai `await`: aplikasi browser menjalankan modul di Web Worker secara default, dan di sana setiap panggilan mengembalikan promise. Di thread halaman playground, `await` tidak mengubah apa pun, sehingga kode yang sama berjalan di keduanya.',
    'Try it': 'Coba',
    'Greet someone else and add two other numbers. A change below the imports of `main.js` runs at once; a change to the C++ or the imports compiles first.':
        'Sapa orang lain dan jumlahkan dua angka lain. Perubahan di bawah impor `main.js` langsung berjalan; perubahan pada C++ atau impor dikompilasi terlebih dahulu.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
