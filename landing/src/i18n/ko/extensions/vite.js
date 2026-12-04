// The vite extension's page, its README (extensions/vite/README.md), in Korean, keyed by its English.
export default {
    vite: 'vite',
    "`crossbind()` in Vite's plugin list: a web build's page, an app's page and a preview's.":
        'Vite의 플러그인 목록에 넣는 `crossbind()`. 웹 빌드의 페이지, 앱의 페이지, 미리 보기의 페이지에 씁니다.',
    npm: 'npm',
    Source: '소스',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind의 의존성이므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    "A page imports a header as a module, as `import { initNative, Native } from './native/native.h'` does. `vite` serves the glue the page's boot code asks for, linked again after the native code changes, and `vite build` puts `crossbind.js` and `crossbind.wasm` beside the page.":
        "페이지는 `import { initNative, Native } from './native/native.h'`처럼 헤더 파일을 모듈로 가져옵니다. `vite`는 페이지의 부트 코드가 요청하는 글루 코드를 제공하고 네이티브 코드가 바뀌면 다시 링크하며, `vite build`는 `crossbind.js`와 `crossbind.wasm`을 페이지 옆에 둡니다.",
    Builds: '빌드',
    'A web build: wasm for a browser, multithreaded where `crossbind.config.js` asks for it, which the dev server and `vite preview` serve with the headers that isolate the page.':
        '웹 빌드. 브라우저용 wasm이며, `crossbind.config.js`가 요청하면 멀티스레드이고, 개발 서버와 `vite preview`가 페이지를 격리하는 헤더와 함께 제공합니다.',
    "An app's build, as `crossbind app build` and `crossbind app dev` run Vite: the app's host, and the session that opens the app and opens it again after a native change.":
        '`crossbind app build`와 `crossbind app dev`가 Vite를 실행할 때의 앱 빌드. 앱의 호스트, 그리고 앱을 열고 네이티브 변경 후 다시 여는 세션입니다.',
    'A preview, which `crossbind app preview` runs.': '`crossbind app preview`가 실행하는 미리 보기.',
    Replace: '대체하기',
    'An extension named `vite` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js`가 나열하는, 자체 통합을 가진, 이름이 `vite`인 확장이 이 자리를 차지합니다.',
};
