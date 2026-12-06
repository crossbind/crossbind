// The rust extension's page, its README (extensions/rust/README.md), in Korean, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates [`@crossbind/extension-cargo`](../cargo/README.md) declares, `cargo:` imports and cargo packages.':
        'crossbind가 JavaScript에 바인딩하는 Rust: `.rs` 파일, [`@crossbind/extension-cargo`](../cargo/README.md)가 선언하는 크레이트, `cargo:` 가져오기, cargo 패키지.',
    npm: 'npm',
    Source: '소스',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind의 의존성이므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust, what plain Rust maps to and the license rows.':
        'Rust를 가져오는 세 가지 방법, 일반 Rust가 대응되는 것, 라이선스 행은 [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models)에 있습니다.',
    Platforms: '플랫폼',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platform: 'wasi'` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=LOCAL`, use the Rust on your machine. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) says what that takes.":
        "웹, Android, iOS 빌드, 그리고 Linux, macOS, Windows용 Node.js 애드온. `platform: 'wasi'`는 Rust를 건너뜁니다. 툴체인 이미지 안의 빌드는 그 옆에서 Rust 도구 이미지를 실행하며, iOS와 macOS 빌드는 `RUNNER=LOCAL`에서의 모든 빌드처럼 내 컴퓨터의 Rust를 씁니다. 무엇이 필요한지는 [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement)에 있습니다.",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        '언어는 crossbind 자체 확장만 제공하므로, `crossbind.config.js`가 나열하는 어떤 확장도 이 확장의 자리를 차지할 수 없습니다.',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        '`src/native` 아래의 `.rs` 파일은 그대로 JavaScript에 바인딩됩니다. 크레이트는 `cargo({ … })`에서 가져옵니다.',
};
