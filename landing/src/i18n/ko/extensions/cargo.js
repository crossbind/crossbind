// The cargo extension's page, its README (extensions/cargo/README.md), in Korean, keyed by its English.
export default {
    cargo: 'cargo',
    "Crates from crates.io, which a project's Rust uses and imports with the `cargo:` prefix, as `cargo:uuid`.":
        'crates.io의 크레이트로, 프로젝트의 Rust 코드가 사용하며 `cargo:uuid`처럼 `cargo:` 접두사로 가져옵니다.',
    npm: 'npm',
    Source: '소스',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the crates the project uses:":
        '이 명령은 프로젝트의 패키지 관리자로 확장을 설치하고 `crossbind.config.js`에 나열합니다. 이 확장은 그곳에서 프로젝트가 사용하는 크레이트를 받습니다.',
    Use: '사용',
    "A crate takes a version as text, as Cargo.toml does (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`. A library may declare crates too: the build takes each crate once, at the version the project declares, else the highest one caret meets, with every feature any of them turns on. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust and the license rows.":
        "크레이트는 Cargo.toml처럼 버전을 텍스트로(`'0.10'`, 절대 `0.1`이 아님) 받거나 `{ version, features, defaultFeatures }`를 받습니다. 라이브러리도 크레이트를 선언할 수 있습니다. 빌드는 각 크레이트를 한 번만 가져오며, 버전은 프로젝트가 선언한 버전, 없으면 캐럿을 만족하는 가장 높은 버전이고, 어느 선언이든 켠 feature는 모두 포함합니다. Rust를 가져오는 세 가지 방법과 라이선스 행은 [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models)에 있습니다.",
};
