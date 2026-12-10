// The reference's "Rust types" page (src/reference/pages/bindings/rust.js) in French, keyed by its English.
export default {
    'Rust types': 'Types Rust',
    'What plain Rust maps to in JavaScript.': 'Ce à quoi correspond le Rust pur en JavaScript.',
    'What plain Rust becomes in JavaScript: classes, methods, free functions and the types they take and return.':
        'Ce que devient le Rust pur en JavaScript\u00a0: classes, méthodes, fonctions libres et les types qu’elles prennent et renvoient.',
    '`struct` + `impl` methods: class with methods (`Type::new` → constructor).':
        'Méthodes `struct` + `impl`\u00a0: classe avec ses méthodes (`Type::new` → constructeur).',
    'a struct with `Default` (derived or `impl Default`) and no `new`: a constructor with no arguments.':
        'une structure avec `Default` (dérivé ou `impl Default`) et sans `new`\u00a0: un constructeur sans arguments.',
    'an associated fn that does not return `Self`: a static function on the class (`Class.name(..)`).':
        'une fn associée qui ne renvoie pas `Self`\u00a0: une fonction statique de la classe (`Class.name(..)`).',
    'a method that takes `self` on a `Clone` or `Copy` struct: runs on a copy, so the JS instance keeps its value; a builder chain returns a new instance at each step.':
        'une méthode qui prend `self` sur une structure `Clone` ou `Copy`\u00a0: s’exécute sur une copie, si bien que l’instance JS garde sa valeur\u202f; une chaîne de type builder renvoie une nouvelle instance à chaque étape.',
    'a struct passed by value (`fn new(params: Params)`): pass the instance; it is copied, so the struct must be `Clone` or `Copy`.':
        'une structure passée par valeur (`fn new(params: Params)`)\u00a0: passez l’instance\u202f; elle est copiée, donc la structure doit être `Clone` ou `Copy`.',
    'a struct generic over one `W: Write` or `R: Read` (`XzWriter<W>`, `XzReader<R>`): a stream class over bytes in memory (see below).':
        'une structure générique sur un seul `W: Write` ou `R: Read` (`XzWriter<W>`, `XzReader<R>`)\u00a0: une classe de flux sur des octets en mémoire (voir plus bas).',
    '`pub` fields on a class: JS properties (read and write).':
        'champs `pub` d’une classe\u00a0: propriétés JS (lecture et écriture).',
    'a method returning `Self` or another class: a new JS instance the caller owns.':
        'une méthode qui renvoie `Self` ou une autre classe\u00a0: une nouvelle instance JS que possède l’appelant.',
    'a method returning `&mut Self`: the same instance back, for chaining.':
        'une méthode qui renvoie `&mut Self`\u00a0: la même instance en retour, pour enchaîner les appels.',
    '`fn x(&self) -> T` next to `fn set_x(&mut self, v: T)`: one JS property `x` (the setter must return nothing).':
        '`fn x(&self) -> T` à côté de `fn set_x(&mut self, v: T)`\u00a0: une seule propriété JS `x` (le setter ne doit rien renvoyer).',
    '`pub const` / `pub static` of i32, f64, bool or `&str`: module constant.':
        '`pub const` / `pub static` de type i32, f64, bool ou `&str`\u00a0: constante du module.',
    '`&str` / `&String` params, `String` returns: JS strings.':
        'paramètres `&str` / `&String`, retours `String`\u00a0: chaînes JS.',
    "`&'static str` and `Cow<'_, str>` returns: JS strings (owned on the way out).":
        "retours `&'static str` et `Cow<'_, str>`\u00a0: chaînes JS (possédées à la sortie).",
    '`i32` / `f64` / `bool`: number / boolean.': '`i32` / `f64` / `bool`\u00a0: nombre / booléen.',
    '`i64` / `u64`: `BigInt` (both directions).': '`i64` / `u64`\u00a0: `BigInt` (dans les deux sens).',
    '`Option<T>` params and returns: `null`/`undefined` → `None` on the way in; `None` → `null` on the way out.':
        'paramètres et retours `Option<T>`\u00a0: `null`/`undefined` → `None` à l’entrée\u202f; `None` → `null` à la sortie.',
    '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` params: a `BigInt` (or safe-integer number) or typed array, or `null`/`undefined` for `None`; parameters only.':
        'paramètres `Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>`\u00a0: un `BigInt` (ou un nombre entier sûr) ou un tableau typé, ou `null`/`undefined` pour `None`\u202f; paramètres uniquement.',
    "`NonZeroU32`, `NonZeroU64` and the other `NonZero` integers as params, also inside `Option` where the plain integer's `Option` crosses: the integer (a `BigInt` for 64 bits); `0` throws before the call.":
        '`NonZeroU32`, `NonZeroU64` et les autres entiers `NonZero` en paramètres, aussi à l’intérieur d’une `Option` là où l’`Option` de l’entier simple passe\u00a0: l’entier (un `BigInt` pour 64 bits)\u202f; `0` lève une exception avant l’appel.',
    '`Result<T, E>` returns: throws a JS `Error` on `Err`; an error type that is also `AsRef<str>` puts that string on `error.code`.':
        'retours `Result<T, E>`\u00a0: lève une `Error` JS sur `Err`\u202f; un type d’erreur qui est aussi `AsRef<str>` place cette chaîne dans `error.code`.',
    '`impl Display`: `toString()`.': '`impl Display`\u00a0: `toString()`.',
    'free `pub fn`: plain exported function.': '`pub fn` libre\u00a0: simple fonction exportée.',
    "`&OtherClass` params: pass the other class's instance.":
        'paramètres `&OtherClass`\u00a0: passez l’instance de l’autre classe.',
    '`&[u8]` / `&[f64]` params: `Uint8Array` / `Float64Array`, read in place on native runtimes and copied once into wasm memory; a subarray keeps its offset, another typed array or a plain array is converted, anything else throws.':
        'paramètres `&[u8]` / `&[f64]`\u00a0: `Uint8Array` / `Float64Array`, lus sur place en natif et copiés une fois dans la mémoire wasm\u202f; un sous-tableau garde son décalage, un autre tableau typé ou un simple tableau est converti, toute autre valeur lève une exception.',
    '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (one copy each way).':
        '`Vec<u8>` / `Vec<f64>`\u00a0: `Uint8Array` / `Float64Array` (une copie dans chaque sens).',
    "`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuples: JS array (deep copy); a fixed array needs a literal length of at most 32 (serde's limit), so `[u8; 64]` or `[u8; SIZE]` leaves the function out.":
        '`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuples\u00a0: tableau JS (copie profonde)\u202f; un tableau de taille fixe demande une longueur littérale d’au plus 32 (la limite de serde)\u00a0: `[u8; 64]` ou `[u8; SIZE]` laisse donc la fonction de côté.',
    '`HashMap`/`BTreeMap` with string keys: JS object (deep copy).':
        '`HashMap`/`BTreeMap` à clés chaînes\u00a0: objet JS (copie profonde).',
    '`HashSet`/`BTreeSet`: a JS `Set` is accepted; returns come back as an array.':
        '`HashSet`/`BTreeSet`\u00a0: un `Set` JS est accepté\u202f; les retours reviennent sous forme de tableau.',
    '`impl Iterator<Item = T>` return: the collected array.':
        'retour `impl Iterator<Item = T>`\u00a0: le tableau collecté.',
    '`Option<collection>`: the array/object, or `null`.': '`Option<collection>`\u00a0: le tableau/l’objet, ou `null`.',
    'a struct that derives `Serialize` + `Deserialize`: plain JS object (data, not a class - its methods stay native).':
        'une structure qui dérive `Serialize` + `Deserialize`\u00a0: simple objet JS (des données, pas une classe\u00a0: ses méthodes restent natives).',
    "a data-carrying `enum` that derives them: serde's own representation (`{ Variant: value }`), reshaped by serde attributes.":
        'une `enum` porteuse de données qui les dérive\u00a0: la représentation propre à serde (`{ Variant: value }`), remodelée par les attributs serde.',
    '`Option<record>` / `Option<value object>`: the object, or `null`.':
        '`Option<record>` / `Option<value object>`\u00a0: l’objet, ou `null`.',
    'a struct inside a collection: needs `#[derive(Serialize, Deserialize)]`; it travels as JSON.':
        'une structure à l’intérieur d’une collection\u00a0: demande `#[derive(Serialize, Deserialize)]`\u202f; elle transite en JSON.',
    '`serde_json::Value` params and returns: real JS values (objects/arrays/primitives), deep-copied at the boundary.':
        'paramètres et retours `serde_json::Value`\u00a0: de vraies valeurs JS (objets/tableaux/primitives), copiées en profondeur à la frontière.',
    '`Arc<Class>` factories, params and returns: shared ownership: several JS handles co-own one instance, the last `delete()` frees it (shared classes use `&self` methods and Arc factories).':
        'fabriques, paramètres et retours `Arc<Class>`\u00a0: propriété partagée\u00a0: plusieurs handles JS possèdent ensemble une instance, le dernier `delete()` la libère (les classes partagées utilisent des méthodes `&self` et des fabriques Arc).',
    '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` parameter: a JS function; the Rust side calls it back during the call (arguments and result: numbers, booleans, strings).':
        'paramètre `impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>`\u00a0: une fonction JS\u202f; le côté Rust la rappelle pendant l’appel (arguments et résultat\u00a0: nombres, booléens, chaînes).',
    '`embind_rs::JsValue` / `JsFunction` params and returns: live JS values by identity (no copy) and callbacks into JS; a JS throw surfaces as `Err` (import them from `embind_rs`, the one engine import in user code).':
        'paramètres et retours `embind_rs::JsValue` / `JsFunction`\u00a0: des valeurs JS vivantes, par identité (sans copie), et des fonctions de rappel vers JS\u202f; une exception JS remonte sous forme d’`Err` (importez-les depuis `embind_rs`, le seul import du moteur dans votre code).',
    "`#[cfg]` attributes are read against the crate's enabled features: an item behind a feature you enabled is bound, one behind a disabled feature is not, and one that only some targets compile (`target_arch`, `target_os` and the like) is left out on every target, so one bridge builds everywhere. An enum whose implicit discriminants would shift with such a variant is left out as a whole.":
        'Les attributs `#[cfg]` sont lus selon les features activées de la crate\u00a0: un élément derrière une feature que vous avez activée est exposé, un élément derrière une feature désactivée ne l’est pas, et un élément que seules certaines cibles compilent (`target_arch`, `target_os` et autres) est omis sur toutes les cibles, afin qu’un même bridge se compile partout. Une enum dont les discriminants implicites se décaleraient avec une telle variante est omise en entier.',
    "A struct generic over a single `std::io::Write` or `std::io::Read` parameter becomes a stream class over bytes held in memory. Its constructor takes the arguments of `new` other than the stream. A writer's `write(bytes)` and `flush()` return the output that call produced, which can be empty while the encoder buffers; a method that consumes the writer and hands the `W` back, such as `finish()`, returns the rest and ends the stream. A reader is built from the whole input as a `Uint8Array` and offers `read(max)`, which returns fewer than `max` bytes only at the end, and `readAll()`. The type's other `&self` and `&mut self` methods stay callable, and a call on an ended stream throws `<Name> is finished`:":
        'Une structure générique sur un seul paramètre `std::io::Write` ou `std::io::Read` devient une classe de flux sur des octets conservés en mémoire. Son constructeur prend les arguments de `new` autres que le flux. Les `write(bytes)` et `flush()` d’un writer renvoient la sortie produite par cet appel, qui peut être vide tant que l’encodeur met en tampon\u202f; une méthode qui consomme le writer et rend le `W`, comme `finish()`, renvoie le reste et termine le flux. Un reader se construit à partir de toute l’entrée sous forme de `Uint8Array` et offre `read(max)`, qui ne renvoie moins de `max` octets qu’à la fin, et `readAll()`. Les autres méthodes `&self` et `&mut self` du type restent appelables, et un appel sur un flux terminé lève `<Name> is finished`\u00a0:',
    "The in-memory input also satisfies a reader's `BufRead` and `Seek` bounds. A writer bound beyond `Write`, `Send`, `Sync` and `'static` (a writer that must also `Seek`, for one) has no in-memory stand-in, so that type is left out.":
        "L’entrée en mémoire satisfait aussi les contraintes `BufRead` et `Seek` d’un reader. Un writer contraint au-delà de `Write`, `Send`, `Sync` et `'static` (un writer qui doit aussi implémenter `Seek`, par exemple) n’a pas de remplaçant en mémoire\u00a0: ce type est donc omis.",
    "On a native runtime a `&[u8]` or `&[f64]` parameter is the caller's own buffer for the length of the call: a callback the call makes must not write to, transfer or shrink that buffer.":
        'En natif, un paramètre `&[u8]` ou `&[f64]` est le propre tampon de l’appelant pendant la durée de l’appel\u00a0: une fonction de rappel que fait l’appel ne doit ni écrire dans ce tampon, ni le transférer, ni le réduire.',
    '`JsValue`/`JsFunction` need a synchronous runtime: native JSI, or wasm `st` on the main thread. Behind a worker (`useWorker: true`, the browser default), functions cannot cross the boundary and identity does not survive structured cloning, so use `serde_json::Value` there.':
        '`JsValue`/`JsFunction` demandent un environnement d’exécution synchrone\u00a0: JSI natif, ou wasm `st` sur le thread principal. Derrière un worker (`useWorker: true`, le mode par défaut du navigateur), les fonctions ne peuvent pas franchir la frontière et l’identité ne survit pas au clonage structuré\u00a0: utilisez-y donc `serde_json::Value`.',
    'The full grammar, wire contract and builder API live in `extensions/rust/crate/README.md`.':
        'La grammaire complète, le contrat de transport et l’API de builder se trouvent dans `extensions/rust/crate/README.md`.',
    'A Rust panic inside a binding reaches JavaScript as an `Error` with the panic message. On wasm the instance is unusable afterwards: report the error and start a fresh module. Treat the error as a crash report, not a recoverable failure, as state is whatever the panic left behind.':
        'Une panique Rust dans un binding atteint JavaScript sous forme d’`Error` avec le message de la panique. En wasm, l’instance est ensuite inutilisable\u00a0: signalez l’erreur et démarrez un nouveau module. Traitez l’erreur comme un rapport de plantage, et non comme un échec récupérable, car l’état est celui que la panique a laissé.',
    "A wasm build that links Rust gets a 1 MiB stack, the size rustc's own wasm targets reserve; emscripten's default of 64 KiB is too small for crates that move large structs by value, and a wasm stack overflow overwrites memory instead of trapping. Debug builds also add `-sSTACK_OVERFLOW_CHECK=1`, so an overflow reports itself. A size in the config wins:":
        'Un build wasm qui lie du Rust reçoit une pile de 1\u00a0MiB, la taille que réservent les propres cibles wasm de rustc\u202f; la valeur par défaut d’emscripten, 64\u00a0KiB, est trop petite pour les crates qui déplacent de grandes structures par valeur, et un débordement de pile wasm écrase la mémoire au lieu de déclencher une trappe. Les builds de débogage ajoutent aussi `-sSTACK_OVERFLOW_CHECK=1`, afin qu’un débordement se signale. Une taille définie dans la configuration l’emporte\u00a0:',
};
