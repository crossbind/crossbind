// The guide's "Rollup" page (src/guide/pages/rollup.js) in Korean, keyed by its English.
export default {
    Rollup: 'Rollup',
    'Build a library or a tool with Rollup or Rolldown and crossbind(): headers as modules, a watch of the native sources, and the glue beside the bundle.':
        'Rollup이나 Rolldown과 crossbind()로 라이브러리나 도구를 빌드합니다. 헤더 파일은 모듈이 되고, 네이티브 소스를 감시하며, 글루 코드는 번들 옆에 둡니다.',
    "For a library or a tool you bundle with Rollup or Rolldown directly. An app wants [Vite](/guide/vite/) instead, which runs Rollup's plugin hooks, crossbind's among them, with a dev server and the isolation headers.":
        'Rollup이나 Rolldown으로 직접 번들링하는 라이브러리나 도구를 위한 내용입니다. 앱이라면 대신 [Vite](/guide/vite/)를 쓰세요. Vite는 crossbind의 훅을 포함한 Rollup의 플러그인 훅을 개발 서버, 격리 헤더와 함께 실행합니다.',
    'Set up': '설정',
    'Rolldown takes the same `crossbind()` in `rolldown.config.js`. It resolves packages itself, so it needs no node-resolve plugin.':
        'Rolldown은 `rolldown.config.js`에서 같은 `crossbind()`를 받습니다. 패키지를 직접 해석하므로 node-resolve 플러그인이 필요 없습니다.',
    'What the plugin does': '플러그인이 하는 일',
    "Leaves `/crossbind.js`, the glue, out of the bundle, which loads it as it runs, and resolves `cargo:` imports and dependencies' headers to their files.":
        '글루 코드인 `/crossbind.js`를 번들에서 제외하며(번들은 실행될 때 이를 불러옵니다), `cargo:` import와 의존성의 헤더 파일을 해당 파일로 해석합니다.',
    'Turns each header and `.rs` file into the JavaScript of its bindings.':
        '각 헤더 파일과 `.rs` 파일을 그 바인딩의 JavaScript로 바꿉니다.',
    "Builds the dependencies, and adds the native sources, `nativeDir`, to Rollup's watch.":
        '의존성을 빌드하고, 네이티브 소스(`nativeDir`)를 Rollup의 감시 대상에 추가합니다.',
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        'wasm을 링크하고, `crossbind.js`, `crossbind.wasm`, `crossbind.data.txt`를 번들의 에셋으로 내보냅니다.',
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        '일반 Rollup에는 기준 경로가 없으므로 번들은 사이트 루트에서 이 파일들을 불러옵니다. 개발 서버도 없습니다. `rollup -c -w`는 네이티브 파일이 바뀌면 wasm을 다시 빌드하지만, 페이지를 새로 고치지는 않습니다.',
    "As an app's page": '앱의 페이지로 쓰기',
    "For an [app](/guide/apps/), `crossbind build` runs `rollup -c` or `rolldown -c`. Include a Rolldown config file to select Rolldown. If both configs exist, set `page: 'rolldown'` or `page: 'rollup'`. See [Page tool](/reference/cli/app/#tool) for the commands each tool runs.":
        "[앱](/guide/apps/)에서는 `crossbind build`가 `rollup -c` 또는 `rolldown -c`를 실행합니다. Rolldown을 선택하려면 Rolldown 설정 파일을 포함하세요. 두 설정이 모두 있으면 `page: 'rolldown'` 또는 `page: 'rollup'`을 설정하세요. 각 도구가 실행하는 명령은 [페이지 도구](/reference/cli/app/#tool)를 참고하세요.",
    '`crossbind app dev` serves the page and runs the build command again when a file changes. If the build fails, the app keeps showing the last working page.':
        '`crossbind app dev`는 페이지를 제공하고, 파일이 바뀌면 빌드 명령을 다시 실행합니다. 빌드가 실패하면 앱은 마지막으로 동작한 페이지를 계속 보여 줍니다.',
    "The app receives the entire `output.dir` folder or the folder containing `output.file`. Files left over from earlier builds go into the app too. Use a clean folder for the page and keep the app outside it with `outDir: 'release'`.":
        "앱은 `output.dir` 폴더 전체 또는 `output.file` 파일이 들어 있는 폴더를 받습니다. 이전 빌드에서 남은 파일도 앱에 들어갑니다. 페이지에는 깨끗한 폴더를 쓰고, `outDir: 'release'`로 앱을 그 밖에 두세요.",
    Threads: '스레드',
    "A library built with `threading: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "`threading: 'mt'`로 빌드한 라이브러리는 어디서 실행되든 격리 헤더가 필요한데, Rollup은 번들만 작성합니다. 라이브러리를 쓰는 앱이 헤더를 보냅니다([스레드와 워커](/guide/threads/#coop-coep)).",
    'Check it': '확인하기',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx rollup -c`가 오류 없이 실행되고, `dist/`에 번들, `crossbind.js`, `crossbind.wasm`이 있습니다.',
    'With `-w`, editing a `.cpp` file builds again.': '`-w`를 쓰면 `.cpp` 파일을 수정할 때 다시 빌드합니다.',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        '라이브러리를 쓰는 프로젝트가 `await initNative()` 다음에 함수를 호출할 수 있습니다.',
    Pitfalls: '함정',
    '**Native sources elsewhere.** The watch takes `nativeDir`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**다른 곳에 있는 네이티브 소스.** 감시는 `nativeDir`를 따르며, 설정하지 않으면 `src/native`입니다. 다른 곳으로 옮긴 소스는 이 값을 설정해야 하며, 그렇지 않으면 수정해도 아무것도 빌드되지 않습니다.',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**Node용 IIFE 또는 UMD 라이브러리.** 로더는 표준 모듈을 기대합니다. `esm`이나 `cjs`를 쓰세요.',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**라이브러리에 번들링된 글루 코드.** 플러그인은 `/crossbind.js`를 제외하므로, 라이브러리를 쓰는 프로젝트가 빌드된 파일을 불러옵니다. 번들링하지 마세요.',
};
