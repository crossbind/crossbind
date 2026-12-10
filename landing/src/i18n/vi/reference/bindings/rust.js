// The reference's "Rust types" page (src/reference/pages/bindings/rust.js) in Vietnamese, keyed by its English.
export default {
    'Rust types': 'Kiểu Rust',
    'What plain Rust maps to in JavaScript.': 'Rust thuần tương ứng với gì trong JavaScript.',
    'What plain Rust becomes in JavaScript: classes, methods, free functions and the types they take and return.':
        'Rust thuần trở thành gì trong JavaScript: class, phương thức, hàm tự do và các kiểu mà chúng nhận và trả về.',
    '`struct` + `impl` methods: class with methods (`Type::new` → constructor).':
        '`struct` + phương thức `impl`: class có phương thức (`Type::new` → constructor).',
    'a struct with `Default` (derived or `impl Default`) and no `new`: a constructor with no arguments.':
        'struct có `Default` (derive hoặc `impl Default`) và không có `new`: một constructor không có đối số.',
    'an associated fn that does not return `Self`: a static function on the class (`Class.name(..)`).':
        'associated fn không trả về `Self`: một hàm static trên class (`Class.name(..)`).',
    'a method that takes `self` on a `Clone` or `Copy` struct: runs on a copy, so the JS instance keeps its value; a builder chain returns a new instance at each step.':
        'phương thức nhận `self` trên struct `Clone` hoặc `Copy`: chạy trên một bản sao, nên instance JS giữ nguyên giá trị; một chuỗi builder trả về instance mới ở mỗi bước.',
    'a struct passed by value (`fn new(params: Params)`): pass the instance; it is copied, so the struct must be `Clone` or `Copy`.':
        'struct được truyền theo giá trị (`fn new(params: Params)`): truyền instance; nó được sao chép, nên struct phải là `Clone` hoặc `Copy`.',
    'a struct generic over one `W: Write` or `R: Read` (`XzWriter<W>`, `XzReader<R>`): a stream class over bytes in memory (see below).':
        'struct generic theo một `W: Write` hoặc `R: Read` (`XzWriter<W>`, `XzReader<R>`): một class stream trên các byte trong bộ nhớ (xem bên dưới).',
    '`pub` fields on a class: JS properties (read and write).': 'Trường `pub` trên class: property JS (đọc và ghi).',
    'a method returning `Self` or another class: a new JS instance the caller owns.':
        'phương thức trả về `Self` hoặc class khác: một instance JS mới mà bên gọi sở hữu.',
    'a method returning `&mut Self`: the same instance back, for chaining.':
        'phương thức trả về `&mut Self`: trả lại chính instance đó, để gọi nối tiếp.',
    '`fn x(&self) -> T` next to `fn set_x(&mut self, v: T)`: one JS property `x` (the setter must return nothing).':
        '`fn x(&self) -> T` cạnh `fn set_x(&mut self, v: T)`: một property JS `x` (setter không được trả về gì).',
    '`pub const` / `pub static` of i32, f64, bool or `&str`: module constant.':
        '`pub const` / `pub static` kiểu i32, f64, bool hoặc `&str`: hằng số của module.',
    '`&str` / `&String` params, `String` returns: JS strings.':
        'Tham số `&str` / `&String`, giá trị trả về `String`: chuỗi JS.',
    "`&'static str` and `Cow<'_, str>` returns: JS strings (owned on the way out).":
        "Giá trị trả về `&'static str` và `Cow<'_, str>`: chuỗi JS (được sở hữu khi đi ra).",
    '`i32` / `f64` / `bool`: number / boolean.': '`i32` / `f64` / `bool`: số / boolean.',
    '`i64` / `u64`: `BigInt` (both directions).': '`i64` / `u64`: `BigInt` (cả hai chiều).',
    '`Option<T>` params and returns: `null`/`undefined` → `None` on the way in; `None` → `null` on the way out.':
        'Tham số và giá trị trả về `Option<T>`: `null`/`undefined` → `None` khi đi vào; `None` → `null` khi đi ra.',
    '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` params: a `BigInt` (or safe-integer number) or typed array, or `null`/`undefined` for `None`; parameters only.':
        'Tham số `Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>`: một `BigInt` (hoặc số nguyên an toàn) hoặc typed array, hoặc `null`/`undefined` cho `None`; chỉ dành cho tham số.',
    "`NonZeroU32`, `NonZeroU64` and the other `NonZero` integers as params, also inside `Option` where the plain integer's `Option` crosses: the integer (a `BigInt` for 64 bits); `0` throws before the call.":
        '`NonZeroU32`, `NonZeroU64` và các số nguyên `NonZero` khác làm tham số, kể cả bên trong `Option` ở nơi `Option` của số nguyên thường đi qua được: số nguyên đó (`BigInt` với 64 bit); `0` sẽ throw trước lời gọi.',
    '`Result<T, E>` returns: throws a JS `Error` on `Err`; an error type that is also `AsRef<str>` puts that string on `error.code`.':
        'Giá trị trả về `Result<T, E>`: throw một `Error` JS khi là `Err`; một kiểu lỗi đồng thời là `AsRef<str>` sẽ đặt chuỗi đó vào `error.code`.',
    '`impl Display`: `toString()`.': '`impl Display`: `toString()`.',
    'free `pub fn`: plain exported function.': '`pub fn` tự do: hàm được export thông thường.',
    "`&OtherClass` params: pass the other class's instance.": 'Tham số `&OtherClass`: truyền instance của class kia.',
    '`&[u8]` / `&[f64]` params: `Uint8Array` / `Float64Array`, read in place on native runtimes and copied once into wasm memory; a subarray keeps its offset, another typed array or a plain array is converted, anything else throws.':
        'Tham số `&[u8]` / `&[f64]`: `Uint8Array` / `Float64Array`, được đọc tại chỗ trên runtime native và sao chép một lần vào bộ nhớ wasm; một subarray giữ nguyên offset, một typed array khác hoặc mảng thông thường được chuyển đổi, mọi thứ khác sẽ throw.',
    '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (one copy each way).':
        '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (sao chép một lần mỗi chiều).',
    "`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuples: JS array (deep copy); a fixed array needs a literal length of at most 32 (serde's limit), so `[u8; 64]` or `[u8; SIZE]` leaves the function out.":
        '`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuple: mảng JS (sao chép sâu); một mảng cố định cần độ dài dạng literal tối đa 32 (giới hạn của serde), nên `[u8; 64]` hoặc `[u8; SIZE]` khiến hàm bị bỏ qua.',
    '`HashMap`/`BTreeMap` with string keys: JS object (deep copy).':
        '`HashMap`/`BTreeMap` có key là chuỗi: object JS (sao chép sâu).',
    '`HashSet`/`BTreeSet`: a JS `Set` is accepted; returns come back as an array.':
        '`HashSet`/`BTreeSet`: nhận một `Set` JS; giá trị trả về đến dưới dạng mảng.',
    '`impl Iterator<Item = T>` return: the collected array.':
        'Giá trị trả về `impl Iterator<Item = T>`: mảng đã được thu thập.',
    '`Option<collection>`: the array/object, or `null`.': '`Option<collection>`: mảng/object, hoặc `null`.',
    'a struct that derives `Serialize` + `Deserialize`: plain JS object (data, not a class - its methods stay native).':
        'struct derive `Serialize` + `Deserialize`: object JS thuần (dữ liệu, không phải class; các phương thức của nó vẫn ở phía native).',
    "a data-carrying `enum` that derives them: serde's own representation (`{ Variant: value }`), reshaped by serde attributes.":
        '`enum` mang dữ liệu derive chúng: dạng biểu diễn riêng của serde (`{ Variant: value }`), được định hình lại bởi các attribute của serde.',
    '`Option<record>` / `Option<value object>`: the object, or `null`.':
        '`Option<record>` / `Option<value object>`: object đó, hoặc `null`.',
    'a struct inside a collection: needs `#[derive(Serialize, Deserialize)]`; it travels as JSON.':
        'struct bên trong một collection: cần `#[derive(Serialize, Deserialize)]`; nó được truyền dưới dạng JSON.',
    '`serde_json::Value` params and returns: real JS values (objects/arrays/primitives), deep-copied at the boundary.':
        'Tham số và giá trị trả về `serde_json::Value`: giá trị JS thực sự (object/mảng/kiểu nguyên thủy), được sao chép sâu tại ranh giới.',
    '`Arc<Class>` factories, params and returns: shared ownership: several JS handles co-own one instance, the last `delete()` frees it (shared classes use `&self` methods and Arc factories).':
        'Factory, tham số và giá trị trả về `Arc<Class>`: sở hữu chung: nhiều handle JS cùng sở hữu một instance, lần `delete()` cuối cùng giải phóng nó (class dùng chung dùng phương thức `&self` và factory Arc).',
    '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` parameter: a JS function; the Rust side calls it back during the call (arguments and result: numbers, booleans, strings).':
        'Tham số `impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>`: một hàm JS; phía Rust gọi lại nó trong lúc lời gọi diễn ra (đối số và kết quả: số, boolean, chuỗi).',
    '`embind_rs::JsValue` / `JsFunction` params and returns: live JS values by identity (no copy) and callbacks into JS; a JS throw surfaces as `Err` (import them from `embind_rs`, the one engine import in user code).':
        'Tham số và giá trị trả về `embind_rs::JsValue` / `JsFunction`: giá trị JS sống theo định danh (không sao chép) và callback vào JS; một lần throw của JS hiện ra dưới dạng `Err` (import chúng từ `embind_rs`, import engine duy nhất trong code của người dùng).',
    "`#[cfg]` attributes are read against the crate's enabled features: an item behind a feature you enabled is bound, one behind a disabled feature is not, and one that only some targets compile (`target_arch`, `target_os` and the like) is left out on every target, so one bridge builds everywhere. An enum whose implicit discriminants would shift with such a variant is left out as a whole.":
        'Các attribute `#[cfg]` được đọc theo các feature đã bật của crate: một mục nằm sau feature bạn đã bật có binding, mục nằm sau feature bị tắt thì không, và một mục chỉ một số target biên dịch (`target_arch`, `target_os` và các thứ tương tự) bị bỏ qua trên mọi target, để một cầu nối build được ở mọi nơi. Một enum có discriminant ngầm định sẽ bị dịch chuyển bởi một variant như vậy sẽ bị bỏ qua toàn bộ.',
    "A struct generic over a single `std::io::Write` or `std::io::Read` parameter becomes a stream class over bytes held in memory. Its constructor takes the arguments of `new` other than the stream. A writer's `write(bytes)` and `flush()` return the output that call produced, which can be empty while the encoder buffers; a method that consumes the writer and hands the `W` back, such as `finish()`, returns the rest and ends the stream. A reader is built from the whole input as a `Uint8Array` and offers `read(max)`, which returns fewer than `max` bytes only at the end, and `readAll()`. The type's other `&self` and `&mut self` methods stay callable, and a call on an ended stream throws `<Name> is finished`:":
        'Một struct generic theo một tham số `std::io::Write` hoặc `std::io::Read` duy nhất trở thành một class stream trên các byte được giữ trong bộ nhớ. Constructor của nó nhận các đối số của `new` ngoài stream. `write(bytes)` và `flush()` của một writer trả về đầu ra mà lời gọi đó tạo ra, có thể rỗng trong lúc encoder đang đệm; một phương thức tiêu thụ writer và trả lại `W`, như `finish()`, trả về phần còn lại và kết thúc stream. Một reader được tạo từ toàn bộ đầu vào dưới dạng `Uint8Array` và cung cấp `read(max)`, thứ chỉ trả về ít hơn `max` byte khi đến cuối, và `readAll()`. Các phương thức `&self` và `&mut self` khác của kiểu đó vẫn gọi được, và một lời gọi trên stream đã kết thúc sẽ throw `<Name> is finished`:',
    "The in-memory input also satisfies a reader's `BufRead` and `Seek` bounds. A writer bound beyond `Write`, `Send`, `Sync` and `'static` (a writer that must also `Seek`, for one) has no in-memory stand-in, so that type is left out.":
        "Đầu vào trong bộ nhớ cũng thỏa mãn các bound `BufRead` và `Seek` của reader. Một writer có bound ngoài `Write`, `Send`, `Sync` và `'static` (chẳng hạn một writer cũng phải `Seek`) không có thứ thay thế trong bộ nhớ, nên kiểu đó bị bỏ qua.",
    "On a native runtime a `&[u8]` or `&[f64]` parameter is the caller's own buffer for the length of the call: a callback the call makes must not write to, transfer or shrink that buffer.":
        'Trên runtime native, một tham số `&[u8]` hoặc `&[f64]` là chính buffer của bên gọi trong suốt lời gọi: một callback mà lời gọi thực hiện không được ghi vào, chuyển giao hay thu nhỏ buffer đó.',
    '`JsValue`/`JsFunction` need a synchronous runtime: native JSI, or wasm `st` on the main thread. Behind a worker (`useWorker: true`, the browser default), functions cannot cross the boundary and identity does not survive structured cloning, so use `serde_json::Value` there.':
        '`JsValue`/`JsFunction` cần một runtime đồng bộ: JSI native, hoặc wasm `st` trên thread chính. Phía sau một worker (`useWorker: true`, mặc định của trình duyệt), hàm không đi qua được ranh giới và định danh không còn sau structured cloning, nên hãy dùng `serde_json::Value` ở đó.',
    'The full grammar, wire contract and builder API live in `extensions/rust/crate/README.md`.':
        'Toàn bộ ngữ pháp, hợp đồng truyền dữ liệu và API builder nằm trong `extensions/rust/crate/README.md`.',
    'A Rust panic inside a binding reaches JavaScript as an `Error` with the panic message. On wasm the instance is unusable afterwards: report the error and start a fresh module. Treat the error as a crash report, not a recoverable failure, as state is whatever the panic left behind.':
        'Một panic của Rust bên trong binding đến JavaScript dưới dạng `Error` kèm thông báo của panic. Trên wasm, instance không dùng được nữa sau đó: hãy báo lỗi và khởi động một module mới. Hãy coi lỗi đó như một báo cáo crash, không phải một lỗi có thể khôi phục, vì trạng thái là bất cứ thứ gì panic để lại.',
    "A wasm build that links Rust gets a 1 MiB stack, the size rustc's own wasm targets reserve; emscripten's default of 64 KiB is too small for crates that move large structs by value, and a wasm stack overflow overwrites memory instead of trapping. Debug builds also add `-sSTACK_OVERFLOW_CHECK=1`, so an overflow reports itself. A size in the config wins:":
        'Một bản build wasm có link Rust nhận stack 1 MiB, kích thước mà chính các target wasm của rustc dành sẵn; mặc định 64 KiB của emscripten quá nhỏ cho các crate di chuyển struct lớn theo giá trị, và tràn stack trên wasm ghi đè bộ nhớ thay vì trap. Các bản build debug còn thêm `-sSTACK_OVERFLOW_CHECK=1`, để một lần tràn tự báo lỗi. Kích thước trong cấu hình được ưu tiên:',
};
