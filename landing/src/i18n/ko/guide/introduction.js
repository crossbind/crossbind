// The guide's "Introduction" page (src/guide/pages/introduction.js) in Korean, keyed by its English.
export default {
    Introduction: '소개',
    Guide: '가이드',
    'What crossbind does, what one import buys you, and where the output runs.':
        'crossbind가 하는 일, import 하나로 얻는 것, 그리고 결과물이 실행되는 곳.',
    'crossbind compiles C++ and Rust into WebAssembly, Node-API addons and native iOS and Android libraries, and hands them to JavaScript as an ordinary module. You import a header; the bindings are generated from it. The same sources also build into apps around a page of yours, and into executables that need no JavaScript.':
        'crossbind는 C++와 Rust를 WebAssembly, Node-API 애드온, 네이티브 iOS 및 Android 라이브러리로 컴파일하고, JavaScript에 일반 모듈로 전달합니다. 헤더 파일을 가져오면 바인딩은 그 헤더 파일에서 생성됩니다. 같은 소스로 내 페이지를 감싸는 앱과 JavaScript가 필요 없는 실행 파일도 빌드할 수 있습니다.',
    'No glue code, no second build system. Whatever the header declares (functions, classes, inheritance, overloads, vectors, maps, enums) shows up in JavaScript under the same names.':
        '글루 코드도, 두 번째 빌드 시스템도 필요 없습니다. 헤더 파일이 선언하는 것(함수, 클래스, 상속, 오버로드, 벡터, 맵, 열거형)은 모두 같은 이름으로 JavaScript에 나타납니다.',
    'One import, no glue': 'import 하나, 글루 코드 없이',
    'Put your C++ in `src/native` and import the header from JavaScript. Call `initNative()` once; after it resolves, everything the header declares is callable. In a browser the module runs in a Web Worker by default, so calls return promises.':
        'C++ 코드를 `src/native`에 두고 JavaScript에서 헤더 파일을 가져오세요. `initNative()`를 한 번 호출하고, 그 Promise가 이행되면 헤더 파일이 선언하는 모든 것을 호출할 수 있습니다. 브라우저에서는 기본적으로 모듈이 Web Worker에서 실행되므로 호출은 Promise를 반환합니다.',
    'Rust works the same way: import a `.rs` file of the app, or a crates.io crate with `cargo:`. See [Rust](/guide/rust/).':
        'Rust도 같은 방식으로 동작합니다. 앱의 `.rs` 파일을 가져오거나, `cargo:`로 crates.io 크레이트를 가져오세요. [Rust](/guide/rust/)를 참고하세요.',
    'Libraries you do not have to build': '직접 빌드하지 않아도 되는 라이브러리',
    '16 C and C++ libraries ship prebuilt as `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ and more, built from upstream sources at pinned versions. Install the variant for your platform and import its header; only your own code, the bindings and the final link are compiled.':
        'C 및 C++ 라이브러리 16개가 `@crossbind/extension-<name>`로 미리 빌드되어 제공됩니다. GDAL, OpenSSL, SQLite, GEOS, PROJ 등을 고정된 버전의 업스트림 소스에서 빌드한 것입니다. 플랫폼에 맞는 변형을 설치하고 헤더 파일을 가져오세요. 컴파일되는 것은 내 코드, 바인딩, 최종 링크뿐입니다.',
    'One `initNative()` covers every header you import. More in [Prebuilt libraries](/guide/libraries/); every library is listed under [Libraries](/extensions/#libraries).':
        '`initNative()` 하나가 가져오는 모든 헤더 파일을 처리합니다. 자세한 내용은 [미리 빌드된 라이브러리](/guide/libraries/)에 있고, 모든 라이브러리는 [라이브러리](/extensions/#libraries)에 나와 있습니다.',
    'The same import reaches two registries: a Rust crate from [crates.io](/guide/crates-io/) with `cargo:`, and a C or C++ package from [ConanCenter](/guide/conan/) with `conan:`.':
        '같은 import로 두 레지스트리에도 닿습니다. `cargo:`로 [crates.io](/guide/crates-io/)의 Rust 크레이트를, `conan:`으로 [ConanCenter](/guide/conan/)의 C 또는 C++ 패키지를 가져옵니다.',
    'Where the output runs': '결과물이 실행되는 곳',
    Platform: '플랫폼',
    'What is produced': '만들어지는 것',
    '[Browser](/guide/browser/)': '[브라우저](/guide/browser/)',
    'WebAssembly and a JavaScript loader, through your bundler': '번들러를 통한 WebAssembly와 JavaScript 로더',
    '[Node.js](/guide/node/)': '[Node.js](/guide/node/)',
    'WebAssembly, or a native Node-API addon': 'WebAssembly 또는 네이티브 Node-API 애드온',
    '[Edge](/guide/edge/)': '[에지](/guide/edge/)',
    'WebAssembly for Cloudflare Workers, or a `wasi:http` component':
        'Cloudflare Workers용 WebAssembly 또는 `wasi:http` 컴포넌트',
    '[Electron](/guide/electron/)': '[Electron](/guide/electron/)',
    'The Node-API addon, loaded in the main process': '메인 프로세스에서 불러오는 Node-API 애드온',
    '[Apps](/guide/apps/)': '[앱](/guide/apps/)',
    'A macOS, Linux, Windows, iOS or Android app around your page': '내 페이지를 감싸는 macOS, Linux, Windows, iOS, Android 앱',
    '[React Native](/guide/react-native/)': '[React Native](/guide/react-native/)',
    'Native iOS and Android code over JSI, no wasm': 'JSI로 연결한 네이티브 iOS 및 Android 코드, wasm 없음',
    '[Executables](/guide/executables/)': '[실행 파일](/guide/executables/)',
    'Native programs for macOS, Linux and Windows, or a WASI command': 'macOS, Linux, Windows용 네이티브 프로그램 또는 WASI 명령',
    'Your JavaScript stays the same across these platforms; only the build target changes. Executables and `wasi:http` components run without a JavaScript host.':
        '이 모든 플랫폼에서 JavaScript 코드는 그대로이고, 빌드 타깃만 바뀝니다. 실행 파일과 `wasi:http` 컴포넌트는 JavaScript 호스트 없이 실행됩니다.',
    'What ends up in your bundle': '번들에 들어가는 것',
    'Only the code your imported headers reach is linked in: two functions of a large library cost those functions, not the whole library. Android is the exception: its builds link whole archives.':
        '가져온 헤더 파일이 닿는 코드만 링크됩니다. 큰 라이브러리의 함수 두 개를 쓰면 라이브러리 전체가 아니라 그 함수 두 개만큼의 비용이 듭니다. 예외는 Android로, Android 빌드는 아카이브 전체를 링크합니다.',
    'What you can tune: [Performance and size](/guide/performance/).': '조정할 수 있는 것: [성능과 크기](/guide/performance/).',
    'Two ways to use it': '두 가지 사용 방법',
    '**Write C++ or Rust yourself.** Your own sources in `src/native`, imported by header. Best when the work belongs on the native side: a whole pipeline in one call.':
        '**C++나 Rust를 직접 작성하기.** 내 소스를 `src/native`에 두고 헤더 파일로 가져옵니다. 파이프라인 전체를 호출 한 번으로 처리하는 것처럼, 작업이 네이티브 쪽에 있어야 할 때 가장 좋습니다.',
    "**Call a prebuilt library from JavaScript.** Import the package's header and call it. The quickest start.":
        '**JavaScript에서 미리 빌드된 라이브러리 호출하기.** 패키지의 헤더 파일을 가져와 호출합니다. 가장 빠르게 시작하는 방법입니다.',
    'Both use the same `initNative()` and mix freely in one project.':
        '두 방법 모두 같은 `initNative()`를 사용하며, 한 프로젝트에서 자유롭게 섞어 쓸 수 있습니다.',
    'Why crossbind': '왜 crossbind인가',
    'Beneath the header import, crossbind distributes native libraries for JavaScript runtimes: versioned packages, binaries per target, their dependencies, build recipes and runtime adapters.':
        '헤더 파일 import 아래에서 crossbind는 JavaScript 실행 환경용 네이티브 라이브러리를 배포합니다. 버전이 붙은 패키지, 타깃별 바이너리, 그 의존성, 빌드 레시피, 런타임 어댑터입니다.',
    '**Target-aware distribution.** One package family carries WebAssembly, iOS, Android, desktop and WASI variants, and each build takes only the one for its target.':
        '**타깃을 인식하는 배포.** 하나의 패키지 계열에 WebAssembly, iOS, Android, 데스크톱, WASI 변형이 들어 있고, 각 빌드는 자기 타깃에 맞는 것만 가져갑니다.',
    '**Native dependency resolution.** Packages declare their native dependencies, so they are built and linked in the right order.':
        '**네이티브 의존성 해결.** 패키지가 네이티브 의존성을 선언하므로 올바른 순서로 빌드되고 링크됩니다.',
    '**A reproducible package contract.** Library recipes pin upstream versions, source hashes and licenses.':
        '**재현 가능한 패키지 계약.** 라이브러리 레시피는 업스트림 버전, 소스 해시, 라이선스를 고정합니다.',
    '**No hand-written binding glue.** Functions, classes, enums, containers and standard-library types bind from the header you already have.':
        '**손으로 작성하는 바인딩 글루 코드 없음.** 함수, 클래스, 열거형, 컨테이너, 표준 라이브러리 타입이 이미 있는 헤더 파일에서 바인딩됩니다.',
    '**C++ and Rust.** Import your own sources, a `cargo:` crate or a native package the same way.':
        '**C++와 Rust.** 내 소스, `cargo:` 크레이트, 네이티브 패키지를 모두 같은 방식으로 가져옵니다.',
    '**First-party integrations and libraries.** Bundler plugins rebuild only what changed, and prebuilt libraries bring GDAL, SQLite, OpenSSL, GEOS, PROJ and more.':
        '**공식 통합과 라이브러리.** 번들러 플러그인은 바뀐 것만 다시 빌드하고, 미리 빌드된 라이브러리는 GDAL, SQLite, OpenSSL, GEOS, PROJ 등을 제공합니다.',
    'Limits worth knowing': '알아 두어야 할 제한',
    'Browser OPFS needs `useWorker: true`: browsers give synchronous file access only in workers.':
        '브라우저 OPFS에는 `useWorker: true`가 필요합니다. 브라우저는 동기 파일 접근을 워커에서만 허용하기 때문입니다.',
    "Browser multithread builds (`runtime: 'mt'`) need COOP/COEP headers in production. The thread pool has two workers by default; its size is configurable.":
        "브라우저 멀티스레드 빌드(`runtime: 'mt'`)는 프로덕션에서 COOP/COEP 헤더가 필요합니다. 스레드 풀에는 기본적으로 워커가 두 개 있으며, 크기는 설정할 수 있습니다.",
    'Edge runtimes such as Cloudflare Workers run single-threaded with an in-memory filesystem: no workers, no OPFS.':
        'Cloudflare Workers 같은 에지 실행 환경은 메모리 기반 파일 시스템을 쓰는 싱글 스레드로 실행됩니다. 워커도 OPFS도 없습니다.',
    'Android builds link whole archives: unused code is not dropped there.':
        'Android 빌드는 아카이브 전체를 링크하므로, 쓰지 않는 코드도 제거되지 않습니다.',
    'iOS and macOS builds need Xcode on a Mac, and iOS also CocoaPods. Rust for those platforms needs a local cargo. WASI commands need wasmtime on PATH.':
        'iOS와 macOS 빌드에는 Mac의 Xcode가 필요하고, iOS에는 CocoaPods도 필요합니다. 이 플랫폼용 Rust에는 로컬 cargo가 필요합니다. WASI 명령에는 PATH에 wasmtime이 있어야 합니다.',
    'There is no performance claim: a hand-written loop in JIT JavaScript can match the same algorithm in Wasm. The value is the libraries you would otherwise rewrite.':
        '성능을 장담하지 않습니다. JIT JavaScript로 직접 작성한 루프가 같은 알고리즘의 Wasm과 맞먹을 수 있습니다. 가치는 그렇지 않았다면 다시 작성해야 했을 라이브러리에 있습니다.',
    'crossbind 2.0 is in beta: prereleases carry no compatibility guarantee until the first stable release.':
        'crossbind 2.0은 베타입니다. 첫 안정 버전이 나올 때까지 프리릴리스는 호환성을 보장하지 않습니다.',
    'Every option and default is in [Configuration](/guide/configuration/), [Runtime API](/guide/runtime-api/) and [CLI](/guide/cli/).':
        '모든 옵션과 기본값은 [설정](/guide/configuration/), [Runtime API](/guide/runtime-api/), [CLI](/guide/cli/)에 있습니다.',
    'Where to next': '다음 단계',
    '[Quick start](/guide/quick-start/): from an empty folder to a running app.':
        '[빠른 시작](/guide/quick-start/): 빈 폴더에서 실행되는 앱까지.',
    '[Tutorial](/tutorial/): short steps that run in your browser, with nothing to install.':
        '[자습서](/tutorial/): 설치할 것 없이 브라우저에서 실행되는 짧은 단계.',
    '[C++](/guide/bindings/): the rules your headers follow, and the type table.':
        '[C++](/guide/bindings/): 헤더 파일이 따르는 규칙과 타입 표.',
    '[Troubleshooting](/guide/troubleshooting/): the most common errors and their fixes.':
        '[문제 해결](/guide/troubleshooting/): 가장 흔한 오류와 해결 방법.',
};
