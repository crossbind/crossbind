// The tutorial's "Collections and bytes" lesson (tooling/learn/src/tutorial.js) in Indonesian, keyed by its English.
export default {
    Rust: 'Rust',
    'Collections and bytes': 'Koleksi dan byte',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Pelajaran {number} dari tutorial crossbind.',
    'Rust vectors, maps and byte slices as JavaScript arrays, objects and typed arrays.':
        'Vector, map, dan slice byte Rust sebagai larik, objek, dan typed array JavaScript.',
    'Rust collections cross as plain JavaScript values: a `Vec` is an array, a map with string keys is an object, and bytes are a `Uint8Array`.':
        'Koleksi Rust melintas sebagai nilai JavaScript biasa: `Vec` menjadi larik (array), map dengan kunci string menjadi objek, dan byte menjadi `Uint8Array`.',
    '`sorted` takes an array and returns one, and `word_lengths` returns a `BTreeMap`, which arrives as an object keyed by its strings. Each is a deep copy: JavaScript and Rust share no collection.':
        '`sorted` menerima larik dan mengembalikan larik, dan `word_lengths` mengembalikan `BTreeMap`, yang sampai sebagai objek dengan kunci berupa string di dalam map itu. Masing-masing adalah salinan penuh: JavaScript dan Rust tidak berbagi koleksi apa pun.',
    '`invert` reads its `&[u8]` from a `Uint8Array` and returns a `Vec<u8>`, which arrives as a new `Uint8Array`. `&[f64]` and `Vec<f64>` cross the same way, as a `Float64Array`.':
        '`invert` membaca `&[u8]` dari `Uint8Array` dan mengembalikan `Vec<u8>`, yang sampai sebagai `Uint8Array` baru. `&[f64]` dan `Vec<f64>` melintas dengan cara yang sama, sebagai `Float64Array`.',
    'Try it': 'Coba',
    'Sort another list, then invert the inverted bytes to get the first array back.':
        'Urutkan daftar lain, lalu balikkan byte yang sudah dibalikkan itu untuk mendapatkan kembali larik semula.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
