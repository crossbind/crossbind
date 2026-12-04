// The tutorial's "Pointers and buffers" lesson (tooling/learn/src/tutorial.js) in Indonesian, keyed by its English.
export default {
    'C++': 'C++',
    'Pointers and buffers': 'Pointer dan memori',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Pelajaran {number} dari tutorial crossbind.',
    'Pass raw memory to C++: allocate a buffer, let C++ work on it and read it back.':
        'Berikan memori mentah ke C++: alokasikan buffer, biarkan C++ mengolahnya, lalu baca kembali.',
    'A raw pointer crosses as a handle: JavaScript allocates the memory, and C++ reads and writes it in place.':
        'Pointer mentah melintas sebagai handel: JavaScript mengalokasikan memori, dan C++ membaca serta menulis memori itu langsung di tempatnya.',
    '`allocBuffer(4)` reserves four bytes inside the module and returns a handle to them, and `writeBuffer` copies a `Uint8Array` in. `invert` takes the handle as its `uint8_t *` and changes the bytes where they are; `readBuffer` copies them back out.':
        '`allocBuffer(4)` mencadangkan empat byte di dalam modul dan mengembalikan handel ke byte tersebut, lalu `writeBuffer` menyalin `Uint8Array` ke dalamnya. `invert` menerima handel itu sebagai `uint8_t *` dan mengubah byte langsung di tempatnya; `readBuffer` menyalinnya kembali ke luar.',
    "The helpers are imported from the header, beside your own functions. A handle frees its block once the garbage collector reclaims it; memory a library hands out stays the library's to free.":
        'Fungsi bantu ini diimpor dari file header, di samping fungsi Anda sendiri. Handel membebaskan bloknya setelah pengumpul sampah (garbage collector) mengambil handel itu kembali; memori yang diserahkan pustaka (library) tetap harus dibebaskan oleh pustaka itu.',
    'Try it': 'Coba',
    'Invert the block a second time and read it again, then do the same with a block of 8 bytes.':
        'Balikkan blok itu sekali lagi dan baca lagi, lalu lakukan hal yang sama dengan blok 8 byte.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
