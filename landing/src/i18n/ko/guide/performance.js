// The guide's "Performance and size" page (src/guide/pages/performance.js) in Korean, keyed by its English.
export default {
    'Performance and size': '성능과 크기',
    'What ships in a crossbind binary, the build defaults, the flags safe to change, and how to measure speed.':
        'crossbind 바이너리에 들어가는 것, 빌드 기본값, 바꿔도 안전한 플래그, 그리고 속도를 측정하는 방법.',
    'Every build links only what your imports reach and compiles with production flags. Most apps need none of the settings below, and native code is faster only where a measurement says so.':
        '모든 빌드는 import가 닿는 것만 링크하고 프로덕션 플래그로 컴파일합니다. 대부분의 앱에는 아래 설정이 하나도 필요 없으며, 네이티브 코드는 측정 결과가 그렇다고 말하는 곳에서만 더 빠릅니다.',
    'What ends up in the binary': '바이너리에 들어가는 것',
    'Libraries link statically, so only the parts your bindings reach ship. Release builds compile with `-O3`; dev servers serve debug builds, so measure size and speed on a production build.':
        '라이브러리는 정적으로 링크되므로 바인딩이 닿는 부분만 포함됩니다. 릴리스 빌드는 `-O3`로 컴파일하고 개발 서버는 디버그 빌드를 제공하므로, 크기와 속도는 프로덕션 빌드에서 측정하세요.',
    "The bindings decide what is reachable. From a dependency's header only what you import binds ([C++](/guide/cpp/#imports)), and library code that nothing you import reaches stays out:":
        '무엇에 닿을 수 있는지는 바인딩이 정합니다. 의존성의 헤더 파일에서는 가져오는 것만 바인딩되고([C++](/guide/cpp/#imports)), 가져오는 것 중 어느 것도 닿지 않는 라이브러리 코드는 빠집니다.',
    "`import * as`, `import()`, `require` and a bare `import 'x.h'` bind the whole header. On this site's library demos (2.0.0-beta.63), binding only the imported functions shrank the wasm by 47% for GEOS, 40% for OpenSSL, 11% for zlib and 4% for GDAL.":
        "`import * as`, `import()`, `require`, 단순한 `import 'x.h'`는 헤더 파일 전체를 바인딩합니다. 이 사이트의 라이브러리 데모(2.0.0-beta.63)에서 가져온 함수만 바인딩하자 wasm 크기가 GEOS는 47%, OpenSSL은 40%, zlib은 11%, GDAL은 4% 줄었습니다.",
    'Android ships libraries whole': 'Android는 라이브러리를 통째로 포함합니다',
    'crossbind builds Android libraries as shared libraries (`.so`), which keep everything they export: on Android, importing fewer functions trims the bindings, not the libraries.':
        'crossbind는 Android 라이브러리를 내보내는 모든 것을 유지하는 공유 라이브러리(`.so`)로 빌드합니다. Android에서는 가져오는 함수를 줄이면 라이브러리가 아니라 바인딩이 줄어듭니다.',
    'Two more things add to what ships: the [data files](/guide/data-files/) you declare, and `export.wholeArchive: true`, which links every archive whole (for libraries whose members register themselves from static initializers).':
        '포함되는 것에 더해지는 것이 두 가지 더 있습니다. 선언한 [데이터 파일](/guide/data-files/)과, 모든 아카이브를 통째로 링크하는 `export.wholeArchive: true`(멤버가 정적 초기화자에서 스스로 등록하는 라이브러리용)입니다.',
    'An [app](/guide/apps/) ships no browser engine. The sample app is 6.7 MB on an arm64 Mac, 1.8 MB zipped, 6 MB of it Hermes, the JavaScript engine the bindings run in; it shows its first native result 0.34 s after launch on an M-series Mac. Its Windows executable is 4.6 MB on x64, its iOS app 4.7 MB, and its Android release APK 14.8 MB with both ABIs, of which Google Play delivers one. Leaving out every default extension a plain app has saved 0.22 MB of 12.82 MB on macOS and 0.23 MB of 5.20 MB on Linux.':
        '[앱](/guide/apps/)에는 브라우저 엔진이 들어가지 않습니다. 샘플 앱은 arm64 Mac에서 6.7 MB, 압축하면 1.8 MB이며, 그중 6 MB는 바인딩이 실행되는 JavaScript 엔진인 Hermes입니다. M 시리즈 Mac에서 실행 후 0.34초 만에 첫 네이티브 결과를 표시합니다. Windows 실행 파일은 x64에서 4.6 MB, iOS 앱은 4.7 MB, Android 릴리스 APK는 두 ABI를 모두 포함해 14.8 MB이며, Google Play는 그중 하나만 전달합니다. 일반 앱에 있는 기본 확장을 모두 빼면 macOS에서 12.82 MB 중 0.22 MB, Linux에서 5.20 MB 중 0.23 MB가 줄었습니다.',
    'Speed: measure, do not assume': '속도: 짐작하지 말고 측정하세요',
    'Native code is not automatically faster than JavaScript. Every call converts its arguments and results, and for a small function that can cost more than the work. What a call costs depends on what crosses. Measured in Node.js on an M-series Mac:':
        '네이티브 코드가 자동으로 JavaScript보다 빠르지는 않습니다. 모든 호출은 인수와 결과를 변환하며, 작은 함수에서는 그 비용이 작업보다 클 수 있습니다. 호출 비용은 무엇이 경계를 넘는지에 따라 다릅니다. M 시리즈 Mac의 Node.js에서 측정한 결과입니다.',
    Call: '호출',
    wasm: 'wasm',
    'Node-API addon': 'Node-API 애드온',
    'returns a short `std::string`': '짧은 `std::string` 반환',
    'about 160 ns': '약 160 ns',
    'about 70 ns': '약 70 ns',
    'takes a short `std::string`': '짧은 `std::string` 받기',
    'about 155 ns': '약 155 ns',
    'about 85 ns': '약 85 ns',
    'takes a `const char*`': '`const char*` 받기',
    'about 0.33 µs': '약 0.33 µs',
    'about 1.2 µs': '약 1.2 µs',
    'calls back into JavaScript': 'JavaScript로 콜백',
    'about 0.5 µs': '약 0.5 µs',
    'about 2.1 µs': '약 2.1 µs',
    'Compute-bound runs went either way. Before moving work to native code:':
        '계산 위주의 실행은 결과가 양쪽으로 갈렸습니다. 작업을 네이티브 코드로 옮기기 전에 다음을 확인하세요.',
    '**Benchmark the real workload** against the JavaScript you would otherwise ship, with representative inputs, on a production build.':
        '**실제 작업량으로 벤치마크하세요.** 그렇지 않았다면 배포했을 JavaScript와, 대표적인 입력으로, 프로덕션 빌드에서 비교하세요.',
    '**Keep loops on the native side.** One call that runs a whole pipeline crosses the boundary once; a call per element crosses it every time.':
        '**루프는 네이티브 쪽에 두세요.** 파이프라인 전체를 실행하는 호출 하나는 경계를 한 번 넘고, 요소마다 하는 호출은 매번 넘습니다.',
    "**Count the worker hop.** In a browser `useWorker` is on by default, so every call is also a message to the module's worker and back ([Runtime API](/reference/js/init-native/#worker)).":
        '**워커 왕복을 계산에 넣으세요.** 브라우저에서는 `useWorker`가 기본으로 켜져 있으므로, 모든 호출은 모듈의 워커로 가는 메시지와 돌아오는 메시지이기도 합니다([Runtime API](/reference/js/init-native/#worker)).',
    "**Profile with the browser's tools:** the Performance tab for time spent in JavaScript and wasm, the Memory tab for the heap, and Lighthouse for the download, which counts toward the page's load metrics.":
        '**브라우저 도구로 프로파일링하세요.** JavaScript와 wasm에 쓴 시간은 Performance 탭, 힙은 Memory 탭, 페이지의 로드 지표에 포함되는 다운로드는 Lighthouse로 봅니다.',
    "To see where the time goes, the browser's Performance tab splits a run between JavaScript and wasm, and its Memory tab shows how the heap allocates. Lighthouse counts the wasm's download in the page's first paints.":
        '시간이 어디에 쓰이는지 보려면 브라우저의 Performance 탭에서 실행 시간을 JavaScript와 wasm으로 나눠 보고, Memory 탭에서 힙 할당을 확인하세요. Lighthouse는 페이지의 첫 페인트에 wasm 다운로드를 포함해 계산합니다.',
    'The defaults': '기본값',
    'Every wasm build gets these. If the app works, leave them.': '모든 wasm 빌드가 이 값을 받습니다. 앱이 동작한다면 그대로 두세요.',
    'An `-O` flag of your own comes later and replaces it.': '직접 지정한 `-O` 플래그는 나중에 와서 이 값을 대체합니다.',
    '`-O3` in release builds, none in debug': '릴리스 빌드에서 `-O3`, 디버그에서는 없음',
    'On in every wasm build.': '모든 wasm 빌드에서 켜짐.',
    'A C++ throw reaches JavaScript as an `Error`.': 'C++ throw가 `Error`로 JavaScript에 전달됩니다.',
    "Starts at Emscripten's initial size and grows on demand.": 'Emscripten의 초기 크기로 시작해 필요할 때 늘어납니다.',
    'A fixed size with no guard page.': '보호 페이지 없는 고정 크기.',
    '64 KB, or 1 MB when the link includes Rust': '64 KB, 링크에 Rust가 포함되면 1 MB',
    'At most two pthread workers; asking for more aborts.': 'pthread 워커는 최대 두 개이며, 더 요청하면 중단됩니다.',
    '`-pthread`, a pool of `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`':
        '`-pthread`, `Math.min(navigator.hardwareConcurrency || 1, 2)`개 워커의 풀, `PTHREAD_POOL_SIZE_STRICT=2`',
    'Raise it on `Cannot enlarge function table`.': '`Cannot enlarge function table`이 나오면 늘리세요.',
    '`m.FS`, OPFS and data files rely on them.': '`m.FS`, OPFS, 데이터 파일이 이에 의존합니다.',
    '`FORCE_FILESYSTEM=1` in every build, `WASMFS` in browser and Node.js builds':
        '모든 빌드에서 `FORCE_FILESYSTEM=1`, 브라우저와 Node.js 빌드에서 `WASMFS`',
    'The module runs under a strict Content Security Policy.': '모듈이 엄격한 Content Security Policy에서 실행됩니다.',
    'Strings crossing the boundary need it in Firefox and WebKit.': 'Firefox와 WebKit에서 경계를 넘는 문자열에 필요합니다.',
    'Safe overrides': '안전한 재정의',
    'Emscripten flags go in `binary.emccFlags` of a `targetSpecs` entry. Filter the entry by `platform`, `arch`, `runtime`, `buildType` or `runtimeEnv` so a flag reaches only the builds that need it.':
        'Emscripten 플래그는 `targetSpecs` 항목의 `binary.emccFlags`에 넣습니다. 플래그가 필요한 빌드에만 닿도록 항목을 `platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`로 거르세요.',
    'Flags worth changing, and when:': '바꿀 만한 플래그와 그 시점.',
    'Startup allocates a lot, such as a model or a large dataset, and you see pauses while the heap grows.':
        '모델이나 큰 데이터 세트처럼 시작할 때 많이 할당하고, 힙이 늘어나는 동안 멈춤이 보일 때.',
    'The C++ uses large local arrays or deep recursion. An overflow is silent in a release build: later, unrelated calls fail with `unreachable` or `memory access out of bounds`. Add `-sSTACK_OVERFLOW_CHECK=2` to find the function.':
        'C++가 큰 지역 배열이나 깊은 재귀를 쓸 때. 릴리스 빌드에서 오버플로는 조용히 일어나며, 나중에 관련 없는 호출이 `unreachable`이나 `memory access out of bounds`로 실패합니다. 함수를 찾으려면 `-sSTACK_OVERFLOW_CHECK=2`를 추가하세요.',
    'An `mt` build measurably scales past two threads. Strict mode 1 warns and grows the pool instead of aborting.':
        '`mt` 빌드가 측정상 두 스레드를 넘어 확장될 때. 엄격 모드 1은 중단하는 대신 경고하고 풀을 늘립니다.',
    'A run fails with `Cannot enlarge function table`.': '실행이 `Cannot enlarge function table`로 실패할 때.',
    "A wasm32 heap cannot pass 4 GB. For more, build `wasm64`: `crossbind build -a wasm64` (a plain build skips it), or `target: { arch: 'wasm64' }` with a bundler plugin. Every flag crossbind sets is in [Override points](/reference/config/overrides/#defaults-reference).":
        "wasm32 힙은 4 GB를 넘을 수 없습니다. 더 필요하면 `wasm64`로 빌드하세요. `crossbind build -a wasm64`(일반 빌드는 이를 건너뜁니다) 또는 번들러 플러그인에서 `target: { arch: 'wasm64' }`를 쓰면 됩니다. crossbind가 설정하는 모든 플래그는 [재정의 지점](/reference/config/overrides/#defaults-reference)에 있습니다.",
    'What to leave alone': '그대로 둘 것',
    '`-Os` or `-Oz` for a smaller file: an `-O` flag in `emccFlags` comes after the default `-O3` and replaces it, trading speed for size. Measure both on your own binary before keeping it: on the GDAL demo `-Oz` took 1.5% off the wasm and 0.1% off what brotli sends, since the libraries come compiled and the flag reaches only the link.':
        '파일을 더 작게 하려면 `-Os`나 `-Oz`를 쓰세요. `emccFlags`의 `-O` 플래그는 기본값 `-O3` 뒤에 와서 이를 대체하며, 속도를 크기와 맞바꿉니다. 유지하기 전에 내 바이너리에서 둘 다 측정하세요. GDAL 데모에서 `-Oz`는 wasm을 1.5%, brotli로 전송되는 크기를 0.1% 줄였습니다. 라이브러리는 이미 컴파일되어 있고 플래그는 링크에만 적용되기 때문입니다.',
    'Turning off `ALLOW_MEMORY_GROWTH` for predictable allocation: the first allocation past the initial heap then fails with out of memory instead of growing.':
        '예측 가능한 할당을 위해 `ALLOW_MEMORY_GROWTH` 끄기: 그러면 초기 힙을 넘는 첫 할당이 늘어나는 대신 메모리 부족으로 실패합니다.',
    'A pool of 32 pthreads for parallelism: each pthread is a Web Worker with its own startup, runtime and stack (only the heap is shared), so raise the pool only as far as a measurement shows the work scales.':
        '병렬 처리를 위한 pthread 32개 풀: 각 pthread는 자체 시작, 런타임, 스택을 가진 Web Worker이므로(힙만 공유됩니다), 측정상 작업이 확장되는 만큼만 풀을 늘리세요.',
    'Flags that fight the defaults: the loader, `m.FS`, OPFS and data files depend on `MODULARIZE`, `WASMFS` and `FORCE_FILESYSTEM`; strict-CSP pages on `DYNAMIC_EXECUTION=0`; and C++ errors in JavaScript on `-fwasm-exceptions` (the standard library throws even when your own code does not).':
        '기본값과 충돌하는 플래그: 로더, `m.FS`, OPFS, 데이터 파일은 `MODULARIZE`, `WASMFS`, `FORCE_FILESYSTEM`에 의존하고, 엄격한 CSP 페이지는 `DYNAMIC_EXECUTION=0`에, JavaScript의 C++ 오류는 `-fwasm-exceptions`에 의존합니다(내 코드가 던지지 않아도 표준 라이브러리는 던집니다).',
    Apps: '앱',
};
