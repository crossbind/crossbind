// The guide's "Node.js" page (src/guide/pages/node.js) in Korean, keyed by its English.
export default {
    "Bun and Deno":
        "Bun과 Deno",
    "After building the addon, preload the generated hooks to import headers and Rust modules. This example uses an Apple silicon Mac. Give Deno FFI access only to the `.node` file for your machine.":
        "애드온을 빌드한 후 생성된 훅을 미리 로드하면 헤더와 Rust 모듈을 가져올 수 있습니다. 이 예제는 Apple Silicon이 탑재된 Mac을 사용합니다. 사용하는 컴퓨터에 맞는 `.node` 파일에만 Deno의 FFI 접근을 허용하세요.",
    'With an existing addon, use `prebuilt` for [Lambda](/reference/config/crossbind-config/#lambda) or [Vercel](/reference/config/crossbind-config/#vercel). Existing imports from `@crossbind/extension-node-addon/functions` still work.':
        '기존 애드온을 [Lambda](/reference/config/crossbind-config/#lambda) 또는 [Vercel](/reference/config/crossbind-config/#vercel)에 사용하려면 `prebuilt`를 지정하세요. `@crossbind/extension-node-addon/functions`에서 가져오는 기존 코드도 계속 작동합니다.',
    "Run `crossbind doctor` to check the handler and its imports. Lambda also needs `zip` on `PATH`.":
        "`crossbind doctor`를 실행하여 핸들러와 가져오는 모듈을 확인하세요. Lambda에는 `PATH`에 `zip`도 있어야 합니다.",
    'Lambda and Vercel functions':
        'Lambda와 Vercel 함수',
    'Build a Node.js 24 function for Linux with glibc. For each architecture, `crossbind build -b release` writes a Lambda ZIP and a Vercel directory. Choose the files for the CPU that runs the function.':
        'glibc를 사용하는 Linux용으로 Node.js 24 함수를 빌드하세요. `crossbind build -b release`를 실행하면 아키텍처마다 Lambda용 ZIP 파일과 Vercel용 디렉터리가 생성됩니다. 함수를 실행할 CPU에 맞는 파일을 선택하세요.',
    'Export `handler` from `index.mjs` for Lambda and a default HTTP handler from `serve.mjs` for Vercel. Import local headers and Rust files as usual. Check [which dependencies the build can bundle](/reference/config/crossbind-config/#function-dependencies).':
        'Lambda용으로는 `index.mjs`에서 `handler`를 내보내고, Vercel용으로는 `serve.mjs`에서 HTTP 핸들러를 기본 내보내기로 지정하세요. 로컬 헤더 파일과 Rust 파일은 평소처럼 가져오세요. [빌드가 번들에 포함할 수 있는 의존성](/reference/config/crossbind-config/#function-dependencies)을 확인하세요.',
    'For a package that loads files at runtime, declare it as a dependency and list each required file relative to its installed directory. The build includes its `package.json` and replaces `{arch}` with `arm64` or `x64`. Supply a Linux glibc Node-API binary for each CPU. `import(name)` in the handler accepts only listed package names.':
        '런타임에 파일을 불러오는 패키지는 의존성으로 선언하고, 필요한 각 파일의 경로를 패키지 설치 디렉터리 기준의 상대 경로로 나열하세요. 빌드할 때 패키지의 `package.json`이 결과물에 포함되고 `{arch}`는 `arm64` 또는 `x64`로 바뀝니다. CPU별로 glibc를 사용하는 Linux용 Node-API 바이너리를 준비하세요. 핸들러의 `import(name)`에는 목록에 있는 패키지 이름만 지정할 수 있습니다.',
    'The build creates the files locally. It does not deploy them.':
        '빌드하면 로컬에 파일이 생성됩니다. 파일은 배포되지 않습니다.',
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Node.js에서 C++를 WebAssembly 또는 네이티브 Node-API 애드온으로 실행하고, 헤더 파일을 바로 가져오세요.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js는 C++를 두 가지 방식으로 실행합니다. 모든 운영 체제에서 쓰는 `.wasm` 파일 하나인 WebAssembly, 또는 플랫폼마다 빌드한 네이티브 코드인 Node-API 애드온입니다. 둘 다 `initNative()` 계약을 지키므로 같은 앱 코드가 어느 쪽에서든 실행됩니다.',
    'Which one': '어느 쪽을 쓸까',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Node-API 애드온',
    'one `.wasm` and a loader, for every OS and CPU': '모든 OS와 CPU용 `.wasm` 하나와 로더',
    'a `.node` file per platform, and a loader that picks one': '플랫폼별 `.node` 파일과 그중 하나를 고르는 로더',
    'Built on': '빌드 환경',
    'any machine with Docker': 'Docker가 있는 모든 컴퓨터',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'Linux와 Windows 애드온은 어떤 호스트에서든 Docker로, macOS 애드온은 Mac에서',
    '`m.FS` reads and writes the host disk': '`m.FS`가 호스트 디스크를 읽고 씁니다',
    'C++ uses the OS directly; there is no `m.FS`': 'C++가 OS를 직접 사용하며, `m.FS`는 없습니다',
    Threads: '스레드',
    '`-t mt` runs pthreads, with no setup': '`-t mt`로 설정 없이 pthread를 실행합니다',
    'one Node environment per process, so no `worker_threads`': '프로세스당 Node 환경 하나, 따라서 `worker_threads`는 쓸 수 없습니다',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        '[Electron](/guide/electron/)의 메인 프로세스에서 쓰거나, 네이티브 메모리나 시스템에 접근하거나, 빌드할 것 없이 미리 빌드된 라이브러리를 쓰려면 애드온을 고르세요. 애드온이 자동으로 더 빠르지는 않습니다. 어떤 호출은 애드온에서, 어떤 호출은 wasm에서 더 빠르므로([측정 결과](/guide/performance/#speed)) 바꾸기 전에 내 작업량으로 측정하세요.',
    'Install `crossbind`, point `outDir` at `dist` and build with `-o node`:':
        '`crossbind`를 설치하고, `outDir`이 `dist`를 가리키게 한 다음 `-o node`로 빌드하세요.',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker. In a module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) they return promises.':
        '로더 `dist/my-app-wasm-wasm32-st-release.node.js`는 CommonJS이므로 `require`와 `import` 모두로 불러올 수 있습니다. Node.js는 워커 없이 모듈을 실행하므로 호출은 동기적입니다. [`-sJSPI`](/reference/bindings/cpp/#jspi)로 링크한 모듈에서는 호출이 Promise를 반환합니다.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "같은 빌드가 바인딩된 모든 이름을 바로 내보내는 `dist/node/wasm.mjs`도 작성합니다: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': '헤더 파일 바로 가져오기',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Node.js 앱도 번들러 앱처럼 네이티브 코드를 가져올 수 있습니다. 내 헤더 파일, 라이브러리 헤더 파일, `conan:` 헤더 파일, `.rs` 파일, `cargo:` 크레이트 모두 가능합니다.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        '개발 중에는 `crossbind/node/dev`를 통해 Node를 시작하세요. 네이티브 소스, 설정, import가 바뀌었으면 앱이 시작되기 전에 빌드합니다. 두 번째 줄은 `src/native`의 파일이 바뀔 때 앱을 다시 시작하기도 합니다.',
    '`crossbind build -o node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -o node`는 소스에서 이 import를 찾아 바인딩하고, 이를 제공하는 훅 `dist/node/wasm.register.mjs`를 작성합니다. 배포된 앱은 이 훅으로 시작하며 crossbind가 필요 없습니다.',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        '실행 시점에 계산되는 모듈 지정자처럼 빌드가 보지 못한 import는 다시 빌드할 때까지 실패합니다. 헤더 파일을 `require()`해도 동작하며, `initNative()`가 이행된 후에 이름을 읽으세요.',
    'The build reads `import`, `export … from`, `import()` and `require()` with a string literal, in your own `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` and `.cts` files, outside `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` and dot folders. From there:':
        '빌드는 `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods`, 점으로 시작하는 폴더를 제외한 직접 작성한 `.js`, `.mjs`, `.cjs`, `.ts`, `.mts`, `.cts` 파일에서 문자열 리터럴을 쓴 `import`, `export … from`, `import()`, `require()`를 읽습니다. 그 결과는 다음과 같습니다.',
    'A name first imported since the last build, a constant or a function of a dependency, stops Node at the import with `does not provide an export named` until you build again.':
        '마지막 빌드 이후 처음 가져온 이름(의존성의 상수나 함수)은 다시 빌드할 때까지 import에서 `does not provide an export named` 오류로 Node를 멈춥니다.',
    'A `cargo:` or `conan:` import that the config does not declare fails the build.':
        '설정에 선언되지 않은 `cargo:` 또는 `conan:` import는 빌드를 실패시킵니다.',
    'A relative import needs its file on disk when the app runs, since Node checks that it exists; a package, `conan:` or `cargo:` import does not.':
        '상대 경로 import는 Node가 파일이 있는지 확인하므로 앱이 실행될 때 디스크에 파일이 있어야 합니다. 패키지, `conan:`, `cargo:` import는 그렇지 않습니다.',
    '`require()` takes the whole module, so the header binds every constant and function it has.':
        '`require()`는 모듈 전체를 가져오므로, 헤더 파일의 모든 상수와 함수가 바인딩됩니다.',
    'A build whose sources import nothing native writes no hooks, and removes those an earlier build wrote.':
        '소스에서 네이티브를 하나도 가져오지 않는 빌드는 훅을 작성하지 않으며, 이전 빌드가 작성한 훅을 제거합니다.',
    '`crossbind/node/dev` writes the build\'s output to stderr, and a build that fails stops the app with its error; a start with nothing changed costs a few tens of milliseconds. A running process cannot swap the binary it loaded: a native import added while the app runs takes a restart, which `--watch` does, and a dependency rebuilt in place takes a `crossbind build`. A command that starts Node itself takes the hooks as `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.':
        '`crossbind/node/dev`는 빌드 출력을 stderr에 쓰며, 빌드가 실패하면 그 오류와 함께 앱을 멈춥니다. 바뀐 것이 없으면 시작에 수십 밀리초가 걸립니다. 실행 중인 프로세스는 불러온 바이너리를 바꿀 수 없습니다. 앱 실행 중에 추가한 네이티브 import는 다시 시작해야 하며(`--watch`가 해 줍니다), 그 자리에서 다시 빌드한 의존성은 `crossbind build`가 필요합니다. Node를 직접 시작하는 명령은 `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`로 훅을 받습니다.',
    'Files and threads': '파일과 스레드',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-t mt` for a multithreaded module, which Node runs with no setup, though its first `initNative()` takes longer while the worker threads start; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS`는 호스트 파일 시스템입니다. C++는 `process.cwd()`를 기준으로 실제 경로를 열고, `/memfs/`는 메모리에 있습니다. 라이브러리가 읽는 데이터 파일은 `dist/data`에 들어가므로 로더와 함께 배포하세요. 멀티스레드 모듈은 `-t mt`로 빌드하면 Node가 설정 없이 실행하지만, 워커 스레드가 시작되는 동안 첫 `initNative()`가 더 오래 걸립니다. `dist/node/wasm.mjs`는 싱글 스레드 빌드만 다룹니다.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        '애드온은 Node 프로세스 안의 네이티브 코드입니다. 플랫폼과 아키텍처마다 `.node` 파일이 있고, CommonJS 로더가 알맞은 것을 고릅니다(Linux에서는 C 라이브러리로도 고릅니다).',
    Prebuilt: '미리 빌드된 애드온',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        '각 라이브러리는 애드온을 `@crossbind/extension-<name>-standalone-napi`로 미리 빌드해 게시합니다. 빌드도, Docker도, crossbind도 필요 없습니다. npm은 해당 컴퓨터용 애드온만 설치합니다. 이 패키지들에는 Node.js 22.12 이상이 필요합니다.',
    'Your own addon': '내 애드온',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `outDir: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "앱에 자체 C++ 코드가 있으면 직접 빌드하세요. `crossbind` 옆에 Node-API 호스트를 설치하고, 설정에 `outDir: 'dist'`를 유지한 채 `-p host`로 이 컴퓨터의 플랫폼용으로 빌드하세요.",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`; a debug build (`-b debug`) writes `my-app.native.debug.cjs` and `.debug.node` addons. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/prebuilt-libraries/).':
        '이 명령은 아키텍처마다 애드온(`dist/my-app.darwin-arm64.node` 등), 로더 `dist/my-app.native.cjs`, 바인딩된 모든 이름이 담긴 `dist/node/napi.mjs`, `dist/data`의 라이브러리 데이터 파일을 씁니다. 디버그 빌드(`-b debug`)는 `my-app.native.debug.cjs`와 `.debug.node` 애드온을 씁니다. 라이브러리에는 `@crossbind/extension-zlib-linux` 같은 데스크톱 패키지가 필요하며, 이는 `crossbind add -p`가 설치합니다. [미리 빌드된 라이브러리](/guide/prebuilt-libraries/)를 참고하세요.',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'import 훅도 같은 방식으로 동작합니다. `@crossbind/core-embind-napi`가 설치되어 있으면 `crossbind/node/dev`가 wasm 대신 애드온을 빌드하고, 배포된 앱은 `--import ./dist/node/napi.register.mjs`로 시작합니다.',
    'Runs on': '실행 환경',
    "a Mac with Xcode's command line tools": 'Xcode 명령줄 도구가 있는 Mac',
    'macOS 11 or later': 'macOS 11 이상',
    'any host, in Docker': '모든 호스트, Docker 안에서',
    'glibc 2.28 or later': 'glibc 2.28 이상',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 이상(Alpine 3.21 이상)',
    'Windows 10 or later': 'Windows 10 이상',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p macos,linux,linuxmusl,windows` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker.":
        '`-p host`는 이 컴퓨터의 플랫폼을 고릅니다(Linux에서는 C 라이브러리에 따라 `linux` 또는 `linuxmusl`). `-p macos,linux,linuxmusl,windows`는 네 플랫폼을 모두 arm64와 x64용으로 빌드합니다. Mac은 Docker 없이 자체 애드온을 빌드합니다.',
    "A Linux or Windows addon carries its C++ runtime; a macOS addon uses the system's. A Windows addon also carries parts of the mingw-w64 runtime and winpthreads, whose licenses ask for their notices when you distribute it: `crossbind licenses --platform windows --notices` lists them.":
        'Linux나 Windows 애드온은 자체 C++ 런타임을 포함하고, macOS 애드온은 시스템의 런타임을 씁니다. Windows 애드온은 mingw-w64 런타임과 winpthreads의 일부도 포함하며, 이들의 라이선스는 배포할 때 라이선스 고지를 요구합니다. `crossbind licenses --platform windows --notices`가 이를 나열합니다.',
    "Rust, a `.rs` file or a `cargo:` crate, builds in Docker for Linux and Windows. A macOS addon builds it with this machine's Rust and the cargo target of each architecture, as `rustup target add x86_64-apple-darwin` on an arm64 Mac.":
        '`.rs` 파일이나 `cargo:` 크레이트 같은 Rust는 Linux와 Windows용으로 Docker에서 빌드됩니다. macOS 애드온은 이 컴퓨터의 Rust와 아키텍처별 cargo 타깃으로 빌드합니다. arm64 Mac이라면 `rustup target add x86_64-apple-darwin`처럼 추가합니다.',
    'Publish addons as packages': '애드온을 패키지로 게시하기',
    'To publish a library so that npm installs only the addon a machine needs, split it as the `@crossbind/extension-<name>-standalone-napi` packages are:':
        'npm이 각 컴퓨터에 필요한 애드온만 설치하도록 라이브러리를 게시하려면, `@crossbind/extension-<name>-standalone-napi` 패키지처럼 나누세요.',
    'One package per platform you publish for, named `<package>-<platform>-<arch>`, as `my-lib-linux-x64`. It sets `os`, `cpu` and, on Linux, `libc`, points `main` at its addon in `dist`, and builds it itself: `crossbind build -p linux -a x64 -o node-addon -b release`. Its `crossbind.config.js` binds what the package users install binds.':
        '게시하는 플랫폼마다 `my-lib-linux-x64`처럼 `<package>-<platform>-<arch>` 이름의 패키지 하나를 둡니다. 이 패키지는 `os`, `cpu`, 그리고 Linux에서는 `libc`를 설정하고, `main`이 `dist`의 애드온을 가리키게 하며, `crossbind build -p linux -a x64 -o node-addon -b release`로 직접 빌드합니다. 그 `crossbind.config.js`는 사용자가 설치하는 패키지가 바인딩하는 것을 바인딩합니다.',
    'The package users install lists those in `optionalDependencies`. Its build, `crossbind build -p <platforms> -o node-addon -b release`, links no addon: it writes the loader, `dist/node/napi.mjs` with its types, and the data.':
        '사용자가 설치하는 패키지는 이 패키지들을 `optionalDependencies`에 나열합니다. 그 빌드(`crossbind build -p <platforms> -o node-addon -b release`)는 애드온을 링크하지 않고, 로더, 타입이 포함된 `dist/node/napi.mjs`, 데이터를 작성합니다.',
    "List as many platforms as you publish for. On a machine none of them covers, `initNative()` rejects, naming the platforms the package has addons for. `crossbind licenses -o node --package`, with `--platform <platform>` for one platform, writes each package's `LICENSE`, `sbom.cdx.json` and `license` field.":
        '게시하는 만큼 플랫폼을 나열하세요. 어느 플랫폼에도 해당하지 않는 컴퓨터에서는 `initNative()`가 패키지에 애드온이 있는 플랫폼을 알려 주며 거부됩니다. `crossbind licenses -o node --package`(플랫폼 하나는 `--platform <platform>` 추가)는 각 패키지의 `LICENSE`, `sbom.cdx.json`, `license` 필드를 작성합니다.',
    Limits: '제한',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**프로세스당 Node 환경 하나.** 애드온은 `worker_threads` 워커에서 다시 불러올 수 없으며, 그곳에서 `initNative()`는 오류와 함께 거부됩니다.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them, while a glibc addon loaded by hand under musl crashes the process.':
        '**Linux 애드온은 빌드할 때 쓴 C 라이브러리에서만 불러올 수 있습니다.** 앱이 Alpine에서 실행될 수 있다면 `linux`와 `linuxmusl`을 모두 배포하세요. 로더가 둘 중에서 고르며, musl에서 glibc 애드온을 직접 불러오면 프로세스가 충돌합니다.',
    '**The browser build does not run in Node.** A `-o browser` loader is built for the web only; build with `-o node`.':
        '**브라우저 빌드는 Node에서 실행되지 않습니다.** `-o browser` 로더는 웹 전용으로 빌드되므로 `-o node`로 빌드하세요.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        '완성된 앱: {wasm}, {native}, {standalone}. 각각 템플릿으로도 쓸 수 있습니다. `{create} my-app Backend Node.js WebAssembly`에서 마지막 단어를 `Node-API`나 `Standalone`으로 바꾸세요.',
    Output: '출력',
    Files: '파일',
    Platform: '플랫폼',
};
