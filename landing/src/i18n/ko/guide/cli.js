// The guide's "CLI" page (src/guide/pages/cli.js) in Korean, keyed by its English.
export default {
    CLI: 'CLI',
    'Every crossbind command and its options.': '모든 crossbind 명령과 그 옵션.',
    'The `crossbind` command builds native code, builds and opens apps, and manages extensions, licenses, build containers and settings. Bundler plugins and React Native run `crossbind build` for you.':
        '`crossbind` 명령은 네이티브 코드를 빌드하고, 앱을 빌드하고 열며, 확장, 라이선스, 빌드 컨테이너, 설정을 관리합니다. 번들러 플러그인과 React Native는 `crossbind build`를 대신 실행합니다.',
    'Commands at a glance': '명령 한눈에 보기',
    Command: '명령',
    Does: '하는 일',
    'compiles the project': '프로젝트를 컴파일합니다',
    'builds an app, opens it on the dev server, or makes the key pair for its updates':
        '앱을 빌드하거나, 개발 서버에서 앱을 열거나, 업데이트용 키 쌍을 만듭니다',
    'installs an extension and adds it to `crossbind.config.js`': '확장을 설치하고 `crossbind.config.js`에 추가합니다',
    'lists the licenses of the native dependencies': '네이티브 의존성의 라이선스를 나열합니다',
    'deletes the dependencies built from source': '소스에서 빌드한 의존성을 삭제합니다',
    'manages the toolchain containers': '툴체인 컨테이너를 관리합니다',
    'starts, removes or scaffolds build runners': '빌드 러너를 시작, 제거, 스캐폴딩합니다',
    'checks this machine and the project for what a build needs': '빌드에 필요한 것이 이 컴퓨터와 프로젝트에 있는지 검사합니다',
    'your crossbind cloud account': 'crossbind cloud 계정',
    'the machine settings in `~/.crossbind/config.json`': '`~/.crossbind/config.json`의 컴퓨터 설정',
    'Run it from a package script or with `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` and `--version` (`-V`) work anywhere; the other commands need a project in the current folder. `--help` after a command lists its options. Set `DEBUG=1` to see the whole error of a failure.':
        '패키지 스크립트나 `npx crossbind`로 실행하세요. `doctor`, `login`, `logout`, `usage`, `account`, `config`, `--version`(`-V`)은 어디서나 동작하고, 다른 명령은 현재 폴더에 프로젝트가 있어야 합니다. 명령 뒤에 `--help`를 붙이면 옵션이 나열됩니다. 실패의 전체 오류를 보려면 `DEBUG=1`을 설정하세요.',
    build: 'build',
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
    app: 'app',
    'Opens the app on the dev server. Editing the page reloads it; editing native code rebuilds the host and opens the app again.':
        '개발 서버에서 앱을 엽니다. 페이지를 편집하면 새로 고치고, 네이티브 코드를 편집하면 호스트를 다시 빌드하고 앱을 다시 엽니다.',
    'Opens an iOS app on the connected iPhone or iPad, or the one named, instead of the Simulator.':
        'iOS 앱을 시뮬레이터 대신 연결된 iPhone이나 iPad, 또는 지정한 기기에서 엽니다.',
    'Builds the page and the host and writes the app to `dist/`.': '페이지와 호스트를 빌드하고 앱을 `dist/`에 작성합니다.',
    "Says which keys sign the app and where each is kept. `app key upload` makes this machine's upload key for Google Play; `app key updater` prints a new key pair for a desktop app's updates: the public key for `updater({ publicKey })`, the private key for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.":
        '어떤 키가 앱에 서명하는지와 각 키가 보관된 곳을 알려 줍니다. `app key upload`는 Google Play용으로 이 컴퓨터의 업로드 키를 만들고, `app key updater`는 데스크톱 앱 업데이트용 새 키 쌍을 출력합니다. 공개 키는 `updater({ publicKey })`에, 개인 키는 앱을 빌드하는 곳의 `CROSSBIND_UPDATER_PRIVATE_KEY`에 둡니다.',
    "`app` runs the project's tool, with `crossbind()` in its config: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup or Rolldown, or the command `app({ build })` names in `crossbind.config.js`, as an esbuild or Bun script. `-p` is `macos`, `linux`, `windows`, `ios` or `android`; without it, crossbind takes `CROSSBIND_APP_PLATFORM`, else this machine's desktop platform. The tool's own options, such as `--port` or `--mode`, pass through to it.":
        '`app`은 설정에 `crossbind()`가 있는 프로젝트의 도구를 실행합니다. Vite, Rsbuild, Rspack, webpack, Next.js, Rollup, Rolldown, 또는 esbuild나 Bun 스크립트처럼 `crossbind.config.js`의 `app({ build })`가 지정하는 명령입니다. `-p`는 `macos`, `linux`, `windows`, `ios`, `android` 중 하나이며, 없으면 crossbind는 `CROSSBIND_APP_PLATFORM`을, 그것도 없으면 이 컴퓨터의 데스크톱 플랫폼을 씁니다. `--port`나 `--mode` 같은 도구 자체의 옵션은 도구로 그대로 전달됩니다.',
    "What each platform's build writes is listed in [Apps](/guide/apps/#develop). `app build -p android` signs with this machine's debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.":
        '각 플랫폼의 빌드가 작성하는 것은 [앱](/guide/apps/#develop)에 나와 있습니다. `app build -p android`는 이 컴퓨터의 디버그 키로, 또는 `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS`, `CROSSBIND_ANDROID_KEYSTORE_PASSWORD`가 지정하는 업로드 키로 서명하며, 그 경우 Google Play가 받는 번들인 `dist/<name>-android.aab`도 작성합니다.',
    "**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android's Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine's `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.":
        '**건드리는 것:** Linux, Windows, Android 앱은 고정된 Docker 이미지에서 빌드되므로 `RUNNER=DOCKER_RUN` 또는 `DOCKER_EXEC`가 필요합니다. Android의 Gradle 캐시는 `~/.crossbind/cache/android/`에, 디버그 키는 `~/.crossbind/android/`에 남습니다. Android 앱은 이 컴퓨터의 `adb`로 열리며, crossbind는 이를 설치하지 않습니다. `--device`를 쓰면 Xcode가 로그인된 계정으로 팀용 앱에 서명하고 기기를 그 팀에 등록합니다.',
    add: 'add',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        '확장 패키지(이름, `name@version` 또는 경로)를 프로젝트의 패키지 관리자로 설치하고 `crossbind.config.js`의 `extensions`에 추가합니다. 라이브러리는 프로젝트가 빌드하는 플랫폼, 또는 `-p`로 지정한 플랫폼용 패키지와 함께 설치됩니다. 같은 패키지로 다시 실행해도 아무것도 바뀌지 않습니다. Windows에서는 이름이나 경로에 공백, 따옴표, 셸이 해석하는 다른 문자를 쓸 수 없습니다.',
    licenses: 'licenses',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        '번들된 각 네이티브 의존성을 SPDX 라이선스, 네이티브 버전, 소스 URL과 함께 출력하고, 카피레프트 라이선스에는 `!`를 표시합니다. 옵션이 요청할 때만 파일을 작성합니다.',
    'Writes a third-party notices file in Markdown.': 'Markdown 형식의 서드 파티 고지 파일을 작성합니다.',
    'Writes a CycloneDX SBOM.': 'CycloneDX SBOM을 작성합니다.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`, 또는 패키지의 `crossbind.provenance.sbom`에 지정된 경로',
    'Writes the list with each license text.': '각 라이선스 텍스트와 함께 목록을 작성합니다.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        '라이선스 필드가 없거나 유효한 SPDX가 아니면 0이 아닌 코드로 종료합니다. `-e`가 있으면, 번들된 런타임의 라이선스가 요구하는 고지가 바이너리에 없을 때도 마찬가지입니다.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        '그 플랫폼의 바이너리가 패키지 그래프 밖에서 정적으로 링크하는 것을 추가합니다. 포함된 사본과 툴체인 런타임입니다.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        '`--platform`용 애드온이 함께 컴파일하는 crossbind 런타임을 추가합니다. `--platform`이 없으면 로더가 번들하는 런타임입니다.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        '`--platform`이 지정하는 앱에 대해, 앱이 패키지 외에 담는 것을 추가합니다. crossbind 런타임, Hermes, JSI의 `jsi.cpp`, webview/webview입니다.',
    "Adds musl's libc, which a static musl executable links.": '정적 musl 실행 파일이 링크하는 musl의 libc를 추가합니다.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        '`-e node`와 함께: Node-API 패키지의 `LICENSE`, `sbom.cdx.json`, `package.json`의 license 필드를 작성합니다.',
    'clean-deps': 'clean-deps',
    '`crossbind clean-deps [names...]` deletes the dependencies `--rebuild-deps` built from source (`.crossbind/deps/`), or only the ones named. The next build uses their prebuilt archives again.':
        '`crossbind clean-deps [names...]`는 `--rebuild-deps`가 소스에서 빌드한 의존성(`.crossbind/deps/`)을 삭제하거나, 지정한 것만 삭제합니다. 다음 빌드는 다시 미리 빌드된 아카이브를 씁니다.',
    docker: 'docker',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        '툴체인 이미지와 프로젝트마다 컨테이너 하나. `[image]`는 `web`(기본값), `android`, `android-app`, `linux`, `windows` 중 하나입니다.',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        '`RUNNER=DOCKER_EXEC`가 단계를 실행하는 오래 유지되는 컨테이너를 만듭니다',
    'starts it': '컨테이너를 시작합니다',
    'stops it': '컨테이너를 멈춥니다',
    'removes it': '컨테이너를 제거합니다',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'web 이미지에서 빌드 단계처럼 `.crossbind/build`에서 프로그램 하나를 실행합니다',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        '기본값인 `RUNNER=DOCKER_RUN`에는 이 중 어느 것도 필요 없습니다. 단계마다 고정된 이미지의 새 컨테이너를 시작합니다.',
    runner: 'runner',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        '로컬 Docker에서 `crossbind-local-runner-<role>`을 시작하고, 빌드가 이를 가리키게 하는 명령을 출력합니다.',
    'Stops and removes that container.': '그 컨테이너를 멈추고 제거합니다.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        '`fly`, `cloudflare`, `cloudrun`, `azure`용 배포 폴더를 작성하고 새 토큰과 함께 단계를 출력합니다. 아무것도 시작하지 않습니다.',
    'Their options:': '옵션:',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        '러너가 가진 툴체인: `web`, `android`, `linux`, `windows`. 모든 runner 명령이 받습니다.',
    '`start`: the port it listens on.': '`start`: 수신할 포트.',
    '8787 to 8790, by role': '역할에 따라 8787~8790',
    '`start`: the address it listens on.': '`start`: 수신할 주소.',
    '`start`: the token builds send to it.': '`start`: 빌드가 러너에 보내는 토큰.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`, 없으면 새 토큰',
    '`init`: the folder to write.': '`init`: 작성할 폴더.',
    '`init` for `cloudflare` only: 1 to 4 vCPUs.': '`cloudflare`의 `init` 전용: vCPU 1~4개.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        '빌드가 러너를 쓰는 방법: [원격 빌드](/guide/remote-builds/#own-runner).',
    doctor: 'doctor',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'crossbind 빌드에 필요한 것이 이 컴퓨터와 현재 폴더의 프로젝트에 있는지 검사합니다. Node, Docker(또는 `RUNNER=REMOTE`의 러너), Mac에서는 Xcode, CMake, `@crossbind/bridge-tools`, 프로젝트의 설정과 확장이 로드되는지, 앱이라면 그 도구, `adb`, 각 설치 프로그램에 필요한 것을 검사합니다. 확장은 자체 검사를 추가할 수 있습니다. 예를 들어 `@crossbind/extension-conan`은 `PATH`의 `conan`을 검사합니다.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        '검사마다 한 줄을 출력합니다. 통과하면 `✓`, 일부 빌드를 멈추는 경고면 `!`, 빌드를 멈추는 문제면 `✗`이며, 경고와 문제에는 해야 할 일이 함께 나옵니다. 문제가 있으면 종료 코드 1로 종료합니다. 아무것도 묻지 않고 아무것도 바꾸지 않으므로 CI에서도 실행할 수 있으며, 프로젝트 밖에서는 컴퓨터만 검사합니다. 스토어와 앱에 서명하는 키는 `crossbind app store`와 `crossbind app key`를 실행해 확인하세요.',
    'login, logout, usage, account': 'login, logout, usage, account',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'crossbind cloud에 로그인합니다. Apple, Google 또는 GitHub로 로그인한 상태에서 crossbind.dev/device에 출력된 코드를 입력한 다음, 페이지에 표시된 숫자를 입력하므로 터미널이 필요합니다. 토큰은 `~/.crossbind/credentials.json`에 보관됩니다.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        '이 컴퓨터의 토큰을 잊고 폐기합니다. `--all`은 계정에 로그인한 모든 컴퓨터의 토큰을 폐기합니다.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        '이번 달 이미지별 클라우드 빌드 시간과 남은 시간, 그리고 오늘 남은 플레이그라운드 컴파일 횟수.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        '계정을 삭제하고 모든 컴퓨터에서 로그아웃합니다. `--yes`가 없으면 아무것도 삭제하지 않습니다.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        '이 명령들은 `CLOUD_URL`과 통신합니다. `~/.crossbind/config.json`이나 `CROSSBIND_CLOUD_URL`이 다른 주소를 지정하지 않으면 `https://api.crossbind.dev`입니다. 한도와 클라우드가 보관하는 것: [원격 빌드](/guide/remote-builds/#cloud).',
    config: 'config',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        '`<key>`와, 이름에 그것이 포함된 모든 키의 값과 기본값을 출력합니다.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        '`~/.crossbind/config.json`에 키를 설정합니다. 알 수 없는 키는 거부됩니다.',
    'Removes a key, so its default applies again.': '키를 제거해 기본값이 다시 적용되게 합니다.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        '컴퓨터 설정(`system`, 기본값)을 출력합니다. `all`은 프로젝트의 해석된 설정을 더하고 `project`는 그것만 출력하므로, 둘 다 프로젝트가 필요합니다.',
    'Lists every key with its description and default.': '모든 키를 설명 및 기본값과 함께 나열합니다.',
    'The keys:': '키:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        '툴체인 단계가 실행되는 곳: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL`, `REMOTE`. 환경 변수: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        '`RUNNER=REMOTE`용 러너 주소. 환경 변수: 같은 이름에 `CROSSBIND_` 접두사.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        '계정 명령과 클라우드 빌드가 쓰는 crossbind cloud. 환경 변수: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.': 'iOS 빌드가 서명에 쓰는 Xcode 개발 팀.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        '`RUNNER=LOCAL`에서 WASI 빌드에 쓰는 로컬 wasi-sdk(34 이상). 환경 변수: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        '고정된 이미지를 가져올 레지스트리 접두사. 릴리스 다이제스트는 유지됩니다. 환경 변수: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        '고정된 이미지 대신 쓸 이미지. 릴리스 다이제스트가 없으면 빌드를 더 이상 재현할 수 없습니다. 환경 변수: `CROSSBIND_IMAGE_WEB` 등.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        '러너 토큰은 키가 아닙니다. `CROSSBIND_TOKEN`과 `CROSSBIND_TOKEN_<IMAGE>`는 환경 변수에서만 옵니다.',
    'npm create crossbind': 'npm create crossbind',
    'A separate package, `create-crossbind`, scaffolds a project from a template. It asks for a name, a folder and a template, and arguments answer in order: `<dir> <group> <framework|variant> [<variant>]`. The groups are Web, Mobile, Desktop, Backend, Cloud, Native, Library and Extension; `-- --help` lists every template. It writes the folder and prints the next steps; it installs nothing.':
        '별도 패키지인 `create-crossbind`가 템플릿에서 프로젝트를 스캐폴딩합니다. 이름, 폴더, 템플릿을 묻고, 인수는 순서대로 답합니다: `<dir> <group> <framework|variant> [<variant>]`. 그룹은 Web, Mobile, Desktop, Backend, Cloud, Native, Library, Extension이며, `-- --help`는 모든 템플릿을 나열합니다. 폴더를 작성하고 다음 단계를 출력하며, 아무것도 설치하지 않습니다.',
};
