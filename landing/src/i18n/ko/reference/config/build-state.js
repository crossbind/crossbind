// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Korean, keyed by its English.
export default {
    'Build state and targets': '빌드 상태와 타깃',
    'The state and target objects a build hook receives, and every built-in target.':
        '빌드 훅이 받는 state 객체와 target 객체, 그리고 모든 기본 제공 타깃.',
    'A `crossbind.build.js` hook receives a `state` object and a `target` object. This page lists every key of both and the built-in targets.':
        '`crossbind.build.js` 훅은 `state` 객체와 `target` 객체를 받습니다. 이 페이지는 둘의 모든 키와 기본 제공 타깃을 나열합니다.',
    'The state object': 'state 객체',
    'state.config (the resolved configuration)': 'state.config(확정된 설정)',
    'The output of `loadConfig()` in `src/state/loadConfig.js`. Every key:':
        '`src/state/loadConfig.js`에 있는 `loadConfig()`의 출력. 모든 키:',
    'state.cache': 'state.cache',
    'Persisted to `.crossbind/cache.json` between builds:': '빌드 사이에 `.crossbind/cache.json`에 저장됩니다.',
    '`isSourceNewer` checks mtime against this cache to decide whether to rebuild a target.':
        '`isSourceNewer`는 이 캐시와 mtime을 비교해 타깃을 다시 빌드할지 정합니다.',
    'Alongside `cache.json`, the build writes fingerprint files next to its artifacts and treats a mismatch as a cache miss even when the artifact exists:':
        '빌드는 `cache.json`과 함께 결과물 옆에 핑거프린트 파일을 작성하며, 결과물이 있더라도 불일치하면 캐시 미스로 처리합니다.',
    "The Bridge lib's bridge-file set (names + contents, and each bridge's `.key`: the hash of what it was made from, its header included), so a lib built from a smaller bridge set, or from a header that has changed since, cannot satisfy later builds.":
        'Bridge 라이브러리의 브리지 파일 집합(이름 + 내용, 그리고 각 브리지의 `.key`: 헤더 파일을 포함해 브리지를 만든 재료의 해시). 따라서 더 작은 브리지 집합이나 그 뒤로 바뀐 헤더 파일로 빌드한 라이브러리는 이후 빌드를 충족하지 못합니다.',
    'The config `emccFlags`, which also feed compile-time state (`CROSSBIND_JSPI`).':
        '컴파일 시점 상태(`CROSSBIND_JSPI`)에도 쓰이는 설정의 `emccFlags`.',
    "The final link's inputs: resolved `emccFlags`, the lib list with each archive's size+mtime, the preloaded data map, the runtime assets bundled into the artifact (`assets/js-runtime` + `assets/cpp-runtime`, content-hashed), and the link layout (which archives are `--whole-archive`d, so flipping `export.wholeArchive` relinks automatically).":
        '최종 링크의 입력: 확정된 `emccFlags`, 각 아카이브의 크기+mtime을 담은 라이브러리 목록, 미리 불러오는 데이터 맵, 결과물에 번들된 런타임 에셋(`assets/js-runtime` + `assets/cpp-runtime`, 내용 해시), 링크 구성(어떤 아카이브에 `--whole-archive`를 적용하는지. 따라서 `export.wholeArchive`를 바꾸면 자동으로 다시 링크됨).',
    'So changing `emccFlags`, adding or removing a `.h` import, rebuilding a dependency package or editing the crossbind runtime relinks by itself, with no `.crossbind` clear. `crossbind build` does not stop at an existing dist file either: the link fingerprint decides, and a wiped dist forces a fresh link. Clear `.crossbind` only when the toolchain itself changes (the Docker image or emsdk).':
        '그래서 `emccFlags`를 바꾸거나, `.h` 가져오기를 추가하거나 제거하거나, 의존성 패키지를 다시 빌드하거나, crossbind 런타임을 편집하면 `.crossbind`를 지우지 않아도 저절로 다시 링크됩니다. `crossbind build`는 기존 dist 파일이 있어도 멈추지 않습니다. 링크 핑거프린트가 결정하며, dist를 지우면 새로 링크합니다. `.crossbind`는 툴체인 자체(Docker 이미지나 emsdk)가 바뀔 때만 지우세요.',
    'state.system': 'state.system',
    'Loaded from `~/.crossbind/config.json`, merged with defaults from `core/crossbind/src/utils/systemKeys.js`:':
        '`~/.crossbind/config.json`에서 불러와 `core/crossbind/src/utils/systemKeys.js`의 기본값과 병합합니다.',
    'The target object': 'target 객체',
    'A single entry from `state.targets[]`. Every key:': '`state.targets[]`의 항목 하나. 모든 키:',
    'The 32 built-in targets': '기본 제공 타깃 32개',
    'From `core/crossbind/src/utils/targets.js` (the single source; state and the wasi bin runner both read it):':
        '`core/crossbind/src/utils/targets.js`에서 가져옵니다(유일한 출처이며, state와 wasi bin 러너가 모두 읽음).',
    Wasm32: 'Wasm32',
    platform: 'platform',
    arch: 'arch',
    runtime: 'runtime',
    buildType: 'buildType',
    runtimeEnv: 'runtimeEnv',
    wasm: 'wasm',
    wasm32: 'wasm32',
    st: 'st',
    release: 'release',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    debug: 'debug',
    mt: 'mt',
    "**mt has no `edge` runtimeEnv.** Edge runtimes (Cloudflare Workers, Deno Deploy) don't expose Web Workers / SharedArrayBuffer. See [Edge](/guide/edge/#limits).":
        '**mt에는 `edge` runtimeEnv가 없습니다.** 에지 런타임(Cloudflare Workers, Deno Deploy)은 Web Workers / SharedArrayBuffer를 제공하지 않습니다. [에지](/guide/edge/#limits)를 참고하세요.',
    'Wasm64 (memory-64; same axes)': 'Wasm64(memory-64, 축은 같음)',
    "Same shape as wasm32 above, but `arch: 'wasm64'`. Used when you need >4GB linear memory. Browser support is partial (Chrome 119+).":
        "위의 wasm32와 형태는 같지만 `arch: 'wasm64'`입니다. 4GB가 넘는 선형 메모리가 필요할 때 씁니다. 브라우저 지원은 일부입니다(Chrome 119 이상).",
    WASI: 'WASI',
    wasi: 'wasi',
    http: 'http',
    '**Single-module builds** (`wasm32-wasip3`): `wasi` makes a command and `http` an HTTP component (a `wasi:http/handler` export) of the same archives; both run under a WASI runtime like wasmtime, not a JS host. See [Executables and WASI](/guide/executables/#wasi).':
        '**단일 모듈 빌드**(`wasm32-wasip3`): `wasi`는 같은 아카이브로 명령을, `http`는 HTTP 컴포넌트(`wasi:http/handler` 내보내기)를 만듭니다. 둘 다 JS 호스트가 아닌 wasmtime 같은 WASI 런타임에서 실행됩니다. [실행 파일과 WASI](/guide/executables/#wasi)를 참고하세요.',
    Android: 'Android',
    android: 'android',
    'arm64-v8a': 'arm64-v8a',
    x86_64: 'x86_64',
    '**Android is always `mt`.** No single-thread variant. NDK API 33, NDK {ndk}.':
        '**Android는 항상 `mt`입니다.** 싱글 스레드 변형은 없습니다. NDK API 33, NDK {ndk}.',
    iOS: 'iOS',
    ios: 'ios',
    iphoneos: 'iphoneos',
    iphonesimulator: 'iphonesimulator',
    "**iOS is always `mt`.** No single-thread variant. iOS deployment target 15.1 (Xcode 27 accepts nothing below 15.0; React Native's floor is 15.1); bitcode embedded.":
        '**iOS는 항상 `mt`입니다.** 싱글 스레드 변형은 없습니다. iOS 배포 대상 15.1(Xcode 27은 15.0 미만을 받지 않으며, React Native의 하한은 15.1), bitcode 포함.',
    targetSpecs: 'targetSpecs',
    'The entries of `targetSpecs[]` are on the configuration page: [targetSpecs](/reference/config/crossbind-config/#target-specs).':
        '`targetSpecs[]`의 항목은 설정 페이지에 있습니다: [targetSpecs](/reference/config/crossbind-config/#target-specs).',
    "When you write a hook, here's what to do": '훅을 작성할 때 할 일',
    'You want to': '하려는 일',
    'Use this': '쓸 것',
    'Read which target is being built': '어떤 타깃을 빌드하는지 읽기',
    'Find where source code is': '소스 코드 위치 찾기',
    '`state.config.paths.build` (extracted upstream sources land here)':
        '`state.config.paths.build`(압축을 푼 업스트림 소스가 여기에 놓임)',
    'Find where artifacts go': '결과물이 놓일 곳 찾기',
    "Find a dep's installed headers/libs": '의존성의 설치된 헤더 파일/라이브러리 찾기',
    '`state.allDependencyPaths[target.path][libName].header` / `.lib`':
        '`state.allDependencyPaths[target.path][libName].header` / `.lib`',
    'Add a CMake configure flag (`-D…`) to a recipe build': '레시피 빌드에 CMake configure 플래그(`-D…`) 추가하기',
    '`getBuildParams` return value': '`getBuildParams`의 반환값',
    'Add a compiler flag to the sources crossbind compiles itself': 'crossbind가 직접 컴파일하는 소스에 컴파일러 플래그 추가하기',
    'Add an emcc flag': 'emcc 플래그 추가하기',
    'Inject env to the running Wasm': '실행 중인 Wasm에 환경 변수 주입하기',
    'Patch upstream source': '업스트림 소스 패치하기',
    '`crossbind.build.js` `replaceList` or `sourceReplaceList(target, depPaths)` hook':
        '`crossbind.build.js`의 `replaceList` 또는 `sourceReplaceList(target, depPaths)` 훅',
    'Bundle data files into the .data preload': '.data 사전 로드에 데이터 파일 번들하기',
    '`targetSpecs[].specs.data` or platform-variant `data: {}`': '`targetSpecs[].specs.data` 또는 플랫폼 변형의 `data: {}`',
    'Run something before cmake': 'cmake 전에 무언가 실행하기',
};
