// The guide's "Configuration" page (src/guide/pages/configuration.js) in Korean, keyed by its English.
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
    'Identity and dependencies': '이름과 의존성',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        '출력(`lib<name>.a`)과 브라우저 폴더 `/opfs/<name>/`의 이름을 정합니다.',
    'your package name': '패키지 이름',
    "Other packages' configs, each imported from a platform variant such as `@crossbind/port-*-wasm/crossbind.config.js`, one per platform you build. Their own dependencies come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)).":
        '다른 패키지의 설정. 각각 `@crossbind/port-*-wasm/crossbind.config.js` 같은 플랫폼 변형에서 가져오며, 빌드하는 플랫폼마다 하나씩 둡니다. 그 패키지의 의존성도 함께 따라오고, 멀티스레드 의존성이 있으면 빌드가 `mt`가 됩니다([스레드와 워커](/guide/threading/#mt)).',
    'What the project takes from outside npm: `packages.cargo` holds the crates `cargo:` imports (crate name and Cargo dependency spec), `packages.conan` the packages `conan:` imports. See [Rust](/guide/rust/) and [Conan](/guide/conan/).':
        '프로젝트가 npm 밖에서 가져오는 것: `packages.cargo`는 `cargo:`가 가져오는 크레이트(크레이트 이름과 Cargo 의존성 명세)를, `packages.conan`은 `conan:`이 가져오는 패키지를 담습니다. [Rust](/guide/rust/)와 [Conan](/guide/conan/)을 참고하세요.',
    Paths: '경로',
    'Always `import.meta.url`.': '항상 `import.meta.url`.',
    'The project root.': '프로젝트 루트.',
    'the folder of `config`': '`config`의 폴더',
    'A root above the project, for a monorepo (see below).': '모노레포용으로 프로젝트보다 위에 있는 루트(아래 참고).',
    'The C++ source roots, **an array**. Their order sets include precedence.':
        'C++ 소스 루트, **배열**입니다. 순서가 include 우선순위를 정합니다.',
    'The build cache.': '빌드 캐시.',
    'The staging folder.': '준비 폴더.',
    'Where the built files go.': '빌드된 파일이 들어가는 곳.',
    'the same as `build`': '`build`와 같음',
    'Set them only when your layout differs.': '레이아웃이 다를 때만 설정하세요.',
    'derived from `native`': '`native`에서 파생',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker는 프로젝트 폴더 위쪽을 보지 못합니다. 모노레포에서는 `base`가 저장소 루트를 가리키게 하세요.',
    Target: '타깃',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target`은 빌드할 대상을 좁힙니다. 대부분의 프로젝트는 `runtime`만 설정합니다: `'st'`(기본값) 또는 `'mt'`. `mt`는 호스트에 더 많은 것을 요구합니다. [스레드와 워커](/guide/threading/)를 참고하세요.",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        '일부 타깃에만 적용하는 설정. 항목이 설정하는 모든 필드(`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`)가 타깃과 일치할 때 적용됩니다.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        '가장 흔한 용도인 데이터 파일 배포는 별도 페이지에 있습니다: [데이터 파일](/guide/assets/).',
    App: '앱',
    "`app` describes an app (`target: { runtimeEnv: 'app' }`): its name, id, icon and window, the links that open it, the reasons it gives for devices, and its updates. [Apps](/guide/apps/#config) lists every key. `extensions` lists the app's extensions, each from its package's `crossbind.extension.js`.":
        "`app`은 앱(`target: { runtimeEnv: 'app' }`)을 기술합니다. 이름, ID, 아이콘, 창, 앱을 여는 링크, 기기 접근에 대한 사유, 업데이트입니다. 모든 키는 [앱](/guide/apps/#config)에 나와 있습니다. `extensions`는 앱의 확장을 나열하며, 각각 패키지의 `crossbind.extension.js`에서 가져옵니다.",
    Export: '내보내기',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export`는 패키지를 게시할 때만 의미가 있으며, 사용자가 받는 것을 기술합니다.',
    "`'cmake'` for C and C++, or `'cargo'` for a Rust crate built per platform.":
        "C와 C++는 `'cmake'`, 플랫폼별로 빌드하는 Rust 크레이트는 `'cargo'`.",
    '`cargo` only: the folder that holds `Cargo.toml`.': '`cargo` 전용: `Cargo.toml`이 있는 폴더.',
    'The `.a` basenames the build makes, one per entry.': '빌드가 만드는 `.a`의 기본 이름. 항목마다 하나씩.',
    'The include and library folder names inside `dist`.': '`dist` 안의 include 폴더와 라이브러리 폴더 이름.',
    'Extra `Vec<T>` classes to expose without touching the Rust source.': 'Rust 소스를 건드리지 않고 노출할 추가 `Vec<T>` 클래스.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        '쓰지 않는 코드를 제거하지 않고 모든 아카이브를 통째로 링크합니다. 멤버가 정적 초기화자에서 스스로 등록할 때만 쓰세요.',
    'TypeScript output': 'TypeScript 출력',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'`는 워커 런타임을 위해 생성되는 모든 반환 타입을 `Promise<...>`로 감쌉니다.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        '패키지 작성자용: 공개 헤더 파일 전체에 대한 `.d.ts` 하나를 작성하고 `package.json`을 설정해, `<pkg>/<any>.h` import가 타입을 갖게 합니다.',
    'The rest': '나머지',
    'Which file extensions count as headers, sources and SWIG modules.': '헤더 파일, 소스, SWIG 모듈로 취급할 파일 확장자.',
    'Do not set it here: build hooks live in `crossbind.build.js`, which is merged in.':
        '여기서 설정하지 마세요. 빌드 훅은 병합되는 `crossbind.build.js`에 둡니다.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        '타깃이 활성화되었는지 확인하는 검사를 재정의합니다. 기본적으로는 그 출력이 있는지 확인합니다.',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see the [override hierarchy](/guide/architecture/#overrides).':
        '컴퓨터 설정(러너, Xcode 팀, 로컬 wasi-sdk)은 프로젝트 설정이 아니라 `~/.crossbind/config.json`에 둡니다. 여러 계층이 같은 설정을 바꿀 수 있으면 가장 높은 계층을 쓰세요. [재정의 계층](/guide/architecture/#overrides)을 참고하세요.',
    'Not in this file: runtime options': '이 파일에 넣지 않는 것: 런타임 옵션',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`crossbind.config.js`의 `useWorker: true`는 아무 효과가 없습니다. 런타임 옵션은 `initNative`에 넘깁니다.',
    'Every option is in [Runtime API](/guide/runtime-api/#options). The ones that change behavior most: [Threads and workers](/guide/threading/) and [Files](/guide/filesystem/).':
        '모든 옵션은 [Runtime API](/guide/runtime-api/#options)에 있습니다. 동작을 가장 많이 바꾸는 옵션: [스레드와 워커](/guide/threading/), [파일](/guide/filesystem/).',
};
