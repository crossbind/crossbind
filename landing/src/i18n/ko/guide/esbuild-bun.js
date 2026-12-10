// The guide's "esbuild and Bun" page (src/guide/pages/esbuild-bun.js) in Korean, keyed by its English.
export default {
    'esbuild and Bun': 'esbuild와 Bun',
    "Add crossbind to a build script of esbuild's JS API or of Bun.build: crossbind() in the plugins, and the glue written beside the output.":
        'esbuild JS API나 Bun.build의 빌드 스크립트에 crossbind를 추가합니다. 플러그인에 crossbind()를 넣고, 글루 코드는 출력 옆에 작성됩니다.',
    "esbuild's JS API and `Bun.build` take `crossbind()` in their plugins. Header and `.rs` imports become modules, a `cargo:` import or a dependency's header resolves to its file, and each build writes `crossbind.js` and `crossbind.wasm` beside its output.":
        'esbuild의 JS API와 `Bun.build`는 플러그인에 `crossbind()`를 받습니다. 헤더 파일과 `.rs` import는 모듈이 되고, `cargo:` import나 의존성의 헤더 파일은 해당 파일로 해석되며, 각 빌드는 출력 옆에 `crossbind.js`와 `crossbind.wasm`을 작성합니다.',
    'Set up': '설정',
    'esbuild 0.17 or later takes it through its JS API (`esbuild.build`, `esbuild.context`), with `bundle: true`; its command line alone takes no plugins:':
        'esbuild 0.17 이상은 `bundle: true`와 함께 JS API(`esbuild.build`, `esbuild.context`)로 받습니다. 명령줄만으로는 플러그인을 받지 않습니다.',
    'Bun 1.2.22 or later, through `Bun.build`:': 'Bun 1.2.22 이상은 `Bun.build`로 받습니다.',
    "The page loads the glue from the build's `publicPath`, or from the site root: set `publicPath` when `outdir` is served from a subfolder. The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        '페이지는 빌드의 `publicPath` 또는 사이트 루트에서 글루 코드를 불러옵니다. `outdir` 폴더를 하위 폴더에서 제공한다면 `publicPath`를 설정하세요. 프로젝트의 나머지는 모든 번들러에서 같습니다([브라우저](/guide/browser/#setup) 참고).',
    "As an app's page": '앱의 페이지로 쓰기',
    "No config file shows crossbind which script builds the page, so `crossbind.config.js` names it, as `app({ build: ['node', 'build.mjs'] })` or `['bun', 'build.bun.mjs']` ([Apps](/guide/apps/)). The script runs with the app's platform in `CROSSBIND_APP_PLATFORM`, and `crossbind()` builds the app's host and puts the page into the app once the build has written it, beside the build's `outdir`. `crossbind app dev` runs the script anew at each edit and serves the page itself: [The tool](/reference/cli/app/#tool).":
        "어떤 스크립트가 페이지를 빌드하는지 crossbind에 알려 주는 설정 파일이 없으므로, `crossbind.config.js`에서 `app({ build: ['node', 'build.mjs'] })`나 `['bun', 'build.bun.mjs']`처럼 지정합니다([앱](/guide/apps/)). 스크립트는 `CROSSBIND_APP_PLATFORM`에 앱의 플랫폼을 담아 실행되며, `crossbind()`는 앱의 호스트를 빌드하고, 빌드가 페이지를 작성하면 빌드의 `outdir` 옆에서 페이지를 앱에 넣습니다. `crossbind app dev`는 수정할 때마다 스크립트를 새로 실행하고 페이지를 직접 제공합니다([도구](/reference/cli/app/#tool)).",
    Threads: '스레드',
    "esbuild's `serve` sends no headers of yours, so a multithreaded page needs another server in development, any static server that sends the two, as `serve` with a `serve.json`, and the host's headers in production: [Threads and workers](/guide/threads/#coop-coep).":
        'esbuild의 `serve`는 사용자가 정한 헤더를 보내지 않으므로, 멀티스레드 페이지는 개발 중에 두 헤더를 보내는 다른 정적 서버(`serve.json`을 둔 `serve` 등)가 필요하고, 프로덕션에서는 호스트의 헤더가 필요합니다([스레드와 워커](/guide/threads/#coop-coep)).',
    'Check it': '확인하기',
    'The build exits 0, and `dist/` holds the bundle, `crossbind.js` and `crossbind.wasm`.':
        '빌드가 0으로 종료되고, `dist/`에 번들, `crossbind.js`, `crossbind.wasm`이 있습니다.',
    "Served with the page's `index.html`, the C++ call returns.": '페이지의 `index.html`과 함께 제공하면 C++ 호출이 값을 반환합니다.',
    Pitfalls: '함정',
    '**No bundling.** With `bundle: false`, esbuild leaves the header import as it is, and the browser cannot load a header.':
        '**번들링 안 함.** `bundle: false`로 설정하면 esbuild는 헤더 파일 import를 그대로 두며, 브라우저는 헤더 파일을 불러올 수 없습니다.',
    '**Bun before 1.2.22.** The plugin links in `onEnd`, which Bun added in 1.2.22: an older Bun stops the build.':
        '**1.2.22 이전의 Bun.** 플러그인은 Bun이 1.2.22에서 추가한 `onEnd`에서 링크하므로, 이전 Bun에서는 빌드가 멈춥니다.',
    '**Watch mode.** `context.watch()` builds again and relinks after a C++ edit; reload the page for the new wasm.':
        '**감시 모드.** `context.watch()`는 C++를 수정하면 다시 빌드하고 다시 링크합니다. 새 wasm을 쓰려면 페이지를 새로 고치세요.',
};
