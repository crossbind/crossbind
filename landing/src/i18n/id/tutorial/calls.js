// The tutorial's "The cost of a call" lesson (tooling/learn/src/tutorial.js) in Indonesian, keyed by its English.
export default {
    Runtime: 'Runtime',
    'The cost of a call': 'Biaya satu panggilan',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Pelajaran {number} dari tutorial crossbind.',
    'What a call into native code costs, measured, and why one call beats many.':
        'Berapa biaya panggilan ke kode native menurut pengukuran, dan mengapa satu panggilan lebih baik daripada banyak panggilan.',
    'A call into native code costs more than a call inside it. Cross once with the whole job, not once for every item.':
        'Panggilan ke kode native lebih mahal daripada panggilan di dalamnya. Lintasi batas sekali saja dengan seluruh pekerjaan, bukan sekali untuk setiap item.',
    'Both halves of `main.js` add the numbers from 1 to 50,000. The first calls `add` for each number; the second hands the loop to C++ with one call to `sumTo`. The work is the same, and the gap between the two timings is the cost of 50,000 crossings.':
        'Kedua bagian `main.js` menjumlahkan angka dari 1 sampai 50.000. Bagian pertama memanggil `add` untuk setiap angka; bagian kedua menyerahkan perulangan ke C++ dengan satu panggilan ke `sumTo`. Pekerjaannya sama, dan selisih kedua catatan waktu itu adalah biaya dari 50.000 kali melintas.',
    'In a Web Worker each crossing is also a message to another thread, so the gap grows many times over. And native code is not faster by nature: for a small job the crossing can cost more than it saves, so measure, as this sample does.':
        'Di Web Worker, setiap perlintasan juga berupa pesan ke thread lain, sehingga selisihnya membesar berkali-kali lipat. Selain itu, kode native tidak dengan sendirinya lebih cepat: untuk pekerjaan kecil, biaya melintas dapat lebih besar daripada yang dihemat, jadi lakukan pengukuran, seperti yang dilakukan sampel ini.',
    'Try it': 'Coba',
    'Halve and double `count`, and watch how each timing follows.':
        'Bagi dua dan gandakan `count`, lalu perhatikan bagaimana setiap catatan waktu mengikutinya.',
    'Your project': 'Proyek Anda',
    '`{create}` starts a project of your own. From there:': '`{create}` memulai proyek Anda sendiri. Dari sana:',
    '[Quick start](/guide/quick-start/): crossbind in a new or an existing project.':
        '[Mulai cepat](/guide/quick-start/): crossbind di proyek baru atau yang sudah ada.',
    '[C++ bindings](/guide/cpp/): every type, pointers and buffers, constants and memory.':
        '[C++](/guide/cpp/): setiap tipe, pointer dan buffer, serta konstanta dan memori.',
    '[Rust](/guide/rust/) and [crates.io](/guide/crates-io/): Rust files and crates.':
        '[Rust](/guide/rust/) dan [crates.io](/guide/crates-io/): file Rust dan crate.',
    '[Libraries](/extensions/#libraries): ready-made C and C++ libraries, from SQLite to GDAL.':
        '[Pustaka](/extensions/#libraries): pustaka (library) C dan C++ siap pakai, dari SQLite hingga GDAL.',
    '[Apps](/guide/apps/): the same page and native code as a desktop and phone app.':
        '[Aplikasi](/guide/apps/): halaman dan kode native yang sama sebagai aplikasi desktop dan ponsel.',
    '[Runtime API](/reference/js/init-native/), [Configuration](/reference/config/crossbind-config/) and [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` and the command line.':
        '[Runtime API](/reference/js/init-native/), [Konfigurasi](/reference/config/crossbind-config/), dan [CLI](/reference/cli/): `initNative()`, `crossbind.config.js`, dan baris perintah.',
    '[Playground](/playground/): every sample, free to change, with more packages.':
        '[Playground](/playground/): setiap sampel, bebas diubah, dengan lebih banyak paket (package).',
    'Tutorial: {title}': 'Tutorial: {title}',
};
