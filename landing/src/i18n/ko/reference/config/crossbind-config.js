// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Korean, keyed by its English.
export default {
    Configuration: '설정',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'crossbind.config.js에 선언할 수 있는 모든 것과 그 경로가 해석되는 방법.',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        '`crossbind.config.js`는 프로젝트 루트에 있으며 빌드를 설정합니다. 런타임 옵션은 대신 `initNative(opts)`에 넘깁니다. 대부분의 프로젝트에는 아래 몇 줄만 있으면 됩니다.',
    'The minimum': '최소 설정',
    'Always set paths.config': 'paths.config는 항상 설정하세요',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        '상대 경로는 이 파일을 기준으로 해석됩니다. 이 설정이 없으면 다른 폴더에서 시작한 빌드가 엉뚱한 곳에서 소스를 찾습니다.',
    'Identity and extensions': 'ID와 확장',
    'Names the output, `lib<name>.a` and `<name>.xcframework`, and the browser folders `/opfs/<name>/` and `/memfs/<name>/`.':
        '출력 `lib<name>.a`와 `<name>.xcframework`, 그리고 브라우저 폴더 `/opfs/<name>/`과 `/memfs/<name>/`의 이름을 정합니다.',
    'your package name, else `crossbindsample`': '패키지 이름, 없으면 `crossbindsample`',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threads/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/). An extension may also be written in the config itself, as an object of the shape a package's `crossbind.extension.js` gives ([Descriptor and roles](/reference/extension-api/descriptor/)).":
        '라이브러리, 패키지 소스, 언어, 앱의 확장으로, 각각 옵션과 함께 호출한 해당 패키지의 `crossbind.extension.js`이며, `crossbind add`가 설치하고 나열합니다. 라이브러리가 쓰는 라이브러리도 함께 오며, 멀티스레드 라이브러리가 있으면 빌드가 `mt`가 됩니다([스레드와 워커](/guide/threads/#mt)). `cpp({ … })`는 직접 작성한 C와 C++ 헤더 파일을 바인딩하고([아래](#cpp)), `cargo({ … })`는 `cargo:`가 가져오는 크레이트를, `conan({ … })`은 `conan:`이 가져오는 패키지를 담습니다. [Rust](/guide/rust/)와 [Conan](/guide/conan/)을 참고하세요. 확장은 패키지의 `crossbind.extension.js`가 주는 형태의 객체로 설정 안에 직접 작성할 수도 있습니다([설명자와 역할](/reference/extension-api/descriptor/)).',
    "The libraries and extensions the project leaves out, by name: a library its graph would link, an extension the graph brings, or one of crossbind's own an app has, as `menu`, with what the page calls of it, its commands, stores and installers. An app option one of them reads stops the build. Read in the project being built alone.":
        '프로젝트가 이름으로 제외하는 라이브러리와 확장: 그래프가 링크할 라이브러리, 그래프가 가져오는 확장, 또는 `menu`처럼 앱이 가진 crossbind 자체 확장이며, 그 확장에서 페이지가 호출하는 것, 명령, 스토어, 설치 프로그램도 함께 빠집니다. 그중 하나가 읽는 앱 옵션이 있으면 빌드가 멈춥니다. 빌드하는 프로젝트에서만 읽습니다.',
    none: '없음',
    "The libraries the project builds from source otherwise than their recipes say, by name, with the recipe's keys, as `zlib: { rebuild: true }` or `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: see [Rebuilding from source](/guide/prebuilt-libraries/#rebuild) and [Customizing a build](/guide/customizing-a-build/). A library's feature its author left out goes here too, as `gdal: { features: { gpsbabel: { getBuildParams } } }`, which the project turns on in gdal's call. Read in the project being built alone: in a library's own build, one that changes a dependency is reported, and stops the build npm runs before publishing.":
        "프로젝트가 레시피와 다르게 소스에서 빌드하는 라이브러리를 이름별로, 레시피의 키로 지정합니다. `zlib: { rebuild: true }`나 `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`처럼 씁니다. [소스에서 다시 빌드하기](/guide/prebuilt-libraries/#rebuild)와 [빌드 사용자 지정](/guide/customizing-a-build/)을 참고하세요. 작성자가 빼 둔 라이브러리의 feature도 `gdal: { features: { gpsbabel: { getBuildParams } } }`처럼 여기에 두며, 프로젝트는 gdal 호출에서 이를 켭니다. 빌드하는 프로젝트에서만 읽습니다. 라이브러리 자체 빌드에서 의존성을 바꾸는 항목은 보고되며, npm이 게시 전에 실행하는 빌드를 멈춥니다.",
    "`crossbind add <package>` installs an extension and lists it in `extensions`; for a library it also installs the platform packages of the project's targets. The extensions an extension brings come with it, in one graph from this list, whose rules are in [The graph](/reference/extension-api/libraries/#the-graph).":
        '`crossbind add <package>`는 확장을 설치하고 `extensions`에 나열하며, 라이브러리라면 프로젝트 타깃의 플랫폼 패키지도 설치합니다. 확장이 가져오는 확장도 이 목록에서 시작하는 하나의 그래프로 함께 오며, 그 규칙은 [그래프](/reference/extension-api/libraries/#the-graph)에 있습니다.',
    "A library's features are its optional parts: a list turns them on, as `gdal({ features: ['jpeg2000'] })`, and `{ curl: false }` turns one off. A prebuilt that lacks what the graph asks for builds from source once, with what every declarer asked for.":
        "라이브러리의 feature는 선택적인 부분입니다. `gdal({ features: ['jpeg2000'] })`처럼 목록으로 켜고, `{ curl: false }`로 하나를 끕니다. 그래프가 요구하는 것이 없는 미리 빌드된 라이브러리는 모든 선언자가 요구한 것을 담아 소스에서 한 번 빌드됩니다.",
    "A package source takes its packages as its call's parameters: `conan` a version, a Conan range such as `'[>=1.3 <2]'` or `{ version, options }`, and `cargo` a version or `{ version, features, defaultFeatures }`, bringing `rust` with it. A library or an extension declares its own packages the same way, each source merges what it is handed, and the project decides where two disagree. An undeclared `conan:` or `cargo:` import stops the build. Their options: [conan()](/reference/extension-options/conan/) and [rust() and cargo()](/reference/extension-options/rust/).":
        "패키지 소스는 패키지를 호출의 매개변수로 받습니다. `conan`은 버전, `'[>=1.3 <2]'` 같은 Conan 범위 또는 `{ version, options }`를, `cargo`는 버전 또는 `{ version, features, defaultFeatures }`를 받으며 `rust`를 함께 가져옵니다. 라이브러리나 확장도 같은 방식으로 자체 패키지를 선언하고, 각 소스는 받은 것을 병합하며, 둘이 다르면 프로젝트가 결정합니다. 선언하지 않은 `conan:`이나 `cargo:` 가져오기는 빌드를 멈춥니다. 옵션: [conan()](/reference/extension-options/conan/), [rust()와 cargo()](/reference/extension-options/rust/).",
    Paths: '경로',
    'Always `import.meta.url`.': '항상 `import.meta.url`.',
    'The project root.': '프로젝트 루트.',
    'the folder of `config`, else the current folder': '`config`의 폴더, 없으면 현재 폴더',
    'A root above the project, for a monorepo (see below).': '모노레포용으로 프로젝트보다 위에 있는 루트(아래 참고).',
    'The C++ source roots, **an array**. Their order sets include precedence. `cpp()` finds headers and SWIG modules here unless its `paths` say otherwise.':
        'C++ 소스 루트로, **배열**입니다. 순서가 include 우선순위를 정합니다. `cpp()`는 자체 `paths`가 달리 지정하지 않으면 여기에서 헤더 파일과 SWIG 모듈을 찾습니다.',
    'The build cache.': '빌드 캐시.',
    'The staging folder.': '준비 폴더.',
    'Where the built files go.': '빌드된 파일이 들어가는 곳.',
    'the same as `build`': '`build`와 같음',
    'The path of `CMakeLists.txt`. Set it only when your layout differs.': '`CMakeLists.txt`의 경로. 구성이 다를 때만 설정하세요.',
    'They resolve in this order:': '다음 순서로 확정됩니다.',
    'With `paths.config`, `paths.project` defaults to its folder.':
        '`paths.config`가 있으면 `paths.project`의 기본값은 그 폴더입니다.',
    'A `paths.project` given resolves to an absolute path.': '지정한 `paths.project`는 절대 경로로 확정됩니다.',
    'With neither, the project is the current folder.': '둘 다 없으면 프로젝트는 현재 폴더입니다.',
    'Every other path, `base`, `cache`, `build`, `output`, `native` and `cmake`, then resolves against `paths.project`.':
        '그 밖의 모든 경로(`base`, `cache`, `build`, `output`, `native`, `cmake`)는 그다음 `paths.project`를 기준으로 확정됩니다.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker는 프로젝트 폴더 위쪽을 보지 못합니다. 모노레포에서는 `base`가 저장소 루트를 가리키게 하세요.',
    'C and C++ headers': 'C와 C++ 헤더 파일',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        '직접 작성한 헤더 파일은 `@crossbind/extension-cpp`의 `cpp`를 통해 JavaScript에 바인딩되며, `crossbind add @crossbind/extension-cpp`가 이를 설치하고 나열합니다. 헤더 파일을 포함한 라이브러리는 cpp를 함께 가져오므로, 라이브러리의 헤더 파일만 가져오는 프로젝트는 더 나열할 것이 없습니다. 설정은 호출에 넘기는 옵션입니다.',
    '[cpp()](/reference/extension-options/cpp/) lists every option, with its default.':
        '[cpp()](/reference/extension-options/cpp/)에 모든 옵션이 기본값과 함께 나와 있습니다.',
    Target: '타깃',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threads/).":
        "`target`은 빌드할 대상을 좁힙니다. 대부분의 프로젝트는 `runtime`만 설정합니다: `'st'`(기본값) 또는 `'mt'`. `mt`는 호스트에 더 많은 것을 요구합니다. [스레드와 워커](/guide/threads/)를 참고하세요.",
    "`'st'`, single-threaded, or `'mt'`, multithreaded wasm, which needs `SharedArrayBuffer`, and so COOP/COEP headers, in a browser's production ([Threads and workers](/guide/threads/)). A library of `extensions` that is `'mt'` makes it `'mt'`.":
        "싱글 스레드인 `'st'` 또는 멀티스레드 wasm인 `'mt'`. 멀티스레드 wasm은 브라우저 프로덕션에서 `SharedArrayBuffer`, 따라서 COOP/COEP 헤더가 필요합니다([스레드와 워커](/guide/threads/)). `extensions`의 라이브러리 중 `'mt'`인 것이 있으면 `'mt'`가 됩니다.",
    "The binary a build makes: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` or `'app'`. Usually unset: the bundler plugins pick their own, and on the command line `-e` picks one or more and wins over this. With neither, `crossbind build` makes only the static archives in `<paths.output>/prebuilt/<target>/`. `'node'` is a wasm module under `-p wasm` and a Node-API addon under `-p darwin`, `linux`, `linuxmusl` or `win32`, and `'native'` an executable on those four. Under `-p wasi`, `'wasi'` is a command and `'http'` a wasi:http service component ([Executables and WASI](/guide/executables/)). `'app'` is an app's host under `-p darwin` or `linux`, an Xcode project under `-p ios` and a Gradle project under `-p android`; set here, it also makes the Vite plugin's build the app's ([Apps](/guide/apps/)).":
        "빌드가 만드는 바이너리: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'`, `'app'`. 보통은 설정하지 않습니다. 번들러 플러그인이 각자 고르고, 명령줄에서는 `-e`가 하나 이상을 고르며 이 설정보다 우선합니다. 둘 다 없으면 `crossbind build`는 `<paths.output>/prebuilt/<target>/`에 정적 아카이브만 만듭니다. `'node'`는 `-p wasm`에서는 wasm 모듈, `-p darwin`, `linux`, `linuxmusl`, `win32`에서는 Node-API 애드온이며, `'native'`는 그 네 플랫폼에서 실행 파일입니다. `-p wasi`에서 `'wasi'`는 명령이고 `'http'`는 wasi:http 서비스 컴포넌트입니다([실행 파일과 WASI](/guide/executables/)). `'app'`은 `-p darwin`이나 `linux`에서는 앱의 호스트, `-p ios`에서는 Xcode 프로젝트, `-p android`에서는 Gradle 프로젝트이며, 여기서 설정하면 Vite 플러그인의 빌드도 앱의 빌드가 됩니다([앱](/guide/apps/)).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        '일부 타깃에만 적용하는 설정. 항목이 설정하는 모든 필드(`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`)가 타깃과 일치할 때 적용됩니다.',
    'An entry applies where each of these it sets matches:': '항목은 지정한 다음 값이 모두 일치하는 곳에 적용됩니다.',
    "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` or `'win32'`":
        "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` 또는 `'win32'`",
    "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` or `'x64'`":
        "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` 또는 `'x64'`",
    "`'st'` or `'mt'`": "`'st'` 또는 `'mt'`",
    "`'release'` or `'debug'`": "`'release'` 또는 `'debug'`",
    "`'browser'`, `'node'` or `'edge'`": "`'browser'`, `'node'` 또는 `'edge'`",
    'And its `specs`:': '그리고 그 `specs`:',
    'Compiler flags for the sources crossbind compiles itself ([Override points](/reference/config/overrides/)).':
        'crossbind가 직접 컴파일하는 소스의 컴파일러 플래그([재정의 지점](/reference/config/overrides/)).',
    '`-s` and `-O` flags for emcc, on wasm alone. They follow the default `-O3`, so `-Oz` or `-Os` wins.':
        'emcc용 `-s`와 `-O` 플래그로, wasm에만 해당합니다. 기본값 `-O3` 뒤에 붙으므로 `-Oz`나 `-Os`가 우선합니다.',
    "Flags added to the link of a wasi command, on platform `'wasi'` alone ([Executables and WASI](/guide/executables/)).":
        "wasi 명령의 링크에 추가하는 플래그로, `'wasi'` 플랫폼에만 해당합니다([실행 파일과 WASI](/guide/executables/)).",
    "The system libraries the native link of an addon, an executable or an app needs, on every platform but `'wasm'` and `'wasi'`. Dependencies' flags add up.":
        "애드온, 실행 파일, 앱의 네이티브 링크에 필요한 시스템 라이브러리로, `'wasm'`과 `'wasi'`를 제외한 모든 플랫폼에 해당합니다. 의존성의 플래그는 합산됩니다.",
    "Environment variables of the running module. A value may be a function of `(state, target)`, and the app's value wins over a dependency's.":
        '실행 중인 모듈의 환경 변수. 값은 `(state, target)`의 함수일 수 있으며, 앱의 값이 의존성의 값보다 우선합니다.',
    "Data files bundled into the `.data` preload, as `{ 'src-dir': 'dest-dir' }`.":
        "`{ 'src-dir': 'dest-dir' }`처럼 `.data` 사전 로드에 번들하는 데이터 파일.",
    '`.a` names left off the link line.': '링크 줄에서 뺄 `.a` 이름.',
    "On platform `'wasi'`, `env` and `data` are also the runtime contract of a `-bin` command's runner: data folders become `--dir` preopens, and `env` the guest's environment, where `_CROSSBIND_DATA_PATH_` stands for the mounted `/data`.":
        "`'wasi'` 플랫폼에서 `env`와 `data`는 `-bin` 명령 러너의 런타임 계약이기도 합니다. 데이터 폴더는 `--dir` 사전 열기가 되고, `env`는 게스트의 환경이 되며, 그 안에서 `_CROSSBIND_DATA_PATH_`는 마운트된 `/data`를 가리킵니다.",
    'Its most common use, shipping data files, has its own page: [Data files](/guide/data-files/).':
        '가장 흔한 용도인 데이터 파일 배포는 별도 페이지에 있습니다: [데이터 파일](/guide/data-files/).',
    App: '앱',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [App settings](/reference/app/window/) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`extensions`의 `app()`은 옵션으로 앱(`target: { runtimeEnv: 'app' }`)을 기술합니다. 이름, ID, 아이콘, 창, 앱을 여는 링크, 장치에 대해 밝히는 사유입니다. [앱 설정](/reference/app/window/)에 모든 옵션이 나와 있습니다. `extensions`에는 `updater({ url, publicKey })`처럼 각자 옵션과 함께 호출한 앱의 다른 확장도 나열합니다.",
    'An option given to `app()` that neither crossbind nor an extension the config lists reads stops the build.':
        'crossbind도, 설정이 나열한 확장도 읽지 않는 옵션을 `app()`에 주면 빌드가 멈춥니다.',
    Export: '내보내기',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export`는 패키지를 게시할 때만 의미가 있으며, 사용자가 받는 것을 기술합니다.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing-a-library/#rust)).":
        "C와 C++에는 `'cmake'`. Rust 크레이트는 대신 `extensions`에 `rust({ crate: '.' })`를 나열합니다([패키지 게시](/guide/publishing-a-library/#rust)).",
    'The `.a` basenames the build makes, one per entry.': '빌드가 만드는 `.a`의 기본 이름. 항목마다 하나씩.',
    'The include and library folder names inside `dist`.': '`dist` 안의 include 폴더와 라이브러리 폴더 이름.',
    "By default only the generated bridge archive links whole, and every other archive is cut down to what the bridge reaches. `true` links every archive whole: on an app, the older layout; in a package's own config, for members that register themselves from static initializers and must never be dropped.":
        '기본적으로는 생성된 브리지 아카이브만 통째로 링크되고, 다른 모든 아카이브는 브리지가 닿는 것만 남깁니다. `true`는 모든 아카이브를 통째로 링크합니다. 앱에서는 이전 구성이며, 패키지 자체 설정에서는 정적 초기화로 스스로 등록하여 절대 빠지면 안 되는 멤버를 위한 것입니다.',
    'A library of its own C++:': '자체 C++로 된 라이브러리:',
    'TypeScript output': 'TypeScript 출력',
    "`'sync'` types the bindings as they are. `'promise'` wraps every generated return type in `Promise<...>`, for an app that runs with `initNative({ useWorker: true })`, or another async bridge, where every call resolves later. Constructors stay typed as sync either way: write `await new X(...)`, which does nothing on a sync runtime and is needed under a worker ([TypeScript](/reference/js/typescript/)).":
        "`'sync'`는 바인딩의 타입을 그대로 정합니다. `'promise'`는 생성된 모든 반환 타입을 `Promise<...>`로 감싸며, 모든 호출이 나중에 이행되는 `initNative({ useWorker: true })`로 실행되는 앱이나 다른 비동기 브리지를 위한 것입니다. 생성자는 어느 쪽이든 동기 타입으로 남습니다. `await new X(...)`로 작성하세요. 동기 런타임에서는 아무 효과가 없고 워커에서는 필요합니다([TypeScript](/reference/js/typescript/)).",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        '패키지 작성자용: 공개 헤더 파일 전체에 대한 `.d.ts` 하나를 작성하고 `package.json`을 설정해, `<pkg>/<any>.h` import가 타입을 갖게 합니다.',
    'The rest': '나머지',
    "The endings of C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'C와 C++ 소스의 확장자. 헤더 파일과 SWIG 모듈의 확장자는 cpp의 옵션입니다([위](#cpp)).',
    'Do not set it here: build hooks live in [crossbind.build.js](/reference/config/crossbind-build/), which is merged in.':
        '여기서 설정하지 마세요. 빌드 훅은 병합되는 [crossbind.build.js](/reference/config/crossbind-build/)에 둡니다.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        '타깃이 활성화되었는지 확인하는 검사를 재정의합니다. 기본적으로는 그 출력이 있는지 확인합니다.',
    "The git tag a published package's source is at, which the relinking steps of an LGPL library link to, as `{repository}/tree/{tag}`. `{name}` and `{version}` are the package's own; a project that tags each release once writes `'v{version}'`. The tag must exist where the repository is public.":
        "게시된 패키지의 소스가 있는 git 태그로, LGPL 라이브러리의 재링크 단계가 `{repository}/tree/{tag}`처럼 이를 가리킵니다. `{name}`과 `{version}`은 패키지 자체의 값이며, 릴리스마다 한 번 태그를 다는 프로젝트는 `'v{version}'`으로 씁니다. 저장소가 공개된 곳에 태그가 있어야 합니다.",
    'The project\'s own WASI command as an npm command: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` makes the `main()` of `src/native`, which `crossbind build -p wasi -e wasi` builds, the npm command `wordfreq-wasi`. It needs `paths: { output: \'dist\' }` and, in `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Executables and WASI](/guide/executables/)).':
        'npm 명령으로서의 프로젝트 자체 WASI 명령: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }`는 `crossbind build -p wasi -e wasi`가 빌드하는 `src/native`의 `main()`을 npm 명령 `wordfreq-wasi`로 만듭니다. `paths: { output: \'dist\' }`와 `package.json`의 `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }`가 필요합니다([실행 파일과 WASI](/guide/executables/)).',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see [Override points](/reference/config/overrides/).':
        '컴퓨터 설정(러너, Xcode 팀, 로컬 wasi-sdk)은 프로젝트 설정이 아니라 `~/.crossbind/config.json`에 둡니다. 여러 계층이 한 설정을 바꿀 수 있으면 가장 높은 계층을 쓰세요. [재정의 지점](/reference/config/overrides/)을 참고하세요.',
    'Not in this file: runtime options': '이 파일에 넣지 않는 것: 런타임 옵션',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`crossbind.config.js`의 `useWorker: true`는 아무 효과가 없습니다. 런타임 옵션은 `initNative`에 넘깁니다.',
    'Every option is in [Runtime API](/reference/js/init-native/#options). The ones that change behavior most: [Threads and workers](/guide/threads/) and [Files](/guide/files/).':
        '모든 옵션은 [Runtime API](/reference/js/init-native/#options)에 있습니다. 동작을 가장 많이 바꾸는 옵션: [스레드와 워커](/guide/threads/), [파일](/guide/files/).',
};
