// The page-dialogs extension's page, its README (extensions/page-dialogs/README.md), in Korean, keyed by its English.
export default {
    'page-dialogs': 'page-dialogs',
    "A page's alert, confirm and prompt, as the system's dialogs.": '시스템 대화 상자로 표시되는 페이지의 alert, confirm, prompt.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    'What it does': '하는 일',
    "The page's `alert()`, `confirm()` and `prompt()` show as the system's own dialogs, under the app's name, or for a page of an origin an extension serves under that origin's label, and the page waits for their answer, as in a browser.":
        '페이지의 `alert()`, `confirm()`, `prompt()`는 앱의 이름으로, 확장이 제공하는 출처의 페이지라면 그 출처의 레이블로 시스템 자체의 대화 상자로 표시되며, 페이지는 브라우저에서처럼 그 응답을 기다립니다.',
    Platforms: '플랫폼',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows, Android.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `page-dialogs`. An extension with `replaces: 'page-dialogs'` takes it; `app: { without: ['page-dialogs'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`page-dialogs` 역할을 맡습니다. `replaces: 'page-dialogs'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `app: { without: ['page-dialogs'] }` 설정으로 이 확장을 뺄 수 있습니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '대체 확장이 응답해야 하는 훅은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests)에 있습니다.',
};
