// The guide's "crates.io" page (src/guide/pages/crates-io.js) in Korean, keyed by its English.
export default {
    'crates.io': 'crates.io',
    'Import a Rust crate from crates.io into JavaScript with the cargo: scheme, without writing Rust.':
        'Rust를 작성하지 않고 cargo: 스킴으로 crates.io의 Rust 크레이트를 JavaScript에 가져오세요.',
    "Declare a crate in `cargo({ … })` in `crossbind.config.js` and import it with the `cargo:` prefix. crossbind reads the crate's sources and generates the bridge: you write no Rust and no glue.":
        '`crossbind.config.js`의 `cargo({ … })`에 크레이트를 선언하고 `cargo:` 접두사로 가져옵니다. crossbind가 크레이트의 소스를 읽고 브리지를 생성하므로, Rust 코드도 글루 코드도 작성하지 않습니다.',
    'What you need': '필요한 것',
    'The same as for [Rust](/guide/rust/#setup): with the default Docker runner, you need Rust on your machine only for iOS and macOS builds. The first build of a crate needs the network to reach crates.io.':
        '[Rust](/guide/rust/#setup)와 같습니다. 기본 Docker 러너를 쓰면 iOS와 macOS 빌드에만 컴퓨터에 Rust가 필요합니다. 크레이트의 첫 빌드에는 crates.io에 접속할 네트워크가 필요합니다.',
    'Declare the crate': '크레이트 선언하기',
    '`crossbind add @crossbind/extension-cargo` installs cargo, which brings Rust, and lists it. Declare crates in its call: the key is the crate name; the value is a version requirement, as a `Cargo.toml` writes one, or `{ version, features, defaultFeatures }`.':
        '`crossbind add @crossbind/extension-cargo`는 Rust를 함께 가져오는 cargo를 설치하고 나열합니다. 크레이트는 그 호출에 선언합니다. 키는 크레이트 이름이고, 값은 `Cargo.toml`에 쓰는 방식의 버전 요구 사항 또는 `{ version, features, defaultFeatures }`입니다.',
    'Import it': '가져오기',
    'The prefix keeps a crate apart from an npm package of the same name, as `node:` does. One `initNative()` binds every module. Importing a crate that `cargo({ … })` does not declare fails the build.':
        '접두사는 `node:`처럼 크레이트를 같은 이름의 npm 패키지와 구분합니다. `initNative()` 하나가 모든 모듈을 바인딩합니다. `cargo({ … })`에 선언하지 않은 크레이트를 가져오면 빌드가 실패합니다.',
    'In a browser the module runs in a worker by default, so each call returns a promise ([Browser](/guide/browser/#runtime)). Node.js without a bundler resolves `cargo:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        '브라우저에서는 기본적으로 모듈이 워커에서 실행되므로 각 호출은 Promise를 반환합니다([브라우저](/guide/browser/#runtime)). 번들러 없는 Node.js는 `crossbind build -e node`가 작성하는 훅으로 `cargo:` import를 해석합니다([Node.js](/guide/node/)).',
    'Two crates may export the same name, as `semver::Version` and `uuid::Version` do. Import each from its `cargo:` module and rename with `as`; on the module object `initNative()` resolves to, they have prefixed names.':
        '`semver::Version`과 `uuid::Version`처럼 두 크레이트가 같은 이름을 내보낼 수 있습니다. 각각 해당 `cargo:` 모듈에서 가져오고 `as`로 이름을 바꾸세요. `initNative()`가 반환하는 모듈 객체에서는 접두사가 붙은 이름을 가집니다.',
    'One module at a time': '한 번에 모듈 하나씩',
    'A crate that keeps its API in modules is imported one public module at a time, with `/` between the crate and each module level. xxhash-rust exports nothing from its root:':
        'API를 모듈 안에 두는 크레이트는 공개 모듈을 하나씩 가져오며, 크레이트와 각 모듈 수준 사이에 `/`를 씁니다. xxhash-rust는 루트에서 아무것도 내보내지 않습니다.',
    'The module must be public all the way from the crate root and enabled by the features you declare; an inline `mod x { ... }` block cannot be imported. All imports of one crate share one bridge, so a type is the same JavaScript class whichever module you reach it through.':
        '모듈은 크레이트 루트부터 끝까지 공개되어 있어야 하고, 선언한 feature로 활성화되어 있어야 합니다. 인라인 `mod x { ... }` 블록은 가져올 수 없습니다. 한 크레이트의 모든 import는 하나의 브리지를 공유하므로, 어느 모듈을 통해 닿든 같은 타입은 같은 JavaScript 클래스입니다.',
    'Through your own .rs file': '내 .rs 파일을 통해',
    'A declared crate is also a dependency of your `.rs` files in `src/native`. Write a small Rust surface over it to reach an API that does not bind as it is, such as a generic one. See [Rust](/guide/rust/#local-rs).':
        '선언한 크레이트는 `src/native`에 있는 `.rs` 파일의 의존성이기도 합니다. 제네릭 API처럼 그대로는 바인딩되지 않는 API에 닿으려면 그 위에 작은 Rust 인터페이스를 작성하세요. [Rust](/guide/rust/#local-rs)를 참고하세요.',
    'What binds': '바인딩되는 것',
    "crossbind reads the crate's own sources, following its `mod` trees, `pub use` re-exports and modules declared inside macros, with the features you enabled. An item behind a disabled feature does not bind, and one that only some targets compile (`target_arch`, `target_os`) is left out everywhere, so one bridge builds on every platform.":
        'crossbind는 활성화한 feature로 크레이트 자체의 소스를 읽으며, `mod` 트리, `pub use` 재내보내기, 매크로 안에서 선언된 모듈을 따라갑니다. 비활성화된 feature 뒤의 항목은 바인딩되지 않으며, 일부 타깃에서만 컴파일되는 항목(`target_arch`, `target_os`)은 모든 곳에서 제외됩니다. 그래서 하나의 브리지가 모든 플랫폼에서 빌드됩니다.',
    'Types map as on the [Rust](/guide/rust/#mapping) page. A crate whose API is generic, or that only re-exports other crates, may have nothing to bind; the build then warns.':
        '타입은 [Rust](/guide/rust/#mapping) 페이지에서처럼 대응됩니다. API가 제네릭이거나 다른 크레이트를 다시 내보내기만 하는 크레이트에는 바인딩할 것이 없을 수 있으며, 그러면 빌드가 경고합니다.',
    'Where it builds': '빌드되는 곳',
    'Crates download into `~/.crossbind/cache/cargo`, which every project shares, and build for:':
        '크레이트는 모든 프로젝트가 공유하는 `~/.crossbind/cache/cargo`에 다운로드되며, 다음 용도로 빌드됩니다.',
    'WebAssembly, wasm32, `st` and `mt`.': 'WebAssembly, wasm32, `st`와 `mt`.',
    'React Native on Android and iOS.': 'Android와 iOS의 React Native.',
    'Node.js addons for macOS, Linux (glibc and musl) and Windows.': 'macOS, Linux(glibc와 musl), Windows용 Node.js 애드온.',
    'Versions and the lockfile': '버전과 잠금 파일',
    "The value becomes the crate's line in a generated `Cargo.toml`, so Cargo's rules apply: `'1'` accepts any 1.x release, and `features` and `default-features` work in the inline table.":
        "값은 생성된 `Cargo.toml`에서 크레이트의 줄이 되므로 Cargo의 규칙이 적용됩니다. `'1'`은 모든 1.x 릴리스를 받아들이고, 인라인 테이블에서 `features`와 `default-features`를 쓸 수 있습니다.",
    'The first build writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it; delete it to resolve every version again.':
        '첫 빌드는 `crossbind.config.js` 옆에 `crossbind.cargo.lock`을 작성합니다. 이 파일은 의존성을 포함해 빌드가 링크하는 모든 크레이트를 고정하므로 커밋하세요. 이후 빌드는 이 파일을 따릅니다. 모든 버전을 다시 해석하려면 삭제하세요.',
    TypeScript: 'TypeScript',
    "Each `cargo:` import is typed by an ambient module, `declare module 'cargo:uuid'`, under `.crossbind/rust-crates/types/`, which `@crossbind/typescript-config` includes. A tsconfig that defines its own `include` replaces that list rather than adding to it, so keep the folder in yours:":
        "각 `cargo:` import는 `.crossbind/rust-crates/types/` 아래의 앰비언트 모듈 `declare module 'cargo:uuid'`로 타입이 지정되며, `@crossbind/typescript-config`가 이를 포함합니다. 자체 `include`를 정의하는 tsconfig는 그 목록에 추가하는 대신 목록을 대체하므로, 내 tsconfig에도 이 폴더를 넣으세요.",
    "For worker mode, set `dts: 'promise'`; see [Runtime API](/reference/js/init-native/#types).":
        "워커 모드에서는 `dts: 'promise'`를 설정하세요. [Runtime API](/reference/js/init-native/#types)를 참고하세요.",
    Limits: '제한',
    'No WASI builds: there is no `wasm32-wasip3` Rust target yet.': 'WASI 빌드 없음: 아직 `wasm32-wasip3` Rust 타깃이 없습니다.',
    'In React Native, Metro learns `cargo:<crate>/<module>` imports by scanning your sources when it starts, so a specifier assembled at run time, or written in a package outside the app, fails at first and is found from the next Metro start.':
        'React Native에서 Metro는 시작할 때 소스를 스캔해 `cargo:<crate>/<module>` import를 파악하므로, 실행 시점에 조합한 모듈 지정자나 앱 밖의 패키지에 작성한 모듈 지정자는 처음에는 실패하고 다음 Metro 시작부터 찾을 수 있습니다.',
};
