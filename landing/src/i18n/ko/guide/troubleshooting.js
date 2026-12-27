// The guide's "Troubleshooting" page (src/guide/pages/troubleshooting.js) in Korean, keyed by its English.
export default {
    Troubleshooting: '문제 해결',
    'The errors people actually hit, and the standard fix for each.': '실제로 자주 만나는 오류와 각각의 표준 해결 방법.',
    'Most failures have a standard fix that does not touch generated files. Read the error, find its layer (build, link, binding, runtime or hosting) and apply the smallest fix that layer offers.':
        '대부분의 실패에는 생성된 파일을 건드리지 않는 표준 해결 방법이 있습니다. 오류를 읽고, 어느 계층(빌드, 링크, 바인딩, 런타임, 호스팅)에서 났는지 찾은 다음, 그 계층이 제공하는 가장 작은 해결 방법을 적용하세요.',
    'Build errors': '빌드 오류',
    'ENOENT: no such file or directory … /dist/…': 'ENOENT: no such file or directory … /dist/…',
    'A dependency is not built yet. Build the whole graph (`npm install && npm run build`), or that dependency first: a filtered build of one package skips its dependencies.':
        '의존성이 아직 빌드되지 않았습니다. 그래프 전체를 빌드하거나(`npm install && npm run build`) 그 의존성을 먼저 빌드하세요. 패키지 하나만 골라 빌드하면 그 의존성은 건너뜁니다.',
    'undefined symbol: <name>': 'undefined symbol: <name>',
    '**A missing library.** No library in `extensions` provides the symbol, or its package for this platform is not installed: `crossbind add` it, with `-p` for a platform the project does not build by default.':
        '**라이브러리 누락.** `extensions`의 어떤 라이브러리도 그 심벌을 제공하지 않거나, 이 플랫폼용 패키지가 설치되어 있지 않습니다. `crossbind add`로 추가하고, 프로젝트가 기본으로 빌드하지 않는 플랫폼에는 `-p`를 붙이세요.',
    '**A symbol clash.** When two libraries export the same name, use an `edits` entry in the recipe to rename one set, or change the libraries selected for that platform.':
        '**심벌 충돌.** 두 라이브러리가 같은 이름을 내보내면 레시피의 `edits` 항목으로 한쪽 심벌의 이름을 바꾸거나, 그 플랫폼에서 선택하는 라이브러리를 바꾸세요.',
    'cannot find -l<libname>': 'cannot find -l<libname>',
    'The dependency built, but produced a different `.a` name than expected. Check `export.libName` in that package and confirm the file exists under its `dist/.../lib/`.':
        '의존성은 빌드되었지만 예상과 다른 `.a` 이름을 만들었습니다. 그 패키지의 `export.libName`을 확인하고, 파일이 `dist/.../lib/` 아래에 있는지 확인하세요.',
    'CPU intrinsics that will not compile': '컴파일되지 않는 CPU 인트린식',
    'Upstream code using `__asm__`, `CPL_CPUID` or `<immintrin.h>` has no wasm equivalent. Gate it behind `#ifdef __wasm__` through a `edits` entry:':
        '`__asm__`, `CPL_CPUID`, `<immintrin.h>`를 쓰는 업스트림 코드에는 wasm 대응물이 없습니다. `edits` 항목으로 `#ifdef __wasm__` 뒤에 가두세요.',
    'shared-memory is disallowed … not compiled with atomics':
        'shared-memory is disallowed … not compiled with atomics',
    "A multithreaded link pulled in a Rust archive built without atomics, almost always an old prebuilt of a Rust package. Rebuild that package's wasm output (after `rustup toolchain install nightly --component rust-src`), or update to a version whose `mt` prebuilt has them.":
        '멀티스레드 링크가 atomics 없이 빌드된 Rust 아카이브를 가져왔습니다. 거의 항상 Rust 패키지의 오래된 미리 빌드된 버전입니다. 그 패키지의 wasm 출력을 다시 빌드하거나(`rustup toolchain install nightly --component rust-src` 후에), `mt` 미리 빌드된 버전에 atomics가 있는 릴리스로 업데이트하세요.',
    'RuntimeError: index out of bounds during the build': '빌드 중 RuntimeError: index out of bounds',
    "Emscripten itself ran out of memory while linking. Raise it with `linkFlags: ['-sINITIAL_MEMORY=512MB']`.":
        "링크 중에 Emscripten 자체의 메모리가 부족해졌습니다. `linkFlags: ['-sINITIAL_MEMORY=512MB']`로 늘리세요.",
    'configure: error: cannot find … (an autotools library)': 'configure: error: cannot find … (autotools 라이브러리)',
    "A `configure` build of a package cannot find a dependency's header or library. List the dependency, and pass its folders from `getBuildParams`, as `--with-x=${depPaths.x.header}`. Check that the key is the dependency's short name: with a wrong one CMake and configure fall back to the system's headers without a word.":
        '패키지의 `configure` 빌드가 의존성의 헤더 파일이나 라이브러리를 찾지 못하는 경우입니다. 의존성을 나열하고, `--with-x=${depPaths.x.header}`처럼 `getBuildParams`에서 그 폴더를 넘기세요. 키가 의존성의 짧은 이름인지 확인하세요. 키가 틀리면 CMake와 configure는 아무 말 없이 시스템의 헤더 파일로 대체합니다.',
    'Code signing fails on a build utility (iOS)': '빌드 유틸리티에서 코드 서명 실패(iOS)',
    "An upstream project builds and signs a tool of its own, and there is no developer certificate. For iOS targets, return `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` and `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` from the recipe's `getBuildParams`, as libjpeg-turbo's does for its SIMD coverage tool.":
        '업스트림 프로젝트가 자체 도구를 빌드하고 서명하는데, 개발자 인증서가 없는 경우입니다. iOS 타깃에서는 libjpeg-turbo의 레시피가 SIMD 커버리지 도구에 하듯이, 레시피의 `getBuildParams`에서 `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO`와 `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO`를 반환하세요.',
    'Binding errors': '바인딩 오류',
    'Cannot call … due to unbound types': 'Cannot call … due to unbound types',
    'The function binds, but its signature names a type the bridge does not know, so the call throws. The [binding rules](/guide/cpp/#rules) have the details:':
        '함수는 바인딩되지만 시그니처에 브리지가 모르는 타입이 있어서 호출하면 예외가 발생합니다. 자세한 내용은 [바인딩 규칙](/guide/cpp/#rules)에 있습니다.',
    'A template instantiation such as `Buffer<int>`: put a plain class over it.':
        '`Buffer<int>` 같은 템플릿 인스턴스화: 그 위에 일반 클래스를 두세요.',
    '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` or `std::variant`: return a struct, or one of the [vectors and maps](/guide/cpp/#containers) that bind.':
        '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`: 구조체나 바인딩되는 [벡터와 맵](/guide/cpp/#containers) 중 하나를 반환하세요.',
    'A vector of a class by value: return `std::vector<std::shared_ptr<MyClass>>`.':
        '클래스를 값으로 담는 벡터: `std::vector<std::shared_ptr<MyClass>>`를 반환하세요.',
    '… is not a function': '… is not a function',
    'The name is missing from the object or from the module:': '객체나 모듈에 그 이름이 없습니다.',
    'A method of a second base class: a class binds with its first base only.':
        '두 번째 기반 클래스의 메서드: 클래스는 첫 번째 기반 클래스와만 함께 바인딩됩니다.',
    'A template, or a method inherited from one.': '템플릿, 또는 템플릿에서 상속한 메서드.',
    'A private member or an operator.': 'private 멤버나 연산자.',
    'A function or class declared only in the `.cpp` or in an anonymous namespace: the public surface has to be in the header.':
        '`.cpp`나 익명 네임스페이스에서만 선언된 함수나 클래스: 공개 인터페이스는 헤더 파일에 있어야 합니다.',
    'A function of a library header that the app does not import by name: see [what a library header binds](/guide/cpp/#imports).':
        '앱이 이름으로 가져오지 않은 라이브러리 헤더 파일의 함수: [라이브러리 헤더 파일이 바인딩하는 것](/guide/cpp/#imports)을 참고하세요.',
    'An overload answers with an argument error': '오버로드가 인수 오류로 응답할 때',
    'Overloads are told apart by their number of arguments, so of two with the same number only the first one declared binds, and a call meant for the other throws a `TypeError` such as `int takes a number, got "…"`. The build names each overload it left out: give it another name.':
        '오버로드는 인수 개수로 구분되므로, 인수 개수가 같은 두 오버로드 중에서는 먼저 선언된 것만 바인딩되고 다른 하나를 의도한 호출은 `int takes a number, got "…"` 같은 `TypeError`를 던집니다. 빌드는 제외한 오버로드마다 이름을 알려 줍니다. 그 오버로드에 다른 이름을 붙이세요.',
    "BindingError: Cannot register public name '<Name>' twice":
        "BindingError: Cannot register public name '<Name>' twice",
    'Two registrations share one name in JavaScript. Every language registers into one namespace, so a C++ `class Counter` in one header and a Rust `pub struct Counter` in a `.rs` import collide, and the page stops as it starts. Rename one side. The other registration is often not where you expect: search every imported header, `.rs` file and `cargo:` crate for the name in the message.':
        '두 등록이 JavaScript에서 같은 이름을 씁니다. 모든 언어가 하나의 네임스페이스에 등록하므로, 한 헤더 파일의 C++ `class Counter`와 `.rs` import의 Rust `pub struct Counter`가 충돌하고 페이지가 시작하면서 멈춥니다. 한쪽 이름을 바꾸세요. 다른 등록은 예상한 곳에 없는 경우가 많습니다. 가져온 모든 헤더 파일, `.rs` 파일, `cargo:` 크레이트에서 메시지의 이름을 검색하세요.',
    'SWIG fails to generate a binding': 'SWIG가 바인딩을 생성하지 못함',
    'A `%feature` error or `Unable to find …` means the generated interface does not fit the header: write the `.i` file yourself, as [Custom bindings](/guide/custom-bindings/) shows.':
        '`%feature` 오류나 `Unable to find …`는 생성된 인터페이스가 헤더 파일에 맞지 않는다는 뜻입니다. [사용자 지정 바인딩](/guide/custom-bindings/)처럼 `.i` 파일을 직접 작성하세요.',
    'Runtime errors': '런타임 오류',
    'A multithreaded build on a host that does not send the isolation headers. Add COOP/COEP; see [Threads and workers](/guide/threads/#coop-coep).':
        '격리 헤더를 보내지 않는 호스트의 멀티스레드 빌드입니다. COOP/COEP 헤더를 추가하세요. [스레드와 워커](/guide/threads/#coop-coep)를 참고하세요.',
    'Mounting `/opfs/...` on the page thread. Use `initNative({ useWorker: true })`.':
        '페이지 스레드에서 `/opfs/...`를 마운트했습니다. `initNative({ useWorker: true })`를 쓰세요.',
    'OPFS is off: the default in `st` builds, or `fs: { opfs: false }`. Turn it on with `fs: { opfs: true }`, or write under `/memfs/...`.':
        'OPFS가 꺼져 있습니다. `st` 빌드의 기본값이거나 `fs: { opfs: false }`입니다. `fs: { opfs: true }`로 켜거나 `/memfs/...` 아래에 쓰세요.',
    'The C++ needed the network, a file under `/opfs`, a timer or a promise where it cannot wait: in a property, in `m.FS`, or in C++ that other C++ calls through JavaScript. Move that work into a function or a method that you `await`; see [C++ that waits](/reference/bindings/cpp/#jspi).':
        '기다릴 수 없는 곳에서 C++가 네트워크, `/opfs` 아래의 파일, 타이머, 또는 Promise를 필요로 했습니다. 프로퍼티, `m.FS`, 그리고 다른 C++가 JavaScript를 통해 호출하는 C++가 그런 곳입니다. 그 작업을 `await`로 호출하는 함수나 메서드로 옮기세요. [기다리는 C++](/reference/bindings/cpp/#jspi)를 참고하세요.',
    'They were written under `/memfs/`, which lasts for the session. Write them under `/opfs/<app>/` to keep them, in a worker with OPFS on; see [Files](/guide/files/).':
        '파일이 세션 동안만 유지되는 `/memfs/` 아래에 작성된 경우입니다. 유지하려면 OPFS를 켠 워커에서 `/opfs/<app>/` 아래에 작성하세요. [파일](/guide/files/)을 참고하세요.',
    'The wasm heap hit its ceiling. Raise `-sINITIAL_MEMORY` or `-sMAXIMUM_MEMORY`, or stream the input instead of holding it all. Memory grows by default, so this usually means the design holds too much at once.':
        'wasm 힙이 한도에 도달했습니다. `-sINITIAL_MEMORY`나 `-sMAXIMUM_MEMORY`를 늘리거나, 입력 전체를 들고 있는 대신 스트리밍하세요. 메모리는 기본적으로 늘어나므로, 이 오류는 대개 설계가 한 번에 너무 많은 것을 들고 있다는 뜻입니다.',
    'A [binding rule](/guide/cpp/#rules) is broken, or the call came before `initNative()` resolved. Check the rules first, then the order.':
        '[바인딩 규칙](/guide/cpp/#rules)을 어겼거나, `initNative()`가 이행되기 전에 호출했습니다. 규칙을 먼저 확인한 다음 순서를 확인하세요.',
    "In worker mode, construction returned a promise. Write `const c = await new X(...)`, and set `dts: 'promise'`. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) needs the `await` everywhere.":
        "워커 모드에서 생성이 Promise를 반환했습니다. `const c = await new X(...)`로 쓰고 `dts: 'promise'`를 설정하세요. [`-sJSPI`](/reference/bindings/cpp/#jspi)로 링크한 모듈에서는 어디에서나 `await`가 필요합니다.",
    'Calls hang forever with useWorker: true': 'useWorker: true에서 호출이 끝나지 않을 때',
    'Either the worker never started (check the Network tab for the worker script), or the C++ in it is stuck in a loop (the Sources tab shows the worker).':
        '워커가 시작되지 않았거나(Network 탭에서 워커 스크립트를 확인하세요), 그 안의 C++가 루프에 갇혔습니다(Sources 탭에 워커가 표시됩니다).',
    'Cross-cutting symptoms': '여러 계층에 걸친 증상',
    '**The streaming compile fails.** `wasm streaming compile failed` means either the host serves `.wasm` as `application/octet-stream` instead of `application/wasm`, or `mt` and `st` builds got mixed: clean and rebuild after switching.':
        '**스트리밍 컴파일이 실패합니다.** `wasm streaming compile failed`는 호스트가 `.wasm`을 `application/wasm` 대신 `application/octet-stream`으로 제공하거나, `mt`와 `st` 빌드가 섞였다는 뜻입니다. 바꾼 후에는 정리하고 다시 빌드하세요.',
    '**The build succeeds but produces nothing.** Check that `platforms` and `output` select a compatible target and that the command line selects it too.':
        '**빌드는 성공하지만 아무것도 만들지 않습니다.** `platforms`와 `output`이 호환되는 타깃을 선택하는지, 명령줄도 그 타깃을 선택하는지 확인하세요.',
    '**Hot reload ignores a C++ change.** Restart the dev server, then check where `nativeDir` points: the plugins watch exactly those files.':
        '**핫 리로드가 C++ 변경을 무시합니다.** 개발 서버를 다시 시작한 다음 `nativeDir`가 가리키는 곳을 확인하세요. 플러그인은 정확히 그 파일들을 감시합니다.',
    'When nothing above matches': '위에 해당하는 것이 없을 때',
    'Check the [prerequisites](/guide/quick-start/#prerequisites): most odd build failures are a missing tool.':
        '[필요한 도구](/guide/quick-start/#prerequisites)를 확인하세요. 이상한 빌드 실패는 대부분 도구가 없어서 생깁니다.',
    'Rerun the `crossbind` command with `DEBUG=1`: a failure prints its full error, stack and cause chain, which usually names the failing step.':
        '`DEBUG=1`로 `crossbind` 명령을 다시 실행하세요. 실패하면 전체 오류, 스택, 원인 체인이 출력되며, 대개 실패한 단계가 나옵니다.',
    'Reduce to the smallest reproducer: a fresh project with only the failing dependency.':
        '가장 작은 재현 사례로 줄이세요. 실패하는 의존성만 있는 새 프로젝트입니다.',
    'Search the error text in the source - error messages are unique enough to find where they are thrown.':
        '소스에서 오류 텍스트를 검색하세요. 오류 메시지는 어디서 발생하는지 찾을 수 있을 만큼 고유합니다.',
    'File an issue when the error comes from the toolchain itself rather than from your configuration or the upstream library.':
        '오류가 설정이나 업스트림 라이브러리가 아니라 툴체인 자체에서 발생한다면 이슈를 생성하세요.',
};
