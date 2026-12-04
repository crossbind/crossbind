// The guide's "Bundler plugins" page (src/guide/pages/bundler-plugins.js) in Korean, keyed by its English.
export default {
    'Bundler plugins': '번들러 플러그인',
    "One plugin for every tool, crossbind(): in the plugin lists of Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild and Bun, around Metro's and Next.js's configs, and how another tool joins.":
        '모든 도구를 위한 플러그인 하나, crossbind(): Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun의 플러그인 목록에, Metro와 Next.js의 설정 바깥에, 그리고 다른 도구가 합류하는 방법.',
    "One plugin serves every tool: `crossbind()`. It turns each header and `.rs` file you import into a JavaScript module. For the web it also compiles the wasm while you develop and emits it with your bundle; in a React Native app, the app's Xcode and Gradle builds compile the native code.":
        '플러그인 하나가 모든 도구를 지원합니다: `crossbind()`. 가져오는 각 헤더 파일과 `.rs` 파일을 JavaScript 모듈로 바꿉니다. 웹에서는 개발하는 동안 wasm을 컴파일하고 번들과 함께 내보내기도 합니다. React Native 앱에서는 앱의 Xcode와 Gradle 빌드가 네이티브 코드를 컴파일합니다.',
    'What each tool takes': '도구별로 받는 것',
    Tool: '도구',
    'Where `crossbind()` goes': '`crossbind()`를 넣는 곳',
    'Builds for': '빌드 대상',
    '[Vite](#vite)': '[Vite](#vite)',
    '[Browser](/guide/browser/) and [Apps](/guide/apps/)': '[브라우저](/guide/browser/)와 [앱](/guide/apps/)',
    '[Webpack](#webpack)': '[Webpack](#webpack)',
    Browser: '브라우저',
    '[Rspack](#rspack)': '[Rspack](#rspack)',
    '[Rsbuild](#rsbuild)': '[Rsbuild](#rsbuild)',
    '[Rollup](#rollup) and Rolldown': '[Rollup](#rollup)과 Rolldown',
    '[esbuild](#esbuild) and Bun': '[esbuild](#esbuild)와 Bun',
    '[Metro](#metro)': '[Metro](#metro)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`': '설정 바깥: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build": '[React Native](/guide/react-native/)와 Expo의 웹 빌드',
    '[Next.js](#nextjs)': '[Next.js](#nextjs)',
    'around the config: `crossbind(nextConfig)`': '설정 바깥: `crossbind(nextConfig)`',
    'Browser, under Turbopack or webpack': '브라우저, Turbopack 또는 webpack에서',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in. A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        '도구가 `crossbind()`를 처음 쓰는 방식에 따라 어느 통합이 응답할지 결정됩니다. crossbind는 Vite, Rollup, Webpack, Rsbuild, esbuild, Metro, Next.js의 통합을 제공하며, [다른 도구](#own-plugin)는 확장을 통해 합류합니다. 각 통합은 도구가 실행되는 폴더에서 프로젝트의 `crossbind.config.js` 또는 `crossbind.config.mjs`를 읽습니다. 번들러 없는 페이지는 대신 CLI로 빌드합니다. [번들러 없이](/guide/browser/#no-bundler)를 참고하세요.',
    Vite: 'Vite',
    "It sits next to your framework's plugin; React, Vue and Svelte need nothing more.":
        '프레임워크 플러그인 옆에 둡니다. React, Vue, Svelte에는 그 밖에 필요한 것이 없습니다.',
    Webpack: 'Webpack',
    "As the compiler applies it, `crossbind()` adds the rule that makes headers and `.rs` files modules, and the dev server's COOP/COEP headers and the middleware that serves the compiled module. A `devServer` block of your own stays as it is: crossbind's headers join its `headers`, and its middleware goes in front of your `setupMiddlewares`.":
        '컴파일러가 `crossbind()`를 적용하면, 헤더 파일과 `.rs` 파일을 모듈로 만드는 규칙, 개발 서버의 COOP/COEP 헤더, 컴파일된 모듈을 제공하는 미들웨어가 추가됩니다. 직접 작성한 `devServer` 블록은 그대로 유지됩니다. crossbind의 헤더는 그 `headers`에 합쳐지고, 미들웨어는 `setupMiddlewares` 앞에 들어갑니다.',
    Rspack: 'Rspack',
    'Rspack takes the same plugin through its Webpack-compatible API.': 'Rspack은 Webpack 호환 API로 같은 플러그인을 받습니다.',
    Rsbuild: 'Rsbuild',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`: from there it builds the page on Rsbuild's Rspack, gives the dev and preview servers COOP/COEP, and the dev server the middleware that serves the compiled module.":
        '`tools.rspack`이 아니라 Rsbuild 자체의 `plugins`에 넣습니다. 그곳에서 Rsbuild의 Rspack으로 페이지를 빌드하고, 개발 서버와 preview 서버에 COOP/COEP 헤더를, 개발 서버에 컴파일된 모듈을 제공하는 미들웨어를 줍니다.',
    Rollup: 'Rollup',
    'For a plain Rollup or Rolldown build. Rollup has no dev server: `rollup -c -w` rebuilds the wasm when a native file changes, and nothing reloads a page.':
        '일반 Rollup 또는 Rolldown 빌드용입니다. Rollup에는 개발 서버가 없습니다. `rollup -c -w`는 네이티브 파일이 바뀌면 wasm을 다시 빌드하지만, 페이지를 새로 고치지는 않습니다.',
    'The bundle step writes `crossbind.js` and `crossbind.wasm` into the output directory. Plain Rollup has no base path, so the generated code loads them from the site root.':
        '번들 단계가 출력 디렉터리에 `crossbind.js`와 `crossbind.wasm`을 작성합니다. 일반 Rollup에는 기본 경로가 없으므로 생성된 코드는 사이트 루트에서 이 파일들을 불러옵니다.',
    'esbuild and Bun': 'esbuild와 Bun',
    'Bun, from 1.2.22, takes the same plugin in `Bun.build`:': 'Bun 1.2.22 이상은 `Bun.build`에서 같은 플러그인을 받습니다.',
    "Each build writes `crossbind.js` and `crossbind.wasm` beside its output, and the page loads them from `publicPath`, or from the site root. esbuild's own server sends no headers, so a multithreaded page needs a server that does.":
        '각 빌드는 출력 옆에 `crossbind.js`와 `crossbind.wasm`을 작성하고, 페이지는 `publicPath` 또는 사이트 루트에서 이 파일들을 불러옵니다. esbuild 자체 서버는 헤더를 보내지 않으므로, 멀티스레드 페이지에는 헤더를 보내는 서버가 필요합니다.',
    Metro: 'Metro',
    'Metro has no plugin list, so `crossbind()` wraps its config, as the outermost wrapper. It is set up with the rest of a React Native app: see [React Native](/guide/react-native/#metro), and [Expo](/guide/react-native/#expo) for the web build it makes as well.':
        'Metro에는 플러그인 목록이 없으므로 `crossbind()`가 가장 바깥 래퍼로 설정을 감쌉니다. React Native 앱의 나머지 부분과 함께 설정합니다. [React Native](/guide/react-native/#metro)를 참고하고, 함께 만들어지는 웹 빌드는 [Expo](/guide/react-native/#expo)를 참고하세요.',
    'Next.js': 'Next.js',
    'Next.js has no plugin list either, so `crossbind()` wraps its config, from Next 16, under Turbopack or webpack.':
        'Next.js에도 플러그인 목록이 없으므로, Next 16부터 Turbopack이나 webpack에서 `crossbind()`가 설정을 감쌉니다.',
    'The C++ runs in the browser, so call it from a client component, `initNative()` in an effect. `next build` puts the compiled module under `/_next/static/crossbind/`, `next dev` serves it as the page asks, and a multithreaded page gets COOP/COEP on every route. Under Turbopack, `next dev` finds a new `cargo:` import or package header after a restart.':
        'C++는 브라우저에서 실행되므로 클라이언트 컴포넌트에서 호출하고, `initNative()`는 Effect 안에서 호출하세요. `next build`는 컴파일된 모듈을 `/_next/static/crossbind/` 아래에 두고, `next dev`는 페이지가 요청할 때 제공하며, 멀티스레드 페이지는 모든 경로에서 COOP/COEP 헤더를 받습니다. Turbopack에서 `next dev`는 다시 시작한 후에 새 `cargo:` import나 패키지 헤더 파일을 찾습니다.',
    'Another bundler': '다른 번들러',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'crossbind가 모르는 도구는 `integration`을 제공하는 확장을 통해 합류합니다. 그 `claims`는 `crossbind()`의 어떤 첫 사용이 그 도구의 것인지 알려 주고, `plugin(api)`는 crossbind가 넘겨주는 api로 도구의 플러그인을 만듭니다. 플러그인 목록이 없는 도구는 대신 `wraps`와 `wrap`을 통해 설정 바깥에 `crossbind(config)`를 받습니다. 계약은 확장 레퍼런스의 [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations)에 있고, 저장소의 `extensions/rollup`이 복사하기 가장 작은 예입니다. 만든 확장은 `crossbind.config.js`의 `extensions`에 나열하세요.',
};
