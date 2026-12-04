// The page-drops extension's page, its README (extensions/page-drops/README.md), in Korean, keyed by its English.
export default {
    'page-drops': 'page-drops',
    'The paths of files dropped on a desktop page, which a web page never gets.':
        '데스크톱 페이지에 놓은 파일의 경로. 웹 페이지는 절대 받을 수 없는 정보입니다.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    'What it does': '하는 일',
    "When its user drops files on a desktop page, the page gets the event `drop`, `{ paths, x, y }`: their absolute paths, which a web page never gets, and where they were dropped. The page's own `drop` event still fires, with its `File`s.":
        '사용자가 데스크톱 페이지에 파일을 놓으면 페이지는 `drop` 이벤트 `{ paths, x, y }`를 받습니다. 웹 페이지는 절대 받을 수 없는 파일의 절대 경로와, 파일을 놓은 위치입니다. 페이지 자체의 `drop` 이벤트도 `File` 객체와 함께 그대로 발생합니다.',
    Platforms: '플랫폼',
    'macOS, Linux and Windows.': 'macOS, Linux, Windows.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `page-drops`. An extension with `replaces: 'page-drops'` takes it; `app: { without: ['page-drops'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`page-drops` 역할을 맡습니다. `replaces: 'page-drops'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `app: { without: ['page-drops'] }` 설정으로 이 확장을 뺄 수 있습니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '대체 확장이 응답해야 하는 훅은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests)에 있습니다.',
};
