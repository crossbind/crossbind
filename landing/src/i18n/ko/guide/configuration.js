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
    'Identity and extensions': 'ID와 확장',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        '출력(`lib<name>.a`)과 브라우저 폴더 `/opfs/<name>/`의 이름을 정합니다.',
    'your package name': '패키지 이름',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/).":
        '라이브러리, 패키지 소스, 언어, 앱의 확장입니다. 각각 해당 패키지의 `crossbind.extension.js`를 옵션과 함께 호출한 것이며, `crossbind add`가 설치하고 나열합니다. 라이브러리가 쓰는 라이브러리도 함께 들어오고, 멀티스레드 라이브러리가 있으면 빌드가 `mt`가 됩니다([스레드와 워커](/guide/threading/#mt)). `cpp({ … })`는 직접 작성한 C와 C++ 헤더 파일을 JavaScript에 노출하고([아래](#cpp)), `cargo({ … })`에는 `cargo:`가 가져오는 크레이트를, `conan({ … })`에는 `conan:`이 가져오는 패키지를 씁니다. [Rust](/guide/rust/)와 [Conan](/guide/conan/)을 참고하세요.',
    'A library rebuilt from source with other flags, and the libraries and extensions left out, read in the project being built alone: see [Rebuilding from source](/guide/libraries/#rebuild).':
        '다른 플래그로 소스에서 다시 빌드하는 라이브러리, 그리고 제외하는 라이브러리와 확장입니다. 빌드 중인 프로젝트에서만 읽습니다. [소스에서 다시 빌드하기](/guide/libraries/#rebuild)를 참고하세요.',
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
    'Set it only when your layout differs.': '레이아웃이 다를 때만 설정하세요.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker는 프로젝트 폴더 위쪽을 보지 못합니다. 모노레포에서는 `base`가 저장소 루트를 가리키게 하세요.',
    'C and C++ headers': 'C와 C++ 헤더 파일',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        '직접 작성한 헤더 파일은 `@crossbind/extension-cpp`의 `cpp`를 통해 JavaScript에 노출되며, `crossbind add @crossbind/extension-cpp`가 이를 설치하고 나열합니다. 헤더 파일을 포함한 라이브러리는 cpp를 함께 가져오므로, 라이브러리의 헤더 파일만 가져오는 프로젝트는 더 나열할 것이 없습니다. 설정은 호출에 넘기는 옵션입니다:',
    'The folders of your headers and of your SWIG modules (`.i`), relative to this file.':
        '헤더 파일과 SWIG 모듈(`.i`)이 있는 폴더로, 이 파일 기준 상대 경로입니다.',
    'The endings of headers and of SWIG modules.': '헤더 파일과 SWIG 모듈의 확장자.',
    "Your libraries' headers a package binds whole into its Node.js addons, by path or by package name.":
        '패키지가 Node.js 애드온에 통째로 노출하는 라이브러리 헤더 파일로, 경로나 패키지 이름으로 지정합니다.',
    "What SWIG needs to read a library's headers, which the library gives cpp in its own `crossbind.extension.js` and which reach its headers alone: see [Publishing](/guide/publishing/#family).":
        'SWIG가 라이브러리의 헤더 파일을 읽는 데 필요한 것으로, 라이브러리가 자체 `crossbind.extension.js`에서 cpp에 넘기며 그 라이브러리의 헤더 파일에만 적용됩니다. [패키지 게시](/guide/publishing/#family)를 참고하세요.',
    Target: '타깃',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target`은 빌드할 대상을 좁힙니다. 대부분의 프로젝트는 `runtime`만 설정합니다: `'st'`(기본값) 또는 `'mt'`. `mt`는 호스트에 더 많은 것을 요구합니다. [스레드와 워커](/guide/threading/)를 참고하세요.",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        '일부 타깃에만 적용하는 설정. 항목이 설정하는 모든 필드(`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`)가 타깃과 일치할 때 적용됩니다.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        '가장 흔한 용도인 데이터 파일 배포는 별도 페이지에 있습니다: [데이터 파일](/guide/assets/).',
    App: '앱',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [Apps](/guide/apps/#config) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`extensions`의 `app()`은 옵션으로 앱(`target: { runtimeEnv: 'app' }`)을 설명합니다. 이름, ID, 아이콘, 창, 앱을 여는 링크, 기기 사용에 대해 밝히는 이유입니다. 모든 옵션은 [앱](/guide/apps/#config)에 있습니다. `extensions`에는 앱의 다른 확장도 `updater({ url, publicKey })`처럼 각각 옵션과 함께 나열합니다.",
    Export: '내보내기',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export`는 패키지를 게시할 때만 의미가 있으며, 사용자가 받는 것을 기술합니다.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing/#rust)).":
        "C와 C++에는 `'cmake'`. Rust 크레이트는 대신 `extensions`에 `rust({ crate: '.' })`를 나열합니다([패키지 게시](/guide/publishing/#rust)).",
    'The `.a` basenames the build makes, one per entry.': '빌드가 만드는 `.a`의 기본 이름. 항목마다 하나씩.',
    'The include and library folder names inside `dist`.': '`dist` 안의 include 폴더와 라이브러리 폴더 이름.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        '쓰지 않는 코드를 제거하지 않고 모든 아카이브를 통째로 링크합니다. 멤버가 정적 초기화자에서 스스로 등록할 때만 쓰세요.',
    'TypeScript output': 'TypeScript 출력',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'`는 워커 런타임을 위해 생성되는 모든 반환 타입을 `Promise<...>`로 감쌉니다.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        '패키지 작성자용: 공개 헤더 파일 전체에 대한 `.d.ts` 하나를 작성하고 `package.json`을 설정해, `<pkg>/<any>.h` import가 타입을 갖게 합니다.',
    'The rest': '나머지',
    "Which file extensions count as C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'C와 C++ 소스로 취급할 파일 확장자. 헤더 파일과 SWIG 모듈의 확장자는 cpp가 정합니다([위](#cpp)).',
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
