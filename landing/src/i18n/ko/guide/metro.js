// The guide's "Metro" page (src/guide/pages/metro.js) in Korean, keyed by its English.
export default {
    Metro: 'Metro',
    "crossbind() around Metro's config, for React Native and Expo apps and Expo's web build: your own config, other wrappers, workspaces and the web.":
        'React Native 앱, Expo 앱, Expo 웹 빌드를 위해 Metro 설정을 감싸는 crossbind(). 기존 설정, 다른 래퍼, 워크스페이스, 웹까지 다룹니다.',
    "Metro bundles a React Native app's JavaScript, and an Expo app's web build. It has no plugin list, so `crossbind()` wraps its config: as Metro bundles, header, `.i` and `.rs` imports become modules, and the C++ bridge of each header is written.":
        'Metro는 React Native 앱의 JavaScript와 Expo 앱의 웹 빌드를 번들링합니다. Metro에는 플러그인 목록이 없으므로 `crossbind()`가 설정을 감쌉니다. Metro가 번들링하는 동안 헤더 파일, `.i`, `.rs` import가 모듈이 되고, 각 헤더 파일의 C++ 브리지가 작성됩니다.',
    'Set up': '설정',
    "An Expo app starts from `expo/metro-config` instead, never from `@react-native/metro-config`. The rest of the app's setup, its packages, `crossbind.config.mjs` and native builds, is in [React Native](/guide/react-native/#setup).":
        'Expo 앱은 `@react-native/metro-config`가 아니라 `expo/metro-config`에서 시작합니다. 패키지, `crossbind.config.mjs`, 네이티브 빌드 등 앱의 나머지 설정은 [React Native](/guide/react-native/#setup)에 있습니다.',
    'Your own config and other wrappers': '기존 설정과 다른 래퍼',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for but another wrapper cannot read as a config. So it wraps the rest: a config of your own merges inside it, and a wrapper that adds to the config, as one for styles does, goes inside it too, as `crossbind(withOther(getDefaultConfig(__dirname)))`.':
        '`crossbind(config)`는 Metro에 설정의 Promise를 줍니다. Metro와 Expo는 이를 기다리지만, 다른 래퍼는 이를 설정으로 읽을 수 없습니다. 그래서 이 래퍼가 나머지를 감쌉니다. 직접 작성한 설정은 그 안에서 병합되고, 스타일용 래퍼처럼 설정에 무언가를 더하는 래퍼도 `crossbind(withOther(getDefaultConfig(__dirname)))`처럼 그 안에 들어갑니다.',
    "In a workspace, Metro needs the repository's root in `watchFolders`, or it cannot resolve the workspace packages the app depends on:":
        '워크스페이스에서는 Metro의 `watchFolders`에 저장소 루트가 있어야 합니다. 그렇지 않으면 앱이 의존하는 워크스페이스 패키지를 해석할 수 없습니다.',
    "Set `server.enhanceMiddleware` on the config `crossbind()` wraps, which chains it: one set after `crossbind()` replaces the middleware that serves the wasm, and the web build's requests for it answer 404 though the app runs.":
        '`server.enhanceMiddleware`는 `crossbind()`가 감싸는 설정에 지정하세요. 그러면 미들웨어가 연결됩니다. `crossbind()` 다음에 지정하면 wasm을 제공하는 미들웨어를 대체해, 앱은 실행되지만 웹 빌드의 wasm 요청은 404로 응답합니다.',
    "Expo's web build": 'Expo 웹 빌드',
    "The web bundle loads the browser build a Vite or webpack build makes: wasm32, single-threaded unless `crossbind.config.js` or one of its dependencies sets `target.runtime: 'mt'`. Expo's own commands build it, in an app with `react-native-web`, which Expo's web needs; crossbind adds no step. A multithreaded build needs the isolation headers, which `expo start --web` sends itself, on every response, and the production host must send too. They reach the whole app, which is why the web build stays single-threaded unless asked: [Threads and workers](/guide/threads/#coop-coep).":
        "웹 번들은 Vite나 webpack 빌드가 만드는 것과 같은 브라우저 빌드를 불러옵니다. wasm32이며, `crossbind.config.js`나 그 의존성 중 하나가 `target.runtime: 'mt'`를 설정하지 않으면 싱글 스레드입니다. Expo 웹에 필요한 `react-native-web`이 있는 앱에서 Expo 자체 명령이 이를 빌드하며, crossbind는 단계를 추가하지 않습니다. 멀티스레드 빌드에는 격리 헤더가 필요합니다. `expo start --web`은 모든 응답에 이 헤더를 직접 보내며, 프로덕션 호스트도 보내야 합니다. 이 헤더는 앱 전체에 적용되므로, 요청하지 않는 한 웹 빌드는 싱글 스레드로 유지됩니다([스레드와 워커](/guide/threads/#coop-coep)).",
    'Before it hands Metro the config, `crossbind(config)` stages the Conan packages and builds the cargo dependencies the web build needs: Metro resolves a `conan:` import against the files it found as it started, so the staging cannot wait for the first page.':
        '`crossbind(config)`는 Metro에 설정을 넘기기 전에 웹 빌드에 필요한 Conan 패키지를 준비하고 cargo 의존성을 빌드합니다. Metro는 시작할 때 찾은 파일을 기준으로 `conan:` import를 해석하므로, 준비를 첫 페이지까지 미룰 수 없습니다.',
    '`npx expo start --web` builds the wasm, a debug build, when the page first asks for `crossbind.js`, and serves `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt`. The build runs inside the dev server, so a cold one holds up every client of that server until it ends. Metro does not watch the C++ sources: after an edit, reload the page, and its request for `crossbind.js` builds again what changed.':
        '`npx expo start --web`은 페이지가 처음 `crossbind.js`를 요청할 때 wasm을 디버그 빌드로 빌드하고, `crossbind.js`, `crossbind.wasm`, `crossbind.data.txt`를 제공합니다. 빌드는 개발 서버 안에서 실행되므로, 캐시가 없는 빌드는 끝날 때까지 그 서버의 모든 클라이언트를 붙잡아 둡니다. Metro는 C++ 소스를 감시하지 않습니다. 수정한 뒤 페이지를 새로 고치면 페이지의 `crossbind.js` 요청이 바뀐 부분을 다시 빌드합니다.',
    "`npx expo export -p web` writes the files Metro's serializer hands it; once every module has transformed, crossbind links the release wasm there and adds `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt`. With `web.output: 'server'` they land among the client's files, in `dist/client`.":
        "`npx expo export -p web`은 Metro의 serializer가 넘기는 파일을 작성합니다. 모든 모듈이 변환되면 crossbind가 그곳에 릴리스 wasm을 링크하고 `crossbind.js`, `crossbind.wasm`, `crossbind.data.txt`를 추가합니다. `web.output: 'server'`로 설정하면 이 파일은 클라이언트 파일과 함께 `dist/client`에 들어갑니다.",
    '`experiments.baseUrl` holds: the bundle asks for the files under it.':
        '`experiments.baseUrl`도 그대로 적용됩니다. 번들은 그 아래에서 파일을 요청합니다.',
    Pitfalls: '함정',
    '**An export from a warm cache.** Give `expo export` the `--clear` flag: it runs again the `.h` transforms that write the bridges, which a warm Metro cache skips.':
        '**캐시가 남은 상태의 내보내기.** `expo export`에 `--clear` 플래그를 주세요. 그러면 브리지를 작성하는 `.h` 변환이 다시 실행됩니다. 캐시가 남은 Metro는 이 변환을 건너뜁니다.',
    '**A binding missing on the web.** A web binding that is `undefined` after `.crossbind` was deleted comes from a warm Metro cache, which skipped the transforms that write the bridges, so the wasm linked without them: start again with `expo start --web --clear`. The bridges are shared with the native builds, so a header whose declarations differ on Android needs the same restart after an Android build.':
        '**웹에서 빠진 바인딩.** `.crossbind`를 삭제한 뒤 웹 바인딩이 `undefined`라면, 캐시가 남은 Metro가 브리지를 작성하는 변환을 건너뛰어 wasm이 브리지 없이 링크된 것입니다. `expo start --web --clear`로 다시 시작하세요. 브리지는 네이티브 빌드와 공유되므로, Android에서 선언이 다른 헤더 파일은 Android 빌드 뒤에도 같은 방법으로 다시 시작해야 합니다.',
    "**A Conan package missing on the web.** `'conan:<pkg>/<header>' - <pkg> is declared in conan({ … }) but not installed` means the app lacks `react-native-web`: the config stages the web build's packages only in an app that has it. Install it, then start Metro again.":
        "**웹에서 빠진 Conan 패키지.** `'conan:<pkg>/<header>' - <pkg> is declared in conan({ … }) but not installed`는 앱에 `react-native-web`이 없다는 뜻입니다. 설정은 이 패키지가 있는 앱에서만 웹 빌드의 패키지를 준비합니다. 설치한 뒤 Metro를 다시 시작하세요.",
};
