// The reference's "Rust types" page (src/reference/pages/bindings/rust.js) in Italian, keyed by its English.
export default {
    'Rust types': 'Tipi Rust',
    'What plain Rust maps to in JavaScript.': 'A cosa corrisponde il Rust puro in JavaScript.',
    'What plain Rust becomes in JavaScript: classes, methods, free functions and the types they take and return.':
        'Cosa diventa il Rust puro in JavaScript: classi, metodi, funzioni non membro e i tipi che accettano e restituiscono.',
    '`struct` + `impl` methods: class with methods (`Type::new` → constructor).':
        'metodi `struct` + `impl`: classe con metodi (`Type::new` → costruttore).',
    'a struct with `Default` (derived or `impl Default`) and no `new`: a constructor with no arguments.':
        'una struct con `Default` (derivato o `impl Default`) e senza `new`: un costruttore senza argomenti.',
    'an associated fn that does not return `Self`: a static function on the class (`Class.name(..)`).':
        'una fn associata che non restituisce `Self`: una funzione statica sulla classe (`Class.name(..)`).',
    'a method that takes `self` on a `Clone` or `Copy` struct: runs on a copy, so the JS instance keeps its value; a builder chain returns a new instance at each step.':
        'un metodo che accetta `self` su una struct `Clone` o `Copy`: viene eseguito su una copia, quindi l’istanza JS mantiene il suo valore; una catena builder restituisce una nuova istanza a ogni passaggio.',
    'a struct passed by value (`fn new(params: Params)`): pass the instance; it is copied, so the struct must be `Clone` or `Copy`.':
        'una struct passata per valore (`fn new(params: Params)`): passa l’istanza; viene copiata, quindi la struct deve essere `Clone` o `Copy`.',
    'a struct generic over one `W: Write` or `R: Read` (`XzWriter<W>`, `XzReader<R>`): a stream class over bytes in memory (see below).':
        'una struct generica su un solo `W: Write` o `R: Read` (`XzWriter<W>`, `XzReader<R>`): una classe stream su byte in memoria (vedi sotto).',
    '`pub` fields on a class: JS properties (read and write).':
        'campi `pub` su una classe: proprietà JS (lettura e scrittura).',
    'a method returning `Self` or another class: a new JS instance the caller owns.':
        'un metodo che restituisce `Self` o un’altra classe: una nuova istanza JS di cui è proprietario il chiamante.',
    'a method returning `&mut Self`: the same instance back, for chaining.':
        'un metodo che restituisce `&mut Self`: la stessa istanza, per il concatenamento.',
    '`fn x(&self) -> T` next to `fn set_x(&mut self, v: T)`: one JS property `x` (the setter must return nothing).':
        '`fn x(&self) -> T` accanto a `fn set_x(&mut self, v: T)`: un’unica proprietà JS `x` (il setter non deve restituire nulla).',
    '`pub const` / `pub static` of i32, f64, bool or `&str`: module constant.':
        '`pub const` / `pub static` di i32, f64, bool o `&str`: costante del modulo.',
    '`&str` / `&String` params, `String` returns: JS strings.':
        'parametri `&str` / `&String`, valori restituiti `String`: stringhe JS.',
    "`&'static str` and `Cow<'_, str>` returns: JS strings (owned on the way out).":
        "valori restituiti `&'static str` e `Cow<'_, str>`: stringhe JS (possedute in uscita).",
    '`i32` / `f64` / `bool`: number / boolean.': '`i32` / `f64` / `bool`: numero / booleano.',
    '`i64` / `u64`: `BigInt` (both directions).': '`i64` / `u64`: `BigInt` (in entrambe le direzioni).',
    '`Option<T>` params and returns: `null`/`undefined` → `None` on the way in; `None` → `null` on the way out.':
        'parametri e valori restituiti `Option<T>`: `null`/`undefined` → `None` in entrata; `None` → `null` in uscita.',
    '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` params: a `BigInt` (or safe-integer number) or typed array, or `null`/`undefined` for `None`; parameters only.':
        'parametri `Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>`: un `BigInt` (o un numero intero sicuro) o un array tipizzato, oppure `null`/`undefined` per `None`; solo parametri.',
    "`NonZeroU32`, `NonZeroU64` and the other `NonZero` integers as params, also inside `Option` where the plain integer's `Option` crosses: the integer (a `BigInt` for 64 bits); `0` throws before the call.":
        '`NonZeroU32`, `NonZeroU64` e gli altri interi `NonZero` come parametri, anche dentro `Option` dove passa l’`Option` dell’intero semplice: l’intero (un `BigInt` per 64 bit); `0` lancia un errore prima della chiamata.',
    '`Result<T, E>` returns: throws a JS `Error` on `Err`; an error type that is also `AsRef<str>` puts that string on `error.code`.':
        'valori restituiti `Result<T, E>`: lancia un `Error` JS su `Err`; un tipo di errore che è anche `AsRef<str>` mette quella stringa in `error.code`.',
    '`impl Display`: `toString()`.': '`impl Display`: `toString()`.',
    'free `pub fn`: plain exported function.': '`pub fn` non membro: semplice funzione esportata.',
    "`&OtherClass` params: pass the other class's instance.":
        'parametri `&OtherClass`: passa l’istanza dell’altra classe.',
    '`&[u8]` / `&[f64]` params: `Uint8Array` / `Float64Array`, read in place on native runtimes and copied once into wasm memory; a subarray keeps its offset, another typed array or a plain array is converted, anything else throws.':
        'parametri `&[u8]` / `&[f64]`: `Uint8Array` / `Float64Array`, letti sul posto negli ambienti di esecuzione nativi e copiati una volta nella memoria wasm; un subarray mantiene il suo offset, un altro array tipizzato o un array semplice viene convertito, qualsiasi altra cosa lancia un errore.',
    '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (one copy each way).':
        '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (una copia per direzione).',
    "`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuples: JS array (deep copy); a fixed array needs a literal length of at most 32 (serde's limit), so `[u8; 64]` or `[u8; SIZE]` leaves the function out.":
        '`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuple: array JS (copia profonda); un array fisso richiede una lunghezza letterale di al massimo 32 (il limite di serde), quindi `[u8; 64]` o `[u8; SIZE]` esclude la funzione.',
    '`HashMap`/`BTreeMap` with string keys: JS object (deep copy).':
        '`HashMap`/`BTreeMap` con chiavi stringa: oggetto JS (copia profonda).',
    '`HashSet`/`BTreeSet`: a JS `Set` is accepted; returns come back as an array.':
        '`HashSet`/`BTreeSet`: viene accettato un `Set` JS; i valori restituiti tornano come array.',
    '`impl Iterator<Item = T>` return: the collected array.':
        'valore restituito `impl Iterator<Item = T>`: l’array raccolto.',
    '`Option<collection>`: the array/object, or `null`.': '`Option<collection>`: l’array/oggetto, o `null`.',
    'a struct that derives `Serialize` + `Deserialize`: plain JS object (data, not a class - its methods stay native).':
        'una struct che deriva `Serialize` + `Deserialize`: oggetto JS semplice (dati, non una classe - i suoi metodi restano nativi).',
    "a data-carrying `enum` that derives them: serde's own representation (`{ Variant: value }`), reshaped by serde attributes.":
        'un `enum` con dati che li deriva: la rappresentazione propria di serde (`{ Variant: value }`), modificata dagli attributi serde.',
    '`Option<record>` / `Option<value object>`: the object, or `null`.':
        '`Option<record>` / `Option<value object>`: l’oggetto, o `null`.',
    'a struct inside a collection: needs `#[derive(Serialize, Deserialize)]`; it travels as JSON.':
        'una struct dentro una collezione: richiede `#[derive(Serialize, Deserialize)]`; viaggia come JSON.',
    '`serde_json::Value` params and returns: real JS values (objects/arrays/primitives), deep-copied at the boundary.':
        'parametri e valori restituiti `serde_json::Value`: veri valori JS (oggetti/array/primitivi), copiati in profondità al confine.',
    '`Arc<Class>` factories, params and returns: shared ownership: several JS handles co-own one instance, the last `delete()` frees it (shared classes use `&self` methods and Arc factories).':
        'factory, parametri e valori restituiti `Arc<Class>`: proprietà condivisa: più handle JS sono comproprietari di un’istanza, l’ultimo `delete()` la libera (le classi condivise usano metodi `&self` e factory Arc).',
    '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` parameter: a JS function; the Rust side calls it back during the call (arguments and result: numbers, booleans, strings).':
        'parametro `impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>`: una funzione JS; il lato Rust la richiama durante la chiamata (argomenti e risultato: numeri, booleani, stringhe).',
    '`embind_rs::JsValue` / `JsFunction` params and returns: live JS values by identity (no copy) and callbacks into JS; a JS throw surfaces as `Err` (import them from `embind_rs`, the one engine import in user code).':
        'parametri e valori restituiti `embind_rs::JsValue` / `JsFunction`: valori JS vivi per identità (nessuna copia) e callback verso JS; un throw JS emerge come `Err` (importali da `embind_rs`, l’unico import del motore nel codice utente).',
    "`#[cfg]` attributes are read against the crate's enabled features: an item behind a feature you enabled is bound, one behind a disabled feature is not, and one that only some targets compile (`target_arch`, `target_os` and the like) is left out on every target, so one bridge builds everywhere. An enum whose implicit discriminants would shift with such a variant is left out as a whole.":
        'Gli attributi (attribute) `#[cfg]` vengono letti in base alle feature abilitate del crate: un elemento dietro una feature che hai abilitato viene esposto, uno dietro una feature disabilitata no, e uno che solo alcuni target compilano (`target_arch`, `target_os` e simili) viene escluso su ogni target, così un solo bridge si compila ovunque. Un enum i cui discriminanti impliciti si sposterebbero con una tale variante viene escluso per intero.',
    "A struct generic over a single `std::io::Write` or `std::io::Read` parameter becomes a stream class over bytes held in memory. Its constructor takes the arguments of `new` other than the stream. A writer's `write(bytes)` and `flush()` return the output that call produced, which can be empty while the encoder buffers; a method that consumes the writer and hands the `W` back, such as `finish()`, returns the rest and ends the stream. A reader is built from the whole input as a `Uint8Array` and offers `read(max)`, which returns fewer than `max` bytes only at the end, and `readAll()`. The type's other `&self` and `&mut self` methods stay callable, and a call on an ended stream throws `<Name> is finished`:":
        'Una struct generica su un singolo parametro `std::io::Write` o `std::io::Read` diventa una classe stream su byte tenuti in memoria. Il suo costruttore accetta gli argomenti di `new` diversi dallo stream. `write(bytes)` e `flush()` di un writer restituiscono l’output prodotto da quella chiamata, che può essere vuoto mentre l’encoder accumula nel buffer; un metodo che consuma il writer e restituisce il `W`, come `finish()`, restituisce il resto e termina lo stream. Un reader si crea dall’intero input come `Uint8Array` e offre `read(max)`, che restituisce meno di `max` byte solo alla fine, e `readAll()`. Gli altri metodi `&self` e `&mut self` del tipo restano richiamabili, e una chiamata su uno stream terminato lancia `<Name> is finished`:',
    "The in-memory input also satisfies a reader's `BufRead` and `Seek` bounds. A writer bound beyond `Write`, `Send`, `Sync` and `'static` (a writer that must also `Seek`, for one) has no in-memory stand-in, so that type is left out.":
        "L’input in memoria soddisfa anche i vincoli `BufRead` e `Seek` di un reader. Un writer con vincoli oltre `Write`, `Send`, `Sync` e `'static` (per esempio un writer che deve anche supportare `Seek`) non ha un sostituto in memoria, quindi quel tipo viene escluso.",
    "On a native runtime a `&[u8]` or `&[f64]` parameter is the caller's own buffer for the length of the call: a callback the call makes must not write to, transfer or shrink that buffer.":
        'In un ambiente di esecuzione nativo un parametro `&[u8]` o `&[f64]` è il buffer stesso del chiamante per la durata della chiamata: una callback eseguita dalla chiamata non deve scrivere in quel buffer, trasferirlo o ridurlo.',
    '`JsValue`/`JsFunction` need a synchronous runtime: native JSI, or wasm `st` on the main thread. Behind a worker (`useWorker: true`, the browser default), functions cannot cross the boundary and identity does not survive structured cloning, so use `serde_json::Value` there.':
        '`JsValue`/`JsFunction` richiedono un ambiente di esecuzione sincrono: JSI nativo, o wasm `st` sul thread principale. Dietro un worker (`useWorker: true`, l’impostazione predefinita del browser), le funzioni non possono attraversare il confine e l’identità non sopravvive alla clonazione strutturata, quindi lì usa `serde_json::Value`.',
    'The full grammar, wire contract and builder API live in `extensions/rust/crate/README.md`.':
        'La grammatica completa, il contratto di trasmissione e l’API builder si trovano in `extensions/rust/crate/README.md`.',
    'A Rust panic inside a binding reaches JavaScript as an `Error` with the panic message. On wasm the instance is unusable afterwards: report the error and start a fresh module. Treat the error as a crash report, not a recoverable failure, as state is whatever the panic left behind.':
        'Un panic Rust dentro un binding raggiunge JavaScript come un `Error` con il messaggio del panic. Su wasm l’istanza non è più utilizzabile dopo: segnala l’errore e avvia un nuovo modulo. Tratta l’errore come un report di arresto anomalo, non come un errore recuperabile, perché lo stato è quello che il panic ha lasciato.',
    "A wasm build that links Rust gets a 1 MiB stack, the size rustc's own wasm targets reserve; emscripten's default of 64 KiB is too small for crates that move large structs by value, and a wasm stack overflow overwrites memory instead of trapping. Debug builds also add `-sSTACK_OVERFLOW_CHECK=1`, so an overflow reports itself. A size in the config wins:":
        'Una build wasm che collega Rust riceve uno stack di 1 MiB, la dimensione che riservano i target wasm di rustc stesso; il valore predefinito di emscripten, 64 KiB, è troppo piccolo per i crate che spostano struct grandi per valore, e un overflow dello stack wasm sovrascrive la memoria invece di generare una trap. Le build di debug aggiungono anche `-sSTACK_OVERFLOW_CHECK=1`, così un overflow si segnala da sé. Una dimensione nella configurazione ha la precedenza:',
};
