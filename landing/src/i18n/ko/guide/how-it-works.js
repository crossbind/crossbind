// The guide's "How it works" page (src/guide/pages/how-it-works.js) in Korean, keyed by its English.
export default {
    'How it works': '작동 방식',
    'What runs when you build: targets, bridges, the toolchain boundary, and the cache.':
        '빌드할 때 실행되는 것: 타깃, 브리지, 툴체인의 경계, 캐시.',
    'You never call the compiler yourself, so it helps to know what a crossbind build does, from `crossbind build` to the files your bundler picks up.':
        '컴파일러를 직접 호출할 일이 없으므로, `crossbind build`부터 번들러가 가져가는 파일까지 crossbind 빌드가 무엇을 하는지 알아 두면 도움이 됩니다.',
    'The pipeline': '파이프라인',
    '**Config.** `crossbind.config.js` is read and merged with the extensions listed by the project and the machine settings in `~/.crossbind/config.json`. Dependencies of dependencies come along; if any is multithreaded, the project builds `mt`.':
        '**설정.** `crossbind.config.js`를 읽고, 프로젝트가 나열한 확장 및 `~/.crossbind/config.json`의 컴퓨터 설정과 병합합니다. 의존성의 의존성도 함께 따라오며, 그중 하나라도 멀티스레드이면 프로젝트는 `mt`로 빌드됩니다.',
    '**Targets.** CLI options narrow the target matrix to the `{platform, arch, threading, output, buildType}` combinations this machine can build.':
        '**타깃.** CLI 옵션이 타깃 매트릭스를 이 컴퓨터에서 빌드할 수 있는 `{platform, arch, threading, output, buildType}` 조합으로 좁힙니다.',
    '**Library.** Per target, your C++ compiles to a static library with CMake or configure: in Docker for wasm, Android and WASI, through Xcode for iOS.':
        '**라이브러리.** 타깃마다 C++ 코드가 CMake 또는 configure로 정적 라이브러리로 컴파일됩니다. wasm, Android, WASI는 Docker 안에서, iOS는 Xcode를 통해 컴파일됩니다.',
    '**Bridges.** Each imported header becomes a bridge source that registers its bindings; that is what makes classes and functions appear in JavaScript.':
        '**브리지.** 가져온 각 헤더 파일은 바인딩을 등록하는 브리지 소스가 됩니다. 이것이 클래스와 함수를 JavaScript에 나타나게 합니다.',
    "**Link.** The archives link into the wasm module or the WASI command, a Rust crate's archive is staged, and for iOS, Xcode links the archives the build lists.":
        '**링크.** 아카이브가 wasm 모듈이나 WASI 명령으로 링크되고, Rust 크레이트의 아카이브가 준비되며, iOS에서는 빌드가 나열한 아카이브를 Xcode가 링크합니다.',
    '**Loader.** The JavaScript loader for the runtime environment is written next to the binary.':
        '**로더.** 실행 환경용 JavaScript 로더가 바이너리 옆에 작성됩니다.',
    'Targets are the unit of work': '타깃이 작업 단위입니다',
    'Everything after the config is per target, and the target is in every file name: `myapp-wasm-wasm32-st-release.browser.js` is platform, arch, runtime, build type and runtime environment. So `st` and `mt` builds cannot be confused, and mixing them in one bundle fails loudly.':
        '설정 이후의 모든 작업은 타깃별로 이루어지며, 타깃은 모든 파일 이름에 들어 있습니다. `myapp-wasm-wasm32-st-release.browser.js`는 플랫폼, 아키텍처, 런타임, 빌드 유형, 실행 환경입니다. 그래서 `st`와 `mt` 빌드를 혼동할 수 없고, 한 번들에 섞으면 분명한 오류로 실패합니다.',
    'The JavaScript runtime layer': 'JavaScript 런타임 계층',
    'The loader is one core with a small adapter per environment: how files are found (URLs in the browser, the filesystem in Node.js and on the edge), OPFS and file mounting in the browser, and the bridge to a worker. So `initNative()` behaves the same everywhere.':
        '로더는 하나의 코어와 환경별 작은 어댑터로 이루어집니다. 어댑터는 파일을 찾는 방법(브라우저에서는 URL, Node.js와 에지에서는 파일 시스템), 브라우저의 OPFS와 파일 마운트, 워커로 이어지는 브리지를 맡습니다. 그래서 `initNative()`는 어디서나 똑같이 동작합니다.',
    'Where the toolchain lives': '툴체인이 있는 곳',
    Target: '타깃',
    'Runs in': '실행 위치',
    Needs: '필요한 것',
    'wasm, Android': 'wasm, Android',
    'the digest-pinned Docker image': '다이제스트로 고정된 Docker 이미지',
    Docker: 'Docker',
    WASI: 'WASI',
    'Docker, or a local wasi-sdk when configured': 'Docker, 또는 설정한 경우 로컬 wasi-sdk',
    'Docker or wasi-sdk 34+': 'Docker 또는 wasi-sdk 34 이상',
    iOS: 'iOS',
    'the host': '호스트',
    'macOS, Xcode, CocoaPods': 'macOS, Xcode, CocoaPods',
    Rust: 'Rust',
    "Rust's tool image beside the platform's; the host for iOS and macOS": '플랫폼 이미지 옆의 Rust 도구 이미지, iOS와 macOS에서는 호스트',
    'Docker; on a Mac, the cargo toolchain': 'Docker, Mac에서는 cargo 툴체인',
    "Docker sees the project's workspace root, the nearest folder up with a `pnpm-workspace.yaml` or a `package.json` that has `workspaces`, else the project folder, and each package linked in from outside it, read-only.":
        'Docker는 프로젝트의 워크스페이스 루트와, 그 밖에서 링크한 각 패키지를 읽기 전용으로 봅니다. 워크스페이스 루트는 `pnpm-workspace.yaml` 파일이나 `workspaces`가 있는 `package.json` 파일을 가진 가장 가까운 상위 폴더이며, 없으면 프로젝트 폴더입니다.',
    'Cache and rebuilds': '캐시와 재빌드',
    Path: '경로',
    'What it holds': '담고 있는 것',
    'Safe to delete': '삭제해도 되는지',
    "build cache: CMake output, the project's own archive, generated bridges, generated types":
        '빌드 캐시: CMake 출력, 프로젝트 자체 아카이브, 생성된 브리지, 생성된 타입',
    'yes; the next build remakes it': '예. 다음 빌드에서 다시 만듭니다',
    "a library's static archive and headers, which other packages link against":
        '라이브러리의 정적 아카이브와 헤더 파일. 다른 패키지가 여기에 링크합니다',
    'yes, but dependents must rebuild': '예. 단, 이를 의존하는 패키지는 다시 빌드해야 합니다',
    'what your app loads': '앱이 불러오는 것',
    yes: '예',
    'A build is skipped when its output is newer than the sources. In dev, the bundler plugins rebuild when a `.h` or `.cpp` changes.':
        '출력이 소스보다 새로우면 빌드를 건너뜁니다. 개발 중에는 `.h`나 `.cpp`가 바뀌면 번들러 플러그인이 다시 빌드합니다.',
    'When a change is not picked up': '변경 사항이 반영되지 않을 때',
    'Restart the dev server first. A stale artifact almost always means the source is older than the output, or `nativeDir` does not point where you think it does.':
        '먼저 개발 서버를 다시 시작하세요. 오래된 결과물은 거의 항상 소스가 출력보다 오래되었거나, `nativeDir`가 생각한 곳을 가리키지 않는다는 뜻입니다.',
    'The override hierarchy': '재정의 계층',
    'To change what the build does, use the **highest** layer that works: the higher the layer, the less of the build you own.':
        '빌드가 하는 일을 바꾸려면 동작하는 계층 중 **가장 높은** 계층을 쓰세요. 계층이 높을수록 직접 책임져야 할 빌드 부분이 줄어듭니다.',
    'Narrow which targets build: `target.{platform, arch, runtime, buildType}`.':
        '빌드할 타깃 좁히기: `target.{platform, arch, runtime, buildType}`.',
    'Compiler and linker options: `compileFlags` and `linkFlags` take lists or functions of the target.':
        '컴파일러와 링커 옵션: `compileFlags`와 `linkFlags`는 목록이나 타깃의 함수를 받습니다.',
    'Project-wide: `extensions`, `overrides`, `without`, `platforms`, `output`.':
        '프로젝트 전체: `extensions`, `overrides`, `without`, `platforms`, `output`.',
    'Package authoring: `library.recipe` hooks - source fetch, patches, build parameters, extra libs.':
        '패키지 작성: `library.recipe` 훅. 소스 가져오기, 패치, 빌드 매개변수, 추가 라이브러리.',
    'Machine-wide: `~/.crossbind/config.json` (runner, Xcode team, local wasi-sdk).':
        '컴퓨터 전체: `~/.crossbind/config.json`(러너, Xcode 팀, 로컬 wasi-sdk).',
    'Layers one to three are in [Configuration](/reference/config/crossbind-config/), the fourth in [Publishing packages](/guide/publishing-a-library/#build-hooks). Every layer in full: [Override points](/reference/config/overrides/).':
        '첫 번째부터 세 번째 계층은 [설정](/reference/config/crossbind-config/)에, 네 번째는 [패키지 게시](/guide/publishing-a-library/#build-hooks)에 있습니다. 모든 계층의 전체 내용: [재정의 지점](/reference/config/overrides/).',
};
