// The reference's "Rust types" page (src/reference/pages/bindings/rust.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Rust types': 'Tipos de Rust',
    'What plain Rust maps to in JavaScript.': 'Para o que o Rust simples é mapeado no JavaScript.',
    'What plain Rust becomes in JavaScript: classes, methods, free functions and the types they take and return.':
        'O que o Rust simples vira no JavaScript: classes, métodos, funções livres e os tipos que elas recebem e retornam.',
    '`struct` + `impl` methods: class with methods (`Type::new` → constructor).':
        'Métodos `struct` + `impl`: classe com métodos (`Type::new` → construtor).',
    'a struct with `Default` (derived or `impl Default`) and no `new`: a constructor with no arguments.':
        'uma struct com `Default` (derivado ou `impl Default`) e sem `new`: um construtor sem argumentos.',
    'an associated fn that does not return `Self`: a static function on the class (`Class.name(..)`).':
        'uma fn associada que não retorna `Self`: uma função estática na classe (`Class.name(..)`).',
    'a method that takes `self` on a `Clone` or `Copy` struct: runs on a copy, so the JS instance keeps its value; a builder chain returns a new instance at each step.':
        'um método que recebe `self` em uma struct `Clone` ou `Copy`: roda em uma cópia, então a instância JS mantém o valor dela; uma cadeia de builder retorna uma nova instância a cada passo.',
    'a struct passed by value (`fn new(params: Params)`): pass the instance; it is copied, so the struct must be `Clone` or `Copy`.':
        'uma struct passada por valor (`fn new(params: Params)`): passe a instância; ela é copiada, então a struct precisa ser `Clone` ou `Copy`.',
    'a struct generic over one `W: Write` or `R: Read` (`XzWriter<W>`, `XzReader<R>`): a stream class over bytes in memory (see below).':
        'uma struct genérica sobre um `W: Write` ou `R: Read` (`XzWriter<W>`, `XzReader<R>`): uma classe de stream sobre bytes na memória (veja abaixo).',
    '`pub` fields on a class: JS properties (read and write).':
        'campos `pub` em uma classe: propriedades JS (leitura e escrita).',
    'a method returning `Self` or another class: a new JS instance the caller owns.':
        'um método que retorna `Self` ou outra classe: uma nova instância JS de que quem chama é dono.',
    'a method returning `&mut Self`: the same instance back, for chaining.':
        'um método que retorna `&mut Self`: a mesma instância de volta, para encadear.',
    '`fn x(&self) -> T` next to `fn set_x(&mut self, v: T)`: one JS property `x` (the setter must return nothing).':
        '`fn x(&self) -> T` ao lado de `fn set_x(&mut self, v: T)`: uma única propriedade JS `x` (o setter não pode retornar nada).',
    '`pub const` / `pub static` of i32, f64, bool or `&str`: module constant.':
        '`pub const` / `pub static` de i32, f64, bool ou `&str`: constante do módulo.',
    '`&str` / `&String` params, `String` returns: JS strings.':
        'parâmetros `&str` / `&String`, retornos `String`: strings JS.',
    "`&'static str` and `Cow<'_, str>` returns: JS strings (owned on the way out).":
        "retornos `&'static str` e `Cow<'_, str>`: strings JS (copiadas na saída).",
    '`i32` / `f64` / `bool`: number / boolean.': '`i32` / `f64` / `bool`: number / boolean.',
    '`i64` / `u64`: `BigInt` (both directions).': '`i64` / `u64`: `BigInt` (nas duas direções).',
    '`Option<T>` params and returns: `null`/`undefined` → `None` on the way in; `None` → `null` on the way out.':
        'parâmetros e retornos `Option<T>`: `null`/`undefined` → `None` na entrada; `None` → `null` na saída.',
    '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` params: a `BigInt` (or safe-integer number) or typed array, or `null`/`undefined` for `None`; parameters only.':
        'parâmetros `Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>`: um `BigInt` (ou um number inteiro seguro) ou um typed array, ou `null`/`undefined` para `None`; só parâmetros.',
    "`NonZeroU32`, `NonZeroU64` and the other `NonZero` integers as params, also inside `Option` where the plain integer's `Option` crosses: the integer (a `BigInt` for 64 bits); `0` throws before the call.":
        '`NonZeroU32`, `NonZeroU64` e os outros inteiros `NonZero` como parâmetros, também dentro de `Option` onde o `Option` do inteiro simples passa: o inteiro (um `BigInt` para 64 bits); `0` lança um erro antes da chamada.',
    '`Result<T, E>` returns: throws a JS `Error` on `Err`; an error type that is also `AsRef<str>` puts that string on `error.code`.':
        'retornos `Result<T, E>`: lança um `Error` JS em `Err`; um tipo de erro que também é `AsRef<str>` coloca essa string em `error.code`.',
    '`impl Display`: `toString()`.': '`impl Display`: `toString()`.',
    'free `pub fn`: plain exported function.': '`pub fn` livre: função exportada simples.',
    "`&OtherClass` params: pass the other class's instance.":
        'parâmetros `&OtherClass`: passe a instância da outra classe.',
    '`&[u8]` / `&[f64]` params: `Uint8Array` / `Float64Array`, read in place on native runtimes and copied once into wasm memory; a subarray keeps its offset, another typed array or a plain array is converted, anything else throws.':
        'parâmetros `&[u8]` / `&[f64]`: `Uint8Array` / `Float64Array`, lidos no lugar nos ambientes de execução nativos e copiados uma vez para a memória do wasm; um subarray mantém o offset dele, outro typed array ou um array simples é convertido, e qualquer outra coisa lança um erro.',
    '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (one copy each way).':
        '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (uma cópia em cada direção).',
    "`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuples: JS array (deep copy); a fixed array needs a literal length of at most 32 (serde's limit), so `[u8; 64]` or `[u8; SIZE]` leaves the function out.":
        '`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuplas: array JS (cópia profunda); um array fixo precisa de um comprimento literal de no máximo 32 (o limite do serde), então `[u8; 64]` ou `[u8; SIZE]` deixa a função de fora.',
    '`HashMap`/`BTreeMap` with string keys: JS object (deep copy).':
        '`HashMap`/`BTreeMap` com chaves string: objeto JS (cópia profunda).',
    '`HashSet`/`BTreeSet`: a JS `Set` is accepted; returns come back as an array.':
        '`HashSet`/`BTreeSet`: um `Set` JS é aceito; os retornos voltam como um array.',
    '`impl Iterator<Item = T>` return: the collected array.': 'retorno `impl Iterator<Item = T>`: o array coletado.',
    '`Option<collection>`: the array/object, or `null`.': '`Option<collection>`: o array/objeto, ou `null`.',
    'a struct that derives `Serialize` + `Deserialize`: plain JS object (data, not a class - its methods stay native).':
        'uma struct que deriva `Serialize` + `Deserialize`: objeto JS simples (dados, não uma classe – os métodos dela continuam nativos).',
    "a data-carrying `enum` that derives them: serde's own representation (`{ Variant: value }`), reshaped by serde attributes.":
        'um `enum` com dados que os deriva: a representação própria do serde (`{ Variant: value }`), reformulada pelos atributos do serde.',
    '`Option<record>` / `Option<value object>`: the object, or `null`.':
        '`Option<record>` / `Option<value object>`: o objeto, ou `null`.',
    'a struct inside a collection: needs `#[derive(Serialize, Deserialize)]`; it travels as JSON.':
        'uma struct dentro de uma coleção: precisa de `#[derive(Serialize, Deserialize)]`; ela viaja como JSON.',
    '`serde_json::Value` params and returns: real JS values (objects/arrays/primitives), deep-copied at the boundary.':
        'parâmetros e retornos `serde_json::Value`: valores JS reais (objetos/arrays/primitivos), copiados em profundidade na fronteira.',
    '`Arc<Class>` factories, params and returns: shared ownership: several JS handles co-own one instance, the last `delete()` frees it (shared classes use `&self` methods and Arc factories).':
        'fábricas, parâmetros e retornos `Arc<Class>`: posse compartilhada: vários handles JS são donos de uma instância juntos, e o último `delete()` a libera (classes compartilhadas usam métodos `&self` e fábricas Arc).',
    '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` parameter: a JS function; the Rust side calls it back during the call (arguments and result: numbers, booleans, strings).':
        'parâmetro `impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>`: uma função JS; o lado Rust a chama de volta durante a chamada (argumentos e resultado: números, booleanos, strings).',
    '`embind_rs::JsValue` / `JsFunction` params and returns: live JS values by identity (no copy) and callbacks into JS; a JS throw surfaces as `Err` (import them from `embind_rs`, the one engine import in user code).':
        'parâmetros e retornos `embind_rs::JsValue` / `JsFunction`: valores JS vivos por identidade (sem cópia) e callbacks para o JS; um throw do JS aparece como `Err` (importe-os de `embind_rs`, a única importação do motor no seu código).',
    "`#[cfg]` attributes are read against the crate's enabled features: an item behind a feature you enabled is bound, one behind a disabled feature is not, and one that only some targets compile (`target_arch`, `target_os` and the like) is left out on every target, so one bridge builds everywhere. An enum whose implicit discriminants would shift with such a variant is left out as a whole.":
        'Os atributos `#[cfg]` são lidos de acordo com as features ativadas do crate: um item por trás de uma feature que você ativou é exposto, um por trás de uma feature desativada não é, e um que só alguns alvos compilam (`target_arch`, `target_os` e afins) fica de fora em todos os alvos, para que uma única ponte compile em todo lugar. Um enum cujos discriminantes implícitos mudariam com uma variante assim fica de fora por inteiro.',
    "A struct generic over a single `std::io::Write` or `std::io::Read` parameter becomes a stream class over bytes held in memory. Its constructor takes the arguments of `new` other than the stream. A writer's `write(bytes)` and `flush()` return the output that call produced, which can be empty while the encoder buffers; a method that consumes the writer and hands the `W` back, such as `finish()`, returns the rest and ends the stream. A reader is built from the whole input as a `Uint8Array` and offers `read(max)`, which returns fewer than `max` bytes only at the end, and `readAll()`. The type's other `&self` and `&mut self` methods stay callable, and a call on an ended stream throws `<Name> is finished`:":
        'Uma struct genérica sobre um único parâmetro `std::io::Write` ou `std::io::Read` vira uma classe de stream sobre bytes guardados na memória. O construtor dela recebe os argumentos de `new` exceto o stream. O `write(bytes)` e o `flush()` de um writer retornam a saída que essa chamada produziu, que pode estar vazia enquanto o codificador guarda dados em buffer; um método que consome o writer e devolve o `W`, como `finish()`, retorna o resto e termina o stream. Um reader é criado a partir da entrada inteira como um `Uint8Array` e oferece `read(max)`, que só retorna menos de `max` bytes no final, e `readAll()`. Os outros métodos `&self` e `&mut self` do tipo continuam podendo ser chamados, e uma chamada em um stream terminado lança `<Name> is finished`:',
    "The in-memory input also satisfies a reader's `BufRead` and `Seek` bounds. A writer bound beyond `Write`, `Send`, `Sync` and `'static` (a writer that must also `Seek`, for one) has no in-memory stand-in, so that type is left out.":
        "A entrada em memória também atende aos limites `BufRead` e `Seek` de um reader. Um writer com limites além de `Write`, `Send`, `Sync` e `'static` (um writer que também precisa de `Seek`, por exemplo) não tem substituto em memória, então esse tipo fica de fora.",
    "On a native runtime a `&[u8]` or `&[f64]` parameter is the caller's own buffer for the length of the call: a callback the call makes must not write to, transfer or shrink that buffer.":
        'Em um ambiente de execução nativo, um parâmetro `&[u8]` ou `&[f64]` é o próprio buffer de quem chama durante a chamada: um callback que a chamada faz não pode escrever nesse buffer, transferi-lo nem encolhê-lo.',
    '`JsValue`/`JsFunction` need a synchronous runtime: native JSI, or wasm `st` on the main thread. Behind a worker (`useWorker: true`, the browser default), functions cannot cross the boundary and identity does not survive structured cloning, so use `serde_json::Value` there.':
        '`JsValue`/`JsFunction` precisam de um ambiente de execução síncrono: JSI nativo, ou wasm `st` na thread principal. Atrás de um worker (`useWorker: true`, o padrão no navegador), funções não conseguem atravessar a fronteira e a identidade não sobrevive à clonagem estruturada, então use `serde_json::Value` lá.',
    'The full grammar, wire contract and builder API live in `extensions/rust/crate/README.md`.':
        'A gramática completa, o contrato de transmissão e a API de builder estão em `extensions/rust/crate/README.md`.',
    'A Rust panic inside a binding reaches JavaScript as an `Error` with the panic message. On wasm the instance is unusable afterwards: report the error and start a fresh module. Treat the error as a crash report, not a recoverable failure, as state is whatever the panic left behind.':
        'Um panic do Rust dentro de um binding chega ao JavaScript como um `Error` com a mensagem do panic. No wasm, a instância fica inutilizável depois: informe o erro e inicie um módulo novo. Trate o erro como um relatório de falha, não como uma falha recuperável, já que o estado é o que o panic deixou para trás.',
    "A wasm build that links Rust gets a 1 MiB stack, the size rustc's own wasm targets reserve; emscripten's default of 64 KiB is too small for crates that move large structs by value, and a wasm stack overflow overwrites memory instead of trapping. Debug builds also add `-sSTACK_OVERFLOW_CHECK=1`, so an overflow reports itself. A size in the config wins:":
        'Uma compilação wasm que vincula Rust recebe uma pilha de 1 MiB, o tamanho que os próprios alvos wasm do rustc reservam; o padrão de 64 KiB do emscripten é pequeno demais para crates que movem structs grandes por valor, e um estouro de pilha no wasm sobrescreve a memória em vez de gerar um trap. As compilações de depuração também adicionam `-sSTACK_OVERFLOW_CHECK=1`, para que um estouro se informe. Um tamanho na configuração prevalece:',
};
