// The guide's "Windows" page (src/guide/pages/windows.js) in Japanese, keyed by its English.
export default {
    'App windows': 'アプリのウィンドウ',
    "Size an app's first window, open more windows of its pages, and draw a window without a frame, from crossbind.config.js and the page.":
        'crossbind.config.js とページから、アプリの最初のウィンドウのサイズを決め、ページのウィンドウをさらに開き、フレームのないウィンドウを描画します。',
    "An app opens with one window, which `app({ window })` sizes. A desktop page opens more, each with one of the app's own pages, through `windows` in `@crossbind/extension-app/page`, and a window without a frame draws its own title bar.":
        'アプリは 1 つのウィンドウで開き、そのサイズは `app({ window })` で決めます。デスクトップのページは `@crossbind/extension-app/page` の `windows` を通じて、それぞれアプリ自身のページを 1 つ持つウィンドウをさらに開くことができ、フレームのないウィンドウは独自のタイトルバーを描画します。',
    'The first window': '最初のウィンドウ',
    "`app({ name })` is the window's title, and `app({ window })` sizes it and colors what shows before the page paints:":
        '`app({ name })` がウィンドウのタイトルになり、`app({ window })` はウィンドウのサイズと、ページが描画される前に表示される部分の色を決めます：',
    "Every option is in [The window](/reference/app/window/#the-window): the limits, `titleBar: 'hidden'` for a toolbar of your own under a macOS title bar, and full screen, which a page asks for with `element.requestFullscreen()`, as in a browser.":
        "すべてのオプションは[ウィンドウ](/reference/app/window/#the-window)にあります：サイズの制限、macOS のタイトルバーの下に独自のツールバーを置くための `titleBar: 'hidden'`、そしてブラウザーと同じようにページが `element.requestFullscreen()` で求めるフルスクリーン。",
    'More windows': 'ウィンドウを増やす',
    "A desktop page opens a window of another of the app's pages with `windows.open`, and hears of it closing as the event `window-closed`:":
        'デスクトップのページは、`windows.open` でアプリの別のページのウィンドウを開き、それが閉じたことを `window-closed` イベントで知ります：',
    "Opening a `name` again brings its window to the front. `open()` resolves with the window's `id`, which `windows.set()`, `close()` and `focus()` take to change it, and with `ignored`, the options its platform went without. Each window's page reaches the app's one module; the pages talk to each other as pages of one origin do. Every option and function: [Windows](/reference/app/window/#windows).":
        '同じ `name` をもう一度開くと、そのウィンドウが前面に出ます。`open()` は、ウィンドウを変更するために `windows.set()`、`close()`、`focus()` が受け取るウィンドウの `id` と、プラットフォームが適用しなかったオプションである `ignored` で解決します。各ウィンドウのページはアプリの 1 つのモジュールにアクセスし、ページ同士は同じオリジンのページと同じように通信します。すべてのオプションと関数：[複数のウィンドウ](/reference/app/window/#windows)。',
    'A window without a frame': 'フレームのないウィンドウ',
    '`frame: false` opens a window without its title bar and buttons. Its page draws its own, and its user drags the window by an element of `data-crossbind-drag`, where a double click maximizes or restores it, as on a title bar:':
        '`frame: false` は、タイトルバーとボタンのないウィンドウを開きます。ページが独自のものを描画し、ユーザーは `data-crossbind-drag` を持つ要素でウィンドウをドラッグします。タイトルバーと同じように、そこでダブルクリックするとウィンドウが最大化または元に戻ります：',
    'A button, a link or a field in the bar takes its own presses, and an element of `data-crossbind-drag="false"` keeps its part from dragging.':
        'バーの中のボタン、リンク、入力欄は自身のクリックを受け取り、`data-crossbind-drag="false"` を持つ要素の部分ではドラッグできません。',
    'On iPad, iPhone and Android': 'iPad、iPhone、Android の場合',
    "iOS sizes, places and closes an app's windows itself. An iPad page opens more windows where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)); an iPhone shows one window of an app, and an Android app its activity's one, so `windows.open()` rejects there. What each function does on iOS: [Windows](/reference/app/window/#windows).":
        'iOS は、アプリのウィンドウのサイズ、配置、終了を自ら行います。iPad のページは、`app({ ios: { multipleWindows } })` で許可されていればウィンドウをさらに開けます（[iOS](/reference/app/ios-and-android/#ios)）。iPhone はアプリのウィンドウを 1 つだけ表示し、Android のアプリはアクティビティのウィンドウを 1 つだけ表示するので、そこでは `windows.open()` は拒否されます。iOS での各関数の動作：[複数のウィンドウ](/reference/app/window/#windows)。',
    Windows: 'Windows',
};
