// The guide's "Rust" page (src/guide/pages/rust.js) in Korean, keyed by its English.
export default {
    Rust: 'Rust',
    'Write Rust next to your C++ and import a .rs file from JavaScript, the way you import a header.':
        'C++ 옆에 Rust를 작성하고, 헤더 파일을 가져오듯 JavaScript에서 .rs 파일을 가져오세요.',
    'Rust binds the way a C++ header does: `struct`s, `impl` blocks and `pub fn`s become classes and functions, with no macros or glue to write. Write the file next to your other native sources and import it.':
        'Rust는 C++ 헤더 파일과 같은 방식으로 바인딩됩니다. `struct`, `impl` 블록, `pub fn`이 클래스와 함수가 되며, 작성할 매크로나 글루 코드가 없습니다. 다른 네이티브 소스 옆에 파일을 작성하고 가져오세요.',
    Setup: '설정',
    'With the default Docker runner, builds for the web, Android, Linux and Windows need no Rust on your machine: cargo runs in the toolchain image. iOS and macOS builds run cargo on your Mac, as every build does under `RUNNER=LOCAL`, so those need `cargo` and the platform targets. Unchanged code does not rebuild.':
        '기본 Docker 러너를 쓰면 웹, Android, Linux, Windows용 빌드에는 컴퓨터에 Rust가 필요 없습니다. cargo는 툴체인 이미지 안에서 실행됩니다. iOS와 macOS 빌드는 `RUNNER=LOCAL`에서의 모든 빌드처럼 Mac에서 cargo를 실행하므로 `cargo`와 플랫폼 타깃이 필요합니다. 바뀌지 않은 코드는 다시 빌드되지 않습니다.',
    'The binding layer is one dev dependency. The Vite, Rollup, Webpack and React Native plugins already bring it, so most projects have it:':
        '바인딩 계층은 개발 의존성 하나입니다. Vite, Rollup, Webpack, React Native 플러그인이 이미 이를 가져오므로 대부분의 프로젝트에는 이미 있습니다.',
    'Two limits': '두 가지 제한',
    "`platform: 'wasi'` skips Rust: there is no `wasm32-wasip3` Rust target yet. And under `RUNNER=LOCAL`, the wasm `mt` runtime needs a std built with atomics: with the pinned `rustc`, crossbind downloads one; with any other, it rebuilds std on nightly, which needs `rustup toolchain install nightly --component rust-src` once.":
        "`platform: 'wasi'`는 Rust를 건너뜁니다. 아직 `wasm32-wasip3` Rust 타깃이 없기 때문입니다. 그리고 `RUNNER=LOCAL`에서 wasm `mt` 런타임에는 atomics를 켜고 빌드한 std가 필요합니다. 고정된 `rustc`를 쓰면 crossbind가 이를 내려받고, 다른 버전을 쓰면 nightly에서 std를 다시 빌드하므로 `rustup toolchain install nightly --component rust-src`를 한 번 실행해야 합니다.",
    'Import a .rs file': '.rs 파일 가져오기',
    'Write Rust next to your C++ in `src/native` and import the file like a header:':
        '`src/native`의 C++ 옆에 Rust를 작성하고 헤더 파일처럼 가져오세요.',
    "The bridge reads that file's public items. Crates the file uses go in `packages.cargo` in `crossbind.config.js`, the same map that lets you import a crate directly ([crates.io](/guide/crates-io/)):":
        '브리지는 그 파일의 공개 항목을 읽습니다. 파일이 쓰는 크레이트는 `crossbind.config.js`의 `packages.cargo`에 넣습니다. 크레이트를 바로 가져올 때 쓰는 것과 같은 맵입니다([crates.io](/guide/crates-io/)).',
    'What plain Rust maps to': '일반 Rust가 대응되는 것',
    JavaScript: 'JavaScript',
    '`struct` + `impl` methods': '`struct` + `impl` 메서드',
    'class with methods (`Type::new` becomes the constructor)': '메서드가 있는 클래스(`Type::new`가 생성자가 됩니다)',
    '`&str` / `&String` parameters, `String` returns': '`&str` / `&String` 매개변수, `String` 반환값',
    strings: '문자열',
    '`i32` / `f64` / `bool`': '`i32` / `f64` / `bool`',
    'number / boolean': '숫자 / 불리언',
    '`i64` / `u64`': '`i64` / `u64`',
    '`BigInt`, both directions': '양방향 모두 `BigInt`',
    '`null` / `undefined` ↔ `None`': '`null` / `undefined` ↔ `None`',
    '`Result<T, E>` returns': '`Result<T, E>` 반환값',
    'throws an `Error` on `Err`': '`Err`이면 `Error`를 던집니다',
    'free `pub fn`': '자유 함수 `pub fn`',
    'plain exported function': '일반 내보낸 함수',
    '`&OtherClass` parameters': '`&OtherClass` 매개변수',
    "pass the other class's instance": '다른 클래스의 인스턴스를 넘깁니다',
    'real JS values, deep-copied at the boundary': '경계에서 깊은 복사되는 실제 JS 값',
    'shared ownership across several JS handles': '여러 JS 핸들 사이의 공유 소유권',
    '`embind_rs::JsValue` / `JsFunction`': '`embind_rs::JsValue` / `JsFunction`',
    'live JS values by identity, and callbacks into JS': '동일성을 유지하는 실제 JS 값과 JS로의 콜백',
    'Slices, collections, serde types and `std::io` streams are in the [full table](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). A function the bridge cannot carry, such as one with more than six parameters (seven for `new`), is left out.':
        '슬라이스, 컬렉션, serde 타입, `std::io` 스트림은 [전체 표](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to)에 있습니다. 매개변수가 6개(`new`는 7개)를 넘는 함수처럼 브리지가 전달할 수 없는 함수는 제외됩니다.',
    'JsValue and JsFunction need a synchronous runtime': 'JsValue와 JsFunction에는 동기 런타임이 필요합니다',
    'They work on React Native, in a Node.js addon, and in wasm `st` on the page thread (`useWorker: false` in a browser). Behind a worker, the browser default, use `serde_json::Value`: functions cannot cross and identity is lost.':
        'React Native, Node.js 애드온, 그리고 페이지 스레드의 wasm `st`(브라우저에서 `useWorker: false`)에서 동작합니다. 브라우저 기본값인 워커 뒤에서는 `serde_json::Value`를 쓰세요. 함수는 넘어갈 수 없고 동일성도 사라집니다.',
    "A panic reaches JavaScript as an `Error` with the panic message. Treat it as a crash: on wasm the instance is unusable afterwards, so start a fresh module. A wasm build that links Rust gets a 1 MiB stack instead of Emscripten's 64 KiB; for more, set `-sSTACK_SIZE` in `targetSpecs` `binary.emccFlags`.":
        'panic은 panic 메시지를 담은 `Error`로 JavaScript에 전달됩니다. 이는 충돌로 다루세요. wasm에서는 그 뒤로 인스턴스를 쓸 수 없으므로 새 모듈을 시작하세요. Rust를 링크하는 wasm 빌드는 Emscripten의 64 KiB 대신 1 MiB 스택을 받습니다. 더 필요하면 `targetSpecs`의 `binary.emccFlags`에 `-sSTACK_SIZE`를 설정하세요.',
    'To ship Rust for other projects to install, publish the crate as a package: see [Publishing packages](/guide/publishing/#rust).':
        '다른 프로젝트가 설치할 수 있도록 Rust를 배포하려면 크레이트를 패키지로 게시하세요. [패키지 게시](/guide/publishing/#rust)를 참고하세요.',
    TypeScript: 'TypeScript',
    'A `.rs` import is typed like a header, through `@crossbind/typescript-config`; set it up as in [Runtime API](/guide/runtime-api/#types).':
        '`.rs` import도 `@crossbind/typescript-config`를 통해 헤더 파일처럼 타입이 지정됩니다. [Runtime API](/guide/runtime-api/#types)에 나온 대로 설정하세요.',
};
