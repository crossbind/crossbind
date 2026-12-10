// The tutorial's "Worker and page thread" lesson (tooling/learn/src/tutorial.js) in Indonesian, keyed by its English.
export default {
    Runtime: 'Runtime',
    'Worker and page thread': 'Worker dan thread halaman',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Pelajaran {number} dari tutorial crossbind.',
    'Where the native module runs in a browser, and what that changes for a call.':
        'Tempat modul native berjalan di browser, dan apa pengaruhnya pada panggilan.',
    'A browser app runs the module in a Web Worker unless it asks otherwise. That decides what a call returns and whether the page waits.':
        'Aplikasi browser menjalankan modul di Web Worker kecuali aplikasi itu meminta yang lain. Hal itu menentukan apa yang dikembalikan panggilan dan apakah halaman harus menunggu.',
    "The playground runs the module on the page's own thread. While `slowSum` runs, nothing else on the page does: the timer in `main.js` never ticks. In a worker the same call returns a promise at once and the page stays free.":
        'Playground menjalankan modul di thread milik halaman itu sendiri. Selama `slowSum` berjalan, tidak ada hal lain di halaman yang berjalan: timer di `main.js` tidak pernah berdetak. Di worker, panggilan yang sama langsung mengembalikan promise dan halaman tetap bebas.',
    'That is why every call in this tutorial has an `await`. `initNative({ useWorker: false })` keeps the module on the page thread, where calls return values and callbacks can be passed; see [Worker mode](/reference/js/init-native/#worker).':
        'Itulah sebabnya setiap panggilan dalam tutorial ini memakai `await`. `initNative({ useWorker: false })` menempatkan modul di thread halaman, tempat panggilan mengembalikan nilai dan callback dapat diberikan; lihat [Mode worker](/reference/js/init-native/#worker).',
    'Try it': 'Coba',
    'Take the `await` off `slowSum` and print `sum`. Here it is still a number; in a worker it would be a promise.':
        'Hapus `await` dari `slowSum` dan cetak `sum`. Di sini nilainya tetap angka; di worker, nilainya akan berupa promise.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
