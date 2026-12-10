// The guide's "Custom bindings" page (src/guide/pages/custom-bindings.js) in Indonesian, keyed by its English.
export default {
    'Custom bindings': 'Binding kustom',
    'Write a SWIG interface by hand where the generated one is not enough: type mappings, a template registered by hand, a method a class lacks.':
        'Tulis antarmuka SWIG secara manual jika antarmuka yang dihasilkan tidak cukup: pemetaan tipe, templat yang didaftarkan secara manual, metode yang tidak dimiliki kelas.',
    'crossbind generates a SWIG `.i` interface for every header it binds. Write one by hand only when the generated one is not enough; for anything else a [C++ wrapper](/guide/cpp/#wrapper) is easier to reason about, and does not drift when SWIG changes.':
        'crossbind menghasilkan antarmuka SWIG `.i` untuk setiap file header yang disediakannya di JavaScript. Tulis antarmuka secara manual hanya jika antarmuka yang dihasilkan tidak cukup; untuk hal lain, [pembungkus C++](/guide/cpp/#wrapper) lebih mudah dipahami, dan tidak bergeser ketika SWIG berubah.',
    'When to write one': 'Kapan menulisnya',
    'Write your own `.i` for one of these:': 'Tulis `.i` Anda sendiri untuk salah satu hal berikut:',
    '**Type mappings** with `%typemap`, as turning an unusual upstream type into one JavaScript takes.':
        '**Pemetaan tipe** dengan `%typemap`, seperti mengubah tipe upstream yang tidak lazim menjadi tipe yang diterima JavaScript.',
    '**Some names only:** a header has 100 and you want 10, while a generated `.i` binds them all.':
        '**Hanya sebagian nama:** file header memiliki 100 nama dan Anda menginginkan 10, sementara `.i` yang dihasilkan menyediakan semuanya di JavaScript.',
    '**Renaming** with `%rename`, for a C++ name that is a reserved word in JavaScript, or a more idiomatic one.':
        '**Mengganti nama** dengan `%rename`, untuk nama C++ yang merupakan kata cadangan di JavaScript, atau untuk nama yang lebih idiomatis.',
    "**Leaving members out** with `%ignore`: a declaration the library never defines, or a member you do not want bound, in a header you cannot change. For whole names, cpp's `ignoredDeclarations` does the same without a `.i` file ([cpp()](/reference/extension-options/cpp/)).":
        '**Mengecualikan anggota** dengan `%ignore`: deklarasi yang tidak pernah didefinisikan pustaka, atau anggota yang tidak ingin Anda sediakan di JavaScript, dalam file header yang tidak dapat Anda ubah. Untuk nama utuh, `ignoredDeclarations` milik cpp melakukan hal yang sama tanpa file `.i` ([cpp()](/reference/extension-options/cpp/)).',
    '**Directors**, for polymorphism across the two languages (rare).':
        '**Director**, untuk polimorfisme lintas kedua bahasa (jarang).',
    '**A type the generator leaves out**, as a template instance or a container outside the [type table](/guide/cpp/#types), registered by hand ([below](#register)).':
        '**Tipe yang tidak disertakan generator**, seperti instans templat atau kontainer di luar [tabel tipe](/guide/cpp/#types), yang didaftarkan secara manual ([di bawah](#register)).',
    "**A method or a constructor the class lacks**, with `%extend`, written in the `.i` and called from JavaScript as the class's own ([below](#extend)).":
        '**Metode atau konstruktor yang tidak dimiliki kelas**, dengan `%extend`, ditulis di `.i` dan dipanggil dari JavaScript seperti milik kelas itu sendiri ([di bawah](#extend)).',
    'Where crossbind finds it': 'Tempat crossbind menemukannya',
    'crossbind uses a hand-written `.i` instead of generating one when it finds it in one of two places, in this order.':
        'crossbind memakai `.i` yang ditulis secara manual alih-alih menghasilkannya jika menemukannya di salah satu dari dua tempat, dengan urutan berikut.',
    'Beside the header': 'Di samping file header',
    'When `src/native/foo.h` has `src/native/foo.i` beside it, crossbind uses that file:':
        'Jika ada `src/native/foo.i` di samping `src/native/foo.h`, crossbind memakai file tersebut:',
    'In another folder': 'Di folder lain',
    'Point cpp at the folder that holds the `.i` files, in `crossbind.config.js`:':
        'Arahkan cpp ke folder yang berisi file `.i`, di `crossbind.config.js`:',
    "cpp reads `paths.module`, which defaults to `paths.native`, for `.i` files, and `ext.module` names the endings it takes, `['i']` by default.":
        "cpp membaca `paths.module`, yang secara default bernilai `paths.native`, untuk file `.i`, dan `ext.module` menyebutkan ekstensi file yang diterimanya, `['i']` secara default.",
    'A minimal interface': 'Antarmuka minimal',
    'Name the module after the file in upper case, as generated files do, and save the file beside the header it includes.':
        'Beri nama modul sesuai nama file dalam huruf besar, seperti pada file yang dihasilkan, dan simpan file di samping file header yang disertakannya.',
    'Register a type by hand': 'Mendaftarkan tipe secara manual',
    'A `.i` file can carry embind registrations of its own, for a type the generator leaves out: a template instantiation, or a container outside the type table. This one stands beside `box.h`, whose `Box<T>` is a template, as `src/native/boxes.i`:':
        'File `.i` dapat membawa registrasi embind sendiri, untuk tipe yang tidak disertakan generator: instansiasi templat, atau kontainer di luar tabel tipe. File berikut, `src/native/boxes.i`, berada di samping `box.h`, tempat `Box<T>` merupakan templat:',
    'Import it from JavaScript, beside the header:': 'Impor file tersebut dari JavaScript, di samping file header:',
    "The module then has the classes `BoxInt` and `MapStringDouble`, and a function of `box.h` that takes or returns a `Box<int>` can be called. A template instance also binds through SWIG's own `%template`, in the `.i` beside its header after the `%include`: `%template(BoxInt) Box<int>;` binds the class `BoxInt`, and `%template(largerInt) larger<int>;` the function `largerInt`.":
        'Modul tersebut kemudian memiliki kelas `BoxInt` dan `MapStringDouble`, dan fungsi `box.h` yang menerima atau mengembalikan `Box<int>` dapat dipanggil. Instans templat juga dapat disediakan di JavaScript melalui `%template` milik SWIG sendiri, di `.i` di samping file header terkait setelah `%include`: `%template(BoxInt) Box<int>;` menyediakan kelas `BoxInt`, dan `%template(largerInt) larger<int>;` menyediakan fungsi `largerInt`.',
    'Add a method to a class': 'Menambahkan metode ke kelas',
    "`%extend` gives a class methods its header does not have. A method's body is C++ and reaches the object as `$self`. This one stands beside `reading.h` as `src/native/reading.i`. `Reading::as<T>()` is a member template, which the generator leaves out, and the added methods call it with a type:":
        '`%extend` memberi kelas metode yang tidak ada di file header kelas tersebut. Isi metode ditulis dalam C++ dan menjangkau objek sebagai `$self`. File berikut berada di samping `reading.h` sebagai `src/native/reading.i`. `Reading::as<T>()` adalah templat anggota, yang tidak disertakan generator, dan metode yang ditambahkan memanggilnya dengan sebuah tipe:',
    'An added method takes strings, numbers and objects as a method of the class does, may be `static`, and may overload a method the class has itself under another argument count.':
        'Metode yang ditambahkan menerima string, angka, dan objek seperti metode kelas itu sendiri, dapat bersifat `static`, dan dapat menjadi overload bagi metode milik kelas itu dengan jumlah argumen yang berbeda.',
    'A constructor is added the same way, as a function that returns the new object: with `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` in the block, `new m.Reading(21, 6).value()` is `21.6`. Its argument count must be one that no constructor of the class has. When the class has a constructor of the same argument count, the build leaves the added one out with a line; give the class a static method that returns the object instead, as `fromFahrenheit` does.':
        'Konstruktor ditambahkan dengan cara yang sama, sebagai fungsi yang mengembalikan objek baru: dengan `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` di dalam blok, `new m.Reading(21, 6).value()` bernilai `21.6`. Jumlah argumennya harus berbeda dari semua konstruktor kelas tersebut. Jika kelas memiliki konstruktor dengan jumlah argumen yang sama, build mengecualikan konstruktor yang ditambahkan dengan sebuah baris log; sebagai gantinya, beri kelas metode statis yang mengembalikan objek, seperti `fromFahrenheit`.',
    'When a .i file is not enough': 'Jika file .i tidak cukup',
    'Wrap the code in C++: a plain class over it, with types that bind, binds as any other ([Wrapping what does not fit](/guide/cpp/#wrapper)). How the generator writes an interface, and what it cannot do: [SWIG directives](/reference/bindings/swig/).':
        'Bungkus kode tersebut dalam C++: kelas biasa di atasnya, dengan tipe yang dapat disediakan di JavaScript, tersedia seperti kelas lainnya ([Membungkus yang tidak cocok](/guide/cpp/#wrapper)). Cara generator menulis antarmuka, dan hal yang tidak dapat dilakukannya: [Direktif SWIG](/reference/bindings/swig/).',
};
