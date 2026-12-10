// The guide's "C++" page (src/guide/pages/cpp.js) in Indonesian, keyed by its English.
export default {
    'C++': 'C++',
    'The subset of C++ that binds automatically, the type table, and how to wrap the rest.':
        'Bagian C++ yang otomatis tersedia di JavaScript, tabel tipe, dan cara membungkus sisanya.',
    'There are no binding macros to write: the generator reads your header and writes the bridge. It handles a subset of C++. Inside it everything binds; outside it, wrap the API in something that does.':
        'Tidak ada makro binding yang perlu ditulis: generator membaca file header Anda dan menulis bridge. Generator ini menangani sebagian dari C++. Di dalam bagian itu, semuanya tersedia di JavaScript; di luarnya, bungkus API dengan sesuatu yang tersedia di JavaScript.',
    'The rules': 'Aturan',
    'The public surface belongs in the header': 'Antarmuka publik harus ada di file header',
    'The binder reads only headers: a class defined only in the `.cpp`, an anonymous namespace around the API or a file-scope `static` function is invisible to it. Public members bind; private ones do not.':
        'Generator binding hanya membaca file header: kelas yang hanya didefinisikan di `.cpp`, namespace anonim yang membungkus API, atau fungsi `static` berlingkup file tidak terlihat olehnya. Anggota public tersedia di JavaScript; anggota private tidak.',
    'A class binds with its first base': 'Kelas tersedia di JavaScript dengan kelas dasar pertamanya',
    'Single-base inheritance works, `virtual` methods included. A class with several bases still binds, but with its first base only: the members of the others are missing in JavaScript, and the object is not accepted where another base is expected. For such a member, give the class a method of its own that calls it, or use composition.':
        'Pewarisan dari satu kelas dasar berfungsi, termasuk metode `virtual`. Kelas dengan beberapa kelas dasar tetap tersedia di JavaScript, tetapi hanya dengan kelas dasar pertamanya: anggota dari kelas dasar lainnya tidak ada di JavaScript, dan objeknya tidak diterima di tempat yang mengharapkan kelas dasar lain. Untuk anggota seperti itu, beri kelas tersebut metode sendiri yang memanggilnya, atau gunakan komposisi.',
    'Templates bind through a plain class or function':
        'Templat tersedia di JavaScript melalui kelas atau fungsi biasa',
    'A template does not bind, and an explicit instantiation or an alias does not change that. Put a plain class or function over the instantiation you want in JavaScript:':
        'Templat (template) tidak tersedia di JavaScript, dan instansiasi eksplisit atau alias tidak mengubah hal itu. Bungkus instansiasi yang Anda inginkan di JavaScript dengan kelas atau fungsi biasa:',
    'To bind `Buffer<int>` itself under a name, register it by hand: [the escape hatch](#escape).':
        'Untuk menyediakan `Buffer<int>` itu sendiri di JavaScript dengan sebuah nama, daftarkan secara manual: [jalan keluar](#escape).',
    'Overloads differ by argument count': 'Overload dibedakan berdasarkan jumlah argumen',
    'A call reaches the overload that takes as many arguments as it passes. Of two overloads with the same count the first one declared binds, and the build prints `embind cannot bind another overload of …, ignored.` for the other: give it another name.':
        'Panggilan sampai ke overload yang menerima argumen sebanyak yang diberikan panggilan tersebut. Dari dua overload dengan jumlah argumen yang sama, yang dideklarasikan lebih dulu yang tersedia di JavaScript, dan build mencetak `embind cannot bind another overload of …, ignored.` untuk yang lain: beri overload itu nama lain.',
    'Fields are properties': 'Bidang menjadi properti',
    'Public fields of numbers, `bool` and `std::string`, in a class or a C struct, read and write as properties. Fields of vector, `shared_ptr` or class type need accessor methods, and arrays are not bound.':
        'Bidang (field) public bertipe angka, `bool`, dan `std::string`, di kelas maupun struct C, dibaca dan ditulis sebagai properti. Bidang bertipe vector, `shared_ptr`, atau kelas memerlukan metode pengakses, dan larik (array) tidak tersedia di JavaScript.',
    'Three static names are taken': 'Tiga nama statis sudah terpakai',
    'A JavaScript class is a function, which already has `length`, `name` and `prototype`. A static method with one of those names is skipped, and the build says so: `Static method length cannot become a property of a JavaScript class, skipped.` Give it another name in a wrapper.':
        'Kelas JavaScript adalah fungsi, yang sudah memiliki `length`, `name`, dan `prototype`. Metode statis dengan salah satu nama tersebut dilewati, dan build memberitahukannya: `Static method length cannot become a property of a JavaScript class, skipped.` Beri nama lain di dalam pembungkus.',
    'unique_ptr parameters': 'Parameter unique_ptr',
    'A function may return a `std::unique_ptr`: JavaScript gets the object and owns it. A function, method or constructor that takes one is left out, and the build prints a line for it: the call would destroy the object the JavaScript handle still holds. Take a reference, or a `std::shared_ptr` when C++ keeps the object.':
        'Fungsi boleh mengembalikan `std::unique_ptr`: JavaScript menerima objeknya dan menjadi pemiliknya. Fungsi, metode, atau konstruktor yang menerimanya sebagai parameter tidak disertakan, dan build mencetak satu baris untuknya: panggilan itu akan menghancurkan objek yang masih dipegang handel JavaScript. Gunakan parameter referensi, atau `std::shared_ptr` jika C++ menyimpan objek tersebut.',
    'Primitive types': 'Tipe primitif',
    JavaScript: 'JavaScript',
    '`true` / `false`': '`true` / `false`',
    '`char`, `short`, `int` and unsigned forms': '`char`, `short`, `int`, dan bentuk unsigned',
    'a `char` parameter also takes a one-character string': 'parameter `char` juga menerima string satu karakter',
    'takes a `BigInt` or a safe-integer `Number`': 'menerima `BigInt` atau `Number` berupa bilangan bulat aman',
    '`Number` on wasm32, `BigInt` on React Native': '`Number` di wasm32, `BigInt` di React Native',
    'see [pointers](#pointers)': 'lihat [pointer](#pointers)',
    'the value, or `null` when empty; a parameter also takes `undefined`':
        'nilainya, atau `null` jika kosong; parameter juga menerima `undefined`',
    "C++17; may be left out as a function's last argument. `T` is a type a [vector](#containers) holds":
        'C++17; boleh dihilangkan jika menjadi argumen terakhir fungsi. `T` adalah tipe yang dapat ditampung [vector](#containers)',
    anything: 'apa saja',
    'the untyped escape hatch': 'jalan keluar tanpa tipe',
    'An argument of the wrong type throws a `TypeError` instead of crossing as 0. An enum parameter takes a member of the enum or its number.':
        'Argumen dengan tipe yang salah melempar `TypeError`, bukan melintas sebagai 0. Parameter enum menerima anggota enum tersebut atau angkanya.',
    'Vectors, maps and enums': 'Vector, map, dan enum',
    'Vectors bind under generated names: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` and `VectorString`. A vector of objects is a `std::vector<std::shared_ptr<MyClass>>`, which becomes `VectorMyClass`; a vector of a class by value does not bind.':
        'Vector tersedia di JavaScript dengan nama yang dihasilkan: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble`, dan `VectorString`. Vector berisi objek adalah `std::vector<std::shared_ptr<MyClass>>`, yang menjadi `VectorMyClass`; vector berisi nilai kelas tidak tersedia di JavaScript.',
    'To work with plain arrays, convert with two module helpers:':
        'Untuk bekerja dengan larik biasa, lakukan konversi dengan dua fungsi bantu modul:',
    'Maps bind the same way (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enums, `enum` and `enum class` alike, arrive as objects keyed by their member names.':
        'Map tersedia di JavaScript dengan cara yang sama (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enum, baik `enum` maupun `enum class`, sampai sebagai objek dengan kunci berupa nama anggotanya.',
    'A function over another type (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, a vector of `bool` or of vectors) still binds, and throws when called: `Cannot call … due to unbound types`. Return a struct or one of the containers above, or register the type [by hand](#escape).':
        'Fungsi yang memakai tipe lain (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, vector berisi `bool` atau berisi vector) tetap tersedia di JavaScript, tetapi melempar kesalahan saat dipanggil: `Cannot call … due to unbound types`. Kembalikan struct atau salah satu kontainer di atas, atau daftarkan tipenya [secara manual](#escape).',
    'Worker mode returns arrays': 'Mode worker mengembalikan larik',
    'In worker mode a returned `std::vector` arrives as a plain array instead of a vector. `m.toArray()` takes both, so code that uses it works either way.':
        'Dalam mode worker, `std::vector` yang dikembalikan sampai sebagai larik biasa, bukan vector. `m.toArray()` menerima keduanya, sehingga kode yang memakainya tetap berjalan di kedua mode.',
    Pointers: 'Pointer',
    'Raw pointers bind. What cannot become an object crosses as a handle: an opaque `NativePointer` that holds the address and owns what crossbind allocated for it.':
        'Pointer mentah tersedia di JavaScript. Apa pun yang tidak dapat menjadi objek melintas sebagai handel: `NativePointer` tertutup yang menyimpan alamat dan memiliki apa yang dialokasikan crossbind untuknya.',
    '`const char *` parameter': 'parameter `const char *`',
    'a string, a handle or `null`': 'string, handel, atau `null`',
    '`const char *` return': 'nilai kembalian `const char *`',
    'a string or `null`': 'string atau `null`',
    '`char *`, `void *`, `T **`, pointers to numbers': '`char *`, `void *`, `T **`, pointer ke angka',
    'a handle': 'handel',
    '`T *` to a class or struct the header binds': '`T *` ke kelas atau struct yang tersedia dari file header',
    'an instance': 'instans',
    '`T *` to a type the header only declares (`sqlite3`, `PJ`)':
        '`T *` ke tipe yang hanya dideklarasikan file header (`sqlite3`, `PJ`)',
    '`int &`, `double &`, `std::string &` out-parameters': 'parameter keluaran `int &`, `double &`, `std::string &`',
    'a handle from `allocPointer` or `allocString`, read back afterwards':
        'handel dari `allocPointer` atau `allocString`, yang dibaca kembali setelahnya',
    'function pointer': 'pointer fungsi',
    'a JavaScript function, a handle or `null`': 'fungsi JavaScript, handel, atau `null`',
    'Every module that binds a pointer also exports helpers to make and read handles: `cstring` and `readCString`, `allocBuffer` and `allocPointer` (zero-filled), `allocString` and `readString`, `readNumberAt` and `writeNumberAt`, `readPointerAt` and `writePointerAt`, `readBuffer` (a `Uint8Array` copy) and `writeBuffer`, and `releaseCallback`.':
        'Setiap modul yang menyediakan pointer di JavaScript juga mengekspor fungsi bantu untuk membuat dan membaca handel: `cstring` dan `readCString`, `allocBuffer` dan `allocPointer` (diisi nol), `allocString` dan `readString`, `readNumberAt` dan `writeNumberAt`, `readPointerAt` dan `writePointerAt`, `readBuffer` (salinan `Uint8Array`) dan `writeBuffer`, dan `releaseCallback`.',
    "Only `const char *` converts to a string. A `char *` result is memory the library hands over: it stays a handle you read and then free the library's way. A string passed for a `const char *` lives only for the call; if C keeps the pointer, pass a `cstring` handle and keep it until C is done.":
        'Hanya `const char *` yang dikonversi menjadi string. Hasil `char *` adalah memori yang diserahkan pustaka (library): hasil itu tetap berupa handel yang Anda baca, lalu Anda bebaskan dengan cara pustaka tersebut. String yang diberikan untuk `const char *` hanya hidup selama panggilan berlangsung; jika C menyimpan pointer tersebut, berikan handel `cstring` dan simpan sampai C selesai memakainya.',
    'A JavaScript function passed for a function pointer holds a slot in the module until `releaseCallback(fn)` frees it. With `useWorker: true`, handles are proxies and JavaScript functions cannot cross into the worker.':
        'Fungsi JavaScript yang diberikan untuk pointer fungsi menempati satu slot di modul sampai `releaseCallback(fn)` membebaskannya. Dengan `useWorker: true`, handel berupa proksi dan fungsi JavaScript tidak dapat melintas ke worker.',
    'Constants and macros': 'Konstanta dan makro',
    'A `#define` with a number, character, string or boolean value, and a `const` or `constexpr` global of those types, bind as module constants. Only the names you import bind, so thousands of macros cost nothing until you use one:':
        '`#define` dengan nilai angka, karakter, string, atau boolean, serta variabel global `const` atau `constexpr` bertipe itu, tersedia di JavaScript sebagai konstanta modul. Hanya nama yang Anda impor yang tersedia di JavaScript, sehingga ribuan makro tidak menambah beban apa pun sampai Anda memakai salah satunya:',
    'A function-like macro that calls one bound function, a macro that renames one, a variadic function and a mutable global bind as well, but only when you name them in an `import { ... }`; `import * as` reaches none of them. Details: [C++ types](/reference/bindings/cpp/).':
        'Makro mirip fungsi yang memanggil satu fungsi yang tersedia di JavaScript, makro yang mengganti nama fungsi semacam itu, fungsi variadik, dan variabel global yang dapat diubah juga tersedia di JavaScript, tetapi hanya jika Anda menyebutkannya dalam `import { ... }`; `import * as` tidak menjangkau satu pun di antaranya. Detail: [Tipe C++](/reference/bindings/cpp/).',
    'What a library header binds': 'Apa yang disediakan file header pustaka',
    "Your own headers bind every function and class. A dependency's header (one of crossbind's [libraries](/guide/prebuilt-libraries/) or a [ConanCenter](/guide/conan/) package) binds its enums, the functions you import and the classes they reach, with their bases. What nothing you import reaches is left out, and so is the library code only it uses.":
        'File header Anda sendiri menyediakan setiap fungsi dan kelas di JavaScript. File header dependensi, baik salah satu [pustaka crossbind](/guide/prebuilt-libraries/) maupun paket (package) [ConanCenter](/guide/conan/), menyediakan enum di dalamnya, fungsi yang Anda impor, dan kelas yang dijangkau fungsi tersebut, beserta kelas dasarnya. Apa yang tidak dijangkau oleh apa pun yang Anda impor tidak disertakan, begitu pula kode pustaka yang hanya dipakai oleh bagian itu.',
    "`import * as`, `import()`, `require`, a bare `import 'x.h'` and an import of `initNative` alone bind the whole header. Otherwise a function you call through the module object (`m.GDALVersionInfo()`) still needs a named import; without one the call fails with `m.GDALVersionInfo is not a function`. Dev servers bind a newly imported function when you save the file.":
        "`import * as`, `import()`, `require`, `import 'x.h'` polos, dan impor yang hanya berisi `initNative` menyediakan seluruh isi file header di JavaScript. Jika tidak, fungsi yang Anda panggil melalui objek modul (`m.GDALVersionInfo()`) tetap memerlukan impor bernama; tanpa itu, panggilan gagal dengan `m.GDALVersionInfo is not a function`. Server pengembangan menyediakan fungsi yang baru diimpor di JavaScript saat Anda menyimpan file.",
    Exceptions: 'Pengecualian',
    'Report a failure by throwing in C++ and catching in JavaScript, rather than with status codes or out-parameters.':
        'Laporkan kegagalan dengan melempar pengecualian (exception) di C++ dan menangkapnya di JavaScript, bukan dengan kode status atau parameter keluaran.',
    'On wasm the message is `"<type>: <what()>"`, with the halves also available as `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon it is the plain `what()` text.':
        'Di wasm, pesannya adalah `"<type>: <what()>"`, dan kedua bagiannya juga tersedia sebagai `e.cppType` dan `e.cppMessage`. Di React Native (JSI) dan di addon Node-API, pesannya berupa teks `what()` saja.',
    Memory: 'Memori',
    'A handle frees only what crossbind allocated for it. When objects are freed, and when to call `.delete()`: [Object lifetime](/guide/object-lifetime/).':
        'Handel hanya membebaskan apa yang dialokasikan crossbind untuknya. Kapan objek dibebaskan, dan kapan harus memanggil `.delete()`: [Masa hidup objek](/guide/object-lifetime/).',
    'Wrapping what does not fit': 'Membungkus yang tidak cocok',
    'For a library full of templates, multiple inheritance or pointer-heavy calls, put a clean class in front of it. The wrapper binds; the upstream type stays inside it.':
        'Untuk pustaka yang penuh templat, pewarisan ganda, atau panggilan yang sarat pointer, letakkan kelas yang bersih di depannya. Pembungkus (wrapper) itulah yang tersedia di JavaScript; tipe upstream tetap berada di dalamnya.',
    'An app keeps its wrappers in `src/native`. A published package carries its own, so everyone who installs it gets them.':
        'Aplikasi menyimpan pembungkusnya di `src/native`. Paket yang diterbitkan membawa pembungkusnya sendiri, sehingga setiap orang yang menginstal paket tersebut ikut mendapatkannya.',
    TypeScript: 'TypeScript',
    "Types for every header and Rust import are generated under `.crossbind/`. Setting them up, and `dts: 'promise'` for worker mode: [Runtime API](/reference/js/init-native/#types).":
        "Tipe untuk setiap impor file header dan Rust dihasilkan di bawah `.crossbind/`. Cara menyiapkannya, serta `dts: 'promise'` untuk mode worker: [Runtime API](/reference/js/init-native/#types).",
    'The escape hatch': 'Jalan keluar',
    'When neither the rules nor a wrapper fit, hand-write a SWIG interface file next to the header. It binds a template instance under a name, registers a container the generator does not cover, or adds a method a class lacks: see [Custom bindings](/guide/custom-bindings/).':
        'Jika aturan dan pembungkus sama-sama tidak cocok, tulis sendiri file antarmuka SWIG di samping file header. File ini menyediakan instans templat di JavaScript dengan sebuah nama, mendaftarkan kontainer yang tidak dicakup generator, atau menambahkan metode yang tidak dimiliki kelas: lihat [Binding kustom](/guide/custom-bindings/).',
    Note: 'Catatan',
};
