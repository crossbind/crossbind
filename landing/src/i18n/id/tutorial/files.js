// The tutorial's "Files" lesson (tooling/learn/src/tutorial.js) in Indonesian, keyed by its English.
export default {
    Runtime: 'Runtime',
    Files: 'File',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Pelajaran {number} dari tutorial crossbind.',
    "Read and write files from C++ and from JavaScript in the module's file system.":
        'Baca dan tulis file dari C++ dan dari JavaScript di sistem file modul.',
    "C++ reads and writes files with its own library. On the web they live in the module's file system, which JavaScript reaches too.":
        'C++ membaca dan menulis file dengan pustaka (library) miliknya sendiri. Di web, file itu berada di sistem file modul, yang juga dapat dijangkau JavaScript.',
    '`m.FS` is that file system. `main.js` writes a file under `/memfs`, the folder kept in memory, and C++ then opens the same path with `std::ifstream` and `std::ofstream`, as it would on a disk.':
        '`m.FS` adalah sistem file tersebut. `main.js` menulis file di bawah `/memfs`, folder yang disimpan di memori, lalu C++ membuka jalur yang sama dengan `std::ifstream` dan `std::ofstream`, seperti di disk.',
    'A file under `/memfs` lasts as long as the page. A browser app that needs it after a reload writes under `/opfs`, which needs the Web Worker. On Node.js the same C++ opens real paths. [Files](/guide/filesystem/) has the details.':
        'File di bawah `/memfs` bertahan selama halaman terbuka. Aplikasi browser yang masih memerlukan file itu setelah halaman dimuat ulang menulis di bawah `/opfs`, yang memerlukan Web Worker. Di Node.js, kode C++ yang sama membuka jalur sungguhan. Halaman [File](/guide/filesystem/) berisi detailnya.',
    'Try it': 'Coba',
    'Append two more lines from JavaScript and count again.':
        'Tambahkan dua baris lagi dari JavaScript dan hitung ulang.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
