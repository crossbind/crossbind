// The page-location extension's page, its README (extensions/page-location/README.md), in Korean, keyed by its English.
export default {
    'page-location': 'page-location',
    'navigator.geolocation on macOS, which WKWebView leaves out.': 'WKWebView가 빼놓은 macOS의 navigator.geolocation.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    'What it does': '하는 일',
    'A macOS page gets `navigator.geolocation`, which WKWebView does not give it, when `app({ permissions })` lists the location. The system asks its user first.':
        '`app({ permissions })`에 위치가 나열되어 있으면, macOS 페이지는 WKWebView가 주지 않는 `navigator.geolocation`을 받습니다. 시스템이 먼저 사용자에게 묻습니다.',
    Options: '옵션',
    "`app({ permissions: { location } })` turns it on, with the reason the system shows, as `{ location: 'To show where you are' }`.":
        "`app({ permissions: { location } })`은 `{ location: 'To show where you are' }`처럼 시스템이 표시하는 이유와 함께 이 기능을 켭니다.",
    Platforms: '플랫폼',
    'macOS alone.': 'macOS 전용.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `page-location`. An extension with `replaces: 'page-location'` takes it; `without: ['page-location']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions: { location } })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`page-location` 역할을 맡습니다. `replaces: 'page-location'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `without: ['page-location']` 설정으로 이 확장을 뺄 수 있습니다. `app({ permissions: { location } })`가 설정된 상태에서 이 확장을 빼면 빌드가 멈춥니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '대체 확장이 응답해야 하는 훅은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests)에 있습니다.',
};
