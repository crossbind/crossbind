// The tutorial's "Object lifetime" lesson (tooling/learn/src/tutorial.js) in Indonesian, keyed by its English.
export default {
    'C++': 'C++',
    'Object lifetime': 'Masa hidup objek',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Pelajaran {number} dari tutorial crossbind.',
    'When a C++ object made from JavaScript is freed, and how to free it at once.':
        'Kapan objek C++ yang dibuat dari JavaScript dibebaskan, dan cara langsung membebaskannya.',
    'An object made with `new` lives in C++. The garbage collector frees it once its handle is gone, and `delete()` frees it at once.':
        'Objek yang dibuat dengan `new` hidup di C++. Pengumpul sampah (garbage collector) membebaskannya setelah handel objek itu hilang, dan `delete()` langsung membebaskannya.',
    '`Block` counts itself: the constructor adds one and the destructor takes one away. After `await first.delete()` the count drops at once, and `first` cannot be used again. `second` goes whenever the collector reclaims it.':
        '`Block` mencatat jumlah instansnya sendiri: konstruktor menambah satu dan destruktor mengurangi satu. Setelah `await first.delete()`, jumlahnya langsung turun, dan `first` tidak dapat dipakai lagi. `second` dibebaskan kapan pun pengumpul sampah mengambilnya kembali.',
    'The collector weighs only the small JavaScript handle, not the memory behind it. Call `delete()` on an object that holds a lot of memory or a resource such as a file, and on objects made in a loop.':
        'Pengumpul sampah hanya memperhitungkan handel JavaScript yang kecil, bukan memori di baliknya. Panggil `delete()` pada objek yang memegang banyak memori atau sumber daya seperti file, dan pada objek yang dibuat di dalam perulangan.',
    'Try it': 'Coba',
    'Make ten blocks in a loop and print the count, then delete each block inside the loop and print it again.':
        'Buat sepuluh blok dalam perulangan dan cetak jumlahnya, lalu hapus setiap blok di dalam perulangan itu dan cetak lagi jumlahnya.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
