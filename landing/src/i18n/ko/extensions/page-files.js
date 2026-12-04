// The page-files extension's page, its README (extensions/page-files/README.md), in Korean, keyed by its English.
export default {
    'page-files': 'page-files',
    "The system's picker for a page's file input, on macOS and Android.": 'macOS와 Android에서 페이지의 파일 입력이 여는 시스템 선택기.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    'What it does': '하는 일',
    "A page's file input opens the system's picker, with the types and the multiple choice the input asks for. The picker closes as its page goes before its user picks: as another page replaces it, its origin ends or its window closes.":
        '페이지의 파일 입력은 입력이 요청하는 유형과 다중 선택 설정으로 시스템 선택기를 엽니다. 사용자가 고르기 전에 페이지가 사라지면 선택기가 닫힙니다. 다른 페이지가 페이지를 대체하거나, 출처가 끝나거나, 창이 닫히는 경우입니다.',
    Platforms: '플랫폼',
    'macOS and Android; the other webviews show their own picker.': 'macOS와 Android. 다른 웹뷰는 자체 선택기를 표시합니다.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `page-files`. An extension with `replaces: 'page-files'` takes it; `app: { without: ['page-files'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`page-files` 역할을 맡습니다. `replaces: 'page-files'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `app: { without: ['page-files'] }` 설정으로 이 확장을 뺄 수 있습니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '대체 확장이 응답해야 하는 훅은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests)에 있습니다.',
};
