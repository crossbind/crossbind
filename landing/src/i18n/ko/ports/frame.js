// The Libraries page (src/ports/pages.js) and the frame every library's page shares, its install tabs
// (src/ports/platforms.js) and target labels (src/ports/catalog.js), in Korean, keyed by the English.
export default {
    '`wasm32`, single-threaded and multi-threaded': '`wasm32`, 싱글스레드와 멀티스레드',
    '`arm64-v8a` devices and the `x86_64` emulator': '`arm64-v8a` 기기와 `x86_64` 에뮬레이터',
    '`arm64` devices and simulators': '`arm64` 기기와 시뮬레이터',
    macOS: 'macOS',
    '`arm64` and `x64`, macOS 11 or later': '`arm64`와 `x64`, macOS 11 이상',
    Linux: 'Linux',
    '`x64` and `arm64`, glibc 2.28 or later': '`x64`와 `arm64`, glibc 2.28 이상',
    'Linux (musl)': 'Linux (musl)',
    '`x64` and `arm64`, musl 1.2.5 or later': '`x64`와 `arm64`, musl 1.2.5 이상',
    Windows: 'Windows',
    '`x64` and `arm64`, Windows 10 or later': '`x64`와 `arm64`, Windows 10 이상',
    '`wasm32-wasip3`, single-threaded': '`wasm32-wasip3`, 싱글스레드',
    'Built for': '빌드 대상',
    'Runs in browsers; Node.js and edge runtimes use the same package. Built for {builds}.':
        '브라우저에서 실행되며, Node.js와 에지 실행 환경도 같은 패키지를 씁니다. {builds}용으로 빌드됩니다.',
    'crossbind itself comes with your bundler plugin; [Bundler plugins]({href}) has Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js.':
        'crossbind 자체는 번들러 플러그인과 함께 들어옵니다. Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun, Next.js는 [번들러 플러그인]({href})에 있습니다.',
    'Prebuilt addon': '미리 빌드된 애드온',
    'The prebuilt package needs no build: npm installs the addon of the machine, and every binding is an export.':
        '미리 빌드된 패키지는 빌드가 필요 없습니다. npm이 해당 컴퓨터용 애드온을 설치하며, 모든 바인딩은 export입니다.',
    'The `-wasm` package runs in Node.js too, as one file for every platform and with no native build. Start Node through crossbind, and it builds whenever the native imports change.':
        '`-wasm` 패키지는 Node.js에서도 실행되며, 모든 플랫폼에 파일 하나로 네이티브 빌드 없이 동작합니다. crossbind를 통해 Node를 시작하면 네이티브 import가 바뀔 때마다 빌드합니다.',
    '[Node.js]({href}#wasm) has the build a deployed app starts with.':
        '배포한 앱이 시작할 때 쓰는 빌드는 [Node.js]({href}#wasm)에 있습니다.',
    'With C++ of your own': '내 C++와 함께',
    'Build the addon': '애드온 빌드하기',
    'Your own headers and the library build into one addon. Install the platform packages you ship; the addon and its loader, `dist/<name>.native.cjs`, land in `dist`.':
        '내 헤더 파일과 라이브러리가 하나의 애드온으로 빌드됩니다. 배포할 플랫폼 패키지를 설치하세요. 애드온과 그 로더 `dist/<name>.native.cjs`는 `dist`에 놓입니다.',
    "`-p host` builds this machine's platform. [Node.js]({href}#addon) has the whole flow.":
        '`-p host`는 이 컴퓨터의 플랫폼용으로 빌드합니다. 전체 흐름은 [Node.js]({href}#addon)에 있습니다.',
    'Cloudflare Workers, and the edge runtimes that follow their model, run the `-wasm` package single-threaded, with no Worker and no OPFS. A Worker has no bundler plugin, so it reaches {name} through a header of your own in `src/native`.':
        'Cloudflare Workers와 그 모델을 따르는 에지 실행 환경은 Web Worker와 OPFS 없이 `-wasm` 패키지를 싱글스레드로 실행합니다. Worker에는 번들러 플러그인이 없으므로, `src/native`에 있는 내 헤더 파일을 통해 {name}에 닿습니다.',
    "A free Worker gets 10 ms of CPU a request, and every plan caps a Worker's size: check the library's `.wasm` against yours. [Edge]({href}#cloudflare-workers) has the rest.":
        '무료 Worker는 요청당 CPU 10 ms를 받으며, 모든 요금제가 Worker의 크기를 제한합니다. 라이브러리의 `.wasm`을 내 요금제의 한도와 비교해 보세요. 나머지는 [에지]({href}#cloudflare-workers)에 있습니다.',
    'WASI 0.3': 'WASI 0.3',
    'Spin, wasmCloud and `wasmtime serve` run an HTTP component, one that exports `wasi:http/handler`: a handler of your own in `src/native`, with {name} from the `-wasi` package linked in.':
        'Spin, wasmCloud, `wasmtime serve`는 `wasi:http/handler`를 내보내는 HTTP 컴포넌트를 실행합니다. `src/native`에 있는 내 핸들러에 `-wasi` 패키지의 {name} 라이브러리를 링크한 것입니다.',
    'The handler gets each request with its whole body. [Edge]({href}#http) has what it does and does not do yet.':
        '핸들러는 각 요청을 본문 전체와 함께 받습니다. 아직 되는 것과 안 되는 것은 [에지]({href}#http)에 있습니다.',
    "Electron's main process loads the same Node-API addon as Node.js, with no rebuild for each Electron version. Load it there and hand the window its results over IPC; the window has no Node.js.":
        'Electron의 메인 프로세스는 Node.js와 같은 Node-API 애드온을 Electron 버전마다 다시 빌드하지 않고 불러옵니다. 그곳에서 불러오고 결과는 IPC로 창에 넘기세요. 창에는 Node.js가 없습니다.',
    "A packaged app keeps the addon and its data outside the asar archive, where native code can read them: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) has the whole setup.":
        "패키징된 앱은 애드온과 그 데이터를 asar 아카이브 바깥, 네이티브 코드가 읽을 수 있는 곳에 둡니다. electron-builder에서는 `asarUnpack: ['node_modules/@crossbind/**']` 설정이 이를 처리합니다. 전체 설정은 [Electron]({href})에 있습니다.",
    'Built for {platform} {builds}.': '{platform} {builds}용으로 빌드됩니다.',
    'Built for {platform} {builds}, and {other} {otherBuilds}.':
        '{platform} {builds}, 그리고 {other} {otherBuilds}용으로 빌드됩니다.',
    'The whole flow, Expo included, is on the [React Native]({href}) page.':
        'Expo를 포함한 전체 흐름은 [React Native]({href}) 페이지에 있습니다.',
    "Run {name}'s own command-line tools as they are, or build a program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.":
        '{name} 자체의 명령줄 도구를 그대로 실행하거나, 내 프로그램을 빌드하세요. `src/native`의 `main(int, char**)`에 {name} 라이브러리를 의존성으로 두고, 네이티브 실행 파일이나 WASI 명령으로 빌드합니다.',
    'A program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.':
        '내 프로그램. `src/native`의 `main(int, char**)`에 {name} 라이브러리를 의존성으로 두고, 네이티브 실행 파일이나 WASI 명령으로 빌드합니다.',
    'Prebuilt tools': '미리 빌드된 도구',
    'One upstream command ships as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        '업스트림 명령 하나가 `wasm32-wasip3`용으로 빌드된 npm 실행 파일로 배포됩니다. `PATH`에 `wasmtime`이 있어야 하며 컴파일러는 필요 없습니다. [실행 파일]({href}#tools)을 참고하세요.',
    '{count} upstream commands ship as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        '업스트림 명령 {count}개가 `wasm32-wasip3`용으로 빌드된 npm 실행 파일로 배포됩니다. `PATH`에 `wasmtime`이 있어야 하며 컴파일러는 필요 없습니다. [실행 파일]({href}#tools)을 참고하세요.',
    'All {count} commands': '명령 {count}개 전체',
    "`-p host` builds this machine's platform, `-p linux,linuxmusl,darwin,win32` all four; the musl executable is fully static.":
        '`-p host`는 이 컴퓨터의 플랫폼용으로, `-p linux,linuxmusl,darwin,win32`는 네 플랫폼 모두를 위해 빌드합니다. musl 실행 파일은 완전히 정적입니다.',
    '[The command-line tool under Examples](#{id}) is a whole program built this way.':
        '[예시의 명령줄 도구](#{id})가 이렇게 빌드한 완전한 프로그램입니다.',
    'With your own build system': '내 빌드 시스템으로',
    'Each platform package ships headers, static archives and pkg-config files under `dist/prebuilt/<platform>-<arch>-mt-release`: put its `lib/pkgconfig` on `PKG_CONFIG_PATH`, or the tree on `CMAKE_PREFIX_PATH` where upstream installs CMake configs. A C++ library, and anything that links one, needs clang with `-stdlib=libc++`. [Executables]({href}#archives) has the rules.':
        '각 플랫폼 패키지는 `dist/prebuilt/<platform>-<arch>-mt-release` 아래에 헤더 파일, 정적 아카이브, pkg-config 파일을 담고 있습니다. 그 `lib/pkgconfig`를 `PKG_CONFIG_PATH`에 넣거나, 업스트림이 CMake 설정을 설치하는 경우 트리를 `CMAKE_PREFIX_PATH`에 넣으세요. C++ 라이브러리와 그것을 링크하는 모든 것에는 `-stdlib=libc++`를 쓰는 clang이 필요합니다. 규칙은 [실행 파일]({href}#archives)에 있습니다.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file. The last is a whole C++ program, built for WASI.":
        '각 예시는 작은 C++ 헤더 파일과 그것을 호출하는 JavaScript이며, 사이트를 빌드할 때 출력된 결과가 함께 있습니다. **JavaScript만** 탭은 C++ 파일 없이 {name} 자체의 헤더 파일로 같은 일을 합니다. 마지막 예시는 WASI용으로 빌드한 완전한 C++ 프로그램입니다.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file.":
        '각 예시는 작은 C++ 헤더 파일과 그것을 호출하는 JavaScript이며, 사이트를 빌드할 때 출력된 결과가 함께 있습니다. **JavaScript만** 탭은 C++ 파일 없이 {name} 자체의 헤더 파일로 같은 일을 합니다.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The last is a whole C++ program, built for WASI.':
        '각 예시는 작은 C++ 헤더 파일과 그것을 호출하는 JavaScript이며, 사이트를 빌드할 때 출력된 결과가 함께 있습니다. 마지막 예시는 WASI용으로 빌드한 완전한 C++ 프로그램입니다.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built.':
        '각 예시는 작은 C++ 헤더 파일과 그것을 호출하는 JavaScript이며, 사이트를 빌드할 때 출력된 결과가 함께 있습니다.',
    'Setup for the JavaScript only examples': 'JavaScript만 쓰는 예시의 설정',
    'Imported straight from JavaScript, the headers need this configuration today; its comments say why.':
        'JavaScript에서 바로 가져오는 헤더 파일에는 현재 이 설정이 필요합니다. 그 이유는 주석에 있습니다.',
    '{summary}. Prebuilt for {targets}.': '{summary}. {targets}용으로 미리 빌드되었습니다.',
    'no published target yet': '아직 게시된 타깃 없음',
    '{summary}.': '{summary}.',
    'Port recipe': '포트 레시피',
    'Upstream source': '업스트림 소스',
    'Web and Node.js': '웹과 Node.js',
    'WASI library': 'WASI 라이브러리',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {targets} and {last}.':
        '각각 고정된 업스트림 소스에서 컴파일해 {targets}, {last}용으로 배포하는 미리 빌드된 C와 C++ 라이브러리.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {last}.':
        '각각 고정된 업스트림 소스에서 컴파일해 {last}용으로 배포하는 미리 빌드된 C와 C++ 라이브러리.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source.':
        '각각 고정된 업스트림 소스에서 컴파일한 미리 빌드된 C와 C++ 라이브러리.',
    '{libraries} C and C++ libraries prebuilt for the web, Node.js, iOS, Android and WASI, plus the command-line tools of {tools} of them as npm executables.':
        '웹, Node.js, iOS, Android, WASI용으로 미리 빌드된 C와 C++ 라이브러리 {libraries}개, 그리고 그중 {tools}개의 명령줄 도구를 npm 실행 파일로 제공합니다.',
    '{count} of them also ship their command-line tools as npm executables that run on wasmtime; see [Executables]({href}#tools).':
        '그중 {count}개는 wasmtime에서 실행되는 npm 실행 파일로 명령줄 도구도 배포합니다. [실행 파일]({href}#tools)을 참고하세요.',
};
