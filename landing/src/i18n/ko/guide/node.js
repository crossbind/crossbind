// The guide's "Node.js" page (src/guide/pages/node.js) in Korean, keyed by its English.
export default {
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Node.js에서 C++를 WebAssembly 또는 네이티브 Node-API 애드온으로 실행하고, 헤더 파일을 바로 가져오세요.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js는 C++를 두 가지 방식으로 실행합니다. 모든 운영 체제에서 쓰는 `.wasm` 파일 하나인 WebAssembly, 또는 플랫폼마다 빌드한 네이티브 코드인 Node-API 애드온입니다. 둘 다 `initNative()` 계약을 지키므로 같은 앱 코드가 어느 쪽에서든 실행됩니다.',
    'Which one': '어느 쪽을 쓸까',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Node-API 애드온',
    Output: '출력',
    'one `.wasm` and a loader, for every OS and CPU': '모든 OS와 CPU용 `.wasm` 하나와 로더',
    'a `.node` file per platform, and a loader that picks one': '플랫폼별 `.node` 파일과 그중 하나를 고르는 로더',
    'Built on': '빌드 환경',
    'any machine with Docker': 'Docker가 있는 모든 컴퓨터',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'Linux와 Windows 애드온은 어떤 호스트에서든 Docker로, macOS 애드온은 Mac에서',
    Files: '파일',
    '`m.FS` reads and writes the host disk': '`m.FS`가 호스트 디스크를 읽고 씁니다',
    'C++ uses the OS directly; there is no `m.FS`': 'C++가 OS를 직접 사용하며, `m.FS`는 없습니다',
    Threads: '스레드',
    '`-r mt` runs pthreads, with no setup': '`-r mt`로 설정 없이 pthread를 실행합니다',
    'one Node environment per process, so no `worker_threads`': '프로세스당 Node 환경 하나, 따라서 `worker_threads`는 쓸 수 없습니다',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        '[Electron](/guide/electron/)의 메인 프로세스에서 쓰거나, 네이티브 메모리나 시스템에 접근하거나, 빌드할 것 없이 미리 빌드된 라이브러리를 쓰려면 애드온을 고르세요. 애드온이 자동으로 더 빠르지는 않습니다. 어떤 호출은 애드온에서, 어떤 호출은 wasm에서 더 빠르므로([측정 결과](/guide/performance/#speed)) 바꾸기 전에 내 작업량으로 측정하세요.',
    'Install `crossbind`, point `paths.output` at `dist` and build with `-e node`:':
        '`crossbind`를 설치하고, `paths.output`이 `dist`를 가리키게 한 다음 `-e node`로 빌드하세요.',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker.':
        '로더 `dist/my-app-wasm-wasm32-st-release.node.js`는 CommonJS이므로 `require`와 `import` 모두로 불러올 수 있습니다. Node.js는 워커 없이 모듈을 실행하므로 호출은 동기적입니다.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "같은 빌드가 바인딩된 모든 이름을 바로 내보내는 `dist/node/wasm.mjs`도 작성합니다: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': '헤더 파일 바로 가져오기',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Node.js 앱도 번들러 앱처럼 네이티브 코드를 가져올 수 있습니다. 내 헤더 파일, 라이브러리 헤더 파일, `conan:` 헤더 파일, `.rs` 파일, `cargo:` 크레이트 모두 가능합니다.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        '개발 중에는 `crossbind/node/dev`를 통해 Node를 시작하세요. 네이티브 소스, 설정, import가 바뀌었으면 앱이 시작되기 전에 빌드합니다. 두 번째 줄은 `src/native`의 파일이 바뀔 때 앱을 다시 시작하기도 합니다.',
    '`crossbind build -e node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -e node`는 소스에서 이 import를 찾아 바인딩하고, 이를 제공하는 훅 `dist/node/wasm.register.mjs`를 작성합니다. 배포된 앱은 이 훅으로 시작하며 crossbind가 필요 없습니다.',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        '실행 시점에 계산되는 모듈 지정자처럼 빌드가 보지 못한 import는 다시 빌드할 때까지 실패합니다. 헤더 파일을 `require()`해도 동작하며, `initNative()`가 이행된 후에 이름을 읽으세요.',
    'Files and threads': '파일과 스레드',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-r mt` for a multithreaded module, which Node runs with no setup; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS`는 호스트 파일 시스템입니다. C++는 `process.cwd()`를 기준으로 실제 경로를 열고, `/memfs/`는 메모리에 있습니다. 라이브러리가 읽는 데이터 파일은 `dist/data`에 들어가므로 로더와 함께 배포하세요. 멀티스레드 모듈은 `-r mt`로 빌드하면 Node가 설정 없이 실행합니다. `dist/node/wasm.mjs`는 싱글 스레드 빌드만 다룹니다.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        '애드온은 Node 프로세스 안의 네이티브 코드입니다. 플랫폼과 아키텍처마다 `.node` 파일이 있고, CommonJS 로더가 알맞은 것을 고릅니다(Linux에서는 C 라이브러리로도 고릅니다).',
    Prebuilt: '미리 빌드된 애드온',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        '각 라이브러리는 애드온을 `@crossbind/extension-<name>-standalone-napi`로 미리 빌드해 게시합니다. 빌드도, Docker도, crossbind도 필요 없습니다. npm은 해당 컴퓨터용 애드온만 설치합니다. 이 패키지들에는 Node.js 22.12 이상이 필요합니다.',
    'Your own addon': '내 애드온',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `output: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "앱에 자체 C++ 코드가 있으면 직접 빌드하세요. `crossbind` 옆에 Node-API 호스트를 설치하고, 설정에 `output: 'dist'`를 유지한 채 `-p host`로 이 컴퓨터의 플랫폼용으로 빌드하세요.",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/libraries/).':
        '이 명령은 아키텍처마다 애드온(`dist/my-app.darwin-arm64.node` 등), 로더 `dist/my-app.native.cjs`, 바인딩된 모든 이름이 담긴 `dist/node/napi.mjs`, `dist/data`의 라이브러리 데이터 파일을 씁니다. 라이브러리에는 `@crossbind/extension-zlib-linux` 같은 데스크톱 패키지가 필요하며, 이는 `crossbind add -p`가 설치합니다. [미리 빌드된 라이브러리](/guide/libraries/)를 참고하세요.',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'import 훅도 같은 방식으로 동작합니다. `@crossbind/core-embind-napi`가 설치되어 있으면 `crossbind/node/dev`가 wasm 대신 애드온을 빌드하고, 배포된 앱은 `--import ./dist/node/napi.register.mjs`로 시작합니다.',
    Platform: '플랫폼',
    'Runs on': '실행 환경',
    "a Mac with Xcode's command line tools": 'Xcode 명령줄 도구가 있는 Mac',
    'macOS 11 or later': 'macOS 11 이상',
    'any host, in Docker': '모든 호스트, Docker 안에서',
    'glibc 2.28 or later': 'glibc 2.28 이상',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 이상(Alpine 3.21 이상)',
    'Windows 10 or later': 'Windows 10 이상',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p darwin,linux,linuxmusl,win32` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker. To publish addons so npm installs only the one a machine needs, see [Publishing packages](/guide/publishing/#package-types).":
        '`-p host`는 이 컴퓨터의 플랫폼을 고릅니다(Linux에서는 C 라이브러리에 따라 `linux` 또는 `linuxmusl`). `-p darwin,linux,linuxmusl,win32`는 네 플랫폼을 모두 arm64와 x64용으로 빌드합니다. Mac은 Docker 없이 자체 애드온을 빌드합니다. npm이 각 컴퓨터에 필요한 애드온만 설치하도록 게시하려면 [패키지 게시](/guide/publishing/#package-types)를 참고하세요.',
    Limits: '제한',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**프로세스당 Node 환경 하나.** 애드온은 `worker_threads` 워커에서 다시 불러올 수 없으며, 그곳에서 `initNative()`는 오류와 함께 거부됩니다.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them.':
        '**Linux 애드온은 빌드할 때 쓴 C 라이브러리에서만 불러올 수 있습니다.** 앱이 Alpine에서 실행될 수 있다면 `linux`와 `linuxmusl`을 모두 배포하세요. 로더가 둘 중에서 고릅니다.',
    '**The browser build does not run in Node.** A `-e browser` loader is built for the web only; build with `-e node`.':
        '**브라우저 빌드는 Node에서 실행되지 않습니다.** `-e browser` 로더는 웹 전용으로 빌드되므로 `-e node`로 빌드하세요.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        '완성된 앱: {wasm}, {native}, {standalone}. 각각 템플릿으로도 쓸 수 있습니다. `{create} my-app Backend Node.js WebAssembly`에서 마지막 단어를 `Node-API`나 `Standalone`으로 바꾸세요.',
};
