// The next extension's page, its README (extensions/next/README.md), in Korean, keyed by its English.
export default {
    next: 'next',
    '`crossbind(nextConfig)` around a Next.js config, under Turbopack or webpack. Next.js 16 or later.':
        'Turbopack 또는 webpack에서 Next.js 설정을 감싸는 `crossbind(nextConfig)`. Next.js 16 이상.',
    npm: 'npm',
    Source: '소스',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind의 의존성이므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    "The C++ runs in the browser, so a component that calls it is a client component (`'use client'`) and calls `initNative()` in an effect.":
        "C++는 브라우저에서 실행되므로, 이를 호출하는 컴포넌트는 클라이언트 컴포넌트(`'use client'`)이며 effect 안에서 `initNative()`를 호출합니다.",
    "The wrapper adds Turbopack's rules and webpack's for headers and `.rs` files, and finds the file of each `cargo:` import and dependency's header. `next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, and `next dev` serves them from crossbind as the page asks, linked again after a change. A multithreaded page gets the headers that isolate it on every route. Turbopack takes the named imports as the config loads, so under it `next dev` finds a new one after a restart.":
        '래퍼는 헤더 파일과 `.rs` 파일을 위한 Turbopack 규칙과 webpack 규칙을 추가하고, 각 `cargo:` import와 의존성 헤더 파일의 파일을 찾습니다. `next build`는 `crossbind.js`와 `crossbind.wasm`을 `/_next/static/crossbind/` 아래에 두고, `next dev`는 페이지가 요청할 때 crossbind에서 이를 제공하며 변경 후에는 다시 링크합니다. 멀티스레드 페이지는 모든 경로에서 페이지를 격리하는 헤더를 받습니다. Turbopack은 설정을 불러올 때 이름이 지정된 import를 가져가므로, Turbopack에서 `next dev`는 다시 시작한 후에야 새 import를 찾습니다.',
    Replace: '대체하기',
    'An extension named `next` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js`가 나열하는, 자체 통합을 가진, 이름이 `next`인 확장이 이 자리를 차지합니다.',
};
