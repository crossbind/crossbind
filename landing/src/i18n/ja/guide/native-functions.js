// The guide's "Native functions and events" page (src/guide/pages/native-functions.js) in Japanese, keyed by its English.
export default {
    'Native functions and events': 'ネイティブ関数とイベント',
    "Call what an app's host does from its page through @crossbind/extension-app/page, add functions with extensions, and send progress and events from C++ back to the page.":
        '@crossbind/extension-app/page を通じてページからアプリのホストの機能を呼び出し、拡張機能で関数を追加し、C++ から進捗とイベントをページに送り返します。',
    "An app's page calls what its host does for it, as its dialogs, its folders and its shell, through `@crossbind/extension-app/page`, and your C++ through the headers it imports, as a web page does. Native code answers through callbacks and events.":
        'アプリのページは、ダイアログ、フォルダー、シェルのようなホストの機能を `@crossbind/extension-app/page` を通じて呼び出し、独自の C++ は Web ページと同じようにインポートするヘッダーファイルを通じて呼び出します。ネイティブコードは、コールバックとイベントで応答します。',
    'Call the host': 'ホストを呼び出す',
    "Import the host's functions from `@crossbind/extension-app/page`. Each returns a promise once `initNative()` has run, and rejects on a platform that has not got it. A save dialog that hands its path to your C++, and the app's own folders:":
        'ホストの関数は `@crossbind/extension-app/page` からインポートします。どれも `initNative()` の実行後に Promise を返し、その関数がないプラットフォームでは拒否されます。パスを C++ に渡す保存ダイアログと、アプリ自身のフォルダーの例：',
    "Your C++ reaches the same folders, and quitting, through `<crossbind/app.h>`, which an app's build finds, with `CROSSBIND_APP` defined:":
        'C++ からは、アプリのビルドが `CROSSBIND_APP` を定義して見つける `<crossbind/app.h>` を通じて、同じフォルダーと終了処理にアクセスできます：',
    'A message dialog answers the index of the button its user clicks. Put the choice that changes nothing last, where each platform puts Cancel:':
        'メッセージダイアログは、ユーザーがクリックしたボタンのインデックスを返します。何も変えない選択肢は、各プラットフォームが「キャンセル」を置く最後の位置に置いてください：',
    'Every function, its options and what each platform does: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).':
        'すべての関数、そのオプション、各プラットフォームの動作：[@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions)。',
    'More functions from extensions': '拡張機能による追加の関数',
    "An app takes more functions from extensions: `extensions` in `crossbind.config.js` lists them, and the app's host builds their native code in. `crossbind add <package>` installs one and lists it:":
        'アプリは拡張機能から関数を追加できます：`crossbind.config.js` の `extensions` にそれを登録すると、アプリのホストがそのネイティブコードを組み込んでビルドします。`crossbind add <package>` は拡張機能をインストールして登録します：',
    "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), for one, reads and writes the clipboard's text on every platform. An extension's package calls its functions by name with `invoke` from `@crossbind/extension-app/page`, as `invoke('clipboard.readText')`, and the page imports the package's own functions:":
        "たとえば [`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md) は、すべてのプラットフォームでクリップボードのテキストを読み書きします。拡張機能のパッケージは、`invoke('clipboard.readText')` のように `@crossbind/extension-app/page` の `invoke` で関数を名前で呼び出し、ページはパッケージ自身の関数をインポートします：",
    'Writing one: [Writing an extension](/guide/writing-an-extension/).':
        '作り方：[拡張機能の作成](/guide/writing-an-extension/)。',
    'Progress through a callback': 'コールバックによる進捗',
    'Native code reaches the page in two ways, each one way. A function the page passes to the module, as a progress callback, runs in the page when native code calls it:':
        'ネイティブコードがページに届く方法は 2 つあり、どちらも一方向です。進捗のコールバックのように、ページがモジュールに渡す関数は、ネイティブコードが呼び出すとページの中で実行されます：',
    "Native code goes on at once and gets `undefined` for an answer, so pass a function where native code calls one whose answer it does not use, as an `emscripten::val`, a Rust `JsFunction` or a `void` callback. It calls it on the module's thread; from another thread, emit an event instead. The rules: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'ネイティブコードはすぐに処理を続け、戻り値として `undefined` を受け取るので、関数を渡すのは、`emscripten::val`、Rust の `JsFunction`、`void` のコールバックのように、ネイティブコードが戻り値を使わない関数を呼ぶ場合にしてください。呼び出しはモジュールのスレッドから行います。ほかのスレッドからは、代わりにイベントを発行してください。ルール：[イベントとコールバック](/reference/js/app/#events-and-callbacks)。',
    'Events from C++': 'C++ からのイベント',
    "An event the app's C++ emits reaches every page's listeners of its name, with the value its JSON text holds. Any thread may emit one:":
        'アプリの C++ が発行したイベントは、その名前を待ち受けるすべてのページのリスナーに、JSON テキストが表す値とともに届きます。どのスレッドからでも発行できます：',
    '`events.on` returns at once the function that stops it.': '`events.on` は、待ち受けを止める関数をすぐに返します。',
    'Events a page must not miss': 'ページが取りこぼしてはならないイベント',
    'An event that may come before the page listens, as one of a launch, the C++ holds with `holdEvent`. The page listens first, then asks for the ones it missed with `events.held()`:':
        '起動時のイベントのように、ページが待ち受ける前に来る可能性のあるイベントは、C++ が `holdEvent` で保留します。ページは先に待ち受けを始め、それから取りこぼしたイベントを `events.held()` で要求します：',
    "Each held event reaches one page once. How long the host keeps them, and which page each of the host's own events reaches, as `suspend`, `resume`, `active`, `inactive` and `drop`: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        '保留された各イベントは、1 つのページに 1 回だけ届きます。ホストがそれをどのくらい保持するか、そして `suspend`、`resume`、`active`、`inactive`、`drop` のようなホスト自身のイベントがどのページに届くか：[イベントとコールバック](/reference/js/app/#events-and-callbacks)。',
};
