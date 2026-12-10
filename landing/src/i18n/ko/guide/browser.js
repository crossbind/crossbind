// The guide's "Browser" page (src/guide/pages/browser.js) in Korean, keyed by its English.
export default {
    Browser: '브라우저',
    'WebAssembly in the browser: setup, a page without a bundler, workers and production hosting.':
        '브라우저의 WebAssembly: 설정, 번들러 없는 페이지, 워커, 프로덕션 호스팅.',
    'In the browser your C++ runs as WebAssembly behind a JavaScript loader. A [bundler plugin](/reference/extension-options/tools/) turns each header you import into a module and ships the wasm with your bundle; without a bundler, the CLI builds both for a `<script>` tag.':
        '브라우저에서 C++는 JavaScript 로더 뒤에서 WebAssembly로 실행됩니다. [번들러 플러그인](/reference/extension-options/tools/)이 가져오는 각 헤더 파일을 모듈로 바꾸고 wasm을 번들과 함께 내보냅니다. 번들러가 없으면 CLI가 `<script>` 태그용으로 둘 다 빌드합니다.',
    Setup: '설정',
    'A browser project needs the plugin for its bundler, a `crossbind.config.js` at the root and a header imported from app code. The scaffolder sets up all three for React, Vue or Svelte on Vite, React on Rspack, or a page with no bundler:':
        '브라우저 프로젝트에는 번들러용 플러그인, 루트의 `crossbind.config.js`, 앱 코드에서 가져오는 헤더 파일이 필요합니다. 스캐폴더는 Vite의 React, Vue, Svelte, Rspack의 React, 또는 번들러 없는 페이지용으로 이 세 가지를 모두 설정합니다.',
    'In an existing app, add `crossbind()` to your bundler ([Bundler plugins](/reference/extension-options/tools/)) and this config:':
        '기존 앱에서는 번들러에 `crossbind()`를 추가하고([번들러 플러그인](/reference/extension-options/tools/)) 다음 설정을 추가하세요.',
    'C++ lives in `src/native`. Import a header and call `initNative()` once:':
        'C++ 코드는 `src/native`에 둡니다. 헤더 파일을 가져오고 `initNative()`를 한 번 호출하세요.',
    'Calls return promises because the module runs in a Web Worker by default; see [Workers and storage](#runtime).':
        '모듈이 기본적으로 Web Worker에서 실행되므로 호출은 Promise를 반환합니다. [워커와 저장소](#runtime)를 참고하세요.',
    'No bundler': '번들러 없이',
    'A static page builds with the CLI and loads the result with a `<script>` tag. Point `paths.output` at the folder you serve and build for the browser:':
        '정적 페이지는 CLI로 빌드하고 결과물을 `<script>` 태그로 불러옵니다. `paths.output`이 제공하는 폴더를 가리키게 하고 브라우저용으로 빌드하세요.',
    'That writes `dist/my-app-wasm-wasm32-st-release.browser.js` and its `.wasm`. Load the script with a classic `<script>` tag: it defines a global `initNative`. `path` says where the files are, relative to the page.':
        '그러면 `dist/my-app-wasm-wasm32-st-release.browser.js`와 그 `.wasm`이 작성됩니다. 일반 `<script>` 태그로 스크립트를 불러오면 전역 `initNative`가 정의됩니다. `path`는 페이지를 기준으로 파일이 있는 위치를 지정합니다.',
    'Without a bundler, the build binds every `.h` file in `src/native`, and a library reaches the page through a header of your own. There is no dev server and no rebuild on save.':
        '번들러가 없으면 빌드가 `src/native`의 모든 `.h` 파일을 바인딩하며, 라이브러리는 내 헤더 파일을 통해 페이지에 닿습니다. 개발 서버도, 저장할 때의 재빌드도 없습니다.',
    'Any static server shows the page, as `npx serve` does. Deploy the `dist` folder with it: the page loads its files from there. A multithreaded build (`-r mt`) also needs the [isolation headers](/guide/threads/#coop-coep), which `serve` takes from a `serve.json` in the folder it starts in.':
        '`npx serve`처럼 어떤 정적 서버로도 페이지를 보여 줄 수 있습니다. 서버와 함께 `dist` 폴더를 배포하세요. 페이지는 그 폴더에서 파일을 불러옵니다. 멀티스레드 빌드(`-r mt`)에는 [격리 헤더](/guide/threads/#coop-coep)도 필요하며, `serve`는 시작한 폴더의 `serve.json`에서 이를 가져옵니다.',
    'Workers and storage': '워커와 저장소',
    "In a browser, `initNative()` starts the module in a Web Worker. The page never blocks on C++, and every call returns a promise, construction included (`await new X()`). Set `dts: 'promise'` in `crossbind.config.js` so the generated types say the same.":
        "브라우저에서 `initNative()`는 Web Worker에서 모듈을 시작합니다. 페이지는 C++ 때문에 멈추지 않으며, 생성을 포함한 모든 호출이 Promise를 반환합니다(`await new X()`). 생성된 타입도 이에 맞도록 `crossbind.config.js`에 `dts: 'promise'`를 설정하세요.",
    'Pass `useWorker: false` to keep the module on the page thread, where calls return their values directly and a long call blocks the page:':
        '모듈을 페이지 스레드에 두려면 `useWorker: false`를 넘기세요. 이때 호출은 값을 바로 반환하고, 오래 걸리는 호출은 페이지를 멈춥니다.',
    "Files under `/opfs/<app>/` survive a reload; OPFS needs the worker and is on by default only in `mt` builds. Files under `/memfs/<app>/` last for the session. More in [Files](/guide/files/). `useWorker` and `runtime: 'mt'` are independent choices ([Threads and workers](/guide/threads/)).":
        "`/opfs/<app>/` 아래의 파일은 새로 고침 후에도 남습니다. OPFS는 워커가 필요하며 `mt` 빌드에서만 기본으로 켜집니다. `/memfs/<app>/` 아래의 파일은 세션 동안 유지됩니다. 자세한 내용은 [파일](/guide/files/)에 있습니다. `useWorker`와 `runtime: 'mt'`는 서로 독립적인 선택입니다([스레드와 워커](/guide/threads/)).",
    Development: '개발',
    'The first dev start compiles in Docker (or on a [remote runner](/guide/remote-builds/)) and takes a while; later starts reuse the cache in `.crossbind/`. Dev servers build debug, production builds release.':
        '첫 개발 시작은 Docker(또는 [원격 러너](/guide/remote-builds/))에서 컴파일하므로 시간이 걸립니다. 이후에는 `.crossbind/`의 캐시를 재사용합니다. 개발 서버는 디버그로, 프로덕션 빌드는 릴리스로 빌드합니다.',
    'Saving a header, a C++ source or a `.rs` file in `src/native` rebuilds and reloads the page. The Vite and webpack dev servers, and `vite preview`, send the COOP/COEP headers, so a multithreaded build runs locally.':
        '`src/native`의 헤더 파일, C++ 소스, `.rs` 파일을 저장하면 다시 빌드하고 페이지를 새로 고칩니다. Vite와 webpack 개발 서버, 그리고 `vite preview`는 COOP/COEP 헤더를 보내므로 멀티스레드 빌드도 로컬에서 실행됩니다.',
    'Production build': '프로덕션 빌드',
    "A production build (`vite build`, `rspack build` or webpack) writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` to the output folder. Deploy them with the bundle. They load from Vite's `base` or webpack's `output.publicPath`, so an app on a sub-path finds them.":
        '프로덕션 빌드(`vite build`, `rspack build` 또는 webpack)는 출력 폴더에 `crossbind.js`, `crossbind.wasm`, 그리고 [데이터 파일](/guide/data-files/)이 있으면 `crossbind.data.txt`를 작성합니다. 번들과 함께 배포하세요. 이 파일들은 Vite의 `base`나 webpack의 `output.publicPath`에서 불러오므로 하위 경로에 있는 앱도 찾을 수 있습니다.',
    "A single-threaded build needs no special headers. A `runtime: 'mt'` build needs `SharedArrayBuffer`, which browsers enable only on a cross-origin isolated page, so the production host has to send:":
        "싱글 스레드 빌드에는 특별한 헤더가 필요 없습니다. `runtime: 'mt'` 빌드에는 `SharedArrayBuffer`가 필요한데, 브라우저는 교차 출처 격리된 페이지에서만 이를 켜므로 프로덕션 호스트가 다음 헤더를 보내야 합니다.",
    'Without them the module fails to start; `crossOriginIsolated` must be `true` in the console of the deployed page. [Threads and workers](/guide/threads/#coop-coep) shows how each host sends them. GitHub Pages cannot, so a multithreaded build does not run there.':
        '이 헤더가 없으면 모듈이 시작되지 않습니다. 배포된 페이지의 콘솔에서 `crossOriginIsolated`가 `true`여야 합니다. 호스트별로 헤더를 보내는 방법은 [스레드와 워커](/guide/threads/#coop-coep)에 있습니다. GitHub Pages는 이 헤더를 보낼 수 없으므로 멀티스레드 빌드가 실행되지 않습니다.',
    Limits: '제한',
    '**Next.js** has no example or test in the repository, and the webpack plugin does not run under Turbopack.':
        '**Next.js**는 저장소에 예시나 테스트가 없으며, webpack 플러그인은 Turbopack에서 실행되지 않습니다.',
    '**COEP in development.** The dev servers send `Cross-Origin-Embedder-Policy: require-corp` for every build, single-threaded too, so a cross-origin image or script without a `Cross-Origin-Resource-Policy` header fails to load in dev but not in production.':
        '**개발 중의 COEP.** 개발 서버는 싱글 스레드 빌드를 포함한 모든 빌드에 `Cross-Origin-Embedder-Policy: require-corp` 헤더를 보냅니다. 그래서 `Cross-Origin-Resource-Policy` 헤더가 없는 교차 출처 이미지나 스크립트는 개발 중에는 불러오지 못하지만 프로덕션에서는 불러옵니다.',
    '**Synchronous callbacks into page code** do not cross the worker: design them as promise round-trips, or set `useWorker: false`.':
        '**페이지 코드로의 동기 콜백**은 워커를 넘어가지 못합니다. Promise 왕복으로 설계하거나 `useWorker: false`를 설정하세요.',
    'Complete apps, each also a scaffolder template: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) and [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).':
        '각각 스캐폴더 템플릿이기도 한 완성된 앱: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack), [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).',
};
