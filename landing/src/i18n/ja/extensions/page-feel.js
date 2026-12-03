// The page-feel extension's page, its README (extensions/page-feel/README.md), in Japanese, keyed by its English.
export default {
    'page-feel': 'page-feel',
    "A page that behaves as an app's own view, not as a web page.": 'Web ページではなく、アプリ自身のビューとして振る舞うページ。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    'What it does': '動作',
    'The page': 'ページ',
    Phones: 'スマートフォン',
    Desktop: 'デスクトップ',
    'Zoom, by a pinch, a double tap or focusing a small input': 'ピンチ、ダブルタップ、小さな入力欄へのフォーカスによるズーム',
    Off: 'オフ',
    'Off on Windows, where Ctrl and the wheel zoom the page': 'Windows ではオフ（Ctrl とホイールでページがズームされるため）',
    'The window moving past its edges': 'ウィンドウが端を越えて動くこと',
    'Only where the page scrolls': 'ページがスクロールする部分だけ',
    'Selecting text, and the I-beam over it': 'テキストの選択と、その上の I ビームカーソル',
    'Only in what its user edits': 'ユーザーが編集する部分の中だけ',
    'The menu of a long press or a right click': '長押しや右クリックのメニュー',
    'Only on what its user edits': 'ユーザーが編集する部分の上だけ',
    'Dragging an image or a link out': '画像やリンクを外へドラッグすること',
    'The grey flash of a tap': 'タップ時のグレーのハイライト',
    'A tapped element staying `:hover`': 'タップした要素が `:hover` のまま残ること',
    'Its `:hover` styles show as pressed, while the finger is down': '指が触れている間だけ、`:hover` のスタイルを押下状態として表示',
    "Windows' status bar, autofill, swipe navigation and browser keys": 'Windows のステータスバー、自動入力、スワイプナビゲーション、ブラウザーのキー',
    'Off in a build for its users': 'ユーザー向けのビルドではオフ',
    "A build for development keeps the right-click menu, for Inspect Element, and on Windows the browser's keys.":
        '開発用のビルドでは、「Inspect Element」のために右クリックメニューを残し、Windows ではブラウザーのキーも残します。',
    "Every style it adds loses to any rule of the app's, so the app can undo it where it wants:":
        '追加するスタイルはどれもアプリのルールに負けるので、アプリは必要な場所でそれを打ち消せます：',
    'An app that names `maximum-scale` or `user-scalable` in its own viewport keeps its zoom.':
        '自身の viewport で `maximum-scale` や `user-scalable` を指定したアプリは、そのズームの設定が保たれます。',
    Platforms: 'プラットフォーム',
    'macOS, iOS, Android, Linux and Windows.': 'macOS、iOS、Android、Linux、Windows。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `page-feel`. An extension with `replaces: 'page-feel'` takes it; `app: { without: ['page-feel'] }` in `crossbind.config.js` leaves it out, and the page behaves as in a browser.":
        "この拡張機能は `page-feel` の役割を担います。`replaces: 'page-feel'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['page-feel'] }` で除外すると、ページはブラウザーと同じように振る舞います。",
};
