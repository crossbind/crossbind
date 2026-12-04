// The page-feel extension's page, its README (extensions/page-feel/README.md), in Korean, keyed by its English.
export default {
    'page-feel': 'page-feel',
    "A page that behaves as an app's own view, not as a web page.": '웹 페이지가 아니라 앱 자체의 화면처럼 동작하는 페이지.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    'What it does': '하는 일',
    'The page': '페이지',
    Phones: '휴대폰',
    Desktop: '데스크톱',
    'Zoom, by a pinch, a double tap or focusing a small input': '핀치, 두 번 탭, 작은 입력란 포커스로 인한 확대/축소',
    Off: '끔',
    'Off on Windows, where Ctrl and the wheel zoom the page': 'Windows에서 끔(Windows에서는 Ctrl과 휠로 페이지가 확대/축소됩니다)',
    'The window moving past its edges': '창이 가장자리를 넘어 움직이는 것',
    'Only where the page scrolls': '페이지가 스크롤되는 곳에서만',
    'Selecting text, and the I-beam over it': '텍스트 선택과 그 위의 I-빔 커서',
    'Only in what its user edits': '사용자가 편집하는 곳에서만',
    'The menu of a long press or a right click': '길게 누르기나 오른쪽 클릭의 메뉴',
    'Only on what its user edits': '사용자가 편집하는 것 위에서만',
    'Dragging an image or a link out': '이미지나 링크를 끌어서 내보내기',
    'The grey flash of a tap': '탭할 때의 회색 깜박임',
    'A tapped element staying `:hover`': '탭한 요소가 `:hover` 상태로 남는 것',
    'Its `:hover` styles show as pressed, while the finger is down': '손가락을 누르고 있는 동안 `:hover` 스타일이 눌린 상태로 표시됩니다',
    "Windows' status bar, autofill, swipe navigation and browser keys": 'Windows의 상태 표시줄, 자동 완성, 스와이프 탐색, 브라우저 키',
    'Off in a build for its users': '사용자용 빌드에서는 끔',
    "A build for development keeps the right-click menu, for Inspect Element, and on Windows the browser's keys.":
        '개발용 빌드는 요소 검사를 위해 오른쪽 클릭 메뉴를 유지하고, Windows에서는 브라우저 키도 유지합니다.',
    "Every style it adds loses to any rule of the app's, so the app can undo it where it wants:":
        '이 확장이 추가하는 모든 스타일은 앱의 어떤 규칙에도 밀리므로, 앱은 원하는 곳에서 이를 되돌릴 수 있습니다.',
    'An app that names `maximum-scale` or `user-scalable` in its own viewport keeps its zoom.':
        '자체 viewport에 `maximum-scale`이나 `user-scalable`을 지정한 앱은 확대/축소를 유지합니다.',
    Platforms: '플랫폼',
    'macOS, iOS, Android, Linux and Windows.': 'macOS, iOS, Android, Linux, Windows.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `page-feel`. An extension with `replaces: 'page-feel'` takes it; `app: { without: ['page-feel'] }` in `crossbind.config.js` leaves it out, and the page behaves as in a browser.":
        "`page-feel` 역할을 맡습니다. `replaces: 'page-feel'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `app: { without: ['page-feel'] }` 설정으로 이 확장을 뺄 수 있으며, 그러면 페이지가 브라우저에서처럼 동작합니다.",
};
