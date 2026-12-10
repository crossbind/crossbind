// The reference's "Rust types" page (src/reference/pages/bindings/rust.js) in Turkish, keyed by its English.
export default {
    'Rust types': 'Rust türleri',
    'What plain Rust maps to in JavaScript.': "Düz Rust'ın JavaScript'te neye karşılık geldiği.",
    'What plain Rust becomes in JavaScript: classes, methods, free functions and the types they take and return.':
        "Düz Rust'ın JavaScript'te neye dönüştüğü: sınıflar, metotlar, serbest fonksiyonlar ve aldıkları ile döndürdükleri türler.",
    '`struct` + `impl` methods: class with methods (`Type::new` → constructor).':
        '`struct` + `impl` metotları: metotlu sınıf (`Type::new` → yapıcı).',
    'a struct with `Default` (derived or `impl Default`) and no `new`: a constructor with no arguments.':
        '`Default` (türetilmiş ya da `impl Default`) olan ve `new` olmayan bir struct: argümansız bir yapıcı.',
    'an associated fn that does not return `Self`: a static function on the class (`Class.name(..)`).':
        '`Self` döndürmeyen ilişkili bir fn: sınıf üzerinde statik bir fonksiyon (`Class.name(..)`).',
    'a method that takes `self` on a `Clone` or `Copy` struct: runs on a copy, so the JS instance keeps its value; a builder chain returns a new instance at each step.':
        "Bir `Clone` ya da `Copy` struct'ında `self` alan bir metot: bir kopya üzerinde çalışır, böylece JS örneği değerini korur; bir builder zinciri her adımda yeni bir örnek döndürür.",
    'a struct passed by value (`fn new(params: Params)`): pass the instance; it is copied, so the struct must be `Clone` or `Copy`.':
        'değer olarak verilen bir struct (`fn new(params: Params)`): örneği verin; kopyalanır, bu yüzden struct `Clone` ya da `Copy` olmalıdır.',
    'a struct generic over one `W: Write` or `R: Read` (`XzWriter<W>`, `XzReader<R>`): a stream class over bytes in memory (see below).':
        'tek bir `W: Write` ya da `R: Read` üzerinden generic olan bir struct (`XzWriter<W>`, `XzReader<R>`): bellekteki baytlar üzerinde bir akış sınıfı (aşağıya bakın).',
    '`pub` fields on a class: JS properties (read and write).':
        'Bir sınıftaki `pub` alanlar: JS özellikleri (okuma ve yazma).',
    'a method returning `Self` or another class: a new JS instance the caller owns.':
        '`Self` ya da başka bir sınıf döndüren bir metot: çağıranın sahip olduğu yeni bir JS örneği.',
    'a method returning `&mut Self`: the same instance back, for chaining.':
        '`&mut Self` döndüren bir metot: zincirleme için aynı örneği geri verir.',
    '`fn x(&self) -> T` next to `fn set_x(&mut self, v: T)`: one JS property `x` (the setter must return nothing).':
        '`fn set_x(&mut self, v: T)` yanında `fn x(&self) -> T`: tek bir JS özelliği `x` (setter hiçbir şey döndürmemelidir).',
    '`pub const` / `pub static` of i32, f64, bool or `&str`: module constant.':
        'i32, f64, bool ya da `&str` türünden `pub const` / `pub static`: modül sabiti.',
    '`&str` / `&String` params, `String` returns: JS strings.':
        "`&str` / `&String` parametreleri, `String` dönüşleri: JS string'leri.",
    "`&'static str` and `Cow<'_, str>` returns: JS strings (owned on the way out).":
        "`&'static str` ve `Cow<'_, str>` dönüşleri: JS string'leri (çıkışta sahipli).",
    '`i32` / `f64` / `bool`: number / boolean.': '`i32` / `f64` / `bool`: number / boolean.',
    '`i64` / `u64`: `BigInt` (both directions).': '`i64` / `u64`: `BigInt` (iki yönde de).',
    '`Option<T>` params and returns: `null`/`undefined` → `None` on the way in; `None` → `null` on the way out.':
        '`Option<T>` parametreleri ve dönüşleri: girişte `null`/`undefined` → `None`; çıkışta `None` → `null`.',
    '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` params: a `BigInt` (or safe-integer number) or typed array, or `null`/`undefined` for `None`; parameters only.':
        '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` parametreleri: bir `BigInt` (ya da güvenli tam sayı aralığında bir number) veya typed array, `None` için de `null`/`undefined`; yalnızca parametreler.',
    "`NonZeroU32`, `NonZeroU64` and the other `NonZero` integers as params, also inside `Option` where the plain integer's `Option` crosses: the integer (a `BigInt` for 64 bits); `0` throws before the call.":
        'Parametre olarak `NonZeroU32`, `NonZeroU64` ve diğer `NonZero` tam sayıları, düz tam sayının `Option` olarak geçtiği yerde `Option` içinde de: tam sayı (64 bit için bir `BigInt`); `0` çağrıdan önce hata fırlatır.',
    '`Result<T, E>` returns: throws a JS `Error` on `Err`; an error type that is also `AsRef<str>` puts that string on `error.code`.':
        "`Result<T, E>` dönüşleri: `Err` durumunda bir JS `Error` fırlatır; aynı zamanda `AsRef<str>` olan bir hata türü o string'i `error.code` alanına koyar.",
    '`impl Display`: `toString()`.': '`impl Display`: `toString()`.',
    'free `pub fn`: plain exported function.': 'serbest `pub fn`: düz dışa aktarılan fonksiyon.',
    "`&OtherClass` params: pass the other class's instance.":
        '`&OtherClass` parametreleri: diğer sınıfın örneğini verin.',
    '`&[u8]` / `&[f64]` params: `Uint8Array` / `Float64Array`, read in place on native runtimes and copied once into wasm memory; a subarray keeps its offset, another typed array or a plain array is converted, anything else throws.':
        '`&[u8]` / `&[f64]` parametreleri: `Uint8Array` / `Float64Array`; native çalışma zamanlarında yerinde okunur, wasm belleğine bir kez kopyalanır; bir subarray ofsetini korur, başka bir typed array ya da düz bir dizi dönüştürülür, diğer her şey hata fırlatır.',
    '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (one copy each way).':
        '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (her yönde bir kopya).',
    "`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuples: JS array (deep copy); a fixed array needs a literal length of at most 32 (serde's limit), so `[u8; 64]` or `[u8; SIZE]` leaves the function out.":
        "`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuple'lar: JS dizisi (derin kopya); sabit bir dizi, sayı olarak yazılmış ve en fazla 32 olan bir uzunluk gerektirir (serde'nin sınırı), bu yüzden `[u8; 64]` ya da `[u8; SIZE]` fonksiyonu dışarıda bırakır.",
    '`HashMap`/`BTreeMap` with string keys: JS object (deep copy).':
        'string anahtarlı `HashMap`/`BTreeMap`: JS nesnesi (derin kopya).',
    '`HashSet`/`BTreeSet`: a JS `Set` is accepted; returns come back as an array.':
        '`HashSet`/`BTreeSet`: bir JS `Set` kabul edilir; dönüşler dizi olarak gelir.',
    '`impl Iterator<Item = T>` return: the collected array.': '`impl Iterator<Item = T>` dönüşü: toplanmış dizi.',
    '`Option<collection>`: the array/object, or `null`.': '`Option<collection>`: dizi/nesne ya da `null`.',
    'a struct that derives `Serialize` + `Deserialize`: plain JS object (data, not a class - its methods stay native).':
        '`Serialize` + `Deserialize` türeten bir struct: düz JS nesnesi (sınıf değil, veri; metotları native kalır).',
    "a data-carrying `enum` that derives them: serde's own representation (`{ Variant: value }`), reshaped by serde attributes.":
        "bunları türeten, veri taşıyan bir `enum`: serde'nin kendi gösterimi (`{ Variant: value }`), serde öznitelikleriyle yeniden biçimlenir.",
    '`Option<record>` / `Option<value object>`: the object, or `null`.':
        '`Option<record>` / `Option<value object>`: nesne ya da `null`.',
    'a struct inside a collection: needs `#[derive(Serialize, Deserialize)]`; it travels as JSON.':
        'bir koleksiyonun içindeki struct: `#[derive(Serialize, Deserialize)]` gerektirir; JSON olarak taşınır.',
    '`serde_json::Value` params and returns: real JS values (objects/arrays/primitives), deep-copied at the boundary.':
        '`serde_json::Value` parametreleri ve dönüşleri: gerçek JS değerleri (nesneler/diziler/ilkel değerler), sınırda derin kopyalanır.',
    '`Arc<Class>` factories, params and returns: shared ownership: several JS handles co-own one instance, the last `delete()` frees it (shared classes use `&self` methods and Arc factories).':
        "`Arc<Class>` fabrikaları, parametreleri ve dönüşleri: paylaşılan sahiplik: birkaç JS handle'ı tek bir örneğin ortak sahibidir, sonuncu `delete()` onu serbest bırakır (paylaşılan sınıflar `&self` metotları ve Arc fabrikaları kullanır).",
    '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` parameter: a JS function; the Rust side calls it back during the call (arguments and result: numbers, booleans, strings).':
        "`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` parametresi: bir JS fonksiyonu; Rust tarafı onu çağrı sırasında geri çağırır (argümanlar ve sonuç: sayılar, boolean'lar, string'ler).",
    '`embind_rs::JsValue` / `JsFunction` params and returns: live JS values by identity (no copy) and callbacks into JS; a JS throw surfaces as `Err` (import them from `embind_rs`, the one engine import in user code).':
        "`embind_rs::JsValue` / `JsFunction` parametreleri ve dönüşleri: kimlikleriyle canlı JS değerleri (kopya yok) ve JS'e callback'ler; JS'te fırlatılan bir hata `Err` olarak ortaya çıkar (bunları kullanıcı kodundaki tek motor içe aktarması olan `embind_rs` içinden içe aktarın).",
    "`#[cfg]` attributes are read against the crate's enabled features: an item behind a feature you enabled is bound, one behind a disabled feature is not, and one that only some targets compile (`target_arch`, `target_os` and the like) is left out on every target, so one bridge builds everywhere. An enum whose implicit discriminants would shift with such a variant is left out as a whole.":
        "`#[cfg]` öznitelikleri crate'in etkin feature'larına göre okunur: etkinleştirdiğiniz bir feature'ın arkasındaki bir öğe JavaScript'e açılır, devre dışı bir feature'ın arkasındaki açılmaz; yalnızca bazı hedeflerin derlediği bir öğe (`target_arch`, `target_os` ve benzerleri) her hedefte dışarıda bırakılır, böylece tek bir köprü her yerde derlenir. Örtük ayırt edicileri (discriminant) böyle bir varyant yüzünden kayacak bir enum bütünüyle dışarıda bırakılır.",
    "A struct generic over a single `std::io::Write` or `std::io::Read` parameter becomes a stream class over bytes held in memory. Its constructor takes the arguments of `new` other than the stream. A writer's `write(bytes)` and `flush()` return the output that call produced, which can be empty while the encoder buffers; a method that consumes the writer and hands the `W` back, such as `finish()`, returns the rest and ends the stream. A reader is built from the whole input as a `Uint8Array` and offers `read(max)`, which returns fewer than `max` bytes only at the end, and `readAll()`. The type's other `&self` and `&mut self` methods stay callable, and a call on an ended stream throws `<Name> is finished`:":
        'Tek bir `std::io::Write` ya da `std::io::Read` parametresi üzerinden generic olan bir struct, bellekte tutulan baytlar üzerinde bir akış sınıfı olur. Yapıcısı `new` fonksiyonunun akış dışındaki argümanlarını alır. Bir yazıcının `write(bytes)` ve `flush()` metotları o çağrının ürettiği çıktıyı döndürür; kodlayıcı arabelleğe alırken bu çıktı boş olabilir; `finish()` gibi yazıcıyı tüketip `W` değerini geri veren bir metot kalanı döndürür ve akışı bitirir. Bir okuyucu tüm girdiden bir `Uint8Array` olarak oluşturulur ve yalnızca sonda `max` bayttan azını döndüren `read(max)` ile `readAll()` metotlarını sunar. Türün diğer `&self` ve `&mut self` metotları çağrılabilir kalır; bitmiş bir akış üzerindeki bir çağrı `<Name> is finished` fırlatır:',
    "The in-memory input also satisfies a reader's `BufRead` and `Seek` bounds. A writer bound beyond `Write`, `Send`, `Sync` and `'static` (a writer that must also `Seek`, for one) has no in-memory stand-in, so that type is left out.":
        "Bellekteki girdi bir okuyucunun `BufRead` ve `Seek` sınırlarını da karşılar. `Write`, `Send`, `Sync` ve `'static` ötesinde bir sınırı olan bir yazıcının (örneğin `Seek` de yapması gereken bir yazıcının) bellekte bir karşılığı yoktur, bu yüzden o tür dışarıda bırakılır.",
    "On a native runtime a `&[u8]` or `&[f64]` parameter is the caller's own buffer for the length of the call: a callback the call makes must not write to, transfer or shrink that buffer.":
        'Native bir çalışma zamanında bir `&[u8]` ya da `&[f64]` parametresi, çağrı süresince çağıranın kendi arabelleğidir: çağrının yaptığı bir callback o arabelleğe yazmamalı, onu aktarmamalı ya da küçültmemelidir.',
    '`JsValue`/`JsFunction` need a synchronous runtime: native JSI, or wasm `st` on the main thread. Behind a worker (`useWorker: true`, the browser default), functions cannot cross the boundary and identity does not survive structured cloning, so use `serde_json::Value` there.':
        "`JsValue`/`JsFunction` eşzamanlı bir çalışma zamanı gerektirir: native JSI ya da ana iş parçacığında wasm `st`. Bir worker'ın arkasında (`useWorker: true`, tarayıcının varsayılanı) fonksiyonlar sınırı geçemez ve kimlik yapılandırılmış klonlamadan (structured cloning) sağ çıkmaz, bu yüzden orada `serde_json::Value` kullanın.",
    'The full grammar, wire contract and builder API live in `extensions/rust/crate/README.md`.':
        "Tam dilbilgisi, aktarım sözleşmesi ve builder API'si `extensions/rust/crate/README.md` içindedir.",
    'A Rust panic inside a binding reaches JavaScript as an `Error` with the panic message. On wasm the instance is unusable afterwards: report the error and start a fresh module. Treat the error as a crash report, not a recoverable failure, as state is whatever the panic left behind.':
        "Bir binding içindeki Rust panic'i, JavaScript'e panic mesajını taşıyan bir `Error` olarak ulaşır. Wasm'da örnek bundan sonra kullanılamaz: hatayı bildirin ve yeni bir modül başlatın. Hatayı kurtarılabilir bir başarısızlık olarak değil, bir çökme raporu olarak ele alın; çünkü durum, panic'in geride bıraktığı neyse odur.",
    "A wasm build that links Rust gets a 1 MiB stack, the size rustc's own wasm targets reserve; emscripten's default of 64 KiB is too small for crates that move large structs by value, and a wasm stack overflow overwrites memory instead of trapping. Debug builds also add `-sSTACK_OVERFLOW_CHECK=1`, so an overflow reports itself. A size in the config wins:":
        "Rust bağlayan bir wasm derlemesi, rustc'nin kendi wasm hedeflerinin ayırdığı boyut olan 1 MiB'lık bir yığın alır; emscripten'in 64 KiB'lık varsayılanı büyük struct'ları değer olarak taşıyan crate'ler için çok küçüktür ve bir wasm yığın taşması tuzağa düşmek (trap) yerine belleğin üzerine yazar. Debug derlemeleri ayrıca `-sSTACK_OVERFLOW_CHECK=1` ekler, böylece bir taşma kendini bildirir. Yapılandırmadaki bir boyut önceliklidir:",
};
