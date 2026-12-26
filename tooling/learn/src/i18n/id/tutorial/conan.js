// The tutorial's "A Conan package" lesson (tooling/learn/src/tutorial.js) in Indonesian, keyed by its English.
export default {
    Libraries: 'Pustaka',
    'A Conan package': 'Paket Conan',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Pelajaran {number} dari tutorial crossbind.',
    'Use a C or C++ library from ConanCenter by naming it in the config.':
        'Gunakan pustaka C atau C++ dari ConanCenter dengan menyebutkannya di konfigurasi.',
    "ConanCenter's C and C++ libraries are a line of config away: `conan:zlib/zlib.h` is zlib's header from its Conan package.":
        'Pustaka (library) C dan C++ dari ConanCenter dapat dipakai cukup dengan satu baris konfigurasi: `conan:zlib/zlib.h` adalah file header zlib dari paket (package) Conan untuk zlib.',
    "`crossbind.config.js` names the package and its version, and crossbind has Conan build it for the platform. `main.js` imports from the header with `conan:` before the package's name, and the functions it names are bound.":
        '`crossbind.config.js` menyebutkan paket itu beserta versinya, dan crossbind meminta Conan membangunnya untuk platform yang dituju. `main.js` mengimpor dari file header dengan `conan:` di depan nama paket, dan fungsi yang disebutkannya tersedia di JavaScript.',
    'That suits a package with a C API. A C++ library that is all templates binds nothing by itself: include it from your own C++, as [A library in your C++](/tutorial/zstd/) does. [ConanCenter](/guide/conan/) covers both.':
        'Cara itu cocok untuk paket dengan C API. Pustaka C++ yang seluruhnya berupa templat (template) tidak menyediakan apa pun di JavaScript dengan sendirinya: sertakan pustaka itu dari kode C++ Anda sendiri, seperti yang dilakukan [Pustaka di C++ Anda](/tutorial/zstd/). [ConanCenter](/guide/conan/) membahas keduanya.',
    'Try it': 'Coba',
    'Ask `compressBound` about 10 bytes and about a million, and see how little the overhead grows.':
        'Tanyakan `compressBound` tentang 10 byte dan tentang satu juta byte, lalu lihat betapa sedikit overhead bertambah.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
