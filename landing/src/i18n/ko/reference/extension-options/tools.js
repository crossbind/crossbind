// The reference's "Bundler plugins" page (src/reference/pages/extension-options/tools.js) in Korean, keyed by its English.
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
    '[Vite](/guide/vite/)': '[Vite](/guide/vite/)',
    'Browser, apps': '브라우저, 앱',
    '[Webpack](/guide/webpack-rspack/)': '[Webpack](/guide/webpack-rspack/)',
    '[Rspack](/guide/webpack-rspack/)': '[Rspack](/guide/webpack-rspack/)',
    '[Rsbuild](/guide/rsbuild/)': '[Rsbuild](/guide/rsbuild/)',
    '[Rollup and Rolldown](/guide/rollup/)': '[Rollup과 Rolldown](/guide/rollup/)',
    '[esbuild and Bun](/guide/esbuild-bun/)': '[esbuild와 Bun](/guide/esbuild-bun/)',
    'Browser, apps through `app({ build })`': '브라우저, `app({ build })`를 통한 앱',
    '[Metro](/guide/metro/)': '[Metro](/guide/metro/)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`': '설정 바깥: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build": '[React Native](/guide/react-native/)와 Expo의 웹 빌드',
    '[Next.js](/guide/nextjs/)': '[Next.js](/guide/nextjs/)',
    'around the config: `crossbind(nextConfig)`': '설정 바깥: `crossbind(nextConfig)`',
    'Browser under Turbopack or webpack, apps from its static export': '브라우저(Turbopack 또는 webpack), 정적 내보내기로 만든 앱',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in, and each tool's page in the guide sets it up. A page is built for the [browser](/guide/browser/), and for an [app](/guide/apps/) as `crossbind app` runs the tool ([The tool](/reference/cli/app/#tool)). A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        '도구가 `crossbind()`를 처음 쓰는 방식에 따라 어느 통합이 응답할지 결정됩니다. crossbind는 Vite, Rollup, Webpack, Rsbuild, esbuild, Metro, Next.js의 통합을 제공하며, [다른 도구](#own-plugin)는 확장을 통해 합류합니다. 각 통합은 도구가 실행되는 폴더에서 프로젝트의 `crossbind.config.js` 또는 `crossbind.config.mjs`를 읽으며, 가이드의 각 도구 페이지에서 설정 방법을 설명합니다. 페이지는 [브라우저](/guide/browser/)용으로 빌드되며, `crossbind app`이 도구를 실행할 때는 [앱](/guide/apps/)용으로도 빌드됩니다([도구](/reference/cli/app/#tool)). 번들러 없는 페이지는 대신 CLI로 빌드합니다. [번들러 없이](/guide/browser/#no-bundler)를 참고하세요.',
    'Another bundler': '다른 번들러',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](/reference/extension-api/languages/#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'crossbind가 모르는 도구는 `integration`을 제공하는 확장을 통해 합류합니다. 그 `claims`는 `crossbind()`의 어떤 첫 사용이 그 도구의 것인지 알려 주고, `plugin(api)`는 crossbind가 넘겨주는 api로 도구의 플러그인을 만듭니다. 플러그인 목록이 없는 도구는 대신 `wraps`와 `wrap`을 통해 설정 바깥에 `crossbind(config)`를 받습니다. 계약은 확장 레퍼런스의 [통합](/reference/extension-api/languages/#integrations)에 있고, 저장소의 `extensions/rollup`이 복사하기 가장 작은 예입니다. 만든 확장은 `crossbind.config.js`의 `extensions`에 나열하세요.',
    Browser: '브라우저',
};
