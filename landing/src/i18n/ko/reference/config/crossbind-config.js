// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Korean, keyed by its English.
export default {
    Configuration: '설정',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        '프로젝트 루트의 crossbind.config.js나 crossbind.config.mjs에서 빌드 기본값을 설정하세요.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        '프로젝트 루트의 `crossbind.config.js`나 `crossbind.config.mjs`에서 빌드 기본값을 설정하세요. 이 파일은 객체 하나를 내보냅니다. 런타임 옵션은 [initNative](/reference/js/init-native/)에 속합니다.',
    'A browser project': '브라우저 프로젝트',
    'Project and extensions': '프로젝트와 확장',
    'Base name for files. Defaults to the package name without its scope.': '파일의 기본 이름. 기본값은 스코프를 뺀 패키지 이름입니다.',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        '확장 설명자의 배열, 또는 그 배열을 반환하는 `{ platform }`의 함수. 패키지를 가져와 그 기본 내보내기를 옵션과 함께 호출하세요.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "제외할 확장의 이름. 예를 들면 `['deb', 'zip']`입니다. 필수 패키지가 있으면 그 선택이 무효가 될 수 있습니다.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        '확장 이름으로 [라이브러리 설정](/reference/config/overrides/)을 바꿉니다.',
    Directories: '디렉터리',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        '네이티브 소스가 들어 있는 폴더 하나 또는 폴더 목록. 경로는 프로젝트 기준의 상대 경로입니다.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        '완성된 파일을 둘 폴더. 기본값은 `dist`입니다. 웹 도구가 `dist`에 쓰는 앱에는 `release`를 쓰세요. 두 디렉터리는 심벌릭 링크를 거쳐도 서로 달라야 합니다.',
    'C++ sources': 'C++ 소스',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "추가 디렉터리는 [C++ 확장](/reference/extension-options/cpp/)에 전달하세요. 예를 들면 `cpp({ headerDir: ['include'] })`입니다.",
    Targets: '타깃',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        '이름 또는 목록. 기본 제공 선택지에는 `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli`, `wasi-http`가 있습니다. 확장은 `app`, `react-native` 같은 출력을 추가할 수 있습니다.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        '플랫폼 목록. 이 컴퓨터에는 `host`를 쓰거나 `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm`, `wasi` 중에서 고르세요.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        '아키텍처, 배열, 또는 아키텍처를 고르는 함수. macOS 앱은 기본적으로 arm64와 x64를 합칩니다.',
    'Select `st` or `mt`, or an array, for outputs that support a choice.': '선택할 수 있는 출력에는 `st`나 `mt`, 또는 배열을 지정하세요.',
    'Settings that vary by target': '타깃에 따라 달라지는 설정',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        '다음 설정은 타깃의 함수도 받습니다. `null`이나 `undefined`를 반환하면 그 타깃에서는 설정이 기본값으로 남습니다. 리터럴 설정에는 선언된 타입의 값을 주세요.',
    'List of compiler arguments for project sources.': '프로젝트 소스에 쓰는 컴파일러 인수 목록.',
    'List of linker arguments.': '링커 인수 목록.',
    'Map environment names to string values.': '환경 변수 이름을 문자열 값에 대응시킵니다.',
    'Map data files to their destinations in the build.': '데이터 파일을 빌드 안의 위치에 대응시킵니다.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "WASI 프로그램에 전달할 이름, 또는 `*`로 끝나는 접두사. `['*']`로 모든 변수를 허용할 수 있는 것은 애플리케이션 프로젝트뿐입니다.",
    'Apps and stores': '앱과 스토어',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "여러 도구에 설정 파일이 있으면 이름으로 도구를 고르세요. 직접 만든 빌드에는 `['node', 'build.mjs']` 같은 명령 배열을 주세요.",
    'List of store names to use by default for upload, release and store commands.':
        '업로드, 출시, 스토어 명령이 기본으로 쓰는 스토어 이름 목록.',
    'An explicit `page` applies to all page outputs. Omit it to let each static output use its own `source` alongside your bundler. In `files`, list exact relative paths with stable ASCII filenames and no spaces.':
        '`page`를 지정하면 모든 페이지 출력에 적용됩니다. 생략하면 번들러와 함께 각 정적 출력이 자체 `source`를 사용합니다. `files`에는 공백 없는 고정 ASCII 파일 이름으로 정확한 상대 경로를 나열하세요.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        '출력 확장은 무엇을 만드는지 선언합니다. 앱 ID와 표시 옵션은 [app()](/reference/app/window/)에서, 라이브러리 아카이브와 레시피 세부 사항은 [library](/reference/extension-api/libraries/)에서 설정하세요.',
    QuickJS: 'QuickJS',
    'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.':
        '[QuickJS 확장](/extensions/quickjs/)을 사용하면 macOS에서 릴리스용 실행 파일을 빌드하거나 Linux ARM64용으로 빌드할 수 있습니다. Rust 파일이나 `quickjs_api` 네임스페이스에 선언을 담은 C++ 헤더 파일을 지정하세요. 둘 다 지정해도 됩니다. 이 예제에서는 Apple Silicon이 탑재된 Mac에서 Rust를 사용합니다.',
    'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.':
        '스크립트는 `42`를 출력합니다. 각 스크립트는 독립된 컨텍스트에서 실행됩니다. C++를 사용하려면 `header`를 `quickjs()`에 추가하고 소스 폴더를 `nativeDir`에 나열하세요.',
    'QuickJS runs queued promise jobs. Top-level `await` must finish without external events.':
        'QuickJS는 대기열의 Promise 작업을 실행합니다. 최상위 `await`는 외부 이벤트 없이 완료되어야 합니다.',
    'Set `CROSSBIND_QUICKJS_CACHE` to an absolute directory outside `node_modules` to store the QuickJS source archive. The default is `~/.crossbind/cache/quickjs`.':
        'QuickJS 소스 아카이브를 저장하려면 `CROSSBIND_QUICKJS_CACHE`에 `node_modules` 외부 디렉터리의 절대 경로를 지정하세요. 기본 경로는 `~/.crossbind/cache/quickjs`입니다.',
    'AWS Lambda': 'AWS Lambda',
    'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).':
        '[Lambda 확장](/extensions/lambda/)은 `index.mjs` 파일을 패키징하고 `index.handler`를 진입점으로 사용합니다. 다른 소스 파일을 선택하려면 `handler`를 지정하세요. [소스에서 빌드](/guide/node/#functions)하려면 `prebuilt`를 생략하세요.',
    'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.':
        'Lambda와 Vercel에서 `prebuilt`에는 프로젝트 루트 기준의 상대 경로로 디렉터리를 지정합니다. 각 `{arch}`에 `<name>.linux-<arch>.node`와 `<name>.native.cjs`를 넣고 `data/`에 파일이 있으면 함께 포함하세요. `<name>`은 프로젝트 이름으로 바꾸세요.',
    'Lambda and Vercel dependencies': 'Lambda 및 Vercel 의존성',
    'In installed dependencies, the build bundles JavaScript and JSON loaded by `import` or `require` with literal paths. `#imports` must resolve to files inside the same package. Project code cannot import relative `.json` files.':
        '설치된 의존성에서 `import` 또는 `require`가 문자열 리터럴 경로로 불러오는 JavaScript와 JSON을 번들에 포함합니다. `#imports`는 같은 패키지 안의 파일을 가리켜야 합니다. 프로젝트 코드에서는 상대 경로로 `.json` 파일을 가져올 수 없습니다.',
    'Use `runtimePackages` for packages that read files at runtime, compute `require` paths or use `__dirname` or `__filename`. Map each direct dependency to package-relative files. The build includes `package.json` automatically and expands `{arch}` to the target CPU.':
        '런타임에 파일을 읽거나 `require` 경로를 계산하거나 `__dirname` 또는 `__filename`을 사용하는 패키지에는 `runtimePackages`를 사용하세요. 각 직접 의존성에 패키지 기준 상대 파일 경로를 지정하세요. 빌드가 자동으로 `package.json`을 포함하고 `{arch}`를 대상 CPU 아키텍처로 바꿉니다.',
    'For a JSON file in `runtimePackages`, use `with { type: \'json\' }` in the ESM import. JSON exports only `default`.':
        '`runtimePackages`의 JSON 파일을 ESM으로 가져올 때 `with { type: \'json\' }`을 사용하세요. JSON은 `default`만 내보냅니다.',
    'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.':
        '`prebuilt`로 빌드한 핸들러에서만 가상 모듈 `crossbind/native`의 바인딩을 가져올 수 있습니다. Node.js에서 직접 불러올 수는 없습니다. 이 예제에서는 `rustDouble`을 내보내는 애드온을 사용합니다.',
    Vercel: 'Vercel',
    'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.':
        '[Vercel 확장](/extensions/vercel/)은 Node.js 런타임용으로 `serve.mjs`의 기본 내보내기를 번들로 묶습니다. 소스 파일을 바꾸려면 `handler`를 설정하세요. 아키텍처마다 별도의 Build Output API v3 디렉터리가 생성됩니다.',
    'Raspberry Pi': 'Raspberry Pi',
    'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.':
        '[Raspberry Pi 확장](/extensions/raspberry-pi/)은 Linux ARM64용 전체 화면 키오스크 앱을 Debian 패키지로 빌드합니다. `labwc: true`를 지정하면 자동 시작 설정은 그대로 두고 별도의 `.labwc` 파일에 설정 조각을 저장합니다. 기존 앱에 번들러가 있으면 `piDeb()`을 호출하고 `without`을 `["deb", "tar-gz"]`로 설정하세요.',
    'In `piKiosk()`, use a synchronous `prepare(directory)` to edit only the listed copies.':
        '`piKiosk()`에서는 동기 함수 `prepare(directory)`로 목록에 있는 파일의 복사본만 수정하세요.',
    FreeBSD: 'FreeBSD',
    'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.':
        '[FreeBSD 확장](/extensions/freebsd/)은 FreeBSD amd64에서 Clang을 사용합니다. 크로스 컴파일하려면 `clang`, `clang++`, `ld.lld`를 `PATH`에 추가하세요. `CROSSBIND_FREEBSD_SYSROOT` 또는 `sysroot` 옵션에 압축을 푼 FreeBSD 14.4 amd64 기본 시스템의 절대 경로를 지정하세요.',
    'Fastly Compute': 'Fastly Compute',
    'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.':
        '[Fastly 확장](/extensions/fastly/)은 HTTP 핸들러를 로컬에서 패키징합니다. 프로젝트 이름을 `fastly.toml`의 이름과 일치시키세요. 미리 빌드한 Wasm 모듈은 `_start`를 내보내고 `fastly_http_resp.send_downstream`을 가져와야 합니다.',
    'The build downloads missing archives and checks their hashes before running `Fastly CLI 18.0.0` and, for C++, `WASI SDK 35`. Rust builds also fetch the `wasm32-wasip1` standard library.':
        '빌드 시 누락된 아카이브를 다운로드하고 해시를 확인한 후 `Fastly CLI 18.0.0`을 실행합니다. C++에서는 `WASI SDK 35`도 실행하고 Rust에서는 `wasm32-wasip1` 표준 라이브러리도 다운로드합니다.',
    'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.':
        '`npx crossbind build`를 실행하면 `handler.tar.gz`가 생성됩니다. 소스에서 빌드할 때 `fastly-cpp`를 선택하면 `main.cpp`를 사용하고, `fastly-rust`를 선택하면 `main.rs`와 함께 `Cargo.toml` 및 `Cargo.lock`을 사용합니다. 경로를 변경하려면 `cpp`나 `rust`를 지정하고, 추가 소스 파일은 `inputs`에 나열하세요.',
    '`fastly-rust` requires Rust 1.99.1. To change the cache directory from `~/.crossbind/cache/fastly`, set `CROSSBIND_FASTLY_CACHE` to an absolute path. With `CROSSBIND_FASTLY_OFFLINE=1`, missing archives stop the build and Cargo uses `--frozen`.':
        '`fastly-rust`에는 Rust 1.99.1이 필요합니다. 캐시 디렉터리를 기본값인 `~/.crossbind/cache/fastly`에서 변경하려면 `CROSSBIND_FASTLY_CACHE`에 절대 경로를 지정하세요. `CROSSBIND_FASTLY_OFFLINE=1`을 설정하면 필요한 아카이브가 없을 때 빌드가 중단되고 Cargo는 `--frozen`을 사용합니다.',
    'Browser extensions': '브라우저 확장 프로그램',
    'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.':
        '[브라우저 확장 프로그램 패키지](/extensions/web-extension/)는 목록에 지정한 파일을 `source`에서 복사합니다. Manifest V3 팝업과 서비스 워커를 포함하세요. Firefox에서는 이 워커를 백그라운드 스크립트로 사용합니다. 확장 프로그램이 실제로 수집하는 데이터를 명시하세요.',
    'Put `zip` on `PATH` for Chrome and Firefox. All three browsers use the offline profile. Set `connect-src \'self\'` and `script-src \'self\' \'wasm-unsafe-eval\'` exactly as shown.':
        'Chrome과 Firefox의 경우 `PATH`에 `zip`을 추가하세요. 세 브라우저 모두 오프라인 프로필을 사용합니다. `connect-src \'self\'`와 `script-src \'self\' \'wasm-unsafe-eval\'`을 예시와 똑같이 설정하세요.',
    'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.':
        '`npx crossbind build`를 실행하면 ZIP 파일 두 개와 Firefox용 소스 아카이브가 생성됩니다. Xcode가 설치된 macOS에서는 `safari`도 가져온 다음 `safari`를 `output`에 추가하고 아래 호출을 `extensions`에 추가하세요. 프로젝트 루트에 1024 × 1024픽셀 PNG 파일을 준비하세요. macOS 앱과 iOS 앱은 모두 서명되지 않은 상태로 생성됩니다.',
    'All three extensions can edit the staged files and manifest in `prepare(directory, context, manifest)`. Return `{ files: [...] }` listing any new files.':
        '세 확장 모두 `prepare(directory, context, manifest)`에서 준비된 파일과 매니페스트를 수정할 수 있습니다. 새 파일 목록을 담은 `{ files: [...] }`을 반환하세요.',
    Figma: 'Figma',
    'The [Figma extension](/extensions/figma/) copies the listed files to `figma/`. Set `main` to `code.js` and `ui` to `ui.html` in `src/manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in the UI script.':
        '[Figma 확장](/extensions/figma/)은 목록에 있는 파일을 `figma/` 폴더에 복사합니다. `src/manifest.json` 파일에서 `main` 값을 `code.js`, `ui` 값을 `ui.html`로 설정하세요. UI 스크립트에 `new Uint8Array([/* crossbind.wasm */])` 코드를 한 번만 넣으세요.',
    Obsidian: 'Obsidian',
    'The [Obsidian extension](/extensions/obsidian/) names the plugin folder after the `id` in `manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in `main.js`. Omit `styles.css` from `files` if unused.':
        '[Obsidian 확장](/extensions/obsidian/)은 `manifest.json` 파일의 `id` 값을 플러그인 폴더 이름으로 사용합니다. `main.js` 파일에 `new Uint8Array([/* crossbind.wasm */])` 코드를 한 번만 넣으세요. `styles.css` 파일을 사용하지 않으면 `files` 목록에서 제외하세요.',
    'Figma and Obsidian accept a `wasm` path relative to `root` or a function that takes the build context and returns a `Uint8Array`, optionally through a promise. Omit `wasm` if the script already contains the bytes.':
        'Figma와 Obsidian의 `wasm` 옵션에는 `root` 기준 상대 경로나 빌드 컨텍스트를 받아 `Uint8Array` 객체를 직접 또는 Promise를 통해 반환하는 함수를 지정할 수 있습니다. 스크립트에 이미 바이트가 들어 있다면 `wasm` 옵션을 생략하세요.',
    'VS Code': 'VS Code',
    'The [VS Code extension](/extensions/vscode/) uses `vsce` on `PATH` to build two VSIX packages. First bundle the scripts named by `main` and `browser` in `package.json`. Each package includes its script and the shared `files`. List extra assets under `host` or `web`.':
        '[VS Code 확장](/extensions/vscode/)은 `PATH` 경로의 `vsce` 도구로 VSIX 패키지 두 개를 만듭니다. 먼저 `package.json` 파일의 `main` 및 `browser` 필드에 지정된 스크립트를 번들로 묶으세요. 각 패키지에는 해당 스크립트와 `files` 목록에 있는 공통 파일이 포함됩니다. 추가 파일은 `host` 또는 `web` 항목에 나열하세요.',
    'Build on macOS or Linux with `@vscode/vsce` 4.1.1.':
        'macOS 또는 Linux에서 `@vscode/vsce` 4.1.1로 빌드하세요.',
    'Adobe UXP': 'Adobe UXP',
    'On macOS the [Adobe UXP extension](/extensions/uxp/) reads a Photoshop manifest v6. Set `host.app` to `PS`, `host.minVersion` to `24.2.0` or later, `requiredPermissions.enableAddon` to `true` and `addon.name` to `counter.uxpaddon`.':
        'macOS에서 [Adobe UXP 확장](/extensions/uxp/)은 Photoshop 매니페스트 v6을 읽습니다. `host.app` 값은 `PS`, `host.minVersion` 값은 `24.2.0` 이상, `requiredPermissions.enableAddon` 값은 `true`, `addon.name` 값은 `counter.uxpaddon`으로 지정하세요.',
    'Map each plugin path in `files` to a source under `root`. Set `main` to `main.js`. Guard Node-API registration with `CROSSBIND_NODE_CHECK`. Run `npx crossbind build` to create `dist/counter.node` for local tests. Set `NODE_INCLUDE_DIR` if Node headers are elsewhere.':
        '`files`에서 각 플러그인 경로를 `root` 아래의 소스 파일에 연결하고 `main` 값을 `main.js`로 설정하세요. `CROSSBIND_NODE_CHECK` 매크로가 정의된 경우에만 Node-API 모듈을 등록하세요. `npx crossbind build` 명령을 실행하면 로컬 테스트용 `dist/counter.node` 파일이 생성됩니다. Node 헤더가 다른 위치에 있으면 `NODE_INCLUDE_DIR` 환경 변수를 설정하세요.',
    'For Photoshop, select `uxp` and point `UXP_HYBRID_SDK` at the extracted SDK. Alternatively, replace `cpp`, `headers` and `rust` with `prebuilt: "counter.uxpaddon"`. The local plugin in `dist/<id>/` includes `mac/<arch>/counter.uxpaddon`. Packaging as `.ccx` is separate.':
        'Photoshop용으로 빌드하려면 `uxp` 출력을 선택하고 `UXP_HYBRID_SDK`에 압축을 푼 SDK 경로를 지정하세요. 미리 빌드한 파일을 쓰려면 `cpp`, `headers`, `rust` 대신 `prebuilt: "counter.uxpaddon"` 설정을 사용하세요. `dist/<id>/` 아래의 로컬 플러그인에는 `mac/<arch>/counter.uxpaddon` 파일이 포함됩니다. `.ccx` 패키지는 별도로 만드세요.',
    '`uxp-node` tests the native code in Node.js. Verify the plugin separately in Photoshop.':
        '`uxp-node`는 Node.js에서 네이티브 코드를 테스트합니다. 플러그인은 Photoshop에서 별도로 확인하세요.',
    'Tizen TV / webOS TV': 'Tizen TV / webOS TV',
    'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.':
        '[TV 확장](/extensions/tv/)은 같은 페이지를 Samsung과 LG용으로 각각 패키징합니다. 프로젝트 루트에 `config.xml` 파일과 `appinfo.json` 파일, 정사각형 PNG 이미지를 두세요. 두 매니페스트 모두 `index.html` 파일과 `icon.png` 파일을 참조해야 합니다.',
    'Both outputs accept a custom `manifest` path. Return `{ files: [...] }` from `prepare(directory, context)` for generated assets. On Tizen, `archive` names the widget file.':
        '두 출력 모두 `manifest`에 사용자 지정 경로를 받습니다. 생성된 자산은 `prepare(directory, context)`에서 `{ files: [...] }`로 반환하세요. Tizen에서는 `archive`로 위젯 파일 이름을 지정합니다.',
    'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.':
        '`source: null`로 설정하면 webOS에서 `page`로 선택한 페이지를 다시 사용합니다. 파일은 `files`에 나열하고 `appinfo.json`에서 `exclude`를 생략하세요.',
    'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.':
        '서명하지 않은 Tizen 위젯을 만들려면 `zip` 및 `unzip` 명령이 필요합니다. webOS IPK에는 `ares-package` 명령과 `ares-config` 도구의 `tv` 프로필이 필요합니다. `npx crossbind build` 명령을 실행해 두 아카이브를 모두 만드세요.',
    'Android TV / Wear OS': 'Android TV / Wear OS',
    'For Android TV and Wear OS, set `ANDROID_HOME` to an SDK with platform 36, Build Tools 37.0.0 and NDK 30.0.16248370. Install JDK 17 or later and Gradle 9.8.1. Gradle runs offline and needs its dependencies cached. Check the tools with `npx crossbind doctor`.':
        'Android TV와 Wear OS에서는 플랫폼 36, Build Tools 37.0.0, NDK 30.0.16248370이 포함된 SDK 경로로 `ANDROID_HOME`을 설정하세요. JDK 17 이상과 Gradle 9.8.1을 설치하세요. Gradle은 오프라인으로 실행되므로 종속 항목이 캐시에 있어야 합니다. `npx crossbind doctor`로 도구를 확인하세요.',
    'On macOS or Linux, run the command for your target once online. `prepare()` downloads the Gradle dependencies to `GRADLE_USER_HOME` (default `~/.gradle`).':
        'macOS 또는 Linux에서 대상에 맞는 명령을 온라인으로 한 번 실행하세요. `prepare()`가 Gradle 의존성을 `GRADLE_USER_HOME`(기본값 `~/.gradle`)에 다운로드합니다.',
    'Under `main`, supply `AndroidManifest.xml`, `java/`, `res/` and any `assets/`. Use the Java namespace as `id`. List JNI sources in `cpp` and extra headers in `headers`. The default `library` name is `screen`.':
        '`main` 아래에 `AndroidManifest.xml`, `java/`, `res/`을 두고 필요한 경우 `assets/`도 포함하세요. Java 네임스페이스를 `id`로 사용하세요. JNI 소스는 `cpp`에, 추가 헤더는 `headers`에 나열하세요. `library`의 기본 이름은 `screen`입니다.',
    'Select `arm64` once to build both ABIs. Each output produces `<name>-<output>.apk` and `<name>-<output>.aab` in `dist/`, signed with a debug key for testing.':
        '`arm64`을 한 번 선택하면 두 ABI용으로 모두 빌드됩니다. 각 출력은 `dist/`에 테스트용 디버그 키로 서명한 `<name>-<output>.apk` 및 `<name>-<output>.aab` 파일을 생성합니다.',
    'Android TV': 'Android TV',
    'Beside [`app()`](/guide/apps/#config), `androidTV({ banner })` gives the app a package of its own for TVs. The banner is a PNG of 320 × 180, by which a TV shows the app.':
        '[`app()`](/guide/apps/#config)과 함께 쓰면 `androidTV({ banner })`가 앱에 TV 전용 패키지를 더해 줍니다. 배너는 TV가 앱을 표시할 때 쓰는 320 × 180 크기의 PNG입니다.',
    '`crossbind build -p android -o android-tv` builds that package alone: `<name>-android-tv.apk`, and an `.aab` with an upload key. It runs from Android 12 on and holds 32-bit code too, which many a TV runs alone. Google Play takes it apart from the phone’s, on a TV track and with a build number of its own.':
        '`crossbind build -p android -o android-tv`는 그 패키지만 빌드합니다. `<name>-android-tv.apk`와, 업로드 키가 있으면 `.aab`입니다. Android 12부터 실행되며, 많은 TV가 유일하게 실행하는 32비트 코드도 담고 있습니다. Google Play는 이를 휴대전화용과 별도로, TV 트랙에서 자체 빌드 번호로 받습니다.',
    'In 32-bit code, `std::fstream` does not seek past 2 GiB in a file and `std::filesystem::resize_file` does not make a file larger than that, a limit of the NDK’s C++ library. Use `fopen` and `fseeko` for such files.':
        '32비트 코드에서 `std::fstream`은 파일의 2 GiB 너머로 탐색하지 못하고, `std::filesystem::resize_file`도 파일을 그보다 크게 만들지 못합니다. 이는 NDK의 C++ 라이브러리가 지닌 제한입니다. 이런 파일에는 `fopen`과 `fseeko`를 사용하세요.',
    'In the page, `takeArrows()` from `@crossbind/extension-android-tv/page` has the arrows of the remote move the focus from control to control. On any other device it does nothing.':
        '페이지에서 `@crossbind/extension-android-tv/page`의 `takeArrows()`를 쓰면 리모컨 화살표로 포커스가 컨트롤 사이를 이동합니다. 다른 기기에서는 아무 일도 하지 않습니다.',
    'Without `app()`, the extension builds a TV app of your own Android sources. Prepare it once:':
        '`app()` 없이 쓰면 확장이 여러분의 Android 소스로 TV 앱을 빌드합니다. 한 번만 준비하면 됩니다.',
    'This one builds for ARMv7 and ARM64 from API 31. Require `android.software.leanback` in the manifest, declare a `LEANBACK_LAUNCHER` activity and a banner, and make `android.hardware.touchscreen` optional.':
        '이 앱은 API 31 이상에서 ARMv7과 ARM64용으로 빌드됩니다. 매니페스트에서 `android.software.leanback`은 필수로, `android.hardware.touchscreen`은 선택 사항으로 설정하세요. `LEANBACK_LAUNCHER` 카테고리가 있는 활동과 배너를 선언하세요.',
    'Wear OS': 'Wear OS',
    'The [Wear OS extension](/extensions/wear-os/) builds for ARM64 and x64 from API 33. Require `android.hardware.type.watch` in the manifest, declare a `LAUNCHER` activity and set `com.google.android.wearable.standalone` to `true`.':
        '[Wear OS 확장](/extensions/wear-os/)은 API 33 이상에서 ARM64와 x64용으로 빌드합니다. 매니페스트에서 `android.hardware.type.watch`을 필수로 설정하고, `LAUNCHER` 카테고리가 있는 활동을 선언하고, `com.google.android.wearable.standalone`을 `true`로 설정하세요.',
    SwiftUI: 'SwiftUI',
    'On a Mac, install Xcode, the selected SDKs and XcodeGen. For all three platforms, call `swiftui()` once. List `swift` files, the `cpp` source and the bridging `header` relative to `root`. Use `headers` for extra headers and `resources` for files to copy to the bundle root.':
        'Mac에 Xcode, 선택한 SDK와 XcodeGen을 설치하세요. 세 플랫폼에 대해 `swiftui()`를 한 번만 호출하세요. `swift` 파일, `cpp` 소스 및 `header` 브리징 헤더의 경로를 `root` 기준으로 지정하세요. 추가 헤더는 `headers`에, 앱 번들 루트로 복사할 파일은 `resources`에 지정하세요.',
    'The minimum OS defaults to each SDK version. Setting `deployment` overrides it for all platforms. List individual files with unique basenames in `resources`.':
        '최소 OS 버전은 기본적으로 각 SDK 버전입니다. `deployment` 설정은 모든 플랫폼에 적용됩니다. `resources`에는 파일 이름이 중복되지 않는 개별 파일을 나열하세요.',
    'Optionally set `rust` to a `no_std` crate directory with a `Cargo.lock` file. Its object must have no unresolved symbols. Install Rust nightly with `rust-src` and select the toolchain with `CROSSBIND_APPLE_RUST_TOOLCHAIN`.':
        '필요한 경우 `rust`에 `Cargo.lock` 파일이 포함된 `no_std` 크레이트 디렉터리를 지정하세요. 해당 오브젝트 파일에 미해결 심볼이 없어야 합니다. Rust nightly와 `rust-src`를 설치하고 `CROSSBIND_APPLE_RUST_TOOLCHAIN`으로 도구 모음을 선택하세요.',
    '`npx crossbind build` writes `Counter.app` and `lib<sdk>-arm64.a` under `dist/<platform>/<arch>/`. Device apps are unsigned. Simulator apps use an ad hoc signature.':
        '`npx crossbind build`는 `dist/<platform>/<arch>/`에 `Counter.app`과 `lib<sdk>-arm64.a`를 씁니다. 기기용 앱은 서명하지 않고 시뮬레이터용 앱에는 임시 서명을 사용합니다.',
    visionOS: 'visionOS',
    'The [visionOS extension](/extensions/visionos/) uses `xros` for the device and `xrsimulator` for the simulator.':
        '[visionOS 확장](/extensions/visionos/)은 기기에 `xros`, 시뮬레이터에 `xrsimulator`를 사용합니다.',
    tvOS: 'tvOS',
    'The [tvOS extension](/extensions/tvos/) uses `appletvos` for Apple TV and `appletvsimulator` for the simulator.':
        '[tvOS 확장](/extensions/tvos/)은 Apple TV에 `appletvos`, 시뮬레이터에 `appletvsimulator`를 사용합니다.',
    watchOS: 'watchOS',
    'The [watchOS extension](/extensions/watchos/) uses `watchos` for Apple Watch and `watchsimulator` for the simulator. ARM64 device builds require watchOS 26.0 or later.':
        '[watchOS 확장](/extensions/watchos/)은 Apple Watch에 `watchos`, 시뮬레이터에 `watchsimulator`를 사용합니다. ARM64 기기용 빌드에는 watchOS 26.0 이상이 필요합니다.',
    'HarmonyOS NEXT': 'HarmonyOS NEXT',
    'The [HarmonyOS extension](/extensions/harmonyos/) prepares an ARM64 module in `dist/entry/` without an SDK. Each module key names a native library. Import `libcounter.so` and `librustcounter.so` in ArkTS. The bridge receives the module name as `CROSSBIND_HARMONY_NAME`.':
        '[HarmonyOS 확장](/extensions/harmonyos/)은 SDK 없이 `dist/entry/` 아래에 ARM64 모듈을 준비합니다. 각 모듈의 키가 네이티브 라이브러리 이름이 됩니다. ArkTS에서 `libcounter.so` 및 `librustcounter.so` 라이브러리를 가져오세요. 브리지는 `CROSSBIND_HARMONY_NAME` 매크로로 모듈 이름을 받습니다.',
    'Merge `dist/entry/` into an existing application module.':
        '`dist/entry/`를 기존 앱 모듈에 병합하세요.',
    'To build `dist/arm64-v8a/*.so`, select `harmonyos-native` and set `OHOS_NDK_HOME` to the SDK’s `openharmony/native` directory. Rust needs `aarch64-unknown-linux-ohos`. Set `OHOS_RUST_SYSROOT` for a custom sysroot. Build the HAP separately in DevEco Studio. The app needs a matching `libc++_shared.so` from the SDK.':
        '`dist/arm64-v8a/*.so` 파일을 빌드하려면 `harmonyos-native` 출력을 선택하고 `OHOS_NDK_HOME`에 SDK의 `openharmony/native` 디렉터리를 지정하세요. Rust에는 `aarch64-unknown-linux-ohos` 대상이 필요합니다. 별도 sysroot를 사용한다면 `OHOS_RUST_SYSROOT` 환경 변수를 설정하세요. HAP는 DevEco Studio에서 별도로 빌드하세요. 앱에 SDK와 호환되는 `libc++_shared.so` 파일이 있어야 합니다.',
    'To test with Node-API 7, select `harmonyos-node`, platform `macos` or `linux`, and `arch: process.arch`. Use `CROSSBIND_HARMONY_NODE` to select the Node code in the bridge. CMake 3.18 or later builds `dist/host/*.node` for local tests.':
        'Node-API 7로 테스트하려면 `harmonyos-node` 출력을 선택하고 `macos` 또는 `linux` 플랫폼과 `arch: process.arch` 설정을 사용하세요. 브리지에서 `CROSSBIND_HARMONY_NODE` 매크로로 Node 코드를 선택하세요. CMake 3.18 이상으로 로컬 테스트용 `dist/host/*.node` 파일을 빌드합니다.',
    Godot: 'Godot',
    'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK, or an app bundle for Google Play.':
        '[Godot 확장](/extensions/godot/)과 버전에 맞는 내보내기 템플릿을 설치합니다. Godot에서 crossbind 플러그인을 활성화합니다. Gradle과 [OpenXR](/reference/js/xr/#godot)을 사용하는 경우 `godot()`을 그대로 두면 ARM64 APK 또는 Google Play용 앱 번들을 내보낼 수 있습니다.',
    'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.':
        'Android 휴대전화용 설정에는 `arm64-v8a`와 `x86_64`가 포함됩니다. 기본 APK 템플릿을 사용하고 Gradle을 비활성화한 다음 `package/unique_name`에 `com.example.game`과 같은 ID를 명시적으로 지정합니다.',
    'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.':
        'JDK 17과 `python3`를 설치합니다. `ANDROID_HOME`에 Build Tools 35 이상이 포함된 SDK 경로를 지정합니다.',
    'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.':
        '디버그 빌드와 업로드 키가 없는 릴리스 빌드는 테스트용으로 서명된 APK를 생성합니다. 릴리스용 APK와 AAB를 생성하려면 [업로드 키](/guide/google-play/#upload-key)를 구성하고 `BUNDLETOOL_CLASSPATH`에 bundletool JAR과 해당 종속 항목을 지정합니다.',
    'For an AAB, use Godot 4.6.3 with matching templates. The build requires `targetSdkVersion` of at least 36 and `compileSdkVersion` at least as high.':
        'AAB에는 Godot 4.6.3과 해당 버전의 템플릿을 사용하세요. 빌드에는 36 이상의 `targetSdkVersion`과 그 이상의 `compileSdkVersion`이 필요합니다.',
    "For a TV, keep `godot()` and set `arch: ['arm64', 'arm']`, since many a TV runs 32-bit code alone. In the preset, select `arm64-v8a` and `armeabi-v7a`, use the Gradle build, set `gradle_build/min_sdk` to `31` and turn on `package/show_in_android_tv`. For Google Play, add a banner and an optional `android.hardware.touchscreen` to the manifest of the project’s Android build template.":
        "TV용으로는 `godot()`를 그대로 두고 `arch: ['arm64', 'arm']`을 설정하세요. 많은 TV가 32비트 코드만 실행하기 때문입니다. 프리셋에서 `arm64-v8a`와 `armeabi-v7a`를 선택하고, Gradle 빌드를 사용하고, `gradle_build/min_sdk`를 `31`로 설정하고, `package/show_in_android_tv`를 켜세요. Google Play에 올리려면 프로젝트의 Android 빌드 템플릿 매니페스트에 배너와 선택 사항으로 설정한 `android.hardware.touchscreen`을 추가하세요.",
    'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).':
        '다른 대상을 빌드하려면 `platforms`를 변경합니다. macOS 빌드는 기본적으로 유니버설 빌드입니다. Windows와 Linux에서는 프리셋마다 `binary_format/architecture`으로 CPU 아키텍처를 하나 선택합니다(`x86_64` 또는 `arm64`).',
    'Linux and Windows default to x64. For ARM64, pass `-a arm64` and set `binary_format/architecture` to `arm64` in the preset. In a project with a preset for each CPU, `-a` picks the preset.':
        'Linux와 Windows의 기본값은 x64입니다. ARM64의 경우 `-a arm64`를 전달하고 프리셋에서 `binary_format/architecture`를 `arm64`로 설정하세요. CPU마다 프리셋이 있는 프로젝트에서는 `-a`가 프리셋을 고릅니다.',
    'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.':
        'Xcode가 설치된 Mac에서 iOS 프리셋에 `application/export_project_only=true`와 `application/bundle_identifier`를 설정합니다. 기기용 빌드는 서명되지 않은 `.xcarchive`를, 시뮬레이터용 빌드는 서명되지 않은 `.app`을 생성합니다.',
    'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.':
        'Godot 4.6.1의 iOS 시뮬레이터 템플릿에는 `x86_64`만 포함됩니다. `arm64` 시뮬레이터에는 호환되는 템플릿과 GDExtension이 필요합니다.',
    'Rust dependencies require an `arm64` simulator template. Use `-a device` to build just the device archive.':
        'Rust 의존성에는 `arm64` 시뮬레이터 템플릿이 필요합니다. 기기용 아카이브만 빌드하려면 `-a device`를 사용하세요.',
    Unity: 'Unity',
    'On macOS, the [Unity extension](/extensions/unity/) packages C# scripts and native libraries for Unity 6000.3. Each key in `libraries` names a library. Supply a C++ source, a standalone Rust file or a `.dylib` for the host architecture.':
        'macOS에서 [Unity 확장 기능](/extensions/unity/)은 Unity 6000.3용 C# 스크립트와 네이티브 라이브러리를 패키징합니다. `libraries`의 각 키는 라이브러리 이름입니다. C++ 소스 파일, 독립 실행형 Rust 소스 파일 또는 호스트 아키텍처에 맞는 `.dylib` 파일을 지정하세요.',
    'The package `displayName` defaults to `assembly`.':
        '패키지 `displayName`의 기본값은 `assembly`입니다.',
    'List extra C++ headers in `headers` and C# tests in `tests`. Run `npx crossbind build` to create `dist/org.example.counter-1.0.0.tgz` with an ad hoc signature on `libcounter.dylib`. Packaging works without Unity Editor.':
        '추가 C++ 헤더는 `headers`에, C# 테스트는 `tests`에 나열하세요. `npx crossbind build`를 실행하면 임시 서명을 적용한 `libcounter.dylib` 파일이 포함된 `dist/org.example.counter-1.0.0.tgz` 아카이브가 생성됩니다. 패키징에 Unity Editor가 필요하지 않습니다.',
    'Unreal Engine': 'Unreal Engine',
    'The [Unreal Engine extension](/extensions/unreal/) uses `zip` to package plugin sources and prebuilt Win64 DLLs in `Counter-Win64.zip`. Declare the DLLs in `RuntimeDependencies` in the build rules. Packaging skips UnrealBuildTool.':
        '[Unreal Engine 확장 기능](/extensions/unreal/)은 `zip`을 사용하여 플러그인 소스와 미리 빌드한 Win64 DLL을 `Counter-Win64.zip`에 패키징합니다. 빌드 규칙의 `RuntimeDependencies`에 DLL을 선언하세요. 패키징 시 UnrealBuildTool은 실행되지 않습니다.',
    'In `Counter.uplugin`, set `FileVersion` to `3` and `SupportedTargetPlatforms` to `["Win64"]`. Declare one `Runtime` module named `Counter` with `PlatformAllowList` set to `["Win64"]`.':
        '`Counter.uplugin`에서 `FileVersion`을 `3`으로, `SupportedTargetPlatforms`를 `["Win64"]`로 설정하세요. 이름이 `Counter`인 `Runtime` 모듈 하나만 선언하고 `PlatformAllowList`를 `["Win64"]`로 설정하세요.',
    Defold: 'Defold',
    'On a Mac with Apple silicon, the [Defold extension](/extensions/defold/) builds `libcounter.a` for `arm64-osx` without calling Extender. Match the name in `ext.manifest` to `DM_DECLARE_EXTENSION` in the C++ bridge.':
        'Apple Silicon이 탑재된 Mac에서 [Defold 확장 기능](/extensions/defold/)은 Extender를 호출하지 않고 `arm64-osx`용 `libcounter.a`를 빌드합니다. `ext.manifest`의 이름을 C++ 브리지에서 `DM_DECLARE_EXTENSION`로 선언한 이름과 일치시키세요.',
    'Supply `cpp`, a standalone `rust` source or both. The `library` option defaults to `name`. Copy either `dist/cpp/counter/` or `dist/rust/counter/` into the game.':
        '`cpp`에 C++ 소스를, `rust`에 독립적인 Rust 소스를 지정하세요. 둘 중 하나만 지정해도 됩니다. `library` 옵션의 기본값은 `name`입니다. 게임에 `dist/cpp/counter/` 또는 `dist/rust/counter/` 중 한 폴더만 복사하세요.',
    'Cocos Creator': 'Cocos Creator',
    'On macOS, the [Cocos Creator extension](/extensions/cocos/) maps each destination in `files` to a source under `root`. It packages the TypeScript, CMake and native sources in `Counter-Creator-3.8.7.zip` without compiling them.':
        'macOS에서 [Cocos Creator 확장 기능](/extensions/cocos/)은 `files`의 각 대상 경로에 `root` 아래의 소스 파일을 연결합니다. TypeScript, CMake 및 네이티브 소스를 컴파일하지 않고 `Counter-Creator-3.8.7.zip`에 패키징합니다.',
    'Each source must be nonempty and at most 1 MiB, with a total limit of 32 MiB. First export the macOS project so that `native/engine/mac/CMakeLists.txt` exists.':
        '빈 소스 파일은 사용할 수 없습니다. 크기 제한은 파일당 1 MiB, 전체 32 MiB입니다. 먼저 macOS 프로젝트를 내보내 `native/engine/mac/CMakeLists.txt` 파일을 생성하세요.',
    'Install `zip` and `unzip`. To add a trusted archive to an exported Creator 3.8.7 project, call the named export `install(project, archive, { name: "Counter", files: Object.keys(files) })`. It preserves local edits.':
        '`zip`과 `unzip`을 설치하세요. Creator 3.8.7에서 내보낸 프로젝트에 신뢰할 수 있는 아카이브를 추가하려면 이름을 지정해 내보낸 함수 `install(project, archive, { name: "Counter", files: Object.keys(files) })`를 호출하세요. 로컬 변경 사항은 유지됩니다.',
    'Steam Deck': 'Steam Deck',
    'The [Steam Deck extension](/extensions/steam-deck/) uses `tar` on macOS or Linux to package the entire `export/` directory. Supply a Linux x64 executable linked statically or against glibc. Exclude symlinks and reserve `launch.sh` for the launcher.':
        '[Steam Deck 확장 기능](/extensions/steam-deck/)은 macOS 또는 Linux에서 `tar`를 사용해 `export/` 디렉터리 전체를 패키징합니다. 정적으로 링크했거나 glibc와 링크한 Linux x64 실행 파일을 지정하세요. 심볼릭 링크를 제외하고 `launch.sh` 이름은 런처용으로 남겨 두세요.',
    'Replace the sample IDs. The `.steam.tar.gz` archive includes a local SteamPipe preview. The build runs without signing in or uploading files. If your Linux x64 app already declares its executable, use its existing `output` with `steamDeck({ appId, depotId })` and omit `deckGame()`.':
        '예제의 ID를 바꾸세요. `.steam.tar.gz` 아카이브에는 로컬 SteamPipe 미리 보기가 포함됩니다. 빌드 시 로그인하거나 파일을 업로드하지 않습니다. Linux x64 앱에 실행 파일이 이미 선언되어 있으면 기존 `output`과 `steamDeck({ appId, depotId })`는 유지하고 `deckGame()`은 생략하세요.',
    'Type declarations': '타입 선언',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        '생성되는 선언 스타일에는 `sync`나 `promise`를 쓰세요. `linkFlags`에 `-sJSPI`가 있으면 저절로 `promise`가 됩니다.',
    'License metadata': '라이선스 메타데이터',
    'Tag identifying the source revision in the license information.': '라이선스 정보에서 소스 리비전을 나타내는 태그.',
    'Runtime settings': '런타임 설정',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        '빌드 하나가 여러 플랫폼을 한꺼번에 대상으로 할 수 있습니다. 범위를 좁히려면 [명령줄에서 출력을 선택하세요](/reference/cli/build/). 워커와 파일은 모듈을 초기화할 때 설정하세요.',
    none: '없음',
    App: '앱',
    Export: '내보내기',
};
