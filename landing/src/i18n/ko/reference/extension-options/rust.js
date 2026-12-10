// The reference's "rust() and cargo()" page (src/reference/pages/extension-options/rust.js) in Korean, keyed by its English.
export default {
    'rust() and cargo()': 'rust()와 cargo()',
    'The options of rust() and cargo(), crossbind.cargo.lock and the licenses of Rust builds.':
        'rust()와 cargo()의 옵션, crossbind.cargo.lock, Rust 빌드의 라이선스.',
    '`rust()` builds `.rs` files and Rust crates; `cargo()` gives a project the crates of crates.io. This page lists their options, the lock file and what a build reports of licenses.':
        '`rust()`는 `.rs` 파일과 Rust 크레이트를 빌드하고, `cargo()`는 프로젝트에 crates.io의 크레이트를 제공합니다. 이 페이지는 두 확장의 옵션, 잠금 파일, 빌드가 알리는 라이선스를 나열합니다.',
    Options: '옵션',
    'Builds the `.rs` files under the native paths, each bound as it is. `cargo()` brings it.':
        '네이티브 경로 아래의 `.rs` 파일을 빌드하며, 각 파일은 있는 그대로 바인딩됩니다. `cargo()`가 이를 가져옵니다.',
    "In a package's own `extensions`: makes the package a Rust crate's, `crate` being the folder of its `Cargo.toml`, as `'.'`. crossbind runs `cargo build --release --target <triple>` for each platform and stages the `.a` as any prebuilt's, and apps import the package by name, as a C++ package.":
        "패키지 자체의 `extensions`에서: 패키지를 Rust 크레이트의 패키지로 만들며, `crate`는 `'.'`처럼 `Cargo.toml`이 있는 폴더입니다. crossbind는 각 플랫폼에 대해 `cargo build --release --target <triple>`을 실행하고 다른 미리 빌드된 버전처럼 `.a`를 배치하며, 앱은 C++ 패키지처럼 이름으로 패키지를 가져옵니다.",
    "The crates `cargo:` imports, by name: a requirement as `Cargo.toml` writes one, as text, `'1'` or `'>=1.2, <2'` (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`.":
        "`cargo:`가 가져오는 크레이트를 이름별로 지정합니다. 값은 `'1'`이나 `'>=1.2, <2'`처럼 `Cargo.toml`이 쓰는 형식의 텍스트 요구 사항(`0.1`이 아니라 `'0.10'`), 또는 `{ version, features, defaultFeatures }`입니다.",
    "A library or an extension may declare crates of its own the same way: each crate builds once, with the project's requirement where it declares the crate, else the highest one caret meets, and every feature any declarer turns on. An undeclared `cargo:` import fails the build.":
        '라이브러리나 확장도 같은 방식으로 자체 크레이트를 선언할 수 있습니다. 각 크레이트는 한 번만 빌드되며, 프로젝트가 크레이트를 선언하면 프로젝트의 요구 사항을, 아니면 캐럿 조건을 만족하는 가장 높은 버전을 쓰고, 선언자가 켠 모든 feature를 켭니다. 선언되지 않은 `cargo:` import는 빌드를 실패시킵니다.',
    'crossbind.cargo.lock': 'crossbind.cargo.lock',
    "The first build that links the app's Rust writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it and add crates it does not list yet; delete it to resolve every version again. It is not named `Cargo.lock`, which a package with a crate at its root already has.":
        '앱의 Rust를 링크하는 첫 빌드는 `crossbind.config.js` 옆에 `crossbind.cargo.lock`을 작성합니다. 이 파일은 의존성을 포함해 빌드가 링크하는 모든 크레이트를 고정하므로 커밋하세요. 이후 빌드는 이 파일을 따르며, 아직 나열되지 않은 크레이트를 추가합니다. 모든 버전을 다시 해석하려면 삭제하세요. 루트에 크레이트가 있는 패키지에는 이미 `Cargo.lock`이 있으므로 이 이름을 쓰지 않습니다.',
    Licenses: '라이선스',
    "`crossbind licenses --platform <platform>` lists what the build's Rust links on that platform, in its rows, `--notices`, `--sbom`, `--check` and the page's `crossbind/licenses` alike:":
        '`crossbind licenses --platform <platform>`은 빌드의 Rust가 그 플랫폼에서 링크하는 것을 행, `--notices`, `--sbom`, `--check`, 페이지의 `crossbind/licenses`에 똑같이 나열합니다.',
    'each crate the module links for its target, with its version, the license its manifest declares (an expression stays one: `MIT OR Apache-2.0`) and the texts of its own license files. A build dependency, a procedural macro and a development dependency only build it, and are not listed;':
        '모듈이 타깃용으로 링크하는 각 크레이트와 그 버전, 매니페스트가 선언하는 라이선스(표현식은 `MIT OR Apache-2.0`처럼 그대로 유지), 자체 라이선스 파일의 텍스트. 빌드 의존성, 절차적 매크로, 개발 의존성은 빌드에만 쓰이므로 나열되지 않습니다.',
    "`rust-std`, Rust's standard library, with the notice its toolchain keeps of it and of each crate it carries (`COPYRIGHT-library.html`, kept as text) and the texts of the licenses that notice names.":
        'Rust의 표준 라이브러리인 `rust-std`와, 툴체인이 표준 라이브러리와 그것이 포함하는 각 크레이트에 대해 보관하는 고지(`COPYRIGHT-library.html`, 텍스트로 보관), 그리고 그 고지가 지정하는 라이선스의 텍스트.',
    "The build knows them where its cargo runs: cargo reports each unit it compiled for the target, and the build writes those crates beside the archive (`rust-licenses.json`, in a Rust package's prebuilt too), each with the texts of regular files inside the source cargo fetched for it, and of none outside it. The rows of `rust-std` come from the toolchain the build used, the image's or this machine's. `crossbind licenses` reads both and runs no cargo. Rust built before crossbind recorded this stops the list, saying what to do: build the project's own Rust again, and take a release of a Rust package it installed that this crossbind or a later one built. `--check` fails on a crate whose source holds no license text, or whose manifest names a license file outside its source.":
        '빌드는 cargo가 실행되는 곳에서 이를 압니다. cargo가 타깃용으로 컴파일한 각 단위를 알리면, 빌드는 그 크레이트를 아카이브 옆에 씁니다(`rust-licenses.json`, Rust 패키지의 미리 빌드된 버전에도 포함). 각 크레이트에는 cargo가 가져온 소스 안의 일반 파일 텍스트만 담기고, 소스 밖의 것은 담기지 않습니다. `rust-std`의 행은 빌드가 쓴 툴체인, 즉 이미지나 이 컴퓨터의 툴체인에서 옵니다. `crossbind licenses`는 둘 다 읽으며 cargo를 실행하지 않습니다. crossbind가 이를 기록하기 전에 빌드한 Rust는 해야 할 일을 알리며 목록을 멈춥니다. 프로젝트 자체의 Rust를 다시 빌드하고, 설치한 Rust 패키지는 이 crossbind 또는 그 이후 버전이 빌드한 릴리스를 받으세요. `--check`는 소스에 라이선스 텍스트가 없거나 매니페스트가 소스 밖의 라이선스 파일을 지정하는 크레이트에서 실패합니다.',
};
