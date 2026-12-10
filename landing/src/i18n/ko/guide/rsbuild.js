// The guide's "Rsbuild" page (src/guide/pages/rsbuild.js) in Korean, keyed by its English.
export default {
    Rsbuild: 'Rsbuild',
    "Add crossbind to an Rsbuild project: crossbind() in Rsbuild's plugins, built on its Rspack, with the dev and preview servers' headers.":
        'Rsbuild 프로젝트에 crossbind를 추가합니다. Rsbuild의 플러그인에 crossbind()를 넣으면 Rsbuild의 Rspack으로 빌드되고, 개발 서버와 미리 보기 서버가 헤더를 보냅니다.',
    "`crossbind()` in Rsbuild's plugins builds the page on Rsbuild's Rspack, in each web environment, and gives Rsbuild's dev and preview servers what the page needs. It takes Rsbuild 2, with any of its framework plugins.":
        'Rsbuild의 플러그인에 넣은 `crossbind()`는 각 웹 환경에서 Rsbuild의 Rspack으로 페이지를 빌드하고, Rsbuild의 개발 서버와 미리 보기 서버에 페이지가 필요로 하는 것을 제공합니다. Rsbuild 2와 그 프레임워크 플러그인 모두에서 동작합니다.',
    'Set up': '설정',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`. Rspack without Rsbuild takes it as Webpack does: see [Webpack and Rspack](/guide/webpack-rspack/). The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        '`tools.rspack`이 아니라 Rsbuild 자체의 `plugins`에 넣습니다. Rsbuild 없는 Rspack은 Webpack과 같은 방식으로 받습니다([Webpack과 Rspack](/guide/webpack-rspack/) 참고). 프로젝트의 나머지는 모든 번들러에서 같습니다([브라우저](/guide/browser/#setup)).',
    'What crossbind() adds': 'crossbind()가 추가하는 것',
    'Header and `.rs` imports become modules in every web environment.': '헤더 파일과 `.rs` import는 모든 웹 환경에서 모듈이 됩니다.',
    '`rsbuild build` puts `crossbind.js` and `crossbind.wasm` beside the build.':
        '`rsbuild build`는 빌드 옆에 `crossbind.js`와 `crossbind.wasm`을 둡니다.',
    '`rsbuild dev` serves the glue, links it again and reloads the page after a C++ change, and sends the isolation headers; `rsbuild preview` sends them too. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).':
        '`rsbuild dev`는 글루 코드를 제공하고, C++가 바뀌면 다시 링크하고 페이지를 새로 고치며, 격리 헤더를 보냅니다. `rsbuild preview`도 헤더를 보냅니다. 프로덕션에서는 호스트가 헤더를 보냅니다([스레드와 워커](/guide/threads/#coop-coep)).',
    'Check it': '확인하기',
    "`npx rsbuild dev`: the page's C++ call returns, with no 404 for `/crossbind.js` or `/crossbind.wasm`.":
        '`npx rsbuild dev`: 페이지의 C++ 호출이 값을 반환하고, `/crossbind.js`나 `/crossbind.wasm`에 404가 없습니다.',
    '`npx rsbuild build`: `dist/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx rsbuild build`: `dist/`에 `crossbind.js`와 `crossbind.wasm`이 있습니다.',
    '`npx rsbuild preview`: the same page works from the build.': '`npx rsbuild preview`: 빌드에서 같은 페이지가 동작합니다.',
    Pitfalls: '함정',
    "**The plugin among Rspack's tools.** In `tools.rspack.plugins` it builds, as Webpack's integration, but Rsbuild's servers get neither the glue's middleware nor the headers: put it in `plugins`.":
        '**Rspack 도구 안의 플러그인.** `tools.rspack.plugins`에 넣으면 Webpack 통합으로 빌드되지만, Rsbuild의 서버는 글루 코드의 미들웨어도 헤더도 받지 못합니다. `plugins`에 넣으세요.',
    '**A server environment.** crossbind adds its part to web environments only: the C++ runs in the browser.':
        '**서버 환경.** crossbind는 웹 환경에만 자신의 부분을 추가합니다. C++는 브라우저에서 실행됩니다.',
};
