// The guide's "Quick start" page (src/guide/pages/quick-start.js) in Korean, keyed by its English.
export default {
    'Quick start': '빠른 시작',
    'Prerequisites, a new project or an existing one, and your first call into C++.':
        '필요한 도구, 새 프로젝트 또는 기존 프로젝트, 그리고 C++ 첫 호출.',
    "Scaffold a new project, or add crossbind to an app you already have. Either way you end up with `crossbind()` in your bundler's config, a `crossbind.config.js` and a header you import from JavaScript.":
        '새 프로젝트를 스캐폴딩하거나 이미 있는 앱에 crossbind를 추가하세요. 어느 쪽이든 번들러 설정에 `crossbind()`가, 프로젝트에 `crossbind.config.js`와 JavaScript에서 가져올 헤더 파일이 생깁니다.',
    'Rather try it first?': '먼저 해 보고 싶나요?',
    'The [tutorial](/tutorial/) runs in your browser with nothing to install: short steps from a first function to Rust and packages.':
        '[자습서](/tutorial/)는 설치할 것 없이 브라우저에서 실행됩니다. 첫 함수부터 Rust와 패키지까지 짧은 단계로 이어집니다.',
    Prerequisites: '필요한 도구',
    'The toolchains come as Docker images, so you need little on your machine:':
        '툴체인은 Docker 이미지로 제공되므로 컴퓨터에 필요한 것은 많지 않습니다.',
    '**Docker**, for the WebAssembly, WASI and Android toolchains. The first build pulls the images. Without Docker, [Remote builds](/guide/remote-builds/) run them on another machine.':
        '**Docker**: WebAssembly, WASI, Android 툴체인용입니다. 첫 빌드에서 이미지를 내려받습니다. Docker가 없으면 [원격 빌드](/guide/remote-builds/)로 다른 컴퓨터에서 실행할 수 있습니다.',
    '**Node.js 24.20+**.': '**Node.js 24.20 이상**.',
    '**CMake 3.28+**, for mobile only.': '**CMake 3.28 이상**: 모바일에만 필요합니다.',
    '**Xcode** and **CocoaPods**, for iOS only, on a Mac. Xcode must find Node.js; see [React Native](/guide/react-native/#ios).':
        '**Xcode**와 **CocoaPods**: Mac에서 iOS에만 필요합니다. Xcode가 Node.js를 찾을 수 있어야 합니다. [React Native](/guide/react-native/#ios)를 참고하세요.',
    '**A Rust toolchain** (`cargo` and the platform targets), only for Rust on iOS or macOS, or with `RUNNER=LOCAL`. Other builds run cargo in the image. See [Rust](/guide/rust/).':
        '**Rust 툴체인**(`cargo`와 플랫폼 타깃): iOS나 macOS에서 Rust를 쓰거나 `RUNNER=LOCAL`을 쓸 때만 필요합니다. 그 밖의 빌드는 이미지 안에서 cargo를 실행합니다. [Rust](/guide/rust/)를 참고하세요.',
    '**wasmtime**, only to run WASI output and the prebuilt `-standalone-wasi` tools.':
        '**wasmtime**: WASI 결과물과 미리 빌드된 `-standalone-wasi` 도구를 실행할 때만 필요합니다.',
    'Set it up with a coding agent': '코딩 에이전트로 설정하기',
    'Using a coding agent such as Claude Code, Codex, Cursor or Copilot? Paste this line into it. The agent installs the crossbind skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Claude Code, Codex, Cursor, Copilot 같은 코딩 에이전트를 쓰고 있나요? 이 한 줄을 에이전트에 붙여 넣으세요. 에이전트가 crossbind 스킬을 설치하고 프로젝트에 crossbind를 추가한 다음, [이 안내](/agent/prompt.md)에 따라 JavaScript에서 호출 하나를 확인합니다.',
    'Prefer to do it yourself? Keep going.': '직접 하고 싶다면 계속 읽으세요.',
    'A new project': '새 프로젝트',
    'The scaffolder sets up the bundler with `crossbind()` and a starter `crossbind.config.js`. Answer the prompts; if unsure, pick Web, React and Vite. For a desktop or mobile app, pick Desktop and App, then follow [Apps](/guide/apps/).':
        '스캐폴더가 번들러에 `crossbind()`를 설정하고 시작용 `crossbind.config.js`를 만듭니다. 질문에 답하세요. 잘 모르겠다면 Web, React, Vite를 고르세요. 데스크톱 또는 모바일 앱이라면 Desktop과 App을 고른 다음 [앱](/guide/apps/)을 따라가세요.',
    'Arguments answer the prompts in order, for CI and scripts:': 'CI와 스크립트에서는 인수가 질문에 순서대로 답합니다.',
    'Then install, start the dev server, and skip to [your first call](#first-call).':
        '그런 다음 설치하고 개발 서버를 시작한 뒤 [첫 호출](#first-call)로 건너뛰세요.',
    'An existing project': '기존 프로젝트',
    "Install crossbind and add `crossbind()` to your bundler's plugins. Vite is shown here; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js are on [Bundler plugins](/reference/extension-options/tools/), Metro on [React Native](/guide/react-native/#metro).":
        'crossbind를 설치하고 번들러 플러그인에 `crossbind()`를 추가하세요. 여기서는 Vite를 예로 듭니다. Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun, Next.js는 [번들러 플러그인](/reference/extension-options/tools/)에, Metro는 [React Native](/guide/react-native/#metro)에 있습니다.',
    'Versions on this page': '이 페이지의 버전',
    'Install commands here follow the npm `{tag}` tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        '여기 나오는 설치 명령은 npm `{tag}` 태그를 따릅니다. 이 페이지를 빌드한 시점에는 `{brand}@{release}`([변경 로그]({changelog}))와 `create-crossbind@{creator}`였습니다. 나중에 같은 버전으로 설정하려면 버전을 고정하세요.',
    '`crossbind()` reads `crossbind.config.js` from your project root. The minimal one sets `paths.config`, which every other path resolves from:':
        '`crossbind()`는 프로젝트 루트에서 `crossbind.config.js`를 읽습니다. 최소 설정은 `paths.config`를 지정하며, 다른 모든 경로는 이 경로를 기준으로 해석됩니다.',
    'Everything else it takes: [Configuration](/reference/config/crossbind-config/).':
        '그 밖에 지정할 수 있는 모든 것: [설정](/reference/config/crossbind-config/).',
    'Your first call': '첫 호출',
    'C++ lives in `src/native`. Declare the class in a header: the binder reads only headers.':
        'C++ 코드는 `src/native`에 둡니다. 클래스를 헤더 파일에 선언하세요. 바인더는 헤더 파일만 읽습니다.',
    'Import the header from your app and call it. The header module exports `initNative()`; one call starts every native module you imported. In a browser the module runs in a Web Worker by default, so each call returns a promise.':
        '앱에서 헤더 파일을 가져와 호출하세요. 헤더 모듈은 `initNative()`를 내보내며, 한 번 호출하면 가져온 모든 네이티브 모듈이 시작됩니다. 브라우저에서는 기본적으로 모듈이 Web Worker에서 실행되므로 각 호출은 Promise를 반환합니다.',
    'First build': '첫 빌드',
    'The first `npm run dev` compiles in Docker and takes a while. Later builds reuse the cache, and editing the header reloads the page.':
        '첫 `npm run dev`는 Docker에서 컴파일하므로 시간이 걸립니다. 이후 빌드는 캐시를 재사용하며, 헤더 파일을 편집하면 페이지가 새로 고쳐집니다.',
    'Build for production': '프로덕션 빌드',
    "Your bundler's build compiles a release build through `crossbind()`.":
        '번들러의 빌드가 `crossbind()`를 통해 릴리스 빌드를 컴파일합니다.',
    'Building for another platform? Each one has its own page: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) and [Executables](/guide/executables/).':
        '다른 플랫폼용으로 빌드하나요? 플랫폼마다 페이지가 있습니다. [Node.js](/guide/node/), [에지](/guide/edge/), [Electron](/guide/electron/), [앱](/guide/apps/), [React Native](/guide/react-native/), [실행 파일](/guide/executables/).',
    'Where to next': '다음 단계',
    '[C++](/guide/cpp/): what binds, and the C++ and JavaScript types.':
        '[C++](/guide/cpp/): 바인딩되는 것과 C++ 및 JavaScript 타입.',
    '[Prebuilt libraries](/guide/prebuilt-libraries/): use a prebuilt library instead of compiling one.':
        '[미리 빌드된 라이브러리](/guide/prebuilt-libraries/): 직접 컴파일하는 대신 미리 빌드된 라이브러리 사용하기.',
    '[Files](/guide/files/): where files live in the browser, in Node.js and on the edge.':
        '[파일](/guide/files/): 브라우저, Node.js, 에지에서 파일이 있는 곳.',
    '[Troubleshooting](/guide/troubleshooting/): when the first build fails.':
        '[문제 해결](/guide/troubleshooting/): 첫 빌드가 실패할 때.',
    'Install commands here follow the default npm tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        '여기 나오는 설치 명령은 기본 npm 태그를 따릅니다. 이 페이지를 빌드한 시점에는 `{brand}@{release}`([변경 로그]({changelog}))와 `create-crossbind@{creator}`였습니다. 나중에 같은 버전으로 설정하려면 버전을 고정하세요.',
};
