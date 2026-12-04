// The tutorial's "Callbacks" lesson (tooling/learn/src/tutorial.js) in Indonesian, keyed by its English.
export default {
    'C++': 'C++',
    Callbacks: 'Callback',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Pelajaran {number} dari tutorial crossbind.',
    'Pass a JavaScript function to C++ and let C++ call it.':
        'Berikan fungsi JavaScript ke C++ dan biarkan C++ memanggilnya.',
    'C++ can call a JavaScript function you pass it: a function pointer parameter takes one.':
        'C++ dapat memanggil fungsi JavaScript yang Anda berikan kepadanya: parameter pointer fungsi menerima fungsi tersebut.',
    '`countdown` takes a `Visitor`, a pointer to a function, and calls it once for each number; `applyTwice` uses the value its callback returns. A function passed to C++ holds a slot in the module until `releaseCallback` frees it.':
        '`countdown` menerima `Visitor`, yaitu pointer ke fungsi, dan memanggilnya satu kali untuk setiap angka; `applyTwice` memakai nilai yang dikembalikan oleh callback yang diterimanya. Fungsi yang diberikan ke C++ menempati satu slot di modul sampai `releaseCallback` membebaskannya.',
    'A JavaScript function cannot cross into a Web Worker. An app that passes callbacks keeps the module on the page thread, which is what `useWorker: false` asks for; the playground runs there in any case.':
        'Fungsi JavaScript tidak dapat melintas ke Web Worker. Aplikasi yang memberikan callback menempatkan modul di thread halaman, dan itulah yang diminta `useWorker: false`; playground memang selalu berjalan di sana.',
    'Try it': 'Coba',
    'Pass `applyTwice` a function that squares its value, and count down from 5.':
        'Berikan ke `applyTwice` fungsi yang mengkuadratkan nilainya, dan hitung mundur dari 5.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
