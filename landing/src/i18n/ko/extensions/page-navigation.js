// The page-navigation extension's page, its README (extensions/page-navigation/README.md), in Korean, keyed by its English.
export default {
    'page-navigation': 'page-navigation',
    "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser.":
        '앱의 페이지와 앱이 나열한 출처를 불러오고, 사용자가 따라가는 다른 링크는 브라우저에서 엽니다.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    'What it does': '하는 일',
    "The app's own pages load, and so do those of the origins `app.navigation.load` lists. A link to another origin that the user follows opens in the default browser; any other navigation loads nothing. It also holds `page-authentication` and answers nothing there, so the host cancels HTTP sign-ins and certificate errors; an extension that takes `page-authentication` can answer them.":
        '앱 자체의 페이지와 `app.navigation.load`가 나열한 출처의 페이지를 불러옵니다. 사용자가 따라가는 다른 출처의 링크는 기본 브라우저에서 열리며, 그 밖의 탐색은 아무것도 불러오지 않습니다. 이 확장은 `page-authentication` 역할도 맡지만 그곳에서는 아무것도 응답하지 않으므로, 호스트가 HTTP 로그인과 인증서 오류를 취소합니다. `page-authentication` 역할을 가져가는 확장은 이에 응답할 수 있습니다.',
    Options: '옵션',
    "`app.navigation.load` lists the origins that load in the app, as `['https://login.example.com']`.":
        "`app.navigation.load`는 `['https://login.example.com']`처럼 앱 안에서 불러올 출처를 나열합니다.",
    Platforms: '플랫폼',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows, Android.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the roles `page-authentication` and `page-navigation`. An extension with `replaces: 'page-authentication'` takes that role alone, and this one keeps the rest; `app: { without: ['page-navigation'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.navigation` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`page-authentication`, `page-navigation` 역할을 맡습니다. `replaces: 'page-authentication'` 선언이 있는 확장은 그 역할만 가져가고 나머지는 이 확장이 유지하며, `crossbind.config.js`의 `app: { without: ['page-navigation'] }` 설정으로 이 확장을 뺄 수 있습니다. `app.navigation`이 설정된 상태에서 이 확장을 빼면 빌드가 멈춥니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '대체 확장이 응답해야 하는 훅은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests)에 있습니다.',
};
