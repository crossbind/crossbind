// The guide's "Next.js" page (src/guide/pages/nextjs.js) in Korean, keyed by its English.
export default {
    'Next.js': 'Next.js',
    'Add crossbind to a Next.js app: crossbind(nextConfig) around its config, under Turbopack or webpack, with the C++ called from a client component.':
        'Next.js 앱에 crossbind를 추가합니다. Turbopack이나 webpack에서 crossbind(nextConfig)로 설정을 감싸고, 클라이언트 컴포넌트에서 C++를 호출합니다.',
    'Next.js has no plugin list, so `crossbind()` wraps its config, from Next 16, under Turbopack, its default, or webpack (`--webpack`). The C++ runs in the browser, so a client component calls it.':
        'Next.js에는 플러그인 목록이 없으므로, Next 16부터 기본값인 Turbopack이나 webpack(`--webpack`)에서 `crossbind()`가 설정을 감쌉니다. C++는 브라우저에서 실행되므로 클라이언트 컴포넌트가 호출합니다.',
    'Set up': '설정',
    'A CommonJS config takes it the same way, `module.exports = crossbind(nextConfig)`, and a config that is a function stays one: `crossbind((phase) => ({ ... }))`. The App Router and the Pages Router take it alike.':
        'CommonJS 설정도 `module.exports = crossbind(nextConfig)`로 같은 방식으로 받으며, 함수인 설정은 `crossbind((phase) => ({ ... }))`처럼 함수로 유지됩니다. App Router와 Pages Router 모두 같은 방식으로 받습니다.',
    'Call the C++ from a client component, `initNative()` in an effect:':
        '클라이언트 컴포넌트에서 C++를 호출하고, `initNative()`는 Effect 안에서 호출하세요.',
    'What the wrapper adds': '래퍼가 추가하는 것',
    '`next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, which `next start` serves.':
        '`next build`는 `crossbind.js`와 `crossbind.wasm`을 `/_next/static/crossbind/` 아래에 두며, `next start`가 이를 제공합니다.',
    '`next dev` serves the debug glue under `/_crossbind/`, linked again after a C++ change as the page asks for it: reload the page.':
        '`next dev`는 디버그 글루 코드를 `/_crossbind/` 아래에서 제공하며, C++를 바꾼 뒤 페이지가 요청하면 다시 링크합니다. 페이지를 새로 고치세요.',
    "A multithreaded page, with `target.runtime: 'mt'`, gets the isolation headers on every route, from `next dev` and `next start`. A static export (`output: 'export'`) has no server, so its host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        "`target.runtime: 'mt'`인 멀티스레드 페이지는 `next dev`와 `next start`에서 모든 라우트에 격리 헤더를 받습니다. 정적 내보내기(`output: 'export'`)에는 서버가 없으므로 호스트가 헤더를 보냅니다([스레드와 워커](/guide/threads/#coop-coep)).",
    "Beside your own keys, the wrapper adds Turbopack's `rules` and `resolveAlias`, the `webpack` hook, under `next dev` a `rewrites` entry for `/_crossbind/:file`, the isolation `headers` for an `mt` build, and `compiler.runAfterProductionCompile`, which runs after yours.":
        '래퍼는 직접 작성한 키 외에 Turbopack의 `rules`와 `resolveAlias`, `webpack` 훅, `next dev`에서 `/_crossbind/:file`에 대한 `rewrites` 항목, `mt` 빌드의 격리 `headers`, 그리고 직접 작성한 것 다음에 실행되는 `compiler.runAfterProductionCompile`을 추가합니다.',
    'C++ on the server, and apps': '서버의 C++와 앱',
    "The wrapper builds the browser's wasm. A route handler or a server component that needs C++ on the server uses a Node build: see [Node.js](/guide/node/). `crossbind app build` makes a desktop or mobile app of the site's static export, its C++ running natively in the app: see [Apps](/guide/apps/), and [The tool](/reference/cli/app/#tool) for how it runs Next.":
        '래퍼는 브라우저용 wasm을 빌드합니다. 서버에서 C++가 필요한 라우트 핸들러나 서버 컴포넌트는 Node 빌드를 씁니다([Node.js](/guide/node/) 참고). `crossbind app build`는 사이트의 정적 내보내기로 데스크톱 또는 모바일 앱을 만들며, C++는 앱 안에서 네이티브로 실행됩니다. [앱](/guide/apps/)을 참고하고, Next를 실행하는 방식은 [도구](/reference/cli/app/#tool)를 참고하세요.',
    'Check it': '확인하기',
    '`npx next dev`: the C++ call returns, and the glue answers 200 at `/_crossbind/crossbind.js`.':
        '`npx next dev`: C++ 호출이 값을 반환하고, 글루 코드가 `/_crossbind/crossbind.js`에서 200으로 응답합니다.',
    '`npx next build`: `.next/static/crossbind/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx next build`: `.next/static/crossbind/`에 `crossbind.js`와 `crossbind.wasm`이 있습니다.',
    '`npx next start`: the same page works.': '`npx next start`: 같은 페이지가 동작합니다.',
    'Both again with `--webpack`, if the project builds with webpack.':
        '프로젝트가 webpack으로 빌드한다면 `--webpack`으로 둘 다 다시 확인합니다.',
    Pitfalls: '함정',
    '**A server component calling C++.** Call it from a client component, `initNative()` in an effect.':
        '**C++를 호출하는 서버 컴포넌트.** 클라이언트 컴포넌트에서 호출하고, `initNative()`는 Effect 안에서 호출하세요.',
    "**A new import under Turbopack.** Turbopack takes `cargo:` imports and dependencies' headers as the config loads: after adding one, restart `next dev`.":
        '**Turbopack에서 새 import.** Turbopack은 설정을 불러올 때 `cargo:` import와 의존성의 헤더 파일을 받으므로, 새로 추가한 뒤에는 `next dev`를 다시 시작하세요.',
    '**Another host name.** Next refuses its `/_next/*` files to a dev server opened by a host name other than its own, as `127.0.0.1` for one on `localhost`: open the host it prints, or set `allowedDevOrigins`.':
        '**다른 호스트 이름.** `localhost`에서 실행 중인 개발 서버를 `127.0.0.1`로 여는 것처럼 자신의 호스트 이름이 아닌 이름으로 열면, Next는 `/_next/*` 파일을 거부합니다. Next가 출력하는 호스트로 열거나 `allowedDevOrigins`를 설정하세요.',
    '**Next 15 or older.** `crossbind(nextConfig)` needs Next 16: its build hook and its dev output folder.':
        '**Next 15 이하.** `crossbind(nextConfig)`에는 Next 16의 빌드 훅과 개발 출력 폴더가 필요합니다.',
};
