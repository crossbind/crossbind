// The tutorial's "What does not bind" lesson (tooling/learn/src/tutorial.js) in Indonesian, keyed by its English.
export default {
    'C++': 'C++',
    'What does not bind': 'Batasan binding',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Pelajaran {number} dari tutorial crossbind.',
    'The C++ that crossbind leaves out, such as templates and overloads by type, and how to wrap it.':
        'Bagian C++ yang tidak disertakan crossbind, seperti templat dan overload berdasarkan tipe, serta cara membungkusnya.',
    'crossbind binds a subset of C++. What falls outside is left out without an error, and a small wrapper brings it back.':
        'crossbind menyediakan sebagian dari C++ di JavaScript. Yang berada di luar bagian itu tidak disertakan tanpa menimbulkan kesalahan, dan pembungkus (wrapper) kecil dapat menghadirkannya kembali.',
    "A template has no single type, so `larger` does not bind; `largerInt`, a plain function over it, does. Overloads are told apart by their number of arguments: `describe(7, 'km')` works, but the `std::string` one has the same count as the `int` one and cannot be reached.":
        "Templat (template) tidak memiliki satu tipe tunggal, sehingga `larger` tidak tersedia di JavaScript; `largerInt`, fungsi biasa yang membungkusnya, tersedia. Overload dibedakan berdasarkan jumlah argumennya: `describe(7, 'km')` berfungsi, tetapi overload `std::string` memiliki jumlah argumen yang sama dengan overload `int` dan tidak dapat dijangkau.",
    'Also left out: private members, operators, a second base class, and array or struct fields. A function over a type it does not know, such as `std::pair`, fails when called. [C++ bindings](/guide/bindings/#rules) has the rules.':
        'Yang juga tidak disertakan: anggota private, operator, kelas dasar kedua, serta bidang (field) bertipe larik (array) atau struct. Fungsi yang memakai tipe yang tidak dikenalinya, seperti `std::pair`, gagal saat dipanggil. Halaman panduan [C++](/guide/bindings/#rules) berisi aturannya.',
    'Try it': 'Coba',
    "Call `describe('seven', 'km')` and read the error: which overload answered?":
        "Panggil `describe('seven', 'km')` dan baca kesalahannya: overload mana yang menjawab?",
    'Tutorial: {title}': 'Tutorial: {title}',
};
