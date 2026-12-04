// The guide's "Runtime API" page (src/guide/pages/runtime-api.js) in Korean, keyed by its English.
export default {
    'Runtime API': 'Runtime API',
    'initNative(opts) in full: where it comes from, every option it takes, and the module it resolves to.':
        'initNative(opts)의 모든 것: 어디서 오는지, 받는 모든 옵션, 그리고 반환하는 모듈.',
    "`initNative()` starts the native runtime and resolves to the module. Every generated module exports it, and one call serves every native import of the app. Its options are runtime choices: `crossbind.config.js` does not reach it, apart from the build's `env`.":
        '`initNative()`는 네이티브 런타임을 시작하고 모듈로 이행됩니다. 생성된 모든 모듈이 이 함수를 내보내며, 한 번 호출하면 앱의 모든 네이티브 import에 쓰입니다. 옵션은 실행 시점의 선택입니다. 빌드의 `env`를 제외하면 `crossbind.config.js`는 이 옵션에 닿지 않습니다.',
    'The 30-second model': '30초 모델',
    'At build time, `crossbind build` (or your bundler plugin) compiles the native code as `crossbind.config.js` says. At run time, your app calls `initNative()` once; when it resolves, every binding is ready.':
        '빌드 시점에 `crossbind build`(또는 번들러 플러그인)가 `crossbind.config.js`의 지시대로 네이티브 코드를 컴파일합니다. 실행 시점에 앱이 `initNative()`를 한 번 호출하고, 이행되면 모든 바인딩이 준비됩니다.',
    'Named imports are `null` until the promise resolves. A module imported after the runtime started is bound as soon as it loads.':
        '이름 있는 import는 Promise가 이행될 때까지 `null`입니다. 런타임이 시작된 후에 가져온 모듈은 불러오는 즉시 바인딩됩니다.',
    'Where it comes from': '어디서 오는가',
    'With a bundler plugin, import it from any header, `.rs` file, `cargo:` crate or `conan:` header you already import: they all export the same function. The first call starts the runtime and binds every imported module. Later calls resolve to the same module and ignore their options.':
        '번들러 플러그인을 쓰면 이미 가져오는 헤더 파일, `.rs` 파일, `cargo:` 크레이트, `conan:` 헤더 파일 어디서든 가져오세요. 모두 같은 함수를 내보냅니다. 첫 호출이 런타임을 시작하고 가져온 모든 모듈을 바인딩합니다. 이후의 호출은 같은 모듈로 이행되며 옵션을 무시합니다.',
    'Without a bundler, import the built loader from the output folder (`paths.output`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        '번들러가 없으면 출력 폴더(`paths.output`, 여기서는 `dist`)에서 빌드된 로더를 가져와 기본 내보내기를 호출하세요. Node.js와 에지 빌드는 런타임마다 `initNative`와 바인딩된 모든 이름을 내보내는 ES 모듈도 작성합니다: `node/wasm.mjs`, `node/napi.mjs`, `edge/wasm.mjs`. 일반 페이지에서는 브라우저 로더를 불러오는 `<script>` 태그가 전역 `initNative`를 정의합니다.',
    Options: '옵션',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'wasm 런타임(브라우저, Node.js, 에지)은 같은 옵션을 서로 다른 기본값으로 받습니다. 런타임은 쓸모없는 옵션을 무시합니다.',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        '브라우저: 모듈을 Web Worker에서 실행하므로 모든 호출이 Promise를 반환합니다([워커 모드](#worker)). OPFS에 필요합니다.',
    '`true` where `Worker` exists, as in every browser': '모든 브라우저처럼 `Worker`가 있는 곳에서는 `true`',
    'Browser, worker mode: the script the worker starts from.': '브라우저, 워커 모드: 워커가 시작하는 스크립트.',
    'the loader script': '로더 스크립트',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/filesystem/).':
        '브라우저: 워커 안에서만 Origin Private File System을 `/opfs`에 마운트합니다. [파일](/guide/filesystem/)을 참고하세요.',
    '`true` in an `mt` browser build, `false` in an `st` one': '`mt` 브라우저 빌드에서는 `true`, `st` 빌드에서는 `false`',
    "Environment variables of the native process, merged over the build's. `_CROSSBIND_DATA_PATH_` in a value becomes the data folder.":
        '네이티브 프로세스의 환경 변수. 빌드의 환경 변수 위에 병합됩니다. 값 안의 `_CROSSBIND_DATA_PATH_`는 데이터 폴더가 됩니다.',
    "the build's `env`": '빌드의 `env`',
    'Receives each line the C++ writes to stdout.': 'C++가 stdout에 쓰는 각 줄을 받습니다.',
    '`console.debug` with a `wasm stdout:` prefix': '`wasm stdout:` 접두사가 붙은 `console.debug`',
    'Receives each line written to stderr.': 'stderr에 쓰는 각 줄을 받습니다.',
    '`console.error` with a `wasm stderr:` prefix': '`wasm stderr:` 접두사가 붙은 `console.error`',
    'Runs once the runtime is ready, before the promise resolves.': '런타임이 준비되면 Promise가 이행되기 전에 한 번 실행됩니다.',
    'Instantiates a module you already hold instead of fetching the `.wasm`. Edge runtimes need it; `dist/edge/wasm.mjs` passes it for you.':
        '`.wasm`을 가져오는 대신 이미 가지고 있는 모듈을 인스턴스화합니다. 에지 런타임에는 필요하며, `dist/edge/wasm.mjs`가 대신 넘겨줍니다.',
    'Where the loader finds its `.wasm`, data and worker files: a URL, a root path or a path relative to the page.':
        '로더가 `.wasm`, 데이터, 워커 파일을 찾는 곳: URL, 루트 경로, 또는 페이지 기준 상대 경로.',
    "the bundler's base; `/` on a plain page; the loader's folder in Node.js":
        '번들러의 기본 경로, 일반 페이지에서는 `/`, Node.js에서는 로더의 폴더',
    'File names under `path`. A bundler plugin sets them itself and ignores yours.':
        '`path` 아래의 파일 이름. 번들러 플러그인은 직접 설정하며 지정한 값을 무시합니다.',
    "the build's file names": '빌드의 파일 이름',
    'Function options do not cross into a worker': '함수 옵션은 워커로 넘어가지 않습니다',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        '`useWorker: true`에서는 `logHandler`, `errorHandler`, `onRuntimeInitialized`, `getWasmFunction`이 무시됩니다. 함수는 워커로 보낼 수 없으므로 워커는 기본 접두사로 로그를 남깁니다. 이 옵션이 필요하면 `useWorker: false`를 넘기세요.',
    'A Node-API addon (`-e node` on a desktop platform) takes three options:':
        'Node-API 애드온(데스크톱 플랫폼의 `-e node`)은 옵션 세 개를 받습니다.',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        '환경 변수. 여기서 넘긴 값은 프로세스 자체의 값을 대체하지만, 빌드에서 온 값은 대체하지 않습니다.',
    'Where the addon is.': '애드온이 있는 곳.',
    'next to the loader, or in its platform package': '로더 옆 또는 플랫폼 패키지 안',
    'The data folder. It cannot change once the addon has started.': '데이터 폴더. 애드온이 시작된 후에는 바꿀 수 없습니다.',
    '`data/` next to the loader': '로더 옆의 `data/`',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        'React Native에서 `initNative()`는 옵션을 받지 않으며, 빌드의 `env`가 적용됩니다.',
    'The module': '모듈',
    'The promise resolves to the module: the bound classes, functions, enums and constants (the same values the named imports get), plus these helpers:':
        'Promise는 모듈로 이행됩니다. 바인딩된 클래스, 함수, 열거형, 상수(이름 있는 import가 받는 것과 같은 값)와 다음 도우미 함수입니다.',
    'Returns a bound `std::vector` as an array. Every runtime.': '바인딩된 `std::vector`를 배열로 반환합니다. 모든 런타임.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        '배열을 바인딩된 벡터로 반환합니다. 클래스나 그 이름을 받습니다. 모든 런타임.',
    'The Emscripten virtual filesystem, in memory on the edge. Wasm builds only: browser, Node.js and edge.':
        'Emscripten 가상 파일 시스템. 에지에서는 메모리에 있습니다. wasm 빌드 전용: 브라우저, Node.js, 에지.',
    'A file as a `Uint8Array`; a recursive `[{ path, size }]` listing. Browser and Node.js wasm builds.':
        '파일을 `Uint8Array`로, 재귀 목록을 `[{ path, size }]`로 반환합니다. 브라우저와 Node.js wasm 빌드.',
    'OPFS and in-memory mounts, and files the user picked; see [Files](/guide/filesystem/). Browser only.':
        'OPFS와 메모리 마운트, 사용자가 고른 파일. [파일](/guide/filesystem/)을 참고하세요. 브라우저 전용.',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'C++가 `std::vector`를 받는 곳에서 워커 모드는 일반 배열을 호출할 때마다 변환합니다. 그 밖의 경우에는 함수와 생성자에서만 변환하므로, 메서드에는 `toVector(...)`를 넘기세요.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/bindings/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        '포인터를 바인딩하는 모듈은 포인터 도우미 함수(`cstring`, `allocBuffer`, `readBuffer` 등)도 내보냅니다. [C++](/guide/bindings/#pointers)를 참고하세요. 모든 헤더 모듈은 시작된 모듈 자체인 `AllSymbols`도 내보내며, 이를 가져오면 그 헤더 파일의 모든 함수가 바인딩됩니다.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/bindings/#exceptions).':
        '호출이 던진 C++ 예외는 `Error`로 JavaScript에 전달됩니다. [예외](/guide/bindings/#exceptions)를 참고하세요.',
    'Worker mode': '워커 모드',
    'In a browser the module runs in a Web Worker unless you pass `useWorker: false`. Every call, every `new` and every value you read, constants and fields included, then returns a promise:':
        '브라우저에서는 `useWorker: false`를 넘기지 않으면 모듈이 Web Worker에서 실행됩니다. 그러면 모든 호출, 모든 `new`, 그리고 상수와 필드를 포함해 읽는 모든 값이 Promise를 반환합니다.',
    'useWorker: false': 'useWorker: false',
    'useWorker: true': 'useWorker: true',
    'A call returns': '호출의 반환값',
    'the value': '값',
    'a promise of it': '값의 Promise',
    '`new X(...)` returns': '`new X(...)`의 반환값',
    'the instance': '인스턴스',
    'a promise: write `await new X(...)`': 'Promise. `await new X(...)`로 쓰세요',
    'A returned `std::vector`': '반환된 `std::vector`',
    'a vector object': '벡터 객체',
    'a plain array': '일반 배열',
    'A JavaScript function passed to C++': 'C++에 넘긴 JavaScript 함수',
    works: '동작함',
    'cannot cross into the worker': '워커로 넘어갈 수 없음',
    'Function options of `initNative`': '`initNative`의 함수 옵션',
    apply: '적용됨',
    ignored: '무시됨',
    'A path under `/opfs`': '`/opfs` 아래의 경로',
    throws: '예외 발생',
    'works while `fs.opfs` is on and the browser supports OPFS': '`fs.opfs`가 켜져 있고 브라우저가 OPFS를 지원하면 동작함',
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too.":
        "생성된 타입도 Promise를 반환하도록 `crossbind.config.js`에 `dts: 'promise'`를 설정하세요.",
    '`initNative.terminate()` stops the worker, and the calls it has not answered reject with an `AbortError`: that is how a page stops a call that is still running. The next `initNative()` starts a fresh one.':
        '`initNative.terminate()`는 워커를 멈추고, 아직 응답하지 않은 호출은 `AbortError`로 거부됩니다. 페이지가 아직 실행 중인 호출을 멈추는 방법입니다. 다음 `initNative()`는 새 워커를 시작합니다.',
    'Logging and environment': '로깅과 환경 변수',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        '기본적으로 stdout 줄은 `console.debug`로, stderr 줄은 `console.error`로 가며 `wasm stdout:`과 `wasm stderr:` 접두사가 붙습니다. 직접 만든 로거로 보내려면 모듈을 페이지 스레드에 두세요.',
    'Runtime `env` values are strings, merged over the `env` the build declares in `targetSpecs` ([Data files](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        '런타임 `env` 값은 문자열이며, 빌드가 `targetSpecs`에 선언한 `env` 위에 병합됩니다([데이터 파일](/guide/assets/#env)). 값 안의 `_CROSSBIND_DATA_PATH_`는 데이터 폴더가 됩니다. 브라우저와 에지에서는 `/crossbind`, Node.js에서는 로더 옆의 `data/`입니다.',
    'Object lifetime': '객체 수명',
    'A C++ object is freed when the garbage collector reclaims its handle, at a time you do not control. That holds in the browser, in Node.js and in React Native 0.88 and later. `.delete()` frees it at once: call it when an object holds a file, a socket or a lot of memory, and on objects made in a loop. On React Native before 0.88, `.delete()` is the only way.':
        'C++ 객체는 가비지 컬렉터가 핸들을 회수할 때 해제되며, 그 시점은 제어할 수 없습니다. 브라우저, Node.js, React Native 0.88 이상에서 그렇습니다. `.delete()`는 즉시 해제합니다. 객체가 파일, 소켓, 많은 메모리를 가지고 있을 때와 루프에서 만든 객체에 호출하세요. React Native 0.88 미만에서는 `.delete()`가 유일한 방법입니다.',
    "An object or memory a library returns through a raw pointer stays the library's: free it with the library's own function.":
        '라이브러리가 원시 포인터로 반환한 객체나 메모리는 라이브러리의 것으로 남습니다. 라이브러리 자체의 함수로 해제하세요.',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        '브라우저와 Node.js wasm 빌드에서 `initNative.terminate()`는 모듈을 버리므로(워커 모드에서는 워커도 멈춥니다), 다음 `initNative()`는 새 모듈을 시작합니다. Node-API 애드온은 언로드할 수 없으므로, 다음 호출은 네이티브 상태가 그대로인 같은 모듈로 이행됩니다.',
    TypeScript: 'TypeScript',
    'crossbind writes declarations for every native import under `.crossbind/types/`, `.crossbind/rust-crates/types/` and `.crossbind/conan/types/`. Install the shared config and extend it once (TypeScript 5.5 or later):':
        'crossbind는 모든 네이티브 import에 대한 선언을 `.crossbind/types/`, `.crossbind/rust-crates/types/`, `.crossbind/conan/types/` 아래에 작성합니다. 공유 설정을 설치하고 한 번 확장하세요(TypeScript 5.5 이상).',
    "From a C++ header, classes get typed constructors, fields and methods; other names are `any`, and `initNative` returns `Promise<unknown>`. In worker mode, set `dts: 'promise'` so every generated return type is a `Promise`. Constructors stay typed as synchronous, since TypeScript has no async constructor: write `await new X()` anyway.":
        "C++ 헤더 파일에서 클래스는 타입이 지정된 생성자, 필드, 메서드를 받고, 다른 이름은 `any`이며, `initNative`는 `Promise<unknown>`을 반환합니다. 워커 모드에서는 생성되는 모든 반환 타입이 `Promise`가 되도록 `dts: 'promise'`를 설정하세요. TypeScript에는 비동기 생성자가 없으므로 생성자는 동기로 타입이 지정된 채 남습니다. 그래도 `await new X()`로 쓰세요.",
    'Common pitfalls': '흔한 함정',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '`crossbind.config.js`의 `useWorker: true`는 아무 효과가 없습니다. 런타임 옵션은 `initNative()`에 넘깁니다.',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        '브라우저에서 `x.method is not a function`은 대개 Promise를 await하지 않은 `new X()`를 뜻합니다.',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/bindings/#imports).":
        '`m.GDALVersionInfo is not a function`(워커에서는 `crossbind: GDALVersionInfo is not bound in the native module`): 모듈을 통해서만 닿는 의존성 헤더 파일의 함수에도 이름 있는 import가 필요합니다. [라이브러리 헤더 파일이 바인딩하는 것](/guide/bindings/#imports)을 참고하세요.',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        '페이지 스레드에서 `/opfs/...`를 마운트하면 예외가 발생하며, `fs.opfs`가 꺼져 있는 동안 `/opfs` 경로도 마찬가지입니다.',
    "`runtime: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threading/).":
        "`runtime: 'mt'`는 개발 서버에서는 동작하지만, 호스트가 COOP/COEP 헤더를 보내지 않으면 프로덕션에서 실패합니다. [스레드와 워커](/guide/threading/)를 참고하세요.",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        '에지 런타임에는 Web Worker가 없습니다. `useWorker`도, OPFS도, `mt`도 없습니다.',
    'Full reference: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) and [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).':
        '전체 레퍼런스: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md), [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).',
};
