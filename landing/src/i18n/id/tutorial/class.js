// The tutorial's "A class" lesson (tooling/learn/src/tutorial.js) in Indonesian, keyed by its English.
export default {
    Start: 'Memulai',
    'A class': 'Kelas',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Pelajaran {number} dari tutorial crossbind.',
    'Declare a class in a C++ header and use it as a JavaScript class.':
        'Deklarasikan kelas di file header C++ dan gunakan sebagai kelas JavaScript.',
    'A C++ class arrives as a JavaScript class: `new` runs its constructor and its public methods are methods.':
        'Kelas C++ sampai di JavaScript sebagai kelas JavaScript: `new` menjalankan konstruktornya, dan metode public kelas itu menjadi metode JavaScript.',
    "`native.h` declares `Counter` under a function like the last lesson's. `await new Counter(41)` runs the C++ constructor; `increment` and `value` are its public methods, and `current`, being private, stays inside C++.":
        '`native.h` mendeklarasikan `Counter` di bawah fungsi seperti pada pelajaran sebelumnya. `await new Counter(41)` menjalankan konstruktor C++; `increment` dan `value` adalah metode public kelas itu, sedangkan `current`, karena private, tetap berada di dalam C++.',
    'The object lives in C++ and JavaScript holds a handle to it. The garbage collector frees it once the handle is gone; [Object lifetime](/tutorial/lifetime/) shows how to free it sooner.':
        'Objek itu hidup di C++, dan JavaScript memegang handel ke objek tersebut. Pengumpul sampah (garbage collector) membebaskannya setelah handel itu hilang; [Masa hidup objek](/tutorial/lifetime/) menunjukkan cara membebaskannya lebih cepat.',
    'Try it': 'Coba',
    'Start a second counter at 100, increment it twice and print both values.':
        'Mulai penghitung kedua dari 100, tambah nilainya dua kali, lalu cetak kedua nilai.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
