// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Korean, keyed by its English.
export default {
    'crossbind build': 'crossbind build',
    build: 'build',
    "Compiles the project's native code for each platform, architecture and runtime.":
        '프로젝트의 네이티브 코드를 플랫폼, 아키텍처, 런타임별로 컴파일합니다.',
    "`crossbind build` compiles the project's native code. Bundler plugins and React Native run it for you.":
        '`crossbind build`는 프로젝트의 네이티브 코드를 컴파일합니다. 번들러 플러그인과 React Native가 이를 대신 실행합니다.',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, 또는 이 컴퓨터의 데스크톱 플랫폼인 `host`.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`, `wasi`, `android`, `ios`. 데스크톱 플랫폼은 지정할 때만 빌드됩니다',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64`, `x64`.',
    'every arch but `wasm64`': '`wasm64`를 제외한 모든 아키텍처',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st`(싱글 스레드) 또는 `mt`(멀티스레드).',
    both: '둘 다',
    '`release` or `debug`.': '`release` 또는 `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        '만들 바이너리: `browser`, `edge`, `node`, `native`, `wasi`, `http`, `app`. 아래를 참고하세요.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`crossbind.config.js`의 `target.runtimeEnv`. 없으면 아카이브만',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        '`all` 의존성 또는 지정한 의존성(쉼표로 구분)을 소스에서 `.crossbind/deps/`로 빌드합니다. `CROSSBIND_REBUILD_DEPS`도 같은 일을 합니다.',
    'the prebuilt dependencies': '미리 빌드된 의존성',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        '앱의 JavaScript가 가져오는 것을 `browser` 모듈로 JavaScript에 바인딩하고 `browser/imports.json`을 씁니다. playground처럼 가져오기를 직접 해석하는 페이지를 위한 것입니다. 번들러를 쓰면 플러그인이 이 일을 합니다.',
    'a `browser` module binds only the headers in `paths.native`': '`browser` 모듈은 `paths.native`의 헤더 파일만 바인딩합니다',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        '목록 옵션은 쉼표를 쓰거나 반복할 수 있습니다: `-p darwin,linux` 또는 `-p darwin -p linux`. 모든 조합이 있는 것은 아닙니다. `android`, `ios`, 데스크톱 플랫폼은 `mt`로만 빌드되고, `wasi`와 `edge`는 싱글 스레드이며, `ios`와 `darwin`은 Mac에서만 빌드됩니다(다른 곳에서는 건너뜁니다).',
    'What `-e` makes on each platform:': '플랫폼별로 `-e`가 만드는 것:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        '`wasm`에서: `browser`, `edge`, `node`는 각각 모듈과 로더를 만듭니다.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        '데스크톱 플랫폼에서: `node`는 Node-API 애드온을, `native`는 실행 파일을 만듭니다.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        '`wasi`에서: `wasi`는 명령을, `http`는 wasi:http 컴포넌트를 만듭니다.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        '모든 앱 플랫폼에서: `app`은 페이지 없는 앱을 만들며, 페이지는 `app build`가 추가합니다. `darwin`, `linux`, `win32`에서는 앱 자체이고, `ios`와 `android`에서는 Xcode 또는 Gradle 프로젝트입니다.',
    'Android and iOS take no other value: React Native links their archives.':
        'Android와 iOS는 다른 값을 받지 않습니다. React Native가 그 아카이브를 링크합니다.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        '자세한 내용은 [브라우저](/guide/browser/), [Node.js](/guide/node/), [실행 파일](/guide/executables/)에 있습니다.',
    '**What it touches:**': '**건드리는 것:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        '각 단계는 고정된 툴체인 이미지의 컨테이너에서, 또는 [원격 빌드](/guide/remote-builds/)가 보내는 곳에서 실행됩니다. `ios`와 `darwin`은 Mac의 Xcode로 컴파일합니다.',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        '`.crossbind/`의 캐시, 출력 폴더(`paths.output`, 기본값 `.crossbind/build`), `~/.crossbind/cache/`의 공유 캐시를 씁니다. 공유 캐시는 빌드가 실행 중이지 않을 때 언제든 삭제할 수 있으며, `DOCKER_EXEC` 컨테이너는 그 후 다시 만들어집니다.',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        'Conan 패키지나 크레이트가 있는 프로젝트는 설정 옆에 `conan.lock`과 `crossbind.cargo.lock`이 생깁니다.',
    'It downloads the crates, Conan packages and sources a build needs.': '빌드에 필요한 크레이트, Conan 패키지, 소스를 다운로드합니다.',
};
