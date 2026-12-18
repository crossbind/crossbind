// The guide's "Edge" page (src/guide/pages/edge.js) in Korean, keyed by its English.
export default {
    Edge: '에지',
    'Run C++ in Cloudflare Workers, or as a WASI HTTP component under wasmtime serve, Spin or wasmCloud.':
        'Cloudflare Workers에서 C++를 실행하거나, wasmtime serve, Spin, wasmCloud에서 WASI HTTP 컴포넌트로 실행하세요.',
    'Two builds reach the edge. `-o edge` makes a single-threaded WebAssembly module and loader for a Cloudflare Worker. `-o wasi-http` makes a WASI HTTP component, a C++ request handler with no JavaScript, for `wasmtime serve`, Spin and wasmCloud.':
        '에지에 닿는 빌드는 두 가지입니다. `-o edge`는 Cloudflare Worker용 싱글 스레드 WebAssembly 모듈과 로더를 만듭니다. `-o wasi-http`는 `wasmtime serve`, Spin, wasmCloud용으로 JavaScript 없는 C++ 요청 핸들러인 WASI HTTP 컴포넌트를 만듭니다.',
    'Cloudflare Workers': 'Cloudflare Workers',
    'Workers run JavaScript in V8 isolates, with no Web Workers and no `SharedArrayBuffer`, and there is no bundler plugin: the Worker imports the build output itself. Install the CLI and name the project, which names the output files:':
        'Workers는 V8 isolate에서 JavaScript를 실행하며, Web Worker도 `SharedArrayBuffer`도 없습니다. 번들러 플러그인도 없으므로 Worker가 빌드 결과물을 직접 가져옵니다. CLI를 설치하고 프로젝트 이름을 지정하세요. 이 이름이 출력 파일의 이름이 됩니다.',
    'Without a bundler, the build binds every `.h` file in `src/native`, so a library is reached through a header of your own. Build; the loader and its wasm land in `dist`:':
        '번들러가 없으면 빌드가 `src/native`의 모든 `.h` 파일을 바인딩하므로, 라이브러리는 내 헤더 파일을 통해 사용합니다. 빌드하면 로더와 wasm이 `dist`에 생깁니다.',
    '`Native` is a class in `src/native/native.h`. Workers cannot compile WebAssembly from bytes, so the Worker imports the `.wasm` as a module and `getWasmFunction` ([Runtime API](/reference/js/init-native/#options)) hands it to the loader. `initNative()` starts once per isolate.':
        '`Native`는 `src/native/native.h`에 있는 클래스입니다. Workers는 바이트에서 WebAssembly를 컴파일할 수 없으므로, Worker가 `.wasm`을 모듈로 가져오고 `getWasmFunction`([Runtime API](/reference/js/init-native/#options))이 이를 로더에 넘깁니다. `initNative()`는 isolate마다 한 번 시작됩니다.',
    "Start it in the handler, not with a top-level `await`: Workers forbid random numbers in global scope, and Rust's standard library asks for some as the module starts. The build also writes `dist/edge/wasm.mjs`, which does both imports and exports `initNative` and every bound name; a package publishes it as its edge entry ([Publishing packages](/guide/publishing-a-library/#package-types)).":
        '최상위 `await`가 아니라 핸들러 안에서 시작하세요. Workers는 전역 범위에서 난수를 금지하는데, Rust 표준 라이브러리는 모듈이 시작될 때 난수를 요청합니다. 빌드는 두 import를 모두 수행하고 `initNative`와 바인딩된 모든 이름을 내보내는 `dist/edge/wasm.mjs`도 작성합니다. 패키지는 이를 에지 진입점으로 게시합니다([패키지 게시](/guide/publishing-a-library/#package-types)).',
    'Wrangler bundles the `.wasm` import with no extra rules, and crossbind needs no `nodejs_compat` flag:':
        'Wrangler는 추가 규칙 없이 `.wasm` import를 번들링하며, crossbind에는 `nodejs_compat` 플래그가 필요 없습니다.',
    'To start from a working Worker instead, `{create} -- {worker} Cloud "Cloudflare Worker"` scaffolds one.':
        '대신 동작하는 Worker에서 시작하려면 `{create} -- {worker} Cloud "Cloudflare Worker"`로 스캐폴딩하세요.',
    Limits: '제한',
    '**Single-threaded only.** `-t mt` and `useWorker` need Web Workers, which an isolate does not have.':
        '**싱글 스레드만 지원.** `-t mt`와 `useWorker`에는 Web Worker가 필요한데, isolate에는 없습니다.',
    '**Files live in memory.** `m.FS` keeps them only as long as the isolate, and there is no OPFS. Keep durable data in a store such as R2 or KV and pass it in from JavaScript.':
        '**파일은 메모리에 있습니다.** `m.FS`는 isolate가 살아 있는 동안만 파일을 보관하며, OPFS는 없습니다. 오래 보관할 데이터는 R2나 KV 같은 저장소에 두고 JavaScript에서 넘기세요.',
    '**No header constants.** `#define` and `const` values bind only for names an app imports, and a Worker imports no header.':
        '**헤더 파일 상수 없음.** `#define`과 `const` 값은 앱이 가져오는 이름만 바인딩되는데, Worker는 헤더 파일을 가져오지 않습니다.',
    "**Platform caps.** A free Worker gets 10 ms of CPU per request, and every plan caps a Worker's size; check your `.wasm` against yours.":
        '**플랫폼 한도.** 무료 Worker는 요청당 CPU 10 ms를 받고, 모든 요금제에 Worker 크기 한도가 있습니다. 내 `.wasm`이 요금제 한도 안에 드는지 확인하세요.',
    'WASI HTTP components': 'WASI HTTP 컴포넌트',
    '`-o wasi-http` links your C++ into a component that exports `wasi:http/handler@0.3.0` (the `wasi:http/service` world). There is no `main()` and no JavaScript: `src/native` defines the one function `<crossbind/http.h>` declares, and the host calls it for each request.':
        '`-o wasi-http`는 C++를 `wasi:http/handler@0.3.0`(`wasi:http/service` 월드)을 내보내는 컴포넌트로 링크합니다. `main()`도 JavaScript도 없습니다. `src/native`는 `<crossbind/http.h>`가 선언하는 함수 하나를 정의하고, 호스트가 요청마다 그 함수를 호출합니다.',
    'Spin 4 serves the same file from a manifest, with `spin up`:': 'Spin 4는 매니페스트를 사용해 `spin up`으로 같은 파일을 제공합니다.',
    "wasmCloud's `wash dev` takes it as `build.component_path` in `.wash/config.yaml`. The build compiles like a [WASI command](/guide/executables/#wasi), and libraries link from their `-wasi` packages.":
        'wasmCloud의 `wash dev`는 `.wash/config.yaml`의 `build.component_path`로 이를 받습니다. 빌드는 [WASI 명령](/guide/executables/#wasi)처럼 컴파일되며, 라이브러리는 `-wasi` 패키지에서 링크됩니다.',
    '`Request` carries `method`, `authority` (else the `host` header), `path` and `query` as the client sent them (split at `?`, percent-encoding kept), `headers` with lowercase names, and `body`, read whole before `handle` runs, which takes it by value, so the body can move into the response. `Response` is `status` (200 unless set), `headers` and `body`.':
        '`Request`에는 클라이언트가 보낸 그대로의 `method`, `authority`(없으면 `host` 헤더), `path`, `query`(`?`에서 나누며 퍼센트 인코딩은 유지), 소문자 이름의 `headers`, 그리고 `handle`이 실행되기 전에 전부 읽은 `body`가 담깁니다. 이 본문은 값으로 전달되므로 응답으로 옮길 수 있습니다. `Response`는 `status`(설정하지 않으면 200), `headers`, `body`입니다.',
    'An exception out of `handle` answers 500 and logs `crossbind: <method> <path> threw: <what>` to stderr, and so does a status outside 100 to 999. A response header the host rejects is logged and left out.':
        '`handle`에서 예외가 빠져나오면 500으로 응답하고 stderr에 `crossbind: <method> <path> threw: <what>`을 기록합니다. 100~999 범위를 벗어난 상태 코드도 마찬가지입니다. 호스트가 거부한 응답 헤더는 기록되고 빠집니다.',
    'A body that does not fit in memory, or does not arrive whole, never reaches `handle`: the host gets `HTTP-request-body-size` or its own error instead (`wasmtime serve` answers 500).':
        '메모리에 들어가지 않거나 전부 도착하지 않는 본문은 `handle`에 닿지 않습니다. 대신 호스트가 `HTTP-request-body-size` 또는 자체 오류를 받습니다(`wasmtime serve`는 500으로 응답).',
    "A host can reuse one instance for many requests, as `wasmtime serve` and Spin do (`wash dev` starts one per request), so static state outlives a request. Calls of `handle` never overlap, but one can run while an earlier response body is still being written. While a request's body is still arriving, its instance starts no other request, so a slow upload delays the others that instance was given.":
        '`wasmtime serve`와 Spin처럼 호스트는 인스턴스 하나를 여러 요청에 재사용할 수 있으므로(`wash dev`는 요청마다 하나를 시작합니다), 정적 상태는 요청보다 오래 남습니다. `handle` 호출은 겹치지 않지만, 이전 응답 본문을 아직 쓰는 동안 다음 호출이 실행될 수는 있습니다. 요청 본문이 아직 도착하는 중에는 그 인스턴스가 다른 요청을 시작하지 않으므로, 느린 업로드는 그 인스턴스에 할당된 다른 요청을 지연시킵니다.',
    'Each request runs on a 1 MiB stack of its own, with no guard page below it; `-Wl,-z,stack-size=<bytes>` in `linkFlags` changes it.':
        '각 요청은 아래에 가드 페이지가 없는 자체 1 MiB 스택에서 실행되며, `linkFlags`의 `-Wl,-z,stack-size=<bytes>`로 바꿀 수 있습니다.',
    'Not there yet: outgoing requests (`wasi:http/client`), streamed request and response bodies, trailers, threads, Rust, and the data files and environment of dependencies such as PROJ, GDAL and OpenSSL, which no host passes to a component. The component also imports the `wasi:cli` environment, exit and terminal interfaces, so a host that offers only the `wasi:http/service` imports rejects it. Tested with `wasmtime serve` 47 and Spin 4.2, and with `wash dev` 2.10 by hand.':
        '아직 지원하지 않는 것: 나가는 요청(`wasi:http/client`), 스트리밍 요청 및 응답 본문, 트레일러, 스레드, Rust, 그리고 PROJ, GDAL, OpenSSL 같은 의존성의 데이터 파일과 환경 변수(어떤 호스트도 컴포넌트에 넘기지 않습니다). 컴포넌트는 `wasi:cli`의 environment, exit, terminal 인터페이스도 가져오므로, `wasi:http/service` import만 제공하는 호스트는 이를 거부합니다. `wasmtime serve` 47과 Spin 4.2로 테스트했으며, `wash dev` 2.10은 직접 테스트했습니다.',
    '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) is a complete Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) builds a component and tests it under `wasmtime serve` and Spin.':
        '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker)는 완성된 Worker이고, [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http)는 컴포넌트를 빌드해 `wasmtime serve`와 Spin에서 테스트합니다.',
};
