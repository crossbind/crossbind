// The guide's "Publishing packages" page (src/guide/pages/publishing.js) in Korean, keyed by its English.
export default {
    'Publishing packages': '패키지 게시',
    "Ship your own C, C++ or Rust to npm as prebuilt packages for every platform, the way crossbind's libraries are built.":
        'crossbind의 라이브러리를 빌드하는 방식 그대로, 내 C, C++, Rust를 모든 플랫폼용으로 미리 빌드한 패키지로 npm에 배포하세요.',
    'A crossbind package is an npm package that apps list in their `extensions`, by the function its `crossbind.extension.js` exports. You build it once per platform and publish the libraries; apps link them without compiling your code. Every `@crossbind/extension-<name>` package is made this way.':
        'crossbind 패키지는 앱이 `crossbind.extension.js`가 내보내는 함수를 통해 `extensions`에 나열하는 npm 패키지입니다. 플랫폼마다 한 번 빌드해 라이브러리를 게시하면, 앱은 여러분의 코드를 컴파일하지 않고 링크합니다. 모든 `@crossbind/extension-<name>` 패키지가 이렇게 만들어졌습니다.',
    'Package types': '패키지 유형',
    "The default. Compiled libraries per platform under `dist/prebuilt/`, so the app compiles nothing of yours. crossbind's libraries are prebuilt, and so is what the rest of this page builds.":
        '기본값. 플랫폼별로 컴파일된 라이브러리가 `dist/prebuilt/` 아래에 있어서 앱은 내 코드를 하나도 컴파일하지 않습니다. crossbind의 라이브러리도 미리 빌드된 패키지이며, 이 페이지의 나머지 부분이 빌드하는 것도 그렇습니다.',
    "Your headers and sources, compiled in the app's own build.": '내 헤더 파일과 소스. 앱 자체의 빌드에서 컴파일됩니다.',
    "Your own `CMakeLists.txt`, with `paths.output: '.'`: the app adds it with `add_subdirectory` and builds it. Name the library target after the `CROSSBIND_LIB_NAME` the app's build passes in, since only that target's `PUBLIC` include directories reach the app.":
        "`paths.output: '.'`을 쓰는 내 `CMakeLists.txt`. 앱이 `add_subdirectory`로 추가하고 빌드합니다. 그 타깃의 `PUBLIC` include 디렉터리만 앱에 닿으므로, 라이브러리 타깃의 이름은 앱의 빌드가 넘기는 `CROSSBIND_LIB_NAME`을 따르세요.",
    'A Rust crate built per platform; see [Rust crates](#rust).': '플랫폼별로 빌드하는 Rust 크레이트. [Rust 크레이트](#rust)를 참고하세요.',
    'Each C++ type has a template: `{create} -- my-lib Library Prebuilt`, with `Source` or `CMake` in place of `Prebuilt`.':
        'C++ 유형마다 템플릿이 있습니다: `{create} -- my-lib Library Prebuilt`. `Prebuilt` 대신 `Source`나 `CMake`를 쓰세요.',
    'The package config': '패키지 설정',
    "`export.libName` lists the archives the package ships, one per library (`['ssl', 'crypto']` for OpenSSL); it defaults to `general.name`. `paths.output` is the folder you publish. `cpp()` installs the package's headers beside them, and `cpp({ types: true })` writes one declaration file for them and points `package.json`'s `types` at it, so imports of `mylib/<header>.h` get types. The other `export` fields are in [Configuration](/guide/configuration/#export).":
        "`export.libName`은 패키지가 포함하는 아카이브를 라이브러리마다 하나씩 나열하며(OpenSSL은 `['ssl', 'crypto']`), 기본값은 `general.name`입니다. `paths.output`은 게시하는 폴더입니다. `cpp()`는 패키지의 헤더 파일을 그 옆에 설치하고, `cpp({ types: true })`는 그 헤더 파일에 대한 선언 파일 하나를 작성하고 `package.json`의 `types`가 이를 가리키게 하므로, `mylib/<header>.h` import가 타입을 갖습니다. 다른 `export` 필드는 [설정](/guide/configuration/#export)에 있습니다.",
    "A package's `targetSpecs` reach every app that depends on it: the `data` and `env` it declares ([Data files](/guide/assets/#packages)), and flags such as `binary.addonFlags` for a system library a Node.js addon must link, or `cmake.compileOptions` for a define your headers expect.":
        '패키지의 `targetSpecs`는 패키지에 의존하는 모든 앱에 닿습니다. 패키지가 선언하는 `data`와 `env`([데이터 파일](/guide/assets/#packages)), 그리고 Node.js 애드온이 링크해야 하는 시스템 라이브러리용 `binary.addonFlags`나 헤더 파일이 기대하는 define용 `cmake.compileOptions` 같은 플래그입니다.',
    'Beside it, `crossbind.extension.js` makes the package a library apps list: its name, the contract it is written for, the package each platform links, here the package itself, and cpp, which its headers need in the apps that list it.':
        '그 옆의 `crossbind.extension.js`는 패키지를 앱이 나열하는 라이브러리로 만듭니다. 라이브러리의 이름, 대상 계약, 각 플랫폼이 링크하는 패키지(여기서는 패키지 자신), 그리고 라이브러리를 나열하는 앱에서 헤더 파일에 필요한 cpp를 담습니다.',
    'Point `package.json`\'s `crossbind.extension` at it, as `"crossbind": { "extension": "./crossbind.extension.js" }`, so `crossbind add mylib` finds it, and give the package the npm keyword `crossbind-extension`.':
        '`package.json`의 `crossbind.extension`이 `"crossbind": { "extension": "./crossbind.extension.js" }`처럼 이 파일을 가리키게 해서 `crossbind add mylib`가 찾을 수 있게 하고, 패키지에 npm 키워드 `crossbind-extension`을 붙이세요.',
    'Build once per platform': '플랫폼마다 한 번 빌드하기',
    'Without `-e`, `crossbind build` makes only the libraries, which is what a package publishes: static archives, and shared libraries on Android. Run it for each platform you support; iOS and macOS build on a Mac, the rest in the toolchain images:':
        '`-e` 없이 `crossbind build`를 실행하면 라이브러리만 만들며, 이것이 패키지가 게시하는 것입니다. 정적 아카이브, 그리고 Android에서는 공유 라이브러리입니다. 지원하는 플랫폼마다 실행하세요. iOS와 macOS는 Mac에서, 나머지는 툴체인 이미지에서 빌드합니다.',
    'Each target gets a folder named `<platform>-<arch>-<runtime>-<buildType>`:':
        '각 타깃은 `<platform>-<arch>-<runtime>-<buildType>`이라는 이름의 폴더를 받습니다.',
    "`dist/prebuilt/CMakeLists.txt` is how an app's build finds your libraries, and an import path after your package name resolves in the target's `include/`. An iOS build also writes `<libName>.xcframework` at the package root, and a `.podspec` beside it when the package has none.":
        '`dist/prebuilt/CMakeLists.txt`는 앱의 빌드가 내 라이브러리를 찾는 방법이며, 패키지 이름 뒤의 import 경로는 타깃의 `include/`에서 해석됩니다. iOS 빌드는 패키지 루트에 `<libName>.xcframework`도 작성하고, 패키지에 `.podspec`이 없으면 그 옆에 작성합니다.',
    "Publish `dist/`, the xcframework and the podspec, and keep `.crossbind/` out, as the `.npmignore` of crossbind's libraries does. A `prepublishOnly` script that runs the build keeps `npm publish` from shipping stale libraries.":
        '`dist/`, xcframework, podspec을 게시하고, crossbind 라이브러리의 `.npmignore`처럼 `.crossbind/`는 제외하세요. 빌드를 실행하는 `prepublishOnly` 스크립트를 두면 `npm publish`가 오래된 라이브러리를 배포하지 않습니다.',
    'One package, or a family': '패키지 하나 또는 계열',
    'One package can carry every platform, as [lib-prebuilt-matrix](https://github.com/crossbind/crossbind/tree/main/examples/lib-prebuilt-matrix) does, but then every app downloads all of them. crossbind splits each of its libraries into a family instead: a meta package, `@crossbind/extension-zlib`, with the shared recipe and config and the `crossbind.extension.js` apps list, whose `library.platforms` names one package per platform (`-wasm`, `-android`, `-ios`, `-darwin`, `-linux`, `-linuxmusl`, `-win32`, `-wasi`), each depending on the meta package and built with its own `crossbind build -p <platform>`.':
        '[lib-prebuilt-matrix](https://github.com/crossbind/crossbind/tree/main/examples/lib-prebuilt-matrix)처럼 패키지 하나에 모든 플랫폼을 담을 수도 있지만, 그러면 모든 앱이 전부를 내려받습니다. crossbind는 대신 각 라이브러리를 패밀리로 나눕니다. 공유 레시피와 설정, 앱이 나열하는 `crossbind.extension.js`를 담은 메타 패키지 `@crossbind/extension-zlib`가 있고, 그 `library.platforms`가 플랫폼마다 패키지 하나(`-wasm`, `-android`, `-ios`, `-darwin`, `-linux`, `-linuxmusl`, `-win32`, `-wasi`)를 지정합니다. 각 패키지는 메타 패키지에 의존하며 자체 `crossbind build -p <platform>`으로 빌드됩니다.',
    "`general.alias` makes the variants one library to an app: every variant names the meta package there, so `@crossbind/extension-zlib/zlib.h` resolves to the variant the target links. The config of zlib's wasm variant comes down to:":
        '`general.alias`는 앱이 보기에 변형들을 하나의 라이브러리로 만듭니다. 각 변형이 그곳에 메타 패키지 이름을 쓰므로, `@crossbind/extension-zlib/zlib.h`는 타깃이 링크하는 변형으로 해석됩니다. zlib wasm 변형의 설정은 요약하면 다음과 같습니다.',
    "zlib writes the shared part once, in the meta package's `mergeConfig.mjs`, and each variant's config calls it; each variant's `crossbind.build.js` is one line, `export { default } from '@crossbind/extension-zlib/build.mjs';`, re-exporting the recipe.":
        "zlib은 공유 부분을 메타 패키지의 `mergeConfig.mjs`에 한 번 작성하고, 각 변형의 설정이 이를 호출합니다. 각 변형의 `crossbind.build.js`는 레시피를 다시 내보내는 한 줄 `export { default } from '@crossbind/extension-zlib/build.mjs';`입니다.",
    "The meta package's `crossbind.extension.js` brings cpp with what SWIG needs to read zlib's headers: the public ones an app binds whole, and for a library whose headers are not self-contained the headers each needs first. They reach zlib's own headers alone ([C and C++ headers](/guide/configuration/#cpp)).":
        '메타 패키지의 `crossbind.extension.js`는 SWIG가 zlib의 헤더 파일을 읽는 데 필요한 것과 함께 cpp를 가져옵니다. 앱이 통째로 노출하는 공개 헤더 파일과, 헤더 파일이 그 자체로 완결되지 않은 라이브러리라면 각 헤더 파일이 먼저 필요로 하는 헤더 파일입니다. 이 설정은 zlib 자신의 헤더 파일에만 적용됩니다([C와 C++ 헤더 파일](/guide/configuration/#cpp)).',
    'Wrapping an upstream project': '업스트림 프로젝트 감싸기',
    "To package a library you do not maintain, put a `crossbind.build.js` next to the config. `crossbind build` then downloads the tarball of the `nativeVersion` in `package.json`, checks its SHA-256, applies your patches and builds it with the upstream's own build system for each target. zlib's recipe, shortened:":
        '직접 유지보수하지 않는 라이브러리를 패키징하려면 설정 옆에 `crossbind.build.js`를 두세요. 그러면 `crossbind build`가 `package.json`의 `nativeVersion`에 해당하는 tarball을 다운로드하고, SHA-256을 확인하고, 패치를 적용한 다음, 타깃마다 업스트림 자체의 빌드 시스템으로 빌드합니다. 줄인 zlib 레시피입니다.',
    'Name the upstream tarball and pin it; a different download refuses to build.':
        '업스트림 tarball을 지정하고 고정하세요. 다른 다운로드는 빌드를 거부합니다.',
    "`'cmake'` (the default) or `'configure'` for autotools; `configureProgram` and `makePhases` adjust the two steps.":
        "`'cmake'`(기본값) 또는 autotools용 `'configure'`. `configureProgram`과 `makePhases`로 두 단계를 조정합니다.",
    '`-D` flags or configure arguments, per target.': '타깃별 `-D` 플래그나 configure 인수.',
    '`CFLAGS`, `LDFLAGS` and the like for the upstream build, as a list or a function of the target.':
        '업스트림 빌드용 `CFLAGS`, `LDFLAGS` 등. 목록 또는 타깃을 받는 함수.',
    'Upstream fixes the pinned release lacks, as the diffs upstream published; one that no longer applies stops the build.':
        '고정된 릴리스에 없는 업스트림 수정 사항. 업스트림이 게시한 diff 그대로이며, 더 이상 적용되지 않는 것이 있으면 빌드가 멈춥니다.',
    "Patch the extracted source once, or each target's copy.": '압축을 푼 소스를 한 번, 또는 각 타깃의 사본을 패치합니다.',
    "Add a file to the source before the build, or ship one in each target's folder.":
        '빌드 전에 소스에 파일을 추가하거나, 각 타깃의 폴더에 파일을 포함합니다.',
    'Commands to run first, such as `autoreconf -fi`.': '`autoreconf -fi`처럼 먼저 실행할 명령.',
    'Link libraries the dependencies do not bring.': '의존성이 가져오지 않는 라이브러리를 링크합니다.',
    'Third-party code the upstream compiles in, per platform, so its license is listed and shipped.':
        '업스트림이 함께 컴파일하는 플랫폼별 서드 파티 코드. 그 라이선스가 나열되고 함께 배포됩니다.',
    "The build already puts your native dependencies' include and library folders on `CFLAGS` and `LDFLAGS`; `depPaths.<libName>.header` and `.lib` name them per target for flags like GDAL's `-DZLIB_INCLUDE_DIR`. When a recipe builds a static library on Android, say so in the config with `targetSpecs: [{ platform: 'android', specs: { libType: 'static' } }]`, as zlib does, so apps link the archive instead of looking for a `.so`. Every argument: [crossbind-build.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-build.md).":
        "빌드는 네이티브 의존성의 include 폴더와 라이브러리 폴더를 이미 `CFLAGS`와 `LDFLAGS`에 넣습니다. GDAL의 `-DZLIB_INCLUDE_DIR` 같은 플래그를 위해 `depPaths.<libName>.header`와 `.lib` 값이 타깃별로 그 폴더를 지정합니다. 레시피가 Android에서 정적 라이브러리를 빌드한다면 zlib처럼 설정에 `targetSpecs: [{ platform: 'android', specs: { libType: 'static' } }]`로 밝혀서, 앱이 `.so`를 찾는 대신 아카이브를 링크하게 하세요. 모든 인수: [crossbind-build.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-build.md).",
    'Native dependencies': '네이티브 의존성',
    'A package that links another names it once, in the `dependencies` of its `package.json`, with the variant that matches its own (a `-wasm` package depends on `-wasm` packages). That installs it with your package, builds it before yours in a workspace, and is what crossbind links and puts on the include path: a dependency with a `crossbind.config.js` is a library it links. Its config names none.':
        '다른 패키지를 링크하는 패키지는 자신의 `package.json`의 `dependencies`에, 자신과 맞는 변형으로 한 번만 적습니다(`-wasm` 패키지는 `-wasm` 패키지에 의존). 그러면 그 패키지가 여러분의 패키지와 함께 설치되고, 워크스페이스에서는 여러분의 패키지보다 먼저 빌드되며, crossbind가 링크하고 include 경로에 넣는 것도 이것입니다. `crossbind.config.js`가 있는 의존성은 crossbind가 링크하는 라이브러리입니다. 그 설정은 라이브러리를 하나도 적지 않습니다.',
    'Rust crates': 'Rust 크레이트',
    "A Rust crate ships as one package for every platform. List `rust({ crate: '.' })` in its config's `extensions`, with the folder holding `Cargo.toml`, and `rust()` in its `crossbind.extension.js`'s `extensions`, so the apps that link it bind Rust. The crate stays plain Rust: crossbind generates the bindings from the public items of its `src/lib.rs`.":
        "Rust 크레이트는 모든 플랫폼용으로 패키지 하나로 배포합니다. 설정의 `extensions`에 `Cargo.toml`이 있는 폴더를 지정한 `rust({ crate: '.' })`를, `crossbind.extension.js`의 `extensions`에 `rust()`를 나열해, 크레이트를 링크하는 앱이 Rust를 바인딩하게 하세요. 크레이트는 평범한 Rust로 남습니다. crossbind가 `src/lib.rs`의 공개 항목에서 바인딩을 생성합니다.",
    "`crossbind build -p <platform>` builds the crate for each target and puts the static library in `dist/prebuilt/<target>/lib/`, like any prebuilt; `-p wasi` stops, as Rust has no WASI target yet. `crossbind add @crossbind/extension-rust` installs Rust's extension. `vectors` declares standalone `Vec<T>` classes of `i32`, `f64` or `bool`.":
        '`crossbind build -p <platform>`은 타깃마다 크레이트를 빌드하고, 다른 미리 빌드된 라이브러리처럼 정적 라이브러리를 `dist/prebuilt/<target>/lib/`에 둡니다. Rust에는 아직 WASI 타깃이 없어서 `-p wasi`는 멈춥니다. `crossbind add @crossbind/extension-rust`는 Rust 확장을 설치합니다. `vectors`는 `i32`, `f64`, `bool`의 독립 `Vec<T>` 클래스를 선언합니다.',
    "Apps import the package by name, as in `import { initNative, RustyCounter } from '@crossbind/embind-rust-demo'`, with types mapped as on the [Rust](/guide/rust/#mapping) page. An app that finds no prebuilt for its target, or one built against another embind-rs, builds it first, with the toolchain any Rust build needs ([Rust](/guide/rust/#setup)).":
        "앱은 `import { initNative, RustyCounter } from '@crossbind/embind-rust-demo'`처럼 패키지를 이름으로 가져오며, 타입은 [Rust](/guide/rust/#mapping) 페이지에서처럼 대응됩니다. 타깃용으로 미리 빌드된 것이 없거나 다른 embind-rs로 빌드된 것을 찾은 앱은 Rust 빌드에 필요한 툴체인으로 먼저 빌드합니다([Rust](/guide/rust/#setup)).",
    Licenses: '라이선스',
    "An app that ships your package takes on its license and those of everything linked in, so make that checkable, as crossbind's libraries do:":
        '내 패키지를 배포하는 앱은 그 라이선스와 링크된 모든 것의 라이선스를 떠안으므로, crossbind의 라이브러리처럼 이를 확인할 수 있게 하세요.',
    'Pin the upstream source with `sha256` in the recipe. A mismatch refuses the build; without a pin the download is not checked.':
        '레시피에서 `sha256`으로 업스트림 소스를 고정하세요. 일치하지 않으면 빌드가 거부되며, 고정하지 않으면 다운로드를 확인하지 않습니다.',
    "Ship the upstream license text as `LICENSE` in every package that carries binaries, and set the npm `license` field to the wrapped library's license as an SPDX expression.":
        '바이너리를 담는 모든 패키지에 업스트림 라이선스 텍스트를 `LICENSE`로 포함하고, npm `license` 필드를 감싸는 라이브러리의 라이선스를 나타내는 SPDX 표현식으로 설정하세요.',
    "In a family, record the upstream license once, in the meta package's `package.json` under `crossbind.upstream.license`: `declared`, `selected` for your pick of an `OR` expression, `files` and `copyright`. `crossbind licenses` reads it there; a package outside a family it lists from its `license` field and `LICENSE` file.":
        '계열에서는 업스트림 라이선스를 메타 패키지 `package.json`의 `crossbind.upstream.license` 아래에 한 번 기록하세요. `declared`, `OR` 표현식에서 고른 것을 나타내는 `selected`, `files`, `copyright`입니다. `crossbind licenses`가 이를 읽으며, 계열에 속하지 않은 패키지는 `license` 필드와 `LICENSE` 파일로 나열합니다.',
    'Declare third-party code the upstream compiles in under `bundled` in the recipe. The build copies its license texts to `dist/licenses/<name>/`, and `crossbind licenses --platform <platform>` lists it.':
        '업스트림이 함께 컴파일하는 서드 파티 코드는 레시피의 `bundled` 아래에 선언하세요. 빌드가 그 라이선스 텍스트를 `dist/licenses/<name>/`에 복사하고, `crossbind licenses --platform <platform>`이 이를 나열합니다.',
    'Run `crossbind licenses --check` in each platform package before you publish. Apps then write notices and an SBOM for everything they link with `--notices` and `--sbom` ([CLI](/guide/cli/#licenses)).':
        '게시하기 전에 각 플랫폼 패키지에서 `crossbind licenses --check`를 실행하세요. 그러면 앱은 `--notices`와 `--sbom`으로 링크하는 모든 것에 대한 고지와 SBOM을 작성합니다([CLI](/guide/cli/#licenses)).',
};
