// The guide's "Threads and workers" page (src/guide/pages/threads.js) in Korean, keyed by its English.
export default {
    'Threads and workers': '스레드와 워커',
    'st versus mt, useWorker, and the COOP/COEP headers production needs.':
        'st와 mt, useWorker, 그리고 프로덕션에 필요한 COOP/COEP 헤더.',
    "Two independent switches: `threading: 'st' | 'mt'` is a build-time choice of threads inside the wasm module, and `useWorker` a runtime choice of the JavaScript thread the module runs on. Use either, both or neither.":
        "서로 독립적인 두 스위치가 있습니다. `threading: 'st' | 'mt'`는 wasm 모듈 안의 스레드에 대한 빌드 시점의 선택이고, `useWorker`는 모듈이 실행되는 JavaScript 스레드에 대한 실행 시점의 선택입니다. 하나만 쓰거나, 둘 다 쓰거나, 둘 다 쓰지 않아도 됩니다.",
    'The two axes': '두 축',
    "threading: 'st'": "threading: 'st'",
    "threading: 'mt'": "threading: 'mt'",
    '`useWorker: true`, the browser default': '`useWorker: true`, 브라우저 기본값',
    'wasm in one Web Worker, main thread stays free': 'Web Worker 하나에서 wasm 실행, 메인 스레드는 자유로움',
    'wasm in a worker, pthreads started from there: needs COOP/COEP; OPFS on by default':
        '워커에서 wasm 실행, 그곳에서 pthread 시작: COOP/COEP 필요, OPFS 기본으로 켜짐',
    'wasm on the main thread, synchronous calls': '메인 스레드에서 wasm 실행, 동기 호출',
    'pthreads through `SharedArrayBuffer` on the main thread: needs COOP/COEP':
        '메인 스레드에서 `SharedArrayBuffer`를 통한 pthread: COOP/COEP 필요',
    'You want': '원하는 것',
    Pick: '선택',
    'The quickest path to C++ in the browser': '브라우저에서 C++를 쓰는 가장 빠른 방법',
    '`st`, the defaults': '`st`, 기본값',
    'Synchronous calls from the page': '페이지에서의 동기 호출',
    'Persistent storage in the browser (OPFS)': '브라우저의 영구 저장소(OPFS)',
    '`mt`, or `st` with [`-sJSPI`](/reference/bindings/cpp/#jspi), in the default worker':
        '기본 워커에서 `mt` 또는 [`-sJSPI`](/reference/bindings/cpp/#jspi)를 쓴 `st`',
    'CPU-bound parallelism (image, geo, crypto)': 'CPU 집약적인 병렬 처리(이미지, 지리 공간, 암호화)',
    'Cloudflare Workers, Deno Deploy, Vercel Edge': 'Cloudflare Workers, Deno Deploy, Vercel Edge',
    '`st` only, with no worker': '`st`만, 워커 없이',
    'React Native': 'React Native',
    'always `mt`; no host configuration needed': '항상 `mt`, 호스트 설정 필요 없음',
    'Turning on multithreading': '멀티스레드 켜기',
    'If any dependency is `mt`, your project becomes `mt` too: a multithreaded library cannot be used single-threaded.':
        '의존성 중 하나라도 `mt`이면 프로젝트도 `mt`가 됩니다. 멀티스레드 라이브러리는 싱글 스레드로 쓸 수 없습니다.',
    'The COOP/COEP requirement': 'COOP/COEP 요구 사항',
    'Multithreaded wasm needs `SharedArrayBuffer`, which browsers gate behind cross-origin isolation. Your host has to send two response headers:':
        '멀티스레드 wasm에는 `SharedArrayBuffer`가 필요한데, 브라우저는 이를 교차 출처 격리 뒤에서만 허용합니다. 호스트가 응답 헤더 두 개를 보내야 합니다.',
    'Without them `SharedArrayBuffer` is undefined and init fails quietly. Check it from the console on the deployed page:':
        '이 헤더가 없으면 `SharedArrayBuffer`가 정의되지 않고 초기화가 조용히 실패합니다. 배포된 페이지의 콘솔에서 확인하세요.',
    Host: '호스트',
    'Where the headers go': '헤더를 설정하는 곳',
    'Vite dev server and preview': 'Vite 개발 서버와 preview',
    'sent by `crossbind()`': '`crossbind()`가 보냄',
    'Webpack and Rspack dev servers': 'Webpack과 Rspack 개발 서버',
    'Rsbuild dev server and preview': 'Rsbuild 개발 서버와 preview',
    '`next dev` and `next start`': '`next dev`와 `next start`',
    'sent by `crossbind(nextConfig)`': '`crossbind(nextConfig)`가 보냄',
    Vercel: 'Vercel',
    'the `headers` array in `vercel.json`': '`vercel.json`의 `headers` 배열',
    'Netlify, Cloudflare Pages': 'Netlify, Cloudflare Pages',
    'a `_headers` file': '`_headers` 파일',
    nginx: 'nginx',
    '`add_header Cross-Origin-Opener-Policy same-origin;` and the COEP twin':
        '`add_header Cross-Origin-Opener-Policy same-origin;`과 짝을 이루는 COEP 헤더',
    'Express or your own server': 'Express 또는 직접 만든 서버',
    'middleware that sets both on every response': '모든 응답에 두 헤더를 설정하는 미들웨어',
    '`serve`, for a static page': '정적 페이지용 `serve`',
    'a `serve.json` in the folder it starts in': '시작하는 폴더의 `serve.json`',
    'Amazon CloudFront': 'Amazon CloudFront',
    'a response headers policy': '응답 헤더 정책',
    'GitHub Pages': 'GitHub Pages',
    'none: it sends no headers of yours, so an `mt` build cannot run there':
        '없음: 직접 정한 헤더를 보내지 않으므로 `mt` 빌드는 실행할 수 없습니다',
    'require-corp blocks third-party assets': 'require-corp 설정은 서드 파티 에셋을 차단합니다',
    'Cross-origin images, fonts and scripts stop loading unless they send `Cross-Origin-Resource-Policy: cross-origin`. Load them with a `crossorigin` attribute from a server that answers CORS, switch to `Cross-Origin-Embedder-Policy: credentialless`, or proxy them through your own origin.':
        '교차 출처 이미지, 글꼴, 스크립트는 `Cross-Origin-Resource-Policy: cross-origin`을 보내지 않으면 불러오지 못합니다. CORS에 응답하는 서버에서 `crossorigin` 속성으로 불러오거나, `Cross-Origin-Embedder-Policy: credentialless`로 바꾸거나, 내 출처를 통해 프록시하세요.',
    'The headers reach the whole page, and `Cross-Origin-Opener-Policy: same-origin` also cuts the link between it and a popup of another origin it opens, which a popup sign-in uses.':
        '이 헤더는 페이지 전체에 적용되며, `Cross-Origin-Opener-Policy: same-origin`은 페이지와 페이지가 연 다른 출처의 팝업 사이의 연결도 끊습니다. 팝업 로그인은 이 연결을 사용합니다.',
    'What changes with useWorker': 'useWorker로 바뀌는 것',
    'The module runs in its own Web Worker, and the page talks to it through proxies: the same API, but every call returns a promise. It is on by default in every browser; pass `useWorker: false` to keep the module on the page thread. [Worker mode](/reference/js/init-native/#worker) lists everything that changes.':
        '모듈이 자체 Web Worker에서 실행되고, 페이지는 프록시를 통해 모듈과 통신합니다. API는 같지만 모든 호출이 Promise를 반환합니다. 모든 브라우저에서 기본으로 켜져 있으며, 모듈을 페이지 스레드에 두려면 `useWorker: false`를 넘기세요. 바뀌는 모든 것은 [워커 모드](/reference/js/init-native/#worker)에 나와 있습니다.',
    'Where it does not apply': '적용되지 않는 곳',
    '**Edge runtimes** (Cloudflare Workers, Deno Deploy, Vercel Edge) have no Worker constructor and no `SharedArrayBuffer`: `st` only, with `m.FS` in memory.':
        '**에지 실행 환경**(Cloudflare Workers, Deno Deploy, Vercel Edge)에는 Worker 생성자도 `SharedArrayBuffer`도 없습니다. `st`만 쓸 수 있으며 `m.FS`는 메모리에 있습니다.',
    "**React Native** builds are always `mt`, with the device's own threads: no headers are needed, and `useWorker` does not apply. An Expo app's web build is a browser build: `mt` there needs the headers.":
        '**React Native** 빌드는 항상 기기 자체의 스레드를 쓰는 `mt`입니다. 헤더가 필요 없고 `useWorker`는 적용되지 않습니다. Expo 앱의 웹 빌드는 브라우저 빌드이므로, 거기서 `mt`를 쓰려면 헤더가 필요합니다.',
    '**Node.js** runs `mt` without any host configuration.': '**Node.js**는 호스트 설정 없이 `mt`를 실행합니다.',
    Pitfalls: '함정',
    '**Works in dev, fails in production.** An `mt` build needs the headers the dev server sends and your host may not. Check `crossOriginIsolated`.':
        '**개발에서는 되는데 프로덕션에서는 실패합니다.** `mt` 빌드에는 개발 서버는 보내지만 호스트는 보내지 않을 수 있는 헤더가 필요합니다. `crossOriginIsolated`를 확인하세요.',
    '**Mixed builds.** Mixing `mt` and `st` builds in one bundle fails with a streaming-compile error. Rebuild from clean after switching.':
        '**섞인 빌드.** 한 번들에 `mt`와 `st` 빌드를 섞으면 스트리밍 컴파일 오류로 실패합니다. 바꾼 후에는 깨끗한 상태에서 다시 빌드하세요.',
    '**A multithreaded start that hangs with no error.** Suspect a blocked storage backend first: an OPFS that is there need not work, as in the WebKit that Playwright bundles. The runtime tries it before mounting and falls back to `/memfs/` with a logged error.':
        '**오류 없이 멈추는 멀티스레드 시작.** 먼저 막힌 스토리지 백엔드를 의심하세요. Playwright가 번들하는 WebKit처럼, OPFS가 있어도 동작하지 않을 수 있습니다. 런타임은 마운트하기 전에 OPFS를 시험하고, 오류를 기록한 뒤 `/memfs/`로 대체합니다.',
};
