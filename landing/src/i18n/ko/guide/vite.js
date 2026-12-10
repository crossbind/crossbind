// The guide's "Vite" page (src/guide/pages/vite.js) in Korean, keyed by its English.
export default {
    Vite: 'Vite',
    "Add crossbind to a Vite project: crossbind() beside your framework's plugin, a dev server that rebuilds the wasm, and a build that ships it.":
        'Vite 프로젝트에 crossbind를 추가합니다. 프레임워크 플러그인 옆에 crossbind()를 넣으면 개발 서버가 wasm을 다시 빌드하고, 빌드 결과물에 wasm이 포함됩니다.',
    "`crossbind()` in Vite's plugins turns each header and `.rs` file you import into a module. `vite` rebuilds the wasm when a native file changes and reloads the page, and `vite build` puts it beside your bundle. React, Vue, Svelte, Solid and Preact need nothing beyond their own plugin.":
        'Vite의 플러그인에 넣은 `crossbind()`는 가져오는 각 헤더 파일과 `.rs` 파일을 모듈로 바꿉니다. `vite`는 네이티브 파일이 바뀌면 wasm을 다시 빌드하고 페이지를 새로 고치며, `vite build`는 wasm을 번들 옆에 둡니다. React, Vue, Svelte, Solid, Preact는 자체 플러그인 외에 필요한 것이 없습니다.',
    'Set up': '설정',
    "Add `crossbind()` to the plugins, beside your framework's:": '프레임워크의 플러그인 옆에 `crossbind()`를 추가하세요.',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        '`crossbind.config.js`, `src/native`의 C++, 페이지가 가져오는 헤더 파일 등 프로젝트의 나머지는 모든 번들러에서 같습니다([브라우저](/guide/browser/#setup) 참고).',
    'Develop and build': '개발과 빌드',
    'The plugin:': '플러그인은 다음을 합니다.',
    'sends `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` from the dev server and from `vite preview`, so a multithreaded build runs with no server config of yours;':
        '개발 서버와 `vite preview`에서 `Cross-Origin-Opener-Policy`와 `Cross-Origin-Embedder-Policy`를 보내므로, 멀티스레드 빌드가 서버 설정 없이 실행됩니다.',
    'watches the native sources, `paths.native` (`src/native` unless set): saving a `.cpp`, `.h` or `.rs` file there rebuilds the wasm and reloads the page;':
        '네이티브 소스인 `paths.native`(설정하지 않으면 `src/native`)를 감시합니다. 그곳의 `.cpp`, `.h`, `.rs` 파일을 저장하면 wasm을 다시 빌드하고 페이지를 새로 고칩니다.',
    'serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt` from the newest build;':
        '가장 최근 빌드에서 `/crossbind.js`, `/crossbind.wasm`, `/crossbind.data.txt`를 제공합니다.',
    "loads them from Vite's `base`, so a build with `--base /app/` runs from `/app/`.":
        'Vite의 `base`에서 이 파일들을 불러오므로, `--base /app/`로 빌드하면 `/app/`에서 실행됩니다.',
    '`crossbind app dev` and `crossbind app build` run Vite as well, to make an app of the page: see [Apps](/guide/apps/).':
        '`crossbind app dev`와 `crossbind app build`도 페이지로 앱을 만들기 위해 Vite를 실행합니다([앱](/guide/apps/) 참고).',
    'Threads in production': '프로덕션의 스레드',
    "The plugin sends the isolation headers from the dev server and `vite preview` alone. A multithreaded build (`target.runtime: 'mt'`) runs in `vite preview` and fails on a host that does not send them, with nothing in the build's output to warn you: set them on the host, as [Threads and workers](/guide/threads/#coop-coep) shows for each. A single-threaded build needs none.":
        "플러그인은 개발 서버와 `vite preview`에서만 격리 헤더를 보냅니다. 멀티스레드 빌드(`target.runtime: 'mt'`)는 `vite preview`에서는 실행되지만, 헤더를 보내지 않는 호스트에서는 실패하며 빌드 출력에는 이를 알리는 경고가 없습니다. [스레드와 워커](/guide/threads/#coop-coep)에서 호스트별로 보여 주는 대로 호스트에 헤더를 설정하세요. 싱글 스레드 빌드에는 필요 없습니다.",
    'Check it': '확인하기',
    '`npx vite` starts, and the Network tab shows no 404 for `/crossbind.js`, `/crossbind.wasm` or `/crossbind.data.txt`.':
        '`npx vite`가 시작되고, Network 탭에 `/crossbind.js`, `/crossbind.wasm`, `/crossbind.data.txt`의 404가 없습니다.',
    'A call into the C++ returns, after `await initNative()`.': '`await initNative()` 다음에 C++ 호출이 값을 반환합니다.',
    '`npx vite build` writes `dist/` with the bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx vite build`가 번들, `crossbind.js`, `crossbind.wasm`이 담긴 `dist/`를 작성합니다.',
    '`npx vite preview` serves the build, and a multithreaded page has `crossOriginIsolated === true` in the console.':
        '`npx vite preview`가 빌드를 제공하고, 멀티스레드 페이지의 콘솔에서 `crossOriginIsolated === true`입니다.',
    Pitfalls: '함정',
    '**Isolation headers of your own.** The plugin already sends them in development and preview: another layer only confuses the next reader of the config.':
        '**직접 설정한 격리 헤더.** 플러그인이 개발과 미리 보기에서 이미 헤더를 보냅니다. 또 한 겹을 더하면 다음에 설정을 읽는 사람만 헷갈립니다.',
    "**crossbind's paths in the Vite config.** The plugin reads them from `crossbind.config.js`: change them there.":
        '**Vite 설정 안의 crossbind 경로.** 플러그인은 경로를 `crossbind.config.js`에서 읽습니다. 그곳에서 바꾸세요.',
    "**Another runtime than you meant.** Threads do not run unless `crossbind.config.js` sets `target.runtime: 'mt'`.":
        "**의도와 다른 런타임.** `crossbind.config.js`가 `target.runtime: 'mt'`를 설정하지 않으면 스레드는 실행되지 않습니다.",
    '**A build error while the page still loads.** The dev server shows the failure in its overlay, and the page runs the last build that worked: `npx vite build` once shows the error in full.':
        '**페이지는 불러와지는데 생긴 빌드 오류.** 개발 서버는 오버레이에 실패를 표시하고, 페이지는 마지막으로 성공한 빌드를 실행합니다. `npx vite build`를 한 번 실행하면 오류 전체를 볼 수 있습니다.',
    '**No rebuild after a C++ edit.** The dev server watches `paths.native`: if the sources moved out of `src/native`, point it at them.':
        '**C++를 수정해도 다시 빌드되지 않음.** 개발 서버는 `paths.native`를 감시합니다. 소스를 `src/native` 밖으로 옮겼다면 이 값이 소스를 가리키게 하세요.',
    'Complete projects: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) and [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).':
        '완성된 프로젝트: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).',
};
