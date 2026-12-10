// The reference's "Rust types" page (src/reference/pages/bindings/rust.js) in Spanish, keyed by its English.
export default {
    'Rust types': 'Tipos de Rust',
    'What plain Rust maps to in JavaScript.': 'A qué corresponde el Rust puro en JavaScript.',
    'What plain Rust becomes in JavaScript: classes, methods, free functions and the types they take and return.':
        'En qué se convierte el Rust puro en JavaScript: clases, métodos, funciones libres y los tipos que reciben y devuelven.',
    '`struct` + `impl` methods: class with methods (`Type::new` → constructor).':
        'Métodos de `struct` + `impl`: clase con métodos (`Type::new` → constructor).',
    'a struct with `Default` (derived or `impl Default`) and no `new`: a constructor with no arguments.':
        'un struct con `Default` (derivado o `impl Default`) y sin `new`: un constructor sin argumentos.',
    'an associated fn that does not return `Self`: a static function on the class (`Class.name(..)`).':
        'una fn asociada que no devuelve `Self`: una función estática de la clase (`Class.name(..)`).',
    'a method that takes `self` on a `Clone` or `Copy` struct: runs on a copy, so the JS instance keeps its value; a builder chain returns a new instance at each step.':
        'un método que recibe `self` en un struct `Clone` o `Copy`: se ejecuta sobre una copia, así que la instancia de JS conserva su valor; una cadena de builder devuelve una instancia nueva en cada paso.',
    'a struct passed by value (`fn new(params: Params)`): pass the instance; it is copied, so the struct must be `Clone` or `Copy`.':
        'un struct pasado por valor (`fn new(params: Params)`): pasa la instancia; se copia, así que el struct tiene que ser `Clone` o `Copy`.',
    'a struct generic over one `W: Write` or `R: Read` (`XzWriter<W>`, `XzReader<R>`): a stream class over bytes in memory (see below).':
        'un struct genérico sobre un `W: Write` o `R: Read` (`XzWriter<W>`, `XzReader<R>`): una clase de flujo sobre bytes en memoria (ver más abajo).',
    '`pub` fields on a class: JS properties (read and write).':
        'Campos `pub` de una clase: propiedades de JS (lectura y escritura).',
    'a method returning `Self` or another class: a new JS instance the caller owns.':
        'un método que devuelve `Self` u otra clase: una instancia de JS nueva de la que es dueño quien llama.',
    'a method returning `&mut Self`: the same instance back, for chaining.':
        'un método que devuelve `&mut Self`: la misma instancia de vuelta, para encadenar.',
    '`fn x(&self) -> T` next to `fn set_x(&mut self, v: T)`: one JS property `x` (the setter must return nothing).':
        '`fn x(&self) -> T` junto a `fn set_x(&mut self, v: T)`: una propiedad de JS `x` (el setter no debe devolver nada).',
    '`pub const` / `pub static` of i32, f64, bool or `&str`: module constant.':
        '`pub const` / `pub static` de i32, f64, bool o `&str`: constante del módulo.',
    '`&str` / `&String` params, `String` returns: JS strings.':
        'Parámetros `&str` / `&String`, retornos `String`: strings de JS.',
    "`&'static str` and `Cow<'_, str>` returns: JS strings (owned on the way out).":
        "Retornos `&'static str` y `Cow<'_, str>`: strings de JS (con propiedad a la salida).",
    '`i32` / `f64` / `bool`: number / boolean.': '`i32` / `f64` / `bool`: number / boolean.',
    '`i64` / `u64`: `BigInt` (both directions).': '`i64` / `u64`: `BigInt` (en ambos sentidos).',
    '`Option<T>` params and returns: `null`/`undefined` → `None` on the way in; `None` → `null` on the way out.':
        'Parámetros y retornos `Option<T>`: `null`/`undefined` → `None` a la entrada; `None` → `null` a la salida.',
    '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` params: a `BigInt` (or safe-integer number) or typed array, or `null`/`undefined` for `None`; parameters only.':
        'Parámetros `Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>`: un `BigInt` (o un number entero seguro) o un typed array, o `null`/`undefined` para `None`; solo parámetros.',
    "`NonZeroU32`, `NonZeroU64` and the other `NonZero` integers as params, also inside `Option` where the plain integer's `Option` crosses: the integer (a `BigInt` for 64 bits); `0` throws before the call.":
        '`NonZeroU32`, `NonZeroU64` y los demás enteros `NonZero` como parámetros, también dentro de `Option` donde pasa el `Option` del entero simple: el entero (un `BigInt` para 64 bits); `0` lanza una excepción antes de la llamada.',
    '`Result<T, E>` returns: throws a JS `Error` on `Err`; an error type that is also `AsRef<str>` puts that string on `error.code`.':
        'Retornos `Result<T, E>`: lanza un `Error` de JS con `Err`; un tipo de error que además es `AsRef<str>` pone ese string en `error.code`.',
    '`impl Display`: `toString()`.': '`impl Display`: `toString()`.',
    'free `pub fn`: plain exported function.': '`pub fn` libre: función exportada simple.',
    "`&OtherClass` params: pass the other class's instance.":
        'Parámetros `&OtherClass`: pasa la instancia de la otra clase.',
    '`&[u8]` / `&[f64]` params: `Uint8Array` / `Float64Array`, read in place on native runtimes and copied once into wasm memory; a subarray keeps its offset, another typed array or a plain array is converted, anything else throws.':
        'Parámetros `&[u8]` / `&[f64]`: `Uint8Array` / `Float64Array`, que se leen en su sitio en los entornos de ejecución nativos y se copian una vez en la memoria de wasm; un subarray conserva su desplazamiento, otro typed array o un array simple se convierte, y cualquier otra cosa lanza una excepción.',
    '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (one copy each way).':
        '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (una copia en cada sentido).',
    "`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuples: JS array (deep copy); a fixed array needs a literal length of at most 32 (serde's limit), so `[u8; 64]` or `[u8; SIZE]` leaves the function out.":
        '`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuplas: array de JS (copia profunda); un array fijo necesita una longitud literal de 32 como máximo (el límite de serde), así que `[u8; 64]` o `[u8; SIZE]` hace que se omita la función.',
    '`HashMap`/`BTreeMap` with string keys: JS object (deep copy).':
        '`HashMap`/`BTreeMap` con claves de string: objeto de JS (copia profunda).',
    '`HashSet`/`BTreeSet`: a JS `Set` is accepted; returns come back as an array.':
        '`HashSet`/`BTreeSet`: se acepta un `Set` de JS; los retornos vuelven como array.',
    '`impl Iterator<Item = T>` return: the collected array.': 'Retorno `impl Iterator<Item = T>`: el array recopilado.',
    '`Option<collection>`: the array/object, or `null`.': '`Option<collection>`: el array/objeto, o `null`.',
    'a struct that derives `Serialize` + `Deserialize`: plain JS object (data, not a class - its methods stay native).':
        'un struct que deriva `Serialize` + `Deserialize`: objeto de JS simple (datos, no una clase; sus métodos se quedan en nativo).',
    "a data-carrying `enum` that derives them: serde's own representation (`{ Variant: value }`), reshaped by serde attributes.":
        'un `enum` con datos que los deriva: la representación propia de serde (`{ Variant: value }`), adaptada por los atributos de serde.',
    '`Option<record>` / `Option<value object>`: the object, or `null`.':
        '`Option<record>` / `Option<value object>`: el objeto, o `null`.',
    'a struct inside a collection: needs `#[derive(Serialize, Deserialize)]`; it travels as JSON.':
        'un struct dentro de una colección: necesita `#[derive(Serialize, Deserialize)]`; viaja como JSON.',
    '`serde_json::Value` params and returns: real JS values (objects/arrays/primitives), deep-copied at the boundary.':
        'Parámetros y retornos `serde_json::Value`: valores reales de JS (objetos/arrays/primitivos), copiados en profundidad en la frontera.',
    '`Arc<Class>` factories, params and returns: shared ownership: several JS handles co-own one instance, the last `delete()` frees it (shared classes use `&self` methods and Arc factories).':
        'Fábricas, parámetros y retornos `Arc<Class>`: propiedad compartida: varios handles de JS comparten una instancia, y el último `delete()` la libera (las clases compartidas usan métodos `&self` y fábricas Arc).',
    '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` parameter: a JS function; the Rust side calls it back during the call (arguments and result: numbers, booleans, strings).':
        'Parámetro `impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>`: una función de JS; el lado de Rust la llama durante la llamada (argumentos y resultado: números, booleanos, strings).',
    '`embind_rs::JsValue` / `JsFunction` params and returns: live JS values by identity (no copy) and callbacks into JS; a JS throw surfaces as `Err` (import them from `embind_rs`, the one engine import in user code).':
        'Parámetros y retornos `embind_rs::JsValue` / `JsFunction`: valores de JS vivos por identidad (sin copia) y callbacks a JS; una excepción de JS aparece como `Err` (impórtalos de `embind_rs`, la única importación del motor en el código de usuario).',
    "`#[cfg]` attributes are read against the crate's enabled features: an item behind a feature you enabled is bound, one behind a disabled feature is not, and one that only some targets compile (`target_arch`, `target_os` and the like) is left out on every target, so one bridge builds everywhere. An enum whose implicit discriminants would shift with such a variant is left out as a whole.":
        'Los atributos `#[cfg]` se leen según las features habilitadas del crate: un elemento detrás de una feature que habilitaste se expone, uno detrás de una feature desactivada no, y uno que solo compilan algunos destinos (`target_arch`, `target_os` y similares) se omite en todos los destinos, para que un mismo puente se compile en todas partes. Un enum cuyos discriminantes implícitos se desplazarían con una variante así se omite entero.',
    "A struct generic over a single `std::io::Write` or `std::io::Read` parameter becomes a stream class over bytes held in memory. Its constructor takes the arguments of `new` other than the stream. A writer's `write(bytes)` and `flush()` return the output that call produced, which can be empty while the encoder buffers; a method that consumes the writer and hands the `W` back, such as `finish()`, returns the rest and ends the stream. A reader is built from the whole input as a `Uint8Array` and offers `read(max)`, which returns fewer than `max` bytes only at the end, and `readAll()`. The type's other `&self` and `&mut self` methods stay callable, and a call on an ended stream throws `<Name> is finished`:":
        'Un struct genérico sobre un único parámetro `std::io::Write` o `std::io::Read` se convierte en una clase de flujo sobre bytes en memoria. Su constructor recibe los argumentos de `new` salvo el flujo. `write(bytes)` y `flush()` de un writer devuelven la salida que produjo esa llamada, que puede estar vacía mientras el codificador acumula en el búfer; un método que consume el writer y devuelve el `W`, como `finish()`, devuelve el resto y termina el flujo. Un reader se crea a partir de toda la entrada como `Uint8Array` y ofrece `read(max)`, que devuelve menos de `max` bytes solo al final, y `readAll()`. Los demás métodos `&self` y `&mut self` del tipo se pueden seguir llamando, y una llamada sobre un flujo terminado lanza `<Name> is finished`:',
    "The in-memory input also satisfies a reader's `BufRead` and `Seek` bounds. A writer bound beyond `Write`, `Send`, `Sync` and `'static` (a writer that must also `Seek`, for one) has no in-memory stand-in, so that type is left out.":
        "La entrada en memoria también cumple los límites `BufRead` y `Seek` de un reader. Un writer con límites más allá de `Write`, `Send`, `Sync` y `'static` (por ejemplo, un writer que también deba implementar `Seek`) no tiene sustituto en memoria, así que ese tipo se omite.",
    "On a native runtime a `&[u8]` or `&[f64]` parameter is the caller's own buffer for the length of the call: a callback the call makes must not write to, transfer or shrink that buffer.":
        'En un entorno de ejecución nativo, un parámetro `&[u8]` o `&[f64]` es el propio búfer de quien llama durante la llamada: un callback que hace la llamada no debe escribir en ese búfer, transferirlo ni reducirlo.',
    '`JsValue`/`JsFunction` need a synchronous runtime: native JSI, or wasm `st` on the main thread. Behind a worker (`useWorker: true`, the browser default), functions cannot cross the boundary and identity does not survive structured cloning, so use `serde_json::Value` there.':
        '`JsValue`/`JsFunction` necesitan un entorno de ejecución síncrono: JSI nativo, o wasm `st` en el hilo principal. Detrás de un worker (`useWorker: true`, la opción predeterminada del navegador), las funciones no pueden cruzar la frontera y la identidad no sobrevive al clonado estructurado, así que usa `serde_json::Value` allí.',
    'The full grammar, wire contract and builder API live in `extensions/rust/crate/README.md`.':
        'La gramática completa, el contrato de transmisión y la API del builder están en `extensions/rust/crate/README.md`.',
    'A Rust panic inside a binding reaches JavaScript as an `Error` with the panic message. On wasm the instance is unusable afterwards: report the error and start a fresh module. Treat the error as a crash report, not a recoverable failure, as state is whatever the panic left behind.':
        'Un panic de Rust dentro de un binding llega a JavaScript como un `Error` con el mensaje del panic. En wasm, la instancia queda inutilizable después: informa del error e inicia un módulo nuevo. Trata el error como un informe de fallo, no como un error recuperable, ya que el estado es el que dejó el panic.',
    "A wasm build that links Rust gets a 1 MiB stack, the size rustc's own wasm targets reserve; emscripten's default of 64 KiB is too small for crates that move large structs by value, and a wasm stack overflow overwrites memory instead of trapping. Debug builds also add `-sSTACK_OVERFLOW_CHECK=1`, so an overflow reports itself. A size in the config wins:":
        'Una compilación wasm que enlaza Rust recibe una pila de 1 MiB, el tamaño que reservan los propios destinos wasm de rustc; los 64 KiB predeterminados de emscripten son demasiado pocos para crates que mueven structs grandes por valor, y un desbordamiento de pila en wasm sobrescribe memoria en lugar de detenerse con un trap. Las compilaciones de depuración también añaden `-sSTACK_OVERFLOW_CHECK=1`, para que un desbordamiento se notifique. Un tamaño en la configuración tiene prioridad:',
};
