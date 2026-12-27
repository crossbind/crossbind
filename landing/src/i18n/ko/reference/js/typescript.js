// The reference's "TypeScript" page (src/reference/pages/js/typescript.js) in Korean, keyed by its English.
export default {
    TypeScript: 'TypeScript',
    'The .d.ts files crossbind writes for the headers and crates you import, and what they leave as any.':
        '가져오는 헤더 파일과 크레이트에 대해 crossbind가 작성하는 .d.ts 파일과, 그 파일이 any로 남기는 것.',
    'crossbind writes a `.d.ts` for each header and crate you import, so an editor knows every bound function and class.':
        'crossbind는 가져오는 각 헤더 파일과 크레이트에 대해 `.d.ts`를 작성하므로, 편집기가 바인딩된 모든 함수와 클래스를 압니다.',
    'Declarations of every native import, C++ headers, app-local `.rs` files, `cargo:` crates and `conan:` headers, go under `.crossbind/types/`, `.crossbind/rust-crates/types/` and `.crossbind/conan/types/`, never next to your sources. Install the shared config and extend it once (TypeScript 5.5 or later):':
        'C++ 헤더 파일, 앱 로컬 `.rs` 파일, `cargo:` 크레이트, `conan:` 헤더 파일 등 모든 네이티브 import의 선언은 소스 옆이 아니라 `.crossbind/types/`, `.crossbind/rust-crates/types/`, `.crossbind/conan/types/` 아래에 작성됩니다. 공유 설정을 설치하고 한 번 확장하세요(TypeScript 5.5 이상).',
    'It overlays `.crossbind/types/` on the project with `rootDirs`, so `./native/x.h` and `./native/x.rs` find their declarations, and includes those of `cargo:` and `conan:`. A tsconfig with an `include` of its own replaces that list: keep `.crossbind/rust-crates/types/**/*.d.ts` and `.crossbind/conan/types/**/*.d.ts` in yours. With another `paths.cache`, write both settings with that folder in place of `.crossbind`; when you extend another config too, give `extends` both, as an array.':
        '공유 설정은 `rootDirs`로 `.crossbind/types/`를 프로젝트에 겹쳐 `./native/x.h`와 `./native/x.rs`가 선언을 찾게 하며, `cargo:`와 `conan:`의 선언을 포함합니다. 자체 `include`가 있는 tsconfig는 그 목록을 대체하므로, 자신의 목록에 `.crossbind/rust-crates/types/**/*.d.ts`와 `.crossbind/conan/types/**/*.d.ts`를 유지하세요. `paths.cache`가 다르면 두 설정 모두 `.crossbind` 대신 그 폴더로 쓰세요. 다른 설정도 확장한다면 `extends`에 둘 다 배열로 주세요.',
    'What an import gets': 'import가 받는 것',
    "From a C++ header, classes get typed constructors, fields and methods, for what the bindings take: primitives, `std::string` and `shared_ptr<Class>`. A Rust import's types follow [Rust types](/reference/bindings/rust/). `initNative` returns `Promise<unknown>`.":
        'C++ 헤더 파일의 클래스는 바인딩이 받는 것(기본 타입, `std::string`, `shared_ptr<Class>`)에 대해 타입이 지정된 생성자, 필드, 메서드를 받습니다. Rust import의 타입은 [Rust 타입](/reference/bindings/rust/)을 따릅니다. `initNative`는 `Promise<unknown>`을 반환합니다.',
    'What the parser does not understand is left out with a log line, and its name typed `any`, as vector classes are: the list of names always comes from the bridge, so none is missing. Wrap one in a typed facade where it matters.':
        '파서가 이해하지 못하는 것은 로그 한 줄과 함께 빠지고, vector 클래스처럼 그 이름은 `any` 타입이 됩니다. 이름 목록은 항상 브리지에서 오므로 빠지는 이름은 없습니다. 중요한 곳에서는 타입이 있는 퍼사드로 감싸세요.',
    'Worker mode': '워커 모드',
    "The declarations describe the module as it is called on the page thread. In worker mode every call returns a promise: set `dts: 'promise'` in `crossbind.config.js` so every generated return type is a `Promise` too. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) gets such types by itself.":
        "선언은 페이지 스레드에서 호출될 때의 모듈을 설명합니다. 워커 모드에서는 모든 호출이 Promise를 반환하므로, 생성된 반환 타입도 모두 `Promise`가 되도록 `crossbind.config.js`에 `dts: 'promise'`를 설정하세요. [`-sJSPI`](/reference/bindings/cpp/#jspi)로 링크한 모듈은 저절로 그런 타입을 갖습니다.",
    'Constructors stay typed as synchronous, since TypeScript has no async constructor: write `await new X(...)` anyway, which does nothing on a sync runtime and is needed under a worker.':
        'TypeScript에는 비동기 생성자가 없으므로 생성자는 동기식 타입으로 남습니다. 그래도 `await new X(...)`로 쓰세요. 동기 런타임에서는 아무 영향이 없고, 워커에서는 필요합니다.',
    "A package's types": '패키지의 타입',
    "An app does not type the headers of the packages it uses: each package publishes its own. `cpp({ types: true })` in the package's `crossbind.config.js` writes one declaration over every public header, in `dist/types/index.d.ts`, and sets `types` and `typesVersions` in its `package.json`; a package meant for worker mode adds `dts: 'promise'`. Only the module's own helpers, as `FS`, still need typings by hand.":
        "앱은 사용하는 패키지의 헤더 파일에 타입을 지정하지 않습니다. 각 패키지가 자체 타입을 게시합니다. 패키지의 `crossbind.config.js`에 있는 `cpp({ types: true })`는 모든 공개 헤더 파일에 대한 선언 하나를 `dist/types/index.d.ts`에 작성하고, `package.json`에 `types`와 `typesVersions`를 설정합니다. 워커 모드용 패키지는 `dts: 'promise'`를 추가합니다. `FS` 같은 모듈 자체 도우미 함수만 여전히 직접 타입을 작성해야 합니다.",
};
