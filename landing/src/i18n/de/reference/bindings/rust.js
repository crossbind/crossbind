// The reference's "Rust types" page (src/reference/pages/bindings/rust.js) in German, keyed by its English.
export default {
    'Rust types': 'Rust-Typen',
    'What plain Rust maps to in JavaScript.': 'Worauf reines Rust in JavaScript abgebildet wird.',
    'What plain Rust becomes in JavaScript: classes, methods, free functions and the types they take and return.':
        'Was aus reinem Rust in JavaScript wird: Klassen, Methoden, freie Funktionen und die Typen, die sie annehmen und zurückgeben.',
    '`struct` + `impl` methods: class with methods (`Type::new` → constructor).':
        '`struct` + `impl`-Methoden: Klasse mit Methoden (`Type::new` → Konstruktor).',
    'a struct with `Default` (derived or `impl Default`) and no `new`: a constructor with no arguments.':
        'ein Struct mit `Default` (abgeleitet oder `impl Default`) und ohne `new`: ein Konstruktor ohne Argumente.',
    'an associated fn that does not return `Self`: a static function on the class (`Class.name(..)`).':
        'eine assoziierte fn, die nicht `Self` zurückgibt: eine statische Funktion der Klasse (`Class.name(..)`).',
    'a method that takes `self` on a `Clone` or `Copy` struct: runs on a copy, so the JS instance keeps its value; a builder chain returns a new instance at each step.':
        'eine Methode, die `self` eines `Clone`- oder `Copy`-Structs annimmt: läuft auf einer Kopie, daher behält die JS-Instanz ihren Wert; eine Builder-Kette gibt bei jedem Schritt eine neue Instanz zurück.',
    'a struct passed by value (`fn new(params: Params)`): pass the instance; it is copied, so the struct must be `Clone` or `Copy`.':
        'ein als Wert übergebenes Struct (`fn new(params: Params)`): Übergib die Instanz; sie wird kopiert, daher muss das Struct `Clone` oder `Copy` sein.',
    'a struct generic over one `W: Write` or `R: Read` (`XzWriter<W>`, `XzReader<R>`): a stream class over bytes in memory (see below).':
        'ein Struct, das generisch über ein `W: Write` oder `R: Read` ist (`XzWriter<W>`, `XzReader<R>`): eine Stream-Klasse über Bytes im Speicher (siehe unten).',
    '`pub` fields on a class: JS properties (read and write).':
        '`pub`-Felder einer Klasse: JS-Eigenschaften (lesen und schreiben).',
    'a method returning `Self` or another class: a new JS instance the caller owns.':
        'eine Methode, die `Self` oder eine andere Klasse zurückgibt: eine neue JS-Instanz, die dem Aufrufer gehört.',
    'a method returning `&mut Self`: the same instance back, for chaining.':
        'eine Methode, die `&mut Self` zurückgibt: dieselbe Instanz zurück, zum Verketten.',
    '`fn x(&self) -> T` next to `fn set_x(&mut self, v: T)`: one JS property `x` (the setter must return nothing).':
        '`fn x(&self) -> T` neben `fn set_x(&mut self, v: T)`: eine JS-Eigenschaft `x` (der Setter darf nichts zurückgeben).',
    '`pub const` / `pub static` of i32, f64, bool or `&str`: module constant.':
        '`pub const` / `pub static` von i32, f64, bool oder `&str`: Modulkonstante.',
    '`&str` / `&String` params, `String` returns: JS strings.':
        '`&str`- / `&String`-Parameter, `String`-Rückgaben: JS-Strings.',
    "`&'static str` and `Cow<'_, str>` returns: JS strings (owned on the way out).":
        "`&'static str`- und `Cow<'_, str>`-Rückgaben: JS-Strings (auf dem Weg nach außen in eigenem Besitz).",
    '`i32` / `f64` / `bool`: number / boolean.': '`i32` / `f64` / `bool`: Number / Boolean.',
    '`i64` / `u64`: `BigInt` (both directions).': '`i64` / `u64`: `BigInt` (in beide Richtungen).',
    '`Option<T>` params and returns: `null`/`undefined` → `None` on the way in; `None` → `null` on the way out.':
        '`Option<T>`-Parameter und -Rückgaben: `null`/`undefined` → `None` auf dem Weg hinein; `None` → `null` auf dem Weg hinaus.',
    '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` params: a `BigInt` (or safe-integer number) or typed array, or `null`/`undefined` for `None`; parameters only.':
        '`Option<i64>`- / `Option<u64>`-, `Option<&[u8]>`- / `Option<&[f64]>`-Parameter: ein `BigInt` (oder eine Number im sicheren Ganzzahlbereich) oder ein Typed Array oder `null`/`undefined` für `None`; nur Parameter.',
    "`NonZeroU32`, `NonZeroU64` and the other `NonZero` integers as params, also inside `Option` where the plain integer's `Option` crosses: the integer (a `BigInt` for 64 bits); `0` throws before the call.":
        '`NonZeroU32`, `NonZeroU64` und die anderen `NonZero`-Ganzzahlen als Parameter, auch innerhalb von `Option`, wo das `Option` der einfachen Ganzzahl übergeben wird: die Ganzzahl (ein `BigInt` für 64 Bit); `0` wirft vor dem Aufruf.',
    '`Result<T, E>` returns: throws a JS `Error` on `Err`; an error type that is also `AsRef<str>` puts that string on `error.code`.':
        '`Result<T, E>`-Rückgaben: wirft bei `Err` einen JS-`Error`; ein Fehlertyp, der auch `AsRef<str>` ist, legt diesen String in `error.code`.',
    '`impl Display`: `toString()`.': '`impl Display`: `toString()`.',
    'free `pub fn`: plain exported function.': 'freie `pub fn`: einfache exportierte Funktion.',
    "`&OtherClass` params: pass the other class's instance.":
        '`&OtherClass`-Parameter: Übergib die Instanz der anderen Klasse.',
    '`&[u8]` / `&[f64]` params: `Uint8Array` / `Float64Array`, read in place on native runtimes and copied once into wasm memory; a subarray keeps its offset, another typed array or a plain array is converted, anything else throws.':
        '`&[u8]`- / `&[f64]`-Parameter: `Uint8Array` / `Float64Array`, in nativen Laufzeitumgebungen an Ort und Stelle gelesen und einmal in den wasm-Speicher kopiert; ein Subarray behält seinen Offset, ein anderes Typed Array oder ein einfaches Array wird umgewandelt, alles andere wirft.',
    '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (one copy each way).':
        '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (eine Kopie pro Richtung).',
    "`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuples: JS array (deep copy); a fixed array needs a literal length of at most 32 (serde's limit), so `[u8; 64]` or `[u8; SIZE]` leaves the function out.":
        '`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, Tupel: JS-Array (tiefe Kopie); ein Array fester Länge braucht eine literale Länge von höchstens 32 (die Grenze von serde), daher lässt `[u8; 64]` oder `[u8; SIZE]` die Funktion weg.',
    '`HashMap`/`BTreeMap` with string keys: JS object (deep copy).':
        '`HashMap`/`BTreeMap` mit String-Schlüsseln: JS-Objekt (tiefe Kopie).',
    '`HashSet`/`BTreeSet`: a JS `Set` is accepted; returns come back as an array.':
        '`HashSet`/`BTreeSet`: Ein JS-`Set` wird angenommen; Rückgaben kommen als Array zurück.',
    '`impl Iterator<Item = T>` return: the collected array.':
        '`impl Iterator<Item = T>`-Rückgabe: das gesammelte Array.',
    '`Option<collection>`: the array/object, or `null`.': '`Option<collection>`: das Array/Objekt oder `null`.',
    'a struct that derives `Serialize` + `Deserialize`: plain JS object (data, not a class - its methods stay native).':
        'ein Struct, das `Serialize` + `Deserialize` ableitet: einfaches JS-Objekt (Daten, keine Klasse – seine Methoden bleiben nativ).',
    "a data-carrying `enum` that derives them: serde's own representation (`{ Variant: value }`), reshaped by serde attributes.":
        'ein datentragendes `enum`, das sie ableitet: die eigene Darstellung von serde (`{ Variant: value }`), umgeformt durch serde-Attribute.',
    '`Option<record>` / `Option<value object>`: the object, or `null`.':
        '`Option<record>` / `Option<value object>`: das Objekt oder `null`.',
    'a struct inside a collection: needs `#[derive(Serialize, Deserialize)]`; it travels as JSON.':
        'ein Struct innerhalb einer Collection: braucht `#[derive(Serialize, Deserialize)]`; es wird als JSON übertragen.',
    '`serde_json::Value` params and returns: real JS values (objects/arrays/primitives), deep-copied at the boundary.':
        '`serde_json::Value`-Parameter und -Rückgaben: echte JS-Werte (Objekte/Arrays/Primitive), an der Grenze tief kopiert.',
    '`Arc<Class>` factories, params and returns: shared ownership: several JS handles co-own one instance, the last `delete()` frees it (shared classes use `&self` methods and Arc factories).':
        '`Arc<Class>`-Factorys, -Parameter und -Rückgaben: geteilter Besitz: Mehrere JS-Handles besitzen gemeinsam eine Instanz, das letzte `delete()` gibt sie frei (geteilte Klassen verwenden `&self`-Methoden und Arc-Factorys).',
    '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` parameter: a JS function; the Rust side calls it back during the call (arguments and result: numbers, booleans, strings).':
        '`impl Fn(..) -> R`- / `Box<dyn Fn(..) -> R>`-Parameter: eine JS-Funktion; die Rust-Seite ruft sie während des Aufrufs zurück (Argumente und Ergebnis: Zahlen, Booleans, Strings).',
    '`embind_rs::JsValue` / `JsFunction` params and returns: live JS values by identity (no copy) and callbacks into JS; a JS throw surfaces as `Err` (import them from `embind_rs`, the one engine import in user code).':
        '`embind_rs::JsValue`- / `JsFunction`-Parameter und -Rückgaben: lebende JS-Werte über ihre Identität (ohne Kopie) und Callbacks in JS; ein JS-throw erscheint als `Err` (importiere sie aus `embind_rs`, dem einen Engine-Import im Nutzercode).',
    "`#[cfg]` attributes are read against the crate's enabled features: an item behind a feature you enabled is bound, one behind a disabled feature is not, and one that only some targets compile (`target_arch`, `target_os` and the like) is left out on every target, so one bridge builds everywhere. An enum whose implicit discriminants would shift with such a variant is left out as a whole.":
        '`#[cfg]`-Attribute werden gegen die aktivierten Features des Crates gelesen: Ein Element hinter einem Feature, das du aktiviert hast, wird verfügbar, eines hinter einem deaktivierten Feature nicht, und eines, das nur manche Ziele kompilieren (`target_arch`, `target_os` und dergleichen), wird auf jedem Ziel weggelassen, sodass eine Bridge überall baut. Ein Enum, dessen implizite Diskriminanten sich mit einer solchen Variante verschieben würden, wird als Ganzes weggelassen.',
    "A struct generic over a single `std::io::Write` or `std::io::Read` parameter becomes a stream class over bytes held in memory. Its constructor takes the arguments of `new` other than the stream. A writer's `write(bytes)` and `flush()` return the output that call produced, which can be empty while the encoder buffers; a method that consumes the writer and hands the `W` back, such as `finish()`, returns the rest and ends the stream. A reader is built from the whole input as a `Uint8Array` and offers `read(max)`, which returns fewer than `max` bytes only at the end, and `readAll()`. The type's other `&self` and `&mut self` methods stay callable, and a call on an ended stream throws `<Name> is finished`:":
        'Ein Struct, das generisch über einen einzelnen `std::io::Write`- oder `std::io::Read`-Parameter ist, wird zu einer Stream-Klasse über Bytes im Speicher. Sein Konstruktor nimmt die Argumente von `new` außer dem Stream an. `write(bytes)` und `flush()` eines Writers geben die Ausgabe zurück, die dieser Aufruf erzeugt hat, die leer sein kann, während der Encoder puffert; eine Methode, die den Writer verbraucht und das `W` zurückgibt, etwa `finish()`, gibt den Rest zurück und beendet den Stream. Ein Reader wird aus der gesamten Eingabe als `Uint8Array` erstellt und bietet `read(max)`, das nur am Ende weniger als `max` Bytes zurückgibt, und `readAll()`. Die anderen `&self`- und `&mut self`-Methoden des Typs bleiben aufrufbar, und ein Aufruf auf einem beendeten Stream wirft `<Name> is finished`:',
    "The in-memory input also satisfies a reader's `BufRead` and `Seek` bounds. A writer bound beyond `Write`, `Send`, `Sync` and `'static` (a writer that must also `Seek`, for one) has no in-memory stand-in, so that type is left out.":
        "Die Eingabe im Speicher erfüllt auch die Schranken `BufRead` und `Seek` eines Readers. Für eine Writer-Schranke über `Write`, `Send`, `Sync` und `'static` hinaus (etwa ein Writer, der auch `Seek` können muss) gibt es keinen Ersatz im Speicher, daher wird dieser Typ weggelassen.",
    "On a native runtime a `&[u8]` or `&[f64]` parameter is the caller's own buffer for the length of the call: a callback the call makes must not write to, transfer or shrink that buffer.":
        'In einer nativen Laufzeitumgebung ist ein `&[u8]`- oder `&[f64]`-Parameter für die Dauer des Aufrufs der eigene Puffer des Aufrufers: Ein Callback, den der Aufruf auslöst, darf in diesen Puffer nicht schreiben, ihn nicht übertragen und nicht verkleinern.',
    '`JsValue`/`JsFunction` need a synchronous runtime: native JSI, or wasm `st` on the main thread. Behind a worker (`useWorker: true`, the browser default), functions cannot cross the boundary and identity does not survive structured cloning, so use `serde_json::Value` there.':
        '`JsValue`/`JsFunction` brauchen eine synchrone Laufzeitumgebung: natives JSI oder wasm `st` im Hauptthread. Hinter einem Worker (`useWorker: true`, der Standard im Browser) können Funktionen die Grenze nicht überqueren, und die Identität übersteht das strukturierte Klonen nicht, daher verwende dort `serde_json::Value`.',
    'The full grammar, wire contract and builder API live in `extensions/rust/crate/README.md`.':
        'Die vollständige Grammatik, der Übertragungsvertrag und die Builder-API stehen in `extensions/rust/crate/README.md`.',
    'A Rust panic inside a binding reaches JavaScript as an `Error` with the panic message. On wasm the instance is unusable afterwards: report the error and start a fresh module. Treat the error as a crash report, not a recoverable failure, as state is whatever the panic left behind.':
        'Ein Rust-Panic in einem Binding erreicht JavaScript als `Error` mit der Panic-Meldung. Unter wasm ist die Instanz danach unbrauchbar: Melde den Fehler und starte ein neues Modul. Behandle den Fehler als Absturzbericht, nicht als behebbaren Fehler, da der Zustand ist, was auch immer der Panic hinterlassen hat.',
    "A wasm build that links Rust gets a 1 MiB stack, the size rustc's own wasm targets reserve; emscripten's default of 64 KiB is too small for crates that move large structs by value, and a wasm stack overflow overwrites memory instead of trapping. Debug builds also add `-sSTACK_OVERFLOW_CHECK=1`, so an overflow reports itself. A size in the config wins:":
        'Ein wasm-Build, der Rust linkt, erhält einen Stack von 1 MiB, die Größe, die die eigenen wasm-Ziele von rustc reservieren; der Standard von emscripten mit 64 KiB ist zu klein für Crates, die große Structs als Wert bewegen, und ein Stack-Überlauf in wasm überschreibt Speicher, statt eine Trap auszulösen. Debug-Builds fügen außerdem `-sSTACK_OVERFLOW_CHECK=1` hinzu, sodass sich ein Überlauf selbst meldet. Eine Größe in der Konfiguration hat Vorrang:',
};
