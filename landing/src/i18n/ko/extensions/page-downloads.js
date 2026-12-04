// The page-downloads extension's page, its README (extensions/page-downloads/README.md), in Korean, keyed by its English.
export default {
    'page-downloads': 'page-downloads',
    "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux.":
        '페이지의 다운로드가 저장되는 곳. macOS, iOS, Android에서는 묻고, Linux에서는 다운로드 폴더에 저장합니다.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    'What it does': '하는 일',
    "A download the page starts, as a link with the `download` attribute, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder.":
        '`download` 속성이 있는 링크처럼 페이지가 시작한 다운로드는 저장할 곳을 묻습니다. macOS에서는 저장 패널로, iOS에서는 시스템의 내보내기 시트로, Android에서는 저장 선택기로 묻습니다. Linux에서는 사용자의 다운로드 폴더에 저장됩니다.',
    Platforms: '플랫폼',
    'macOS, iOS, Android and Linux; on Windows, WebView2 shows its own downloads.':
        'macOS, iOS, Android, Linux. Windows에서는 WebView2가 자체 다운로드를 표시합니다.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `page-downloads`. An extension with `replaces: 'page-downloads'` takes it; `app: { without: ['page-downloads'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`page-downloads` 역할을 맡습니다. `replaces: 'page-downloads'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `app: { without: ['page-downloads'] }` 설정으로 이 확장을 뺄 수 있습니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '대체 확장이 응답해야 하는 훅은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests)에 있습니다.',
};
