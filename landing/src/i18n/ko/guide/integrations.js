// The Integrations page of the guide (src/guide/pages/integrations.js) in Korean, keyed by its English: its rows and what search reads.
export default {
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'crossbind와 함께 쓰는 번들러, 모바일 및 데스크톱 프레임워크, 실행 환경, 패키지 레지스트리. 각 항목에서 설정 방법을 볼 수 있습니다.',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        '프로젝트의 번들러부터 네이티브 코드를 가져오는 레지스트리까지, crossbind와 함께 쓰는 도구.',
    Bundlers: '번들러',
    '[{name}]({href}): {summary}': '[{name}]({href}): {summary}',
    Vite: 'Vite',
    'Saving a native file rebuilds the wasm and reloads the page': '네이티브 파일을 저장하면 wasm을 다시 빌드하고 페이지를 새로 고칩니다',
    Webpack: 'Webpack',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        '플러그인에 넣는 crossbind(). 로더 규칙과 개발 서버 헤더를 추가합니다',
    Rspack: 'Rspack',
    "The same crossbind(), through Rspack's Webpack-compatible API": 'Rspack의 Webpack 호환 API로 쓰는 같은 crossbind()',
    Rsbuild: 'Rsbuild',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        'Rsbuild 플러그인에 넣는 crossbind(). 개발 서버의 미들웨어와 헤더도 함께 설정합니다',
    Rollup: 'Rollup',
    'crossbind() in a plain Rollup or Rolldown build': '일반 Rollup 또는 Rolldown 빌드의 crossbind()',
    esbuild: 'esbuild',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        'esbuild 플러그인에 넣는 crossbind(). 글루 코드는 빌드 결과물 옆에 작성됩니다',
    Bun: 'Bun',
    "The same crossbind() in Bun.build's plugins": 'Bun.build 플러그인에 넣는 같은 crossbind()',
    'Next.js': 'Next.js',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        '설정을 감싸는 crossbind(nextConfig). Turbopack과 webpack 모두에서 동작합니다',
    Metro: 'Metro',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles':
        'Metro가 번들링하는 동안 헤더 파일, `.i`, `.rs` import를 모듈로 바꿉니다',
    'No bundler': '번들러 없이',
    'The CLI builds a loader and its wasm for a classic script tag': 'CLI가 일반 script 태그용 로더와 wasm을 빌드합니다',
    'Mobile and desktop': '모바일과 데스크톱',
    'React Native': 'React Native',
    'Your C++ runs as native code on iOS and Android, called over JSI': 'C++가 iOS와 Android에서 네이티브 코드로 실행되고 JSI로 호출됩니다',
    Expo: 'Expo',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        'Expo Go는 C++를 불러올 수 없으므로, 개발 빌드에서 같은 패키지와 config plugin을 사용합니다',
    Electron: 'Electron',
    'The main process loads your C++ as a Node-API addon': '메인 프로세스가 C++를 Node-API 애드온으로 불러옵니다',
    Runtimes: '실행 환경',
    'Node.js': 'Node.js',
    'WebAssembly, or a Node-API addon for native memory and system access':
        'WebAssembly, 또는 네이티브 메모리와 시스템 접근을 위한 Node-API 애드온',
    'Cloudflare Workers': 'Cloudflare Workers',
    'The Worker imports the loader and its wasm, and Wrangler bundles both':
        'Worker가 로더와 wasm을 가져오고, Wrangler가 둘을 함께 번들링합니다',
    wasmtime: 'wasmtime',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        'WASI 명령으로 빌드한 C와 C++를 실행하고, WASI HTTP 컴포넌트를 제공합니다',
    Spin: 'Spin',
    'Serves the same WASI HTTP component with `spin up`': '`spin up`으로 같은 WASI HTTP 컴포넌트를 제공합니다',
    wasmCloud: 'wasmCloud',
    'Serves the same WASI HTTP component with `wash dev`': '`wash dev`로 같은 WASI HTTP 컴포넌트를 제공합니다',
    'Package registries': '패키지 레지스트리',
    npm: 'npm',
    'Prebuilt libraries: {count} C and C++ libraries, built from pinned upstream sources':
        '미리 빌드된 라이브러리: 고정된 업스트림 소스에서 빌드한 C 및 C++ 라이브러리 {count}개',
    'crates.io': 'crates.io',
    'Crates declared in `cargo({ … })` and imported with `cargo:`': '`cargo({ … })`에 선언하고 `cargo:`로 가져오는 크레이트',
    ConanCenter: 'ConanCenter',
    'Packages declared in `conan({ … })`, built from source for each target': '`conan({ … })`에 선언하고 타깃마다 소스에서 빌드하는 패키지',
    'Coding agents': '코딩 에이전트',
    'crossbind skill': 'crossbind 스킬',
    'Teaches a coding agent to check the fit, pick the integration and verify the build':
        '코딩 에이전트가 적합성을 확인하고, 통합 방법을 고르고, 빌드를 검증하도록 가르칩니다',
    'A bundler with no plugin here can still drive the build: [Another bundler](/reference/extension-options/tools/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        '여기에 플러그인이 없는 번들러도 빌드를 구동할 수 있습니다. 플러그인이 호출하는 함수는 [다른 번들러](/reference/extension-options/tools/#own-plugin)에 나와 있습니다. 그 밖의 질문은 [Discussions](https://github.com/crossbind/crossbind/discussions)에 남겨 주세요.',
    Integrations: '통합',
};
