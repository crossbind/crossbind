// The guide's "Rust" page (src/guide/pages/rust.js) in Spanish, keyed by its English.
export default {
    Rust: 'Rust',
    'Write Rust next to your C++ and import a .rs file from JavaScript, the way you import a header.':
        'Escribe Rust junto a tu C++ e importa un archivo .rs desde JavaScript, como importas un archivo de encabezado.',
    'Rust binds the way a C++ header does: `struct`s, `impl` blocks and `pub fn`s become classes and functions, with no macros or glue to write. Write the file next to your other native sources and import it.':
        'Rust se expone a JavaScript como un archivo de encabezado de C++: los `struct`, los bloques `impl` y las `pub fn` se convierten en clases y funciones, sin macros ni código de unión que escribir. Escribe el archivo junto a tu otro código fuente nativo e impórtalo.',
    Setup: 'Configuración',
    'With the default Docker runner, builds for the web, Android, Linux and Windows need no Rust on your machine: cargo runs in the toolchain image. iOS and macOS builds run cargo on your Mac, as every build does under `RUNNER=LOCAL`, so those need `cargo` and the platform targets. Unchanged code does not rebuild.':
        'Con el ejecutor de Docker predeterminado, las compilaciones para la web, Android, Linux y Windows no necesitan Rust en tu equipo: cargo se ejecuta en la imagen de la cadena de herramientas. Las compilaciones de iOS y macOS ejecutan cargo en tu equipo Mac, como todas las compilaciones con `RUNNER=LOCAL`, así que esas necesitan `cargo` y los destinos de la plataforma. El código sin cambios no se recompila.',
    'The binding layer is one dev dependency. The Vite, Rollup, Webpack and React Native plugins already bring it, so most projects have it:':
        'La capa de bindings es una dependencia de desarrollo. Los plugins de Vite, Rollup, Webpack y React Native ya la traen, así que la mayoría de los proyectos la tienen:',
    'Two limits': 'Dos límites',
    "`platform: 'wasi'` skips Rust: there is no `wasm32-wasip3` Rust target yet. And under `RUNNER=LOCAL`, the wasm `mt` runtime needs a std built with atomics: with the pinned `rustc`, crossbind downloads one; with any other, it rebuilds std on nightly, which needs `rustup toolchain install nightly --component rust-src` once.":
        "`platform: 'wasi'` omite Rust: todavía no hay un destino `wasm32-wasip3` de Rust. Y con `RUNNER=LOCAL`, el tiempo de ejecución `mt` de wasm necesita una std compilada con atómicos: con el `rustc` fijado, crossbind descarga una; con cualquier otro, recompila std en nightly, lo que requiere ejecutar una vez `rustup toolchain install nightly --component rust-src`.",
    'Import a .rs file': 'Importa un archivo .rs',
    'Write Rust next to your C++ in `src/native` and import the file like a header:':
        'Escribe Rust junto a tu C++ en `src/native` e importa el archivo como un archivo de encabezado:',
    "The bridge reads that file's public items. Crates the file uses go in `packages.cargo` in `crossbind.config.js`, the same map that lets you import a crate directly ([crates.io](/guide/crates-io/)):":
        'El puente lee los elementos públicos de ese archivo. Los crates que usa el archivo van en `packages.cargo` de `crossbind.config.js`, el mismo mapa que te permite importar un crate directamente ([crates.io](/guide/crates-io/)):',
    'What plain Rust maps to': 'A qué corresponde Rust puro',
    JavaScript: 'JavaScript',
    '`struct` + `impl` methods': '`struct` + métodos `impl`',
    'class with methods (`Type::new` becomes the constructor)':
        'clase con métodos (`Type::new` se convierte en el constructor)',
    '`&str` / `&String` parameters, `String` returns': 'Parámetros `&str` / `&String`, retornos `String`',
    strings: 'strings',
    '`i32` / `f64` / `bool`': '`i32` / `f64` / `bool`',
    'number / boolean': 'number / boolean',
    '`i64` / `u64`': '`i64` / `u64`',
    '`BigInt`, both directions': '`BigInt`, en ambos sentidos',
    '`null` / `undefined` ↔ `None`': '`null` / `undefined` ↔ `None`',
    '`Result<T, E>` returns': 'Retornos `Result<T, E>`',
    'throws an `Error` on `Err`': 'lanza un `Error` con `Err`',
    'free `pub fn`': '`pub fn` libre',
    'plain exported function': 'función exportada simple',
    '`&OtherClass` parameters': 'Parámetros `&OtherClass`',
    "pass the other class's instance": 'pasa la instancia de la otra clase',
    'real JS values, deep-copied at the boundary': 'valores reales de JS, copiados en profundidad en la frontera',
    'shared ownership across several JS handles': 'propiedad compartida entre varios handles de JS',
    '`embind_rs::JsValue` / `JsFunction`': '`embind_rs::JsValue` / `JsFunction`',
    'live JS values by identity, and callbacks into JS': 'valores de JS vivos por identidad, y callbacks hacia JS',
    'Slices, collections, serde types and `std::io` streams are in the [full table](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). A function the bridge cannot carry, such as one with more than six parameters (seven for `new`), is left out.':
        'Los slices, las colecciones, los tipos de serde y los flujos de `std::io` están en la [tabla completa](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). Una función que el puente no puede transportar, como una con más de seis parámetros (siete para `new`), se omite.',
    'JsValue and JsFunction need a synchronous runtime':
        'JsValue y JsFunction necesitan un tiempo de ejecución síncrono',
    'They work on React Native, in a Node.js addon, and in wasm `st` on the page thread (`useWorker: false` in a browser). Behind a worker, the browser default, use `serde_json::Value`: functions cannot cross and identity is lost.':
        'Funcionan en React Native, en un complemento de Node.js y en wasm `st` en el hilo de la página (`useWorker: false` en un navegador). Detrás de un worker, el predeterminado del navegador, usa `serde_json::Value`: las funciones no pueden pasar y se pierde la identidad.',
    "A panic reaches JavaScript as an `Error` with the panic message. Treat it as a crash: on wasm the instance is unusable afterwards, so start a fresh module. A wasm build that links Rust gets a 1 MiB stack instead of Emscripten's 64 KiB; for more, set `-sSTACK_SIZE` in `targetSpecs` `binary.emccFlags`.":
        'Un panic llega a JavaScript como un `Error` con el mensaje del panic. Trátalo como un fallo grave: en wasm la instancia queda inutilizable después, así que inicia un módulo nuevo. Una compilación wasm que enlaza Rust recibe una pila de 1 MiB en lugar de los 64 KiB de Emscripten; para más, define `-sSTACK_SIZE` en `binary.emccFlags` de `targetSpecs`.',
    'To ship Rust for other projects to install, publish the crate as a package: see [Publishing packages](/guide/publishing/#rust).':
        'Para publicar Rust que otros proyectos puedan instalar, publica el crate como paquete: consulta [Publicar paquetes](/guide/publishing/#rust).',
    TypeScript: 'TypeScript',
    'A `.rs` import is typed like a header, through `@crossbind/typescript-config`; set it up as in [Runtime API](/guide/runtime-api/#types).':
        'Una importación `.rs` tiene tipos como un archivo de encabezado, a través de `@crossbind/typescript-config`; configúralo como en [Runtime API](/guide/runtime-api/#types).',
};
