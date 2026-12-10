// The reference's "Rust types" page (src/reference/pages/bindings/rust.js) in Indonesian, keyed by its English.
export default {
    'Rust types': 'Tipe Rust',
    'What plain Rust maps to in JavaScript.': 'Pemetaan Rust biasa di JavaScript.',
    'What plain Rust becomes in JavaScript: classes, methods, free functions and the types they take and return.':
        'Menjadi apa Rust biasa di JavaScript: kelas, metode, fungsi bebas, serta tipe yang diterima dan dikembalikannya.',
    '`struct` + `impl` methods: class with methods (`Type::new` → constructor).':
        '`struct` + metode `impl`: kelas dengan metode (`Type::new` → konstruktor).',
    'a struct with `Default` (derived or `impl Default`) and no `new`: a constructor with no arguments.':
        'struct dengan `Default` (melalui derive atau `impl Default`) dan tanpa `new`: konstruktor tanpa argumen.',
    'an associated fn that does not return `Self`: a static function on the class (`Class.name(..)`).':
        'fn terkait yang tidak mengembalikan `Self`: fungsi statis pada kelas (`Class.name(..)`).',
    'a method that takes `self` on a `Clone` or `Copy` struct: runs on a copy, so the JS instance keeps its value; a builder chain returns a new instance at each step.':
        'metode yang menerima `self` pada struct `Clone` atau `Copy`: berjalan pada salinan, sehingga instans JS mempertahankan nilainya; rantai builder mengembalikan instans baru di setiap langkah.',
    'a struct passed by value (`fn new(params: Params)`): pass the instance; it is copied, so the struct must be `Clone` or `Copy`.':
        'struct yang diteruskan berdasarkan nilai (`fn new(params: Params)`): teruskan instansnya; instans tersebut disalin, sehingga struct harus `Clone` atau `Copy`.',
    'a struct generic over one `W: Write` or `R: Read` (`XzWriter<W>`, `XzReader<R>`): a stream class over bytes in memory (see below).':
        'struct generik atas satu `W: Write` atau `R: Read` (`XzWriter<W>`, `XzReader<R>`): kelas stream atas byte di memori (lihat di bawah).',
    '`pub` fields on a class: JS properties (read and write).':
        'Bidang `pub` pada kelas: properti JS (baca dan tulis).',
    'a method returning `Self` or another class: a new JS instance the caller owns.':
        'metode yang mengembalikan `Self` atau kelas lain: instans JS baru yang dimiliki pemanggil.',
    'a method returning `&mut Self`: the same instance back, for chaining.':
        'metode yang mengembalikan `&mut Self`: instans yang sama dikembalikan, untuk dirangkai.',
    '`fn x(&self) -> T` next to `fn set_x(&mut self, v: T)`: one JS property `x` (the setter must return nothing).':
        '`fn x(&self) -> T` di samping `fn set_x(&mut self, v: T)`: satu properti JS `x` (setter tidak boleh mengembalikan apa pun).',
    '`pub const` / `pub static` of i32, f64, bool or `&str`: module constant.':
        '`pub const` / `pub static` bertipe i32, f64, bool, atau `&str`: konstanta modul.',
    '`&str` / `&String` params, `String` returns: JS strings.':
        'Parameter `&str` / `&String`, nilai kembalian `String`: string JS.',
    "`&'static str` and `Cow<'_, str>` returns: JS strings (owned on the way out).":
        "Nilai kembalian `&'static str` dan `Cow<'_, str>`: string JS (dimiliki saat keluar).",
    '`i32` / `f64` / `bool`: number / boolean.': '`i32` / `f64` / `bool`: number / boolean.',
    '`i64` / `u64`: `BigInt` (both directions).': '`i64` / `u64`: `BigInt` (dua arah).',
    '`Option<T>` params and returns: `null`/`undefined` → `None` on the way in; `None` → `null` on the way out.':
        'Parameter dan nilai kembalian `Option<T>`: `null`/`undefined` → `None` saat masuk; `None` → `null` saat keluar.',
    '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` params: a `BigInt` (or safe-integer number) or typed array, or `null`/`undefined` for `None`; parameters only.':
        'Parameter `Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>`: `BigInt` (atau number bilangan bulat aman) atau typed array, atau `null`/`undefined` untuk `None`; hanya untuk parameter.',
    "`NonZeroU32`, `NonZeroU64` and the other `NonZero` integers as params, also inside `Option` where the plain integer's `Option` crosses: the integer (a `BigInt` for 64 bits); `0` throws before the call.":
        '`NonZeroU32`, `NonZeroU64`, dan bilangan bulat `NonZero` lainnya sebagai parameter, juga di dalam `Option` jika `Option` bilangan bulat biasanya dapat melintas: bilangan bulat tersebut (`BigInt` untuk 64 bit); `0` melempar kesalahan sebelum panggilan.',
    '`Result<T, E>` returns: throws a JS `Error` on `Err`; an error type that is also `AsRef<str>` puts that string on `error.code`.':
        'Nilai kembalian `Result<T, E>`: melempar `Error` JS saat `Err`; tipe kesalahan yang juga `AsRef<str>` menaruh string tersebut di `error.code`.',
    '`impl Display`: `toString()`.': '`impl Display`: `toString()`.',
    'free `pub fn`: plain exported function.': '`pub fn` bebas: fungsi ekspor biasa.',
    "`&OtherClass` params: pass the other class's instance.":
        'Parameter `&OtherClass`: teruskan instans kelas lain tersebut.',
    '`&[u8]` / `&[f64]` params: `Uint8Array` / `Float64Array`, read in place on native runtimes and copied once into wasm memory; a subarray keeps its offset, another typed array or a plain array is converted, anything else throws.':
        'Parameter `&[u8]` / `&[f64]`: `Uint8Array` / `Float64Array`, dibaca di tempat pada runtime native dan disalin sekali ke memori wasm; subarray tetap memakai offset miliknya, typed array lain atau larik biasa dikonversi, dan nilai lainnya melempar kesalahan.',
    '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (one copy each way).':
        '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (satu salinan untuk setiap arah).',
    "`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuples: JS array (deep copy); a fixed array needs a literal length of at most 32 (serde's limit), so `[u8; 64]` or `[u8; SIZE]` leaves the function out.":
        '`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuple: larik JS (salinan penuh); larik berukuran tetap memerlukan panjang literal paling banyak 32 (batas serde), sehingga `[u8; 64]` atau `[u8; SIZE]` membuat fungsi tersebut tidak disertakan.',
    '`HashMap`/`BTreeMap` with string keys: JS object (deep copy).':
        '`HashMap`/`BTreeMap` dengan kunci string: objek JS (salinan penuh).',
    '`HashSet`/`BTreeSet`: a JS `Set` is accepted; returns come back as an array.':
        '`HashSet`/`BTreeSet`: `Set` JS diterima; nilai kembalian tiba sebagai larik.',
    '`impl Iterator<Item = T>` return: the collected array.':
        'Nilai kembalian `impl Iterator<Item = T>`: larik hasil pengumpulan.',
    '`Option<collection>`: the array/object, or `null`.': '`Option<collection>`: larik/objek tersebut, atau `null`.',
    'a struct that derives `Serialize` + `Deserialize`: plain JS object (data, not a class - its methods stay native).':
        'struct dengan derive `Serialize` + `Deserialize`: objek JS biasa (data, bukan kelas - metodenya tetap native).',
    "a data-carrying `enum` that derives them: serde's own representation (`{ Variant: value }`), reshaped by serde attributes.":
        '`enum` pembawa data dengan derive keduanya: representasi milik serde sendiri (`{ Variant: value }`), yang bentuknya diubah oleh atribut serde.',
    '`Option<record>` / `Option<value object>`: the object, or `null`.':
        '`Option<record>` / `Option<value object>`: objek tersebut, atau `null`.',
    'a struct inside a collection: needs `#[derive(Serialize, Deserialize)]`; it travels as JSON.':
        'struct di dalam koleksi: memerlukan `#[derive(Serialize, Deserialize)]`; struct tersebut dikirim sebagai JSON.',
    '`serde_json::Value` params and returns: real JS values (objects/arrays/primitives), deep-copied at the boundary.':
        'Parameter dan nilai kembalian `serde_json::Value`: nilai JS sungguhan (objek/larik/primitif), disalin penuh saat melintasi batas.',
    '`Arc<Class>` factories, params and returns: shared ownership: several JS handles co-own one instance, the last `delete()` frees it (shared classes use `&self` methods and Arc factories).':
        'Factory, parameter, dan nilai kembalian `Arc<Class>`: kepemilikan bersama: beberapa handel JS memiliki satu instans bersama-sama, dan `delete()` terakhir membebaskannya (kelas bersama memakai metode `&self` dan factory Arc).',
    '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` parameter: a JS function; the Rust side calls it back during the call (arguments and result: numbers, booleans, strings).':
        'Parameter `impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>`: fungsi JS; sisi Rust memanggilnya kembali selama panggilan (argumen dan hasil: angka, boolean, string).',
    '`embind_rs::JsValue` / `JsFunction` params and returns: live JS values by identity (no copy) and callbacks into JS; a JS throw surfaces as `Err` (import them from `embind_rs`, the one engine import in user code).':
        'Parameter dan nilai kembalian `embind_rs::JsValue` / `JsFunction`: nilai JS langsung berdasarkan identitas (tanpa salinan) dan callback ke JS; lemparan JS muncul sebagai `Err` (impor keduanya dari `embind_rs`, satu-satunya impor mesin di kode pengguna).',
    "`#[cfg]` attributes are read against the crate's enabled features: an item behind a feature you enabled is bound, one behind a disabled feature is not, and one that only some targets compile (`target_arch`, `target_os` and the like) is left out on every target, so one bridge builds everywhere. An enum whose implicit discriminants would shift with such a variant is left out as a whole.":
        'Atribut `#[cfg]` dibaca berdasarkan fitur crate yang diaktifkan: item di balik fitur yang Anda aktifkan tersedia di JavaScript, item di balik fitur yang dinonaktifkan tidak, dan item yang hanya dikompilasi oleh sebagian target (`target_arch`, `target_os`, dan sejenisnya) dihilangkan di setiap target, sehingga satu bridge dapat dibangun di mana saja. Enum yang diskriminan implisitnya akan bergeser karena varian semacam itu dihilangkan seluruhnya.',
    "A struct generic over a single `std::io::Write` or `std::io::Read` parameter becomes a stream class over bytes held in memory. Its constructor takes the arguments of `new` other than the stream. A writer's `write(bytes)` and `flush()` return the output that call produced, which can be empty while the encoder buffers; a method that consumes the writer and hands the `W` back, such as `finish()`, returns the rest and ends the stream. A reader is built from the whole input as a `Uint8Array` and offers `read(max)`, which returns fewer than `max` bytes only at the end, and `readAll()`. The type's other `&self` and `&mut self` methods stay callable, and a call on an ended stream throws `<Name> is finished`:":
        'Struct generik atas satu parameter `std::io::Write` atau `std::io::Read` menjadi kelas stream atas byte yang disimpan di memori. Konstruktornya menerima argumen `new` selain stream. `write(bytes)` dan `flush()` milik writer mengembalikan keluaran yang dihasilkan panggilan tersebut, yang dapat kosong selagi encoder menahan data di buffer; metode yang memakai habis writer dan mengembalikan `W`, seperti `finish()`, mengembalikan sisanya dan mengakhiri stream. Reader dibuat dari seluruh input sebagai `Uint8Array` dan menyediakan `read(max)`, yang mengembalikan kurang dari `max` byte hanya di akhir, serta `readAll()`. Metode `&self` dan `&mut self` lain dari tipe tersebut tetap dapat dipanggil, dan panggilan pada stream yang sudah berakhir melempar `<Name> is finished`:',
    "The in-memory input also satisfies a reader's `BufRead` and `Seek` bounds. A writer bound beyond `Write`, `Send`, `Sync` and `'static` (a writer that must also `Seek`, for one) has no in-memory stand-in, so that type is left out.":
        "Input di memori juga memenuhi batasan `BufRead` dan `Seek` milik reader. Writer dengan batasan di luar `Write`, `Send`, `Sync`, dan `'static` (misalnya writer yang juga harus `Seek`) tidak memiliki pengganti di memori, sehingga tipe tersebut tidak disertakan.",
    "On a native runtime a `&[u8]` or `&[f64]` parameter is the caller's own buffer for the length of the call: a callback the call makes must not write to, transfer or shrink that buffer.":
        'Pada runtime native, parameter `&[u8]` atau `&[f64]` adalah buffer milik pemanggil sendiri selama panggilan berlangsung: callback yang dipanggil selama itu tidak boleh menulis ke, memindahkan, atau memperkecil buffer tersebut.',
    '`JsValue`/`JsFunction` need a synchronous runtime: native JSI, or wasm `st` on the main thread. Behind a worker (`useWorker: true`, the browser default), functions cannot cross the boundary and identity does not survive structured cloning, so use `serde_json::Value` there.':
        '`JsValue`/`JsFunction` memerlukan runtime sinkron: JSI native, atau wasm `st` di thread utama. Di balik worker (`useWorker: true`, default browser), fungsi tidak dapat melintasi batas dan identitas tidak bertahan melewati structured cloning, jadi gunakan `serde_json::Value` di sana.',
    'The full grammar, wire contract and builder API live in `extensions/rust/crate/README.md`.':
        'Tata bahasa lengkap, kontrak format data, dan API builder ada di `extensions/rust/crate/README.md`.',
    'A Rust panic inside a binding reaches JavaScript as an `Error` with the panic message. On wasm the instance is unusable afterwards: report the error and start a fresh module. Treat the error as a crash report, not a recoverable failure, as state is whatever the panic left behind.':
        'Panic Rust di dalam binding sampai ke JavaScript sebagai `Error` dengan pesan panic tersebut. Di wasm, instans tidak dapat dipakai lagi setelahnya: laporkan kesalahan tersebut dan mulai modul baru. Perlakukan kesalahan tersebut sebagai laporan crash, bukan kegagalan yang dapat dipulihkan, karena state berada dalam keadaan apa pun yang ditinggalkan panic.',
    "A wasm build that links Rust gets a 1 MiB stack, the size rustc's own wasm targets reserve; emscripten's default of 64 KiB is too small for crates that move large structs by value, and a wasm stack overflow overwrites memory instead of trapping. Debug builds also add `-sSTACK_OVERFLOW_CHECK=1`, so an overflow reports itself. A size in the config wins:":
        'Build wasm yang menautkan Rust mendapatkan stack 1 MiB, ukuran yang dicadangkan target wasm milik rustc sendiri; default emscripten sebesar 64 KiB terlalu kecil untuk crate yang memindahkan struct besar berdasarkan nilai, dan stack overflow di wasm menimpa memori alih-alih memicu trap. Build debug juga menambahkan `-sSTACK_OVERFLOW_CHECK=1`, sehingga overflow melaporkan dirinya sendiri. Ukuran di konfigurasi lebih diutamakan:',
};
