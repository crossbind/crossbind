// Learn's steps that use the device (app/src/device.js) in Indonesian, keyed by its English.
export default {
    'This device': 'Perangkat ini',
    'A dialog': 'Dialog',
    "Your C++ writes the words, and the app shows them in a dialog of the system's.":
        'C++ Anda menulis kata-katanya, dan aplikasi menampilkannya dalam dialog milik sistem.',
    "`greeting` in `native.cpp` picks the words for the hour. `learn.call('dialog.message', { message })` asks the app to show them, and waits until the dialog closes.":
        "`greeting` di `native.cpp` memilih kata-kata sesuai jamnya. `learn.call('dialog.message', { message })` meminta aplikasi menampilkannya, lalu menunggu sampai dialog ditutup.",
    'In your own app the page calls `dialog.message` itself. Here the step asks you first, once a run, and the app shows the message and nothing else you pass.':
        'Di aplikasi Anda sendiri, halamanlah yang memanggil `dialog.message`. Di sini langkah ini bertanya dulu kepada Anda, sekali setiap dijalankan, dan aplikasi hanya menampilkan pesannya, tidak yang lain yang Anda berikan.',
    'Greet yourself, and add the hour to the greeting.': 'Sapa diri Anda sendiri, lalu tambahkan jamnya ke sapaan itu.',
    'The clipboard': 'Clipboard',
    "Your C++ makes a text, and the app puts it on the system's clipboard, where any app can paste it.":
        'C++ Anda membuat teks, dan aplikasi menaruhnya di clipboard sistem, tempat aplikasi mana pun dapat menempelkannya.',
    "`slug` in `native.cpp` turns a title into part of an address. `learn.call('clipboard.writeText', { text })` asks the app to put it on the clipboard: paste it anywhere to see it.":
        "`slug` di `native.cpp` mengubah judul menjadi bagian dari alamat. `learn.call('clipboard.writeText', { text })` meminta aplikasi menaruhnya di clipboard: tempelkan di mana saja untuk melihatnya.",
    "The step writes the clipboard and never reads it, as what is on it may be anyone's. In your own app the clipboard extension does both.":
        'Langkah ini menulis ke clipboard dan tidak pernah membacanya, karena isinya bisa milik siapa saja. Di aplikasi Anda sendiri, ekstensi clipboard melakukan keduanya.',
    'Make the slug of another title, and paste it.': 'Buat slug dari judul lain, lalu tempelkan.',
    'The camera': 'Kamera',
    'A picture from the camera reaches your C++ as bytes, with no copy through text.':
        'Gambar dari kamera sampai ke C++ Anda sebagai byte, tanpa disalin lewat teks.',
    '`learn.camera()` takes one picture and gives its `width`, its `height` and its `data`, four bytes a pixel. `writeBuffer` copies the bytes into the module, as in Pointers and buffers, and `countBright` in `native.cpp` walks them.':
        '`learn.camera()` mengambil satu gambar dan memberikan `width`, `height`, serta `data`-nya, empat byte per piksel. `writeBuffer` menyalin byte itu ke dalam modul, seperti pada Pointer dan memori, dan `countBright` di `native.cpp` menelusurinya.',
    'In your own app the page reads the camera itself. Here the step asks you first, once a run, and hands your code one picture, 640 by 480 at most.':
        'Di aplikasi Anda sendiri, halaman membaca kamera secara langsung. Di sini langkah ini bertanya dulu kepada Anda, sekali setiap dijalankan, dan memberi kode Anda satu gambar, paling besar 640 x 480.',
    'Count the pixels brighter than 200.': 'Hitung piksel yang lebih terang dari 200.',
    'A form': 'Formulir',
    "The system's own form asks for a year, and your C++ writes it in Roman numerals.":
        'Formulir milik sistem menanyakan sebuah tahun, dan C++ Anda menuliskannya dalam angka Romawi.',
    "`learn.call('sheet.present', { title, input })` asks the app for a form with one field, which `input` names. It gives what was typed, or `null` where the form was cancelled.":
        "`learn.call('sheet.present', { title, input })` meminta aplikasi menampilkan formulir dengan satu kolom, yang dinamai oleh `input`. Hasilnya adalah teks yang diketik, atau `null` jika formulir dibatalkan.",
    '`roman` in `native.cpp` takes the year as a number. One it cannot write throws, and the exception reaches `main.js` as an error.':
        '`roman` di `native.cpp` menerima tahun sebagai angka. Angka yang tidak dapat ditulisnya melempar pengecualian, yang sampai ke `main.js` sebagai kesalahan.',
    'In your own app the page calls `sheet.present` itself, with the fields, switches and buttons it needs, and can check an answer while the form is still open.':
        'Di aplikasi Anda sendiri, halamanlah yang memanggil `sheet.present`, dengan kolom, sakelar, dan tombol yang diperlukannya, dan dapat memeriksa jawaban selagi formulir masih terbuka.',
    'Ask for the year 4000, and catch the error.': 'Minta tahun 4000, lalu tangkap kesalahannya.',
    'A menu': 'Menu',
    "Your C++ gives the choices, the system's menu shows them, and your C++ answers the one that was picked.":
        'C++ Anda memberikan pilihannya, menu sistem menampilkannya, dan C++ Anda menjawab yang dipilih.',
    "`planets` returns a `std::vector`, which `toArray` makes an array of. `learn.call('actions.show', { title, items })` asks the app to show it, and gives the item that was picked, or `null`.":
        "`planets` mengembalikan `std::vector`, yang diubah menjadi array oleh `toArray`. `learn.call('actions.show', { title, items })` meminta aplikasi menampilkannya, lalu memberikan item yang dipilih, atau `null`.",
    'In your own app the page calls `actions.show` itself, with an id and a title for each choice.':
        'Di aplikasi Anda sendiri, halamanlah yang memanggil `actions.show`, dengan id dan judul untuk setiap pilihan.',
    'Add the moon, whose gravity is 0.166 of the Earth’s.':
        'Tambahkan bulan, yang gravitasinya 0,166 kali gravitasi Bumi.',
    'A rhythm you feel': 'Ritme yang terasa',
    'Your C++ turns a word into Morse code, and a phone taps it into your hand.':
        'C++ Anda mengubah kata menjadi kode Morse, dan ponsel mengetukkannya ke tangan Anda.',
    "`morse` in `native.cpp` looks each letter up in a table. `learn.call('haptics.impact', { pattern })` plays a light tap for a dot and a heavy one for a dash, and waits until the last.":
        "`morse` di `native.cpp` mencari setiap huruf dalam tabel. `learn.call('haptics.impact', { pattern })` memainkan ketukan ringan untuk titik dan ketukan kuat untuk garis, lalu menunggu sampai yang terakhir.",
    "In your own app the page calls `haptics.impact('light')` itself, as a list snaps or a level is reached. A phone feels it, and a desktop has none.":
        "Di aplikasi Anda sendiri, halamanlah yang memanggil `haptics.impact('light')`, misalnya saat daftar berhenti pas di tempatnya atau sebuah level tercapai. Getarannya terasa di ponsel, dan tidak ada di desktop.",
    'Play your own name.': 'Mainkan nama Anda sendiri.',
};
