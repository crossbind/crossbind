// The guide's "Webpack and Rspack" page (src/guide/pages/webpack-rspack.js) in Korean, keyed by its English.
export default {
    'Webpack and Rspack': 'Webpack과 Rspack',
    "Add crossbind to a Webpack or Rspack project: crossbind() in the plugins, with the loader's rule and the dev server's headers and middleware.":
        'Webpack이나 Rspack 프로젝트에 crossbind를 추가합니다. 플러그인에 crossbind()를 넣으면 로더 규칙, 개발 서버의 헤더와 미들웨어가 추가됩니다.',
    "Webpack and Rspack take the same `crossbind()` in their plugins: each calls a plugin's `apply(compiler)` first, and crossbind's webpack integration answers either. It makes headers and `.rs` files modules, serves the compiled module from the dev server with the isolation headers, and writes it beside the build.":
        'Webpack과 Rspack은 플러그인에 같은 `crossbind()`를 받습니다. 둘 다 플러그인의 `apply(compiler)`를 먼저 호출하며, crossbind의 webpack 통합은 둘 모두에 응답합니다. 헤더 파일과 `.rs` 파일을 모듈로 만들고, 컴파일된 모듈을 개발 서버에서 격리 헤더와 함께 제공하며, 빌드 옆에 작성합니다.',
    'If both webpack and Rspack have configs, set `page` to the desired tool. Include the Rspack config when selecting `rspack`.':
        'webpack과 Rspack 모두 설정 파일이 있으면 `page`를 원하는 도구로 설정하세요. `rspack`을 선택할 때는 Rspack 설정을 포함하세요.',
    'Set up': '설정',
    'Add `crossbind()` to the plugins. In Rspack:': '플러그인에 `crossbind()`를 추가하세요. Rspack에서는 다음과 같습니다.',
    'In Webpack, the same:': 'Webpack에서도 같습니다.',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        '`crossbind.config.js`, `src/native`의 C++, 페이지가 가져오는 헤더 파일 등 프로젝트의 나머지는 모든 번들러에서 같습니다([브라우저](/guide/browser/#setup) 참고).',
    'What crossbind() adds': 'crossbind()가 추가하는 것',
    'As the compiler applies it, `crossbind()` adds:': '컴파일러가 적용할 때 `crossbind()`는 다음을 추가합니다.',
    'the rule whose loader makes headers and `.rs` files modules, and resolves `cargo:` crate imports, `conan:` header imports and bare Rust package imports;':
        '헤더 파일과 `.rs` 파일을 모듈로 만들고 `cargo:` 크레이트 import, `conan:` 헤더 파일 import, 이름만 쓴 Rust 패키지 import를 해석하는 로더의 규칙,',
    "the dev server's isolation headers and, in front of your own middleware, the one that links and serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt`, reloading the page after a change under `nativeDir`.":
        '개발 서버의 격리 헤더, 그리고 직접 작성한 미들웨어 앞에서 `/crossbind.js`, `/crossbind.wasm`, `/crossbind.data.txt`를 링크해 제공하고 `nativeDir` 아래가 바뀌면 페이지를 새로 고치는 미들웨어.',
    "The runtime loads from `output.publicPath` as webpack resolves it, `auto` included, so an app served from `/app/` finds it there. A production build writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` beside webpack's output.":
        '런타임은 webpack이 해석한 `output.publicPath`(`auto` 포함)에서 불러오므로, `/app/`에서 제공되는 앱은 그곳에서 런타임을 찾습니다. 프로덕션 빌드는 webpack 출력 옆에 `crossbind.js`, `crossbind.wasm`, 그리고 [데이터 파일](/guide/data-files/)이 있으면 `crossbind.data.txt`를 작성합니다.',
    'Your own devServer': '직접 작성한 devServer',
    'A `devServer` block of your own stays as it is: crossbind adds its headers to yours, and puts its middleware in front of those your `setupMiddlewares` gives.':
        '직접 작성한 `devServer` 블록은 그대로 유지됩니다. crossbind는 자신의 헤더를 내 헤더에 추가하고, 자신의 미들웨어를 `setupMiddlewares`가 주는 미들웨어 앞에 둡니다.',
    "A header of yours named `Cross-Origin-Opener-Policy` or `Cross-Origin-Embedder-Policy` takes the place of crossbind's, and a multithreaded build needs them to be `same-origin` and `require-corp`. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        '직접 정한 `Cross-Origin-Opener-Policy`나 `Cross-Origin-Embedder-Policy` 헤더는 crossbind의 헤더를 대신하며, 멀티스레드 빌드에서는 그 값이 `same-origin`과 `require-corp`여야 합니다. 프로덕션에서는 호스트가 헤더를 보냅니다([스레드와 워커](/guide/threads/#coop-coep)).',
    'Check it': '확인하기',
    'The dev server starts, and the page loads with no 404 for `/crossbind.js` or `/crossbind.wasm`.':
        '개발 서버가 시작되고, 페이지가 `/crossbind.js`나 `/crossbind.wasm`에 404 없이 불러와집니다.',
    'Saving a `.cpp` or `.h` file under `src/native` rebuilds and reloads the page.':
        '`src/native` 아래의 `.cpp`나 `.h` 파일을 저장하면 다시 빌드하고 페이지를 새로 고칩니다.',
    'The production build writes `dist/` with `crossbind.js` and `crossbind.wasm`, and `crossbind.data.txt` when data files are preloaded.':
        '프로덕션 빌드가 `crossbind.js`와 `crossbind.wasm`, 그리고 데이터 파일을 미리 불러오는 경우 `crossbind.data.txt`가 담긴 `dist/`를 작성합니다.',
    'A call into the C++ returns after `await initNative()`, and a multithreaded page has `crossOriginIsolated === true`.':
        '`await initNative()` 다음에 C++ 호출이 값을 반환하고, 멀티스레드 페이지에서 `crossOriginIsolated === true`입니다.',
    Pitfalls: '함정',
    '**A rule of your own for headers.** `crossbind()` adds the rule for `.h` files; another would hand them to Babel or SWC, which cannot parse C.':
        '**헤더 파일에 직접 추가한 규칙.** `crossbind()`가 `.h` 파일의 규칙을 추가합니다. 다른 규칙은 이 파일을 C를 파싱할 수 없는 Babel이나 SWC에 넘깁니다.',
    '**Other isolation headers.** Values other than `same-origin` and `require-corp` in `devServer.headers` stop a multithreaded build.':
        '**다른 격리 헤더.** `devServer.headers`에 `same-origin`과 `require-corp` 이외의 값이 있으면 멀티스레드 빌드가 멈춥니다.',
    '**Next.js.** Its config takes `crossbind(nextConfig)` around it, not a plugin: see [Next.js](/guide/nextjs/).':
        '**Next.js.** 설정에 플러그인이 아니라 설정을 감싸는 `crossbind(nextConfig)`를 씁니다([Next.js](/guide/nextjs/) 참고).',
    'A complete project: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).':
        '완성된 프로젝트: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).',
};
