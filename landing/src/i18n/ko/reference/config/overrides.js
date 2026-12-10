// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Korean, keyed by its English.
export default {
    '33': '33',
    'Override points': '재정의 지점',
    'The sixteen places a build can be changed, from the least invasive to the most, and the defaults they change.':
        '빌드를 바꿀 수 있는 열여섯 곳을 영향이 가장 적은 것부터 큰 것까지, 그리고 그곳이 바꾸는 기본값.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. These are the sixteen places to change one, in five layers from the least invasive to the most; start with the least invasive one that does the job.':
        'crossbind는 모든 빌드 플래그, 환경 변수, 경로, 툴체인에 기본값을 정합니다. 이를 바꿀 수 있는 곳은 영향이 가장 적은 것부터 큰 것까지 다섯 계층에 걸친 열여섯 곳입니다. 목적을 이루는 것 중 영향이 가장 적은 것부터 시작하세요.',
    'Layer 1: Target filter (narrow the build matrix)': '계층 1: 타깃 필터(빌드 조합 좁히기)',
    '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}':
        '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}',
    'Restrict which built-in targets build. It changes no default; it skips the targets you do not need.':
        '어떤 기본 제공 타깃을 빌드할지 제한합니다. 기본값은 바꾸지 않고, 필요 없는 타깃을 건너뜁니다.',
    "When to reach for this **first**: shipping faster (don't build iOS for an internal Node tool), or constraining a per-package build (a wasm-only package has no reason to define ios/android variants).":
        '이것을 **가장 먼저** 쓸 때: 더 빨리 배포하려 할 때(내부용 Node 도구에 iOS를 빌드하지 않기), 또는 패키지별 빌드를 제한할 때(wasm 전용 패키지는 ios/android 변형을 정의할 이유가 없음).',
    'Layer 2: Per-target declarative overrides': '계층 2: 타깃별 선언적 재정의',
    '2. targetSpecs[].specs.cmake.compileOptions': '2. targetSpecs[].specs.cmake.compileOptions',
    "Add compiler flags to the sources crossbind compiles with its own CMakeLists (your native sources and the generated bindings) for matching targets. Entries from dependencies are added too. CMake configure flags (`-D…`) for an upstream library belong in its recipe's `getBuildParams` (#11); an array under `specs.cmake` is rejected.":
        '일치하는 타깃에 대해 crossbind가 자체 CMakeLists로 컴파일하는 소스(직접 작성한 네이티브 소스와 생성된 바인딩)에 컴파일러 플래그를 추가합니다. 의존성의 항목도 추가됩니다. 업스트림 라이브러리의 CMake configure 플래그(`-D…`)는 그 레시피의 `getBuildParams`(#11)에 둡니다. `specs.cmake` 아래의 배열은 거부됩니다.',
    '3. targetSpecs[].specs.binary.emccFlags': '3. targetSpecs[].specs.binary.emccFlags',
    'Append `-s` / `-O` flags to emcc command. Wasm only.': 'emcc 명령에 `-s` / `-O` 플래그를 덧붙입니다. Wasm 전용.',
    '4. targetSpecs[].specs.env': '4. targetSpecs[].specs.env',
    'Environment variables of the running module. A value can be a pure function of `(state, target)`, which crossbind calls wherever it reads the env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), and `_CROSSBIND_DATA_PATH_` in a value becomes the runtime data folder. `crossbind.config.js` has no top-level `env`.':
        '실행 중인 모듈의 환경 변수. 값은 `(state, target)`의 순수 함수일 수 있으며, crossbind는 env를 읽는 곳마다 이를 호출합니다([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)). 값 안의 `_CROSSBIND_DATA_PATH_`는 런타임 데이터 폴더가 됩니다. `crossbind.config.js`에는 최상위 `env`가 없습니다.',
    '5. targetSpecs[].specs.data': '5. targetSpecs[].specs.data',
    'Bundle data files into the `.data` preload.': '데이터 파일을 `.data` 사전 로드에 번들합니다.',
    '6. targetSpecs[].specs.ignoreLibName': '6. targetSpecs[].specs.ignoreLibName',
    'Suppress specific `.a` names from the link line. Use when an upstream lib clashes with another transitive dep.':
        '링크 줄에서 특정 `.a` 이름을 뺍니다. 업스트림 라이브러리가 다른 전이 의존성과 충돌할 때 쓰세요.',
    'Layer 3: crossbind.config.js global': '계층 3: crossbind.config.js 전역',
    '7. functions.isEnabled: (target) => boolean': '7. functions.isEnabled: (target) => boolean',
    'Override the default "is this target buildable?" check (default: returns true if the target\'s output binary already exists). Useful for skipping heavy targets in CI subsets.':
        '기본 "이 타깃을 빌드할 수 있는가?" 검사를 재정의합니다(기본값: 타깃의 출력 바이너리가 이미 있으면 true 반환). CI 일부 실행에서 무거운 타깃을 건너뛸 때 유용합니다.',
    '8. extensions: [...], without and overrides': '8. extensions: [...], without, overrides',
    "`extensions` lists what the project builds with: libraries, package sources, languages and an app's extensions, each called with its options, as `gdal({ features: ['jpeg2000'] })` ([The graph](/reference/extension-api/libraries/#the-graph)). A library's platform packages link in the order their `package.json` files give (pnpm topological per ADR-0002), and a library of the graph whose `target.runtime` is `'mt'` auto-promotes you to `mt`.":
        "`extensions`는 프로젝트가 빌드에 쓰는 것을 나열합니다. 라이브러리, 패키지 소스, 언어, 앱의 확장이며, 각각 `gdal({ features: ['jpeg2000'] })`처럼 옵션과 함께 호출합니다([그래프](/reference/extension-api/libraries/#the-graph)). 라이브러리의 플랫폼 패키지는 `package.json` 파일이 정하는 순서로 링크되며(ADR-0002에 따른 pnpm 위상 순서), 그래프의 라이브러리 중 `target.runtime`이 `'mt'`인 것이 있으면 자동으로 `mt`가 됩니다.",
    "`without: ['lerc']` leaves out a library or an extension the graph would bring, and `overrides: { proj: { getBuildParams } }` rebuilds a library from source with other flags ([Customizing a build](/guide/customizing-a-build/)). Both are read in the project being built alone.":
        "`without: ['lerc']`는 그래프가 가져올 라이브러리나 확장을 빼고, `overrides: { proj: { getBuildParams } }`는 다른 플래그로 라이브러리를 소스에서 다시 빌드합니다([빌드 사용자 지정](/guide/customizing-a-build/)). 둘 다 빌드하는 프로젝트에서만 읽습니다.",
    '9. paths.cmake': '9. paths.cmake',
    "Point at a custom `CMakeLists.txt` instead of the project default. Rarely needed: crossbind's bundled CMakeLists works for almost every project.":
        '프로젝트 기본값 대신 사용자 정의 `CMakeLists.txt`를 가리킵니다. 거의 필요 없습니다. crossbind에 포함된 CMakeLists는 거의 모든 프로젝트에서 동작합니다.',
    'Layer 4: crossbind.build.js hooks (package authors only)': '계층 4: crossbind.build.js 훅(패키지 작성자 전용)',
    "These are for the authors of the library families in `extensions/`, wrapping an upstream library. Consumer apps don't write `crossbind.build.js`.":
        '업스트림 라이브러리를 감싸는 `extensions/`의 라이브러리 패밀리 작성자를 위한 것입니다. 이를 사용하는 앱은 `crossbind.build.js`를 작성하지 않습니다.',
    '10. getURL: (version) => string': '10. getURL: (version) => string',
    'Source acquisition: the CLI downloads the tarball at this URL and extracts it.':
        '소스 획득: CLI가 이 URL의 tarball을 내려받아 압축을 풉니다.',
    '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]':
        '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]',
    "Returns flags appended to `cmake configure` (or `configureProgram`, default `./configure`, if `buildType: 'configure'`). Receives the current `target`, this target's dependency paths (`depPaths.<libName>.header`, `.lib`), the library extension (`'so'` on Android, `'a'` elsewhere) and the target's build directory.":
        "`cmake configure`(`buildType: 'configure'`이면 기본값이 `./configure`인 `configureProgram`)에 덧붙일 플래그를 반환합니다. 현재 `target`, 이 타깃의 의존성 경로(`depPaths.<libName>.header`, `.lib`), 라이브러리 확장자(Android에서 `'so'`, 그 밖에서 `'a'`), 타깃의 빌드 디렉터리를 받습니다.",
    '12. getExtraLibs: (target) => string[]': '12. getExtraLibs: (target) => string[]',
    'Returns extra libs to add to the link line beyond what `dependencies` already wires up.':
        '`dependencies`가 이미 연결한 것 외에 링크 줄에 추가할 라이브러리를 반환합니다.',
    '13. env: ((target) => string[]) | string[]': '13. env: ((target) => string[]) | string[]',
    'Build-time env vars (CFLAGS, CXXFLAGS, LDFLAGS as string literals). Different from `targetSpecs[].specs.env` (#4), which is runtime.':
        '빌드 시점 환경 변수(CFLAGS, CXXFLAGS, LDFLAGS를 문자열 리터럴로). 런타임용인 `targetSpecs[].specs.env`(#4)와는 다릅니다.',
    '14. replaceList: [{regex, replacement, paths}] or sourceReplaceList: (target, depPaths) => Array<...>':
        '14. replaceList: [{regex, replacement, paths}] 또는 sourceReplaceList: (target, depPaths) => Array<...>',
    "Patch upstream source via regex. Use when the upstream lib has CPU intrinsics, raw pointers, or platform-specific assembly that doesn't compile for your target.":
        '정규식으로 업스트림 소스를 패치합니다. 업스트림 라이브러리에 타깃에서 컴파일되지 않는 CPU 내장 함수, 원시 포인터, 플랫폼별 어셈블리가 있을 때 쓰세요.',
    'Real example: gdal-wasm uses this to gate CPU intrinsics; curl-wasm uses it to swap socket calls for `emscripten_fetch`.':
        '실제 예: gdal-wasm은 이것으로 CPU 내장 함수를 조건부로 막고, curl-wasm은 소켓 호출을 `emscripten_fetch`로 바꿉니다.',
    "`replaceList` patches the extracted source once, for every target. `sourceReplaceList` runs per target in a `configure` build, on the target's copy of the source.":
        '`replaceList`는 압축을 푼 소스를 모든 타깃에 대해 한 번 패치합니다. `sourceReplaceList`는 `configure` 빌드에서 타깃별로, 타깃의 소스 사본에 대해 실행됩니다.',
    "An upstream fix the pinned release lacks goes in `patches` instead, as the unified diff upstream published: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. It is applied with `git apply` before `replaceList`, and a patch that does not apply stops the build ([crossbind.build.js](/reference/config/crossbind-build/)).":
        "고정된 릴리스에 없는 업스트림 수정은 업스트림이 게시한 unified diff 그대로 대신 `patches`에 둡니다: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. 패치는 `replaceList` 전에 `git apply`로 적용되며, 적용되지 않는 패치는 빌드를 멈춥니다([crossbind.build.js](/reference/config/crossbind-build/)).",
    '15. beforeRun: (cmakeDir) => Array<{program, parameters}>':
        '15. beforeRun: (cmakeDir) => Array<{program, parameters}>',
    'Run shell commands before cmake configure (e.g. `autoreconf -fi` for autotools projects).':
        'cmake configure 전에 셸 명령을 실행합니다(예: autotools 프로젝트의 `autoreconf -fi`).',
    "16. copyToSource / copyToDist: { 'src': ['dest', ...] }":
        "16. copyToSource / copyToDist: { 'src': ['dest', ...] }",
    "`copyToSource` injects files into the build dir before configure (gdal's empty.cpp linker hint). `copyToDist` ships extra files alongside artifacts (openssl's cacert.pem).":
        '`copyToSource`는 configure 전에 빌드 디렉터리에 파일을 넣습니다(gdal의 empty.cpp 링커 힌트). `copyToDist`는 결과물과 함께 추가 파일을 배포합니다(openssl의 cacert.pem).',
    'Layer 5: System (machine-wide)': '계층 5: 시스템(컴퓨터 전체)',
    '~/.crossbind/config.json: host-wide keys': '~/.crossbind/config.json: 호스트 전체 키',
    'Required for iOS device builds (not the simulator).': 'iOS 기기 빌드에 필요합니다(시뮬레이터는 제외).',
    "This machine's upload key, which signs an Android app's release and its bundle; `crossbind app key upload` sets it ([The upload key](/guide/google-play/#upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.":
        'Android 앱의 릴리스와 번들에 서명하는 이 컴퓨터의 업로드 키. `crossbind app key upload`가 설정합니다([업로드 키](/guide/google-play/#upload-key)). 환경 변수: `CROSSBIND_ANDROID_KEYSTORE`.',
    "The upload key's alias in `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.":
        '`ANDROID_KEYSTORE` 안의 업로드 키 별칭. 환경 변수: `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The `.p8` file of an App Store Connect API key, with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go in place of Xcode's account and Apple notarizes a macOS app ([Signing a macOS app](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` keeps its full path and refuses the key's own text. Env: `CROSSBIND_APPLE_API_KEY`.":
        'App Store Connect API 키의 `.p8` 파일. 이 키로 `crossbind app store --send`와 `crossbind app release`가 App Store Connect에 접근하고, 업로드가 Xcode 계정 대신 이 키로 가며, Apple이 macOS 앱을 공증합니다([macOS 앱 서명하기](/reference/app/installers/#signing-a-macos-app)). `crossbind config set`은 전체 경로를 보관하고 키 자체의 텍스트는 거부합니다. 환경 변수: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.":
        '키의 ID. 파일 이름이 `AuthKey_<key id>.p8`이면 파일 이름에서 알 수 있습니다. 환경 변수: `CROSSBIND_APPLE_API_KEY_ID`.',
    "The key's issuer ID, which App Store Connect shows above its keys. Env: `CROSSBIND_APPLE_API_ISSUER`.":
        'App Store Connect가 키 목록 위에 표시하는 키의 발급자 ID. 환경 변수: `CROSSBIND_APPLE_API_ISSUER`.',
    "Where toolchain steps run. `'DOCKER_EXEC'` reuses a long-lived container that you create yourself. crossbind never creates one; when it is missing or wrong, it prints the exact `docker run` command, name and both mounts. `'LOCAL'` skips Docker and needs every toolchain installed. `'REMOTE'` sends each image's steps to that image's runner, without waiting on the lock below, and stops a step whose image has no address ([Remote builds](/guide/remote-builds/)). On a Mac, `@crossbind/bridge-tools` makes every bridge but Android's under any runner, so a macOS or iOS build, which Xcode compiles, runs on the Mac alone. Under either Docker runner, builds running at the same time compile one at a time, as their containers share the memory of Docker's VM; a waiting build says so and names `~/.crossbind/docker-compile.lock`. Env: `CROSSBIND_RUNNER`.":
        "툴체인 단계가 실행되는 곳. `'DOCKER_EXEC'`는 직접 만든, 오래 유지되는 컨테이너를 재사용합니다. crossbind는 컨테이너를 만들지 않으며, 컨테이너가 없거나 잘못되었으면 정확한 `docker run` 명령, 이름, 두 마운트를 출력합니다. `'LOCAL'`은 Docker를 건너뛰며 모든 툴체인이 설치되어 있어야 합니다. `'REMOTE'`는 각 이미지의 단계를 그 이미지의 러너로 보내며, 아래의 잠금을 기다리지 않고, 이미지에 주소가 없는 단계는 멈춥니다([원격 빌드](/guide/remote-builds/)). Mac에서는 어떤 러너에서든 `@crossbind/bridge-tools`가 Android를 제외한 모든 브리지를 만들므로, Xcode가 컴파일하는 macOS나 iOS 빌드는 Mac에서만 실행됩니다. 두 Docker 러너 모두에서 동시에 실행되는 빌드는 컨테이너가 Docker VM의 메모리를 공유하므로 한 번에 하나씩 컴파일하며, 기다리는 빌드는 그 사실과 함께 `~/.crossbind/docker-compile.lock`을 알려 줍니다. 환경 변수: `CROSSBIND_RUNNER`.",
    "Under `RUNNER=REMOTE`, the address of that image's runner. Its token comes only from `CROSSBIND_TOKEN_<IMAGE>` in the environment. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.":
        '`RUNNER=REMOTE`에서 그 이미지 러너의 주소. 토큰은 환경의 `CROSSBIND_TOKEN_<IMAGE>`에서만 가져옵니다. 환경 변수: `CROSSBIND_REMOTE_URL_<IMAGE>`.',
    'Under `RUNNER=REMOTE`, the runner of every image without an address of its own; its token comes from `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.':
        '`RUNNER=REMOTE`에서 자체 주소가 없는 모든 이미지의 러너. 토큰은 `CROSSBIND_TOKEN`에서 가져옵니다. 환경 변수: `CROSSBIND_REMOTE_URL`.',
    'A registry prefix to pull the build images from, such as `registry.example.dev/crossbind`. crossbind appends the release digest, so builds stay reproducible. Env: `CROSSBIND_REGISTRY_MIRROR`.':
        '`registry.example.dev/crossbind`처럼 빌드 이미지를 가져올 레지스트리 접두사. crossbind가 릴리스 다이제스트를 덧붙이므로 빌드는 재현 가능하게 유지됩니다. 환경 변수: `CROSSBIND_REGISTRY_MIRROR`.',
    'The image for wasm and wasi builds instead of the pinned one. A reference without the release digest loses the reproducibility guarantee. Env: `CROSSBIND_IMAGE_WEB`.':
        '고정된 이미지 대신 wasm과 wasi 빌드에 쓸 이미지. 릴리스 다이제스트가 없는 참조는 재현성 보장을 잃습니다. 환경 변수: `CROSSBIND_IMAGE_WEB`.',
    'The same, for android builds. Env: `CROSSBIND_IMAGE_ANDROID`.':
        'android 빌드용으로 같은 역할. 환경 변수: `CROSSBIND_IMAGE_ANDROID`.',
    'The same, for Android apps, which build and package in the android-app image. Env: `CROSSBIND_IMAGE_ANDROID_APP`.':
        'android-app 이미지에서 빌드하고 패키징하는 Android 앱용으로 같은 역할. 환경 변수: `CROSSBIND_IMAGE_ANDROID_APP`.',
    "Environment only. An image of this machine's Docker that builds of that image mount as Rust's tool image, to test one. It loses the reproducibility guarantee. Mounting an image takes Docker Engine 28 or later.":
        '환경 변수 전용. 그 이미지의 빌드가 Rust의 도구 이미지로 마운트하는 이 컴퓨터 Docker의 이미지로, 도구 이미지를 시험할 때 씁니다. 재현성 보장을 잃습니다. 이미지를 마운트하려면 Docker Engine 28 이상이 필요합니다.',
    "These apply to every crossbind project on the machine. Use them sparingly: they don't travel with the project.":
        '이 설정은 컴퓨터의 모든 crossbind 프로젝트에 적용됩니다. 프로젝트와 함께 옮겨지지 않으므로 아껴 쓰세요.',
    "`~/.crossbind/` keeps the rest of what crossbind has on the machine: the crossbind cloud sign-in (`credentials.json`), the Android upload key (`keys/`), Android's debug key (`android/`) and, on Windows, extensions' secrets (`secrets/`). What crossbind downloads or builds again (crates, Conan packages, Hermes, Gradle's caches) is in `~/.crossbind/cache/`, which can be deleted whenever no build runs. Earlier releases kept the settings in `~/.crossbind.json` and their caches in `~/.crossbind/` itself; the first run after upgrading from one moves the settings to `~/.crossbind/config.json` and deletes those caches, which builds then download again into `cache/`. A `RUNNER=DOCKER_EXEC` container mounts parts of `cache/`: make it again after the upgrade, and after deleting `cache/`.":
        '`~/.crossbind/`에는 crossbind가 컴퓨터에 둔 나머지가 있습니다. crossbind 클라우드 로그인(`credentials.json`), Android 업로드 키(`keys/`), Android 디버그 키(`android/`), 그리고 Windows에서는 확장의 시크릿(`secrets/`)입니다. crossbind가 다시 내려받거나 빌드할 수 있는 것(크레이트, Conan 패키지, Hermes, Gradle 캐시)은 `~/.crossbind/cache/`에 있으며, 빌드가 실행되지 않을 때는 언제든 삭제할 수 있습니다. 이전 릴리스는 설정을 `~/.crossbind.json`에, 캐시를 `~/.crossbind/` 바로 안에 두었습니다. 이전 릴리스에서 업그레이드한 뒤 처음 실행하면 설정을 `~/.crossbind/config.json`으로 옮기고 그 캐시를 삭제하며, 빌드는 그 뒤 `cache/`에 다시 내려받습니다. `RUNNER=DOCKER_EXEC` 컨테이너는 `cache/`의 일부를 마운트하므로, 업그레이드한 뒤와 `cache/`를 삭제한 뒤에는 컨테이너를 다시 만드세요.',
    '`CROSSBIND_SCCACHE=1`, set in the environment only, sends every C, C++, Objective-C and Objective-C++ compile through [sccache](https://github.com/mozilla/sccache), which its own `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` and the `AWS_*` keys.':
        '환경에서만 설정하는 `CROSSBIND_SCCACHE=1`은 모든 C, C++, Objective-C, Objective-C++ 컴파일을 [sccache](https://github.com/mozilla/sccache)로 보내며, sccache 자체의 `SCCACHE_*` 변수가 캐시를 가리킵니다. 기본값은 폴더이고, `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION`, `AWS_*` 키로 S3와 R2를 쓸 수 있습니다.',
    "A wasm build compiles without it: sccache can cache none of emscripten's compiles.":
        'wasm 빌드는 sccache 없이 컴파일합니다. sccache는 emscripten의 컴파일을 하나도 캐시할 수 없습니다.',
    "crossbind appends the target's platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes into every key, as the Windows image's compilers take their target from their own names.":
        'Windows 이미지의 컴파일러는 자체 이름에서 타깃을 정하므로, crossbind는 sccache가 모든 키에 해시로 넣는 `SCCACHE_C_CUSTOM_CACHE_BUSTER`에 타깃의 플랫폼과 아키텍처를 덧붙입니다.',
    "A Mac needs sccache on the `PATH` (`brew install sccache`). Docker builds run the image's own, from image family 1.0.21, and get the settings by name, so no key sits on the command line; `SCCACHE_DIR` is mounted, and under `DOCKER_EXEC` it must be inside the project.":
        'Mac에서는 `PATH`에 sccache가 있어야 합니다(`brew install sccache`). Docker 빌드는 이미지 패밀리 1.0.21부터 이미지 자체의 sccache를 실행하고 설정을 이름으로 받으므로 명령줄에 키가 남지 않습니다. `SCCACHE_DIR`은 마운트되며, `DOCKER_EXEC`에서는 프로젝트 안에 있어야 합니다.',
    "`RUNNER=REMOTE` refuses it, as the runner would need your cache's keys.":
        '`RUNNER=REMOTE`는 러너에 캐시의 키가 필요해지므로 이를 거부합니다.',
    'Defaults reference': '기본값 참조',
    'Emscripten flags (always-on, set by buildWasm.js)': 'Emscripten 플래그(항상 켜짐, buildWasm.js가 설정)',
    '🔒 leave it, ✅ safe to override, ⚠️ change it only for the reason given.':
        '🔒 그대로 두기, ✅ 안전하게 재정의 가능, ⚠️ 주어진 이유가 있을 때만 변경.',
    '🔒 **`-O3`**, release: maximum optimization. Leave it unless you are debugging a codegen issue.':
        '🔒 **`-O3`**, 릴리스: 최대 최적화. 코드 생성 문제를 디버깅하는 경우가 아니면 그대로 두세요.',
    '✅ **`-O0`**, debug: no optimization.': '✅ **`-O0`**, 디버그: 최적화 없음.',
    '🔒 **`-msimd128`**, wasm: the SIMD128 instruction set.': '🔒 **`-msimd128`**, wasm: SIMD128 명령어 집합.',
    '🔒 **`-sMEMORY64=1`**, wasm64 only: 64-bit memory, set by `target.arch`, not by a flag.':
        '🔒 **`-sMEMORY64=1`**, wasm64 전용: 64비트 메모리. 플래그가 아니라 `target.arch`가 설정합니다.',
    "✅ **`-sSTACK_SIZE=1MB`** (and `-sSTACK_OVERFLOW_CHECK=1` in debug), when the link includes Rust: the stack for Rust code; a C++ build keeps Emscripten's 64KB. A size in the config wins (see `STACK_SIZE` below).":
        '✅ **`-sSTACK_SIZE=1MB`**(디버그에서는 `-sSTACK_OVERFLOW_CHECK=1`도), 링크에 Rust가 포함될 때: Rust 코드용 스택. C++ 빌드는 Emscripten의 64KB를 유지합니다. 설정에 지정한 크기가 우선합니다(아래 `STACK_SIZE` 참고).',
    '✅ **`-pthread`** and **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt only: a thread pool of at most 2 workers, 1 where `hardwareConcurrency` is unavailable. `PTHREAD_POOL_SIZE` is tunable (see below).':
        '✅ **`-pthread`**와 **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt 전용: 워커 최대 2개의 스레드 풀이며, `hardwareConcurrency`를 쓸 수 없으면 1개입니다. `PTHREAD_POOL_SIZE`는 조정할 수 있습니다(아래 참고).',
    '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt only: abort when more pthreads are asked for than the pool holds; no growth. Lower it to `1` (warn and grow) or `0` (grow silently) only if your code starts threads without bound.':
        '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt 전용: 풀보다 많은 pthread를 요청하면 중단하며, 풀은 늘어나지 않습니다. 코드가 스레드를 제한 없이 시작하는 경우에만 `1`(경고 후 늘림)이나 `0`(조용히 늘림)으로 낮추세요.',
    '🔒 **`-lembind`**, always: the embind binding library. Required.': '🔒 **`-lembind`**, 항상: embind 바인딩 라이브러리. 필수.',
    '✅ **`-Wl,--whole-archive`**, the Bridge archive only: keeps embind registrations (static initializers) alive. `export.wholeArchive: true` on the app restores the old all-archives layout; a library can declare the same in its own config.':
        '✅ **`-Wl,--whole-archive`**, Bridge 아카이브 전용: embind 등록(정적 초기화)이 빠지지 않게 합니다. 앱에서 `export.wholeArchive: true`를 쓰면 모든 아카이브를 통째로 링크하던 이전 구성으로 돌아가며, 라이브러리도 자체 설정에서 같은 것을 선언할 수 있습니다.',
    '🔒 **`-fwasm-exceptions`**, always: C++ exceptions through Wasm EH. Required for `throw` to work.':
        '🔒 **`-fwasm-exceptions`**, 항상: Wasm EH를 통한 C++ 예외. `throw`가 동작하려면 필수입니다.',
    '🔒 **`-sWASM=1`**, always: wasm output, not asm.js.': '🔒 **`-sWASM=1`**, 항상: asm.js가 아닌 wasm 출력.',
    "🔒 **`-sMODULARIZE=1`**, always: the ES module wrapper crossbind's bundling depends on.":
        '🔒 **`-sMODULARIZE=1`**, 항상: crossbind의 번들링이 의존하는 ES 모듈 래퍼.',
    '🔒 **`-sDYNAMIC_EXECUTION=0`**, always: no `eval` or `new Function`. Required under a strict Content Security Policy.':
        '🔒 **`-sDYNAMIC_EXECUTION=0`**, 항상: `eval`이나 `new Function` 없음. 엄격한 콘텐츠 보안 정책에서 필수입니다.',
    '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, always: the function table size. Raise it on "Cannot enlarge function table".':
        '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, 항상: 함수 테이블 크기. "Cannot enlarge function table"이 나오면 늘리세요.',
    '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, always: the heap grows at run time. Do not disable it.':
        '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, 항상: 실행 중에 힙이 커집니다. 끄지 마세요.',
    "🔒 **`-sFORCE_FILESYSTEM=1`**, always: always includes the filesystem, which crossbind's fs adapters depend on.":
        '🔒 **`-sFORCE_FILESYSTEM=1`**, 항상: crossbind의 fs 어댑터가 의존하는 파일 시스템을 항상 포함합니다.',
    '🔒 **`-sWASMFS`**, browser and node: the new filesystem backend, which OPFS depends on.':
        '🔒 **`-sWASMFS`**, browser와 node: OPFS가 의존하는 새 파일 시스템 백엔드.',
    "🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` and `fdatasync` on a host file succeed instead of trapping in WasmFS's Node backend.":
        '🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: 호스트 파일에 대한 `fsync`와 `fdatasync`가 WasmFS의 Node 백엔드에서 트랩을 일으키는 대신 성공합니다.',
    "🔒 **`-sEXPORT_NAME=Module2`**, always: the JavaScript namespace crossbind's bundling depends on.":
        '🔒 **`-sEXPORT_NAME=Module2`**, 항상: crossbind의 번들링이 의존하는 JavaScript 네임스페이스.',
    'Emscripten 6.0.13 enables WebAssembly BigInt integration for every supported engine. crossbind therefore relies on that toolchain default instead of passing the deprecated `WASM_BIGINT` setting; `i64` values still cross the JavaScript boundary as `bigint`.':
        'Emscripten 6.0.13은 지원하는 모든 엔진에서 WebAssembly BigInt 통합을 켭니다. 따라서 crossbind는 더 이상 쓰이지 않는 `WASM_BIGINT` 설정을 넘기는 대신 그 툴체인 기본값에 의존하며, `i64` 값은 여전히 `bigint`로 JavaScript 경계를 넘습니다.',
    'Per-runtimeEnv flags': 'runtimeEnv별 플래그',
    runtimeEnv: 'runtimeEnv',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    'CMake flags (set by getCmakeParameters.js)': 'CMake 플래그(getCmakeParameters.js가 설정)',
    '🔒 **`-DPROJECT_NAME`**: `general.name`; internal.': '🔒 **`-DPROJECT_NAME`**: `general.name`, 내부용.',
    '🔒 **`-DPROJECT_TARGET_*`**: the platform, arch, runtime and buildType, for routing.':
        '🔒 **`-DPROJECT_TARGET_*`**: 분기용 platform, arch, runtime, buildType.',
    '🔒 **`-DBUILD_TYPE=STATIC`**, wasm and ios: static libraries, which emcc and iOS frameworks require.':
        '🔒 **`-DBUILD_TYPE=STATIC`**, wasm과 ios: emcc와 iOS 프레임워크에 필요한 정적 라이브러리.',
    "🔒 **`-DBUILD_TYPE=SHARED`**, android: shared libraries, which Android's dynamic loading requires.":
        '🔒 **`-DBUILD_TYPE=SHARED`**, android: Android의 동적 로딩에 필요한 공유 라이브러리.',
    '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm and ios: the inverse of the above.':
        '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm과 ios: 위의 반대.',
    '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per platform: the toolchain pin.':
        '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, 플랫폼별: 툴체인 고정.',
    '🔒 **`-DANDROID_PLATFORM=android-33`**, android: the NDK API level, fixed (see Android API level below).':
        '🔒 **`-DANDROID_PLATFORM=android-33`**, android: 고정된 NDK API 수준(아래 Android API 수준 참고).',
    '🔒 **`-DANDROID_STL=c++_shared`**, android: one C++ runtime. Every library of an app links the one `libc++_shared.so` it ships, as Android compares `type_info` by address.':
        '🔒 **`-DANDROID_STL=c++_shared`**, android: 하나의 C++ 런타임. Android는 `type_info`를 주소로 비교하므로, 앱의 모든 라이브러리는 앱이 포함하는 하나의 `libc++_shared.so`를 링크합니다.',
    '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: the iOS minimum, fixed (see iOS deployment target below).':
        '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: 고정된 iOS 최소 버전(아래 iOS 배포 대상 참고).',
    'System defaults': '시스템 기본값',
    Variable: '변수',
    Source: '소스',
    'Android NDK': 'Android NDK',
    'Docker image pin': 'Docker 이미지 고정',
    'Android API': 'Android API',
    'CMake flag': 'CMake 플래그',
    'iOS deployment': 'iOS 배포',
    '15.1': '15.1',
    Bitcode: 'Bitcode',
    'embedded (release) / marker (debug)': 'embedded(릴리스) / marker(디버그)',
    'iOS only': 'iOS 전용',
    'Emscripten cache': 'Emscripten 캐시',
    '`/emsdk/upstream/emscripten/cache` in the web image': 'web 이미지의 `/emsdk/upstream/emscripten/cache`',
    'WASI flags (`-p wasi`)': 'WASI 플래그(`-p wasi`)',
    "Compile (C and C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` for C++). The explicit `--target` matters: the sdk's clang still defaults to wasip1. The `-mexception-handling` target feature is what unlocks wasi-libc's `setjmp.h`; engines only run the standard EH format, hence the legacy toggle.":
        '컴파일(C와 C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false`(C++에는 `-fwasm-exceptions` 추가). 명시적인 `--target`이 중요합니다. sdk의 clang은 여전히 기본값이 wasip1입니다. wasi-libc의 `setjmp.h`를 쓸 수 있게 하는 것은 `-mexception-handling` 타깃 기능이며, 엔진은 표준 EH 형식만 실행하므로 legacy 설정을 끕니다.',
    'Link (after every archive, as order matters): `-lunwind -lsetjmp -lwasi-emulated-*`, plus `assets/wasi-runtime/stubs.c` (clean-failing `dlopen` family, no-op `pthread_atfork`).':
        '링크(순서가 중요하므로 모든 아카이브 뒤): `-lunwind -lsetjmp -lwasi-emulated-*`, 그리고 `assets/wasi-runtime/stubs.c`(깔끔하게 실패하는 `dlopen` 계열, 아무것도 하지 않는 `pthread_atfork`).',
    "`-Wl,--wrap=lseek` routes `SEEK_END` through `fstat` and an absolute `SEEK_SET`. This keeps subsequent writes at the returned position with wasi-sdk 34's p3 libc, including negative end-relative offsets.":
        '`-Wl,--wrap=lseek`는 `SEEK_END`를 `fstat`과 절대 `SEEK_SET`으로 처리합니다. 이렇게 하면 끝 기준의 음수 오프셋을 포함해, wasi-sdk 34의 p3 libc에서도 이후의 쓰기가 반환된 위치에서 이루어집니다.',
    'Extra flags per target: `targetSpecs[].specs.binary.wasiFlags`.':
        '타깃별 추가 플래그: `targetSpecs[].specs.binary.wasiFlags`.',
};
