// The tutorial's "Vectors and maps" lesson (tooling/learn/src/tutorial.js) in Indonesian, keyed by its English.
export default {
    'C++': 'C++',
    'Vectors and maps': 'Vector dan map',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Pelajaran {number} dari tutorial crossbind.',
    'Pass arrays to C++ vectors and read the vectors and maps C++ returns.':
        'Berikan larik ke vector C++ dan baca vector serta map yang dikembalikan C++.',
    'A `std::vector` parameter takes a plain array. A vector or a map that C++ returns arrives as an object with methods of its own.':
        'Parameter `std::vector` menerima larik (array) biasa. Vector atau map yang dikembalikan C++ sampai sebagai objek dengan metodenya sendiri.',
    '`mean` takes a `std::vector<double>` and `main.js` hands it an array. `split` returns a `std::vector<std::string>`, which `m.toArray` turns into an array; `m` is the module `initNative()` resolves to.':
        '`mean` menerima `std::vector<double>`, dan `main.js` memberinya larik. `split` mengembalikan `std::vector<std::string>`, yang diubah `m.toArray` menjadi larik; `m` adalah modul yang dihasilkan `initNative()`.',
    '`countWords` returns a `std::map<std::string, int>`, read with `get(key)` and `size()`. In a Web Worker a returned vector is a plain array already; `toArray` takes both, so the same line works there.':
        '`countWords` mengembalikan `std::map<std::string, int>`, yang dibaca dengan `get(key)` dan `size()`. Di Web Worker, vector yang dikembalikan sudah berupa larik biasa; `toArray` menerima keduanya, sehingga baris yang sama juga berjalan di sana.',
    'Try it': 'Coba',
    'Split a sentence on its spaces, and look up a word that is not in `counts`.':
        'Pisahkan kalimat berdasarkan spasinya, dan cari kata yang tidak ada di `counts`.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
