// The reference's "Identity and window" page (src/reference/pages/app/window.js) in Japanese, keyed by its English.
export default {
    'Identity and window': '識別情報とウィンドウ',
    "The app's name, identity, window, windows, icon and what the app holds.":
        'アプリの名前、識別情報、ウィンドウ、複数のウィンドウ、アイコン、アプリが保持するもの。',
    'The settings of `app()` that name an app and shape its window: its identity, its window and other windows, its icon, and what it carries.':
        'アプリに名前を付け、ウィンドウの形を決める `app()` の設定：識別情報、ウィンドウとほかのウィンドウ、アイコン、アプリに含めるもの。',
    'Every setting': 'すべての設定',
    'The bundle id of a macOS or iOS app and the application id of an Android app, which takes no hyphens.':
        'macOS や iOS のアプリの Bundle ID と、Android アプリのアプリケーション ID（ハイフンは使えません）。',
    '`dev.crossbind.<general.name>`, on Android with an underscore for each hyphen':
        '`dev.crossbind.<general.name>`（Android ではハイフンをそれぞれアンダースコアに置き換えたもの）',
    'The Apple team that signs an iOS app ([iOS](/reference/app/ios-and-android/#ios)).':
        'iOS アプリに署名する Apple のチーム（[iOS](/reference/app/ios-and-android/#ios)）。',
    '`XCODE_DEVELOPMENT_TEAM` of `~/.crossbind/config.json`': '`~/.crossbind/config.json` の `XCODE_DEVELOPMENT_TEAM`',
    "The name the app shows: its window's title, its macOS menus, its Windows file description and the label under its icon on iOS and Android. Text without a quotation mark, a backslash or a control character ([The window](#the-window)).":
        'アプリが表示する名前：ウィンドウのタイトル、macOS のメニュー、Windows のファイルの説明、iOS と Android のアイコンの下のラベル。引用符、バックスラッシュ、制御文字を含まないテキスト（[ウィンドウ](#the-window)）。',
    "The line a macOS app's About panel and a Windows executable's details show, text as `name` is.":
        'macOS アプリの About パネルと Windows の実行可能ファイルの詳細に表示される 1 行。`name` と同じくテキストです。',
    none: 'なし',
    "One of Apple's app categories, as `public.app-category.<category>` names them: macOS shows the app under it, and a Linux menu under the freedesktop category closest to it ([The window](#the-window)).":
        '`public.app-category.<category>` の形で指定する Apple のアプリカテゴリの 1 つ：macOS はアプリをそのカテゴリに、Linux のメニューはそれに最も近い freedesktop のカテゴリに表示します（[ウィンドウ](#the-window)）。',
    'The desktop window: the size of its page, its limits, whether it resizes and opens full screen, and its background color ([The window](#the-window)).':
        'デスクトップのウィンドウ：ページのサイズ、制限、サイズを変更できるか、フルスクリーンで開くか、背景色（[ウィンドウ](#the-window)）。',
    "The program and its arguments that build the page where no integration finds the tool by its config file, as `['node', 'build.mjs']` or `['bun', 'build.bun.mjs']`. It comes before any tool's config ([The tool](/reference/cli/app/#tool)).":
        "どのインテグレーションも設定ファイルからツールを見つけられない場合にページをビルドするプログラムとその引数。`['node', 'build.mjs']` や `['bun', 'build.bun.mjs']` など。どのツールの設定よりも優先されます（[ツール](/reference/cli/app/#tool)）。",
    'The schemes whose links open the app, as `myapp://…` ([Links](/reference/app/links/#links)).':
        '`myapp://…` のように、そのリンクでアプリが開くスキーム（[リンク](/reference/app/links/#links)）。',
    'The types of files the app opens ([Files](/reference/app/links/#files)).':
        'アプリが開くファイルの種類（[ファイル](/reference/app/links/#files)）。',
    "The https links of the app's sites that open it on iOS and Android ([The app's sites](/reference/app/links/#the-app-s-sites)).":
        'iOS と Android でアプリを開く、アプリのサイトの https リンク（[アプリのサイト](/reference/app/links/#the-app-s-sites)）。',
    'The user activities an iOS or macOS app continues, as Handoff does ([User activities](/reference/app/links/#user-activities)).':
        'Handoff のように、iOS や macOS のアプリが引き継ぐユーザーアクティビティ（[ユーザーアクティビティ](/reference/app/links/#user-activities)）。',
    "The quick actions a long press of an iOS or Android app's icon shows ([Quick actions](/reference/app/links/#quick-actions)).":
        'iOS や Android のアプリのアイコンを長押ししたときに表示されるクイックアクション（[クイックアクション](/reference/app/links/#quick-actions)）。',
    'The devices the page may use through `getUserMedia()` and `navigator.geolocation`, each with the reason iOS shows when it asks ([Devices](/reference/app/page/#devices)).':
        'ページが `getUserMedia()` と `navigator.geolocation` を通じて使えるデバイスと、それぞれについて iOS が確認時に表示する理由（[デバイス](/reference/app/page/#devices)）。',
    "The origins beyond the app's own whose pages load in the app, as `{ load: ['https://docs.example.com'] }`; any other link opens in the browser ([Security](/reference/app/security/)).":
        "`{ load: ['https://docs.example.com'] }` のように、アプリの中でページを読み込む、アプリ自身のもの以外のオリジン。それ以外のリンクはブラウザーで開きます（[セキュリティ](/reference/app/security/)）。",
    "Whether an iOS app uses encryption that export rules do not exempt: `false` for none or only the system's, as HTTPS, and `true` for its own. A legal statement, so it has no default ([iOS](/reference/app/ios-and-android/#ios)).":
        'iOS アプリが、輸出規制で免除されない暗号化を使うかどうか：暗号化を使わないか、HTTPS のようなシステムのものだけを使う場合は `false`、独自の暗号化を使う場合は `true`。法的な申告なので、既定値はありません（[iOS](/reference/app/ios-and-android/#ios)）。',
    "Apple's reasons for the required reason API an iOS app calls, by category: `fileTimestamp`, `systemBootTime`, `diskSpace`, `activeKeyboards` and `userDefaults` ([iOS](/reference/app/ios-and-android/#ios)).":
        'iOS アプリが呼び出す required reason API について、カテゴリごとに示す Apple の理由：`fileTimestamp`、`systemBootTime`、`diskSpace`、`activeKeyboards`、`userDefaults`（[iOS](/reference/app/ios-and-android/#ios)）。',
    "`multipleWindows`, whether an iPad's user and the page open more windows, and `appGroup`, the App Group the app shares with the app extensions its extensions add ([iOS](/reference/app/ios-and-android/#ios)).":
        '`multipleWindows` は iPad のユーザーとページがウィンドウをさらに開けるかどうか、`appGroup` はアプリの拡張機能が追加する App Extension とアプリが共有する App Group です（[iOS](/reference/app/ios-and-android/#ios)）。',
    '`{ multipleWindows: false }`, and the App Group `group.<id>`':
        '`{ multipleWindows: false }` と App Group `group.<id>`',
    '`sandbox`, whether a macOS app runs in the App Sandbox, which the Mac App Store takes alone ([The App Sandbox](/reference/app/installers/#the-app-sandbox)).':
        '`sandbox` は、macOS アプリを App Sandbox の中で実行するかどうかです。Mac App Store が受け付けるのは App Sandbox のアプリだけです（[App Sandbox](/reference/app/installers/#the-app-sandbox)）。',
    "The project's files and folders the app carries for its own native code, read-only ([What the app holds](#what-the-app-holds)).":
        'アプリが自身のネイティブコードのために含める、プロジェクトのファイルとフォルダー。読み取り専用です（[アプリが保持するもの](#what-the-app-holds)）。',
    "A square PNG, at best 1024 × 1024, from which the build makes each platform's icon ([The icon](#the-icon)).":
        '正方形の PNG（1024 × 1024 が最適）。ビルドはこれから各プラットフォームのアイコンを作ります（[アイコン](#the-icon)）。',
    "the system's": 'システムのもの',
    "The installers a desktop build makes: of crossbind's, `dmg`, `deb`, `tar-gz`, `nsis`, `zip` and `msix`, and of its extensions'. A name that is no installer stops the build ([Installers](/reference/app/installers/#installers)).":
        'デスクトップのビルドが作るインストーラー：crossbind のものは `dmg`、`deb`、`tar-gz`、`nsis`、`zip`、`msix` で、拡張機能のものも指定できます。インストーラーではない名前はビルドを停止させます（[インストーラー](/reference/app/installers/#installers)）。',
    "each of the platform's, but `msix`": '`msix` 以外の、そのプラットフォームの各インストーラー',
    'The stores `crossbind app upload`, `release` and `store` go to, in order ([Stores](/reference/app/stores/)).':
        '`crossbind app upload`、`release`、`store` が順に対象とするストア（[ストア](/reference/app/stores/)）。',
    'the store that goes first for the platform': 'そのプラットフォームで最初に来るストア',
    "An extension's settings are its call's, as `updater({ url, publicKey })`, `msix({ name, publisher, publisherDisplayName })`, `shell({ openPath })` and `instance({ single })`. A setting given to `app()` that neither crossbind nor an extension the config lists reads stops the build.":
        '拡張機能の設定は、`updater({ url, publicKey })`、`msix({ name, publisher, publisherDisplayName })`、`shell({ openPath })`、`instance({ single })` のように、その呼び出しで指定します。`app()` に渡した設定を crossbind も設定に登録された拡張機能も読まない場合、ビルドは停止します。',
    'The window': 'ウィンドウ',
    "`app({ name })` in `crossbind.config.js` is the name the app shows: its window's title, its macOS menus, its Windows file description and the label under its icon on iOS and Android; without it, the app shows `general.name`. A Windows app's executable also carries `package.json`'s version, which Windows takes as up to four numbers from 0 to 65535 and a prerelease part, as 1.2.3-beta.1. `app({ copyright })` is the line a macOS app's About panel and a Windows executable's details show. `app({ category })`, one of Apple's app categories (`developer-tools`, `games`, `puzzle-games` and the rest of `public.app-category.*`), is the one macOS shows the app under, and a Linux menu shows it under the freedesktop main category closest to it: Development for `developer-tools`, Game for any of the games, Utility for those with none of their own. `app({ window })` sizes the desktop window, and colors what the app shows behind its page:":
        '`crossbind.config.js` の `app({ name })` は、アプリが表示する名前です：ウィンドウのタイトル、macOS のメニュー、Windows のファイルの説明、iOS と Android のアイコンの下のラベル。指定しなければ、アプリは `general.name` を表示します。Windows アプリの実行可能ファイルには `package.json` のバージョンも含まれ、Windows はそれを 0 から 65535 までの最大 4 つの数字と、1.2.3-beta.1 のようなプレリリースの部分として扱います。`app({ copyright })` は、macOS アプリの About パネルと Windows の実行可能ファイルの詳細に表示される 1 行です。`app({ category })` は Apple のアプリカテゴリの 1 つ（`developer-tools`、`games`、`puzzle-games` など `public.app-category.*` のもの）で、macOS はアプリをそのカテゴリに表示し、Linux のメニューはそれに最も近い freedesktop のメインカテゴリに表示します：`developer-tools` は Development、ゲームはすべて Game、対応するカテゴリのないものは Utility です。`app({ window })` はデスクトップのウィンドウのサイズを決め、アプリがページの背後に表示するものの色を決めます：',
    "The sizes are the page's, in whole pixels up to 16384, whatever frame the window adds around it; a display too small for the window holds it to its own size. The window opens in the middle of the screen, at 1024 × 768 without `width` and `height`, resizes unless `resizable` is false, and shrinks and grows to any size without `minWidth`, `minHeight`, `maxWidth` and `maxHeight`, which need a window that resizes. `fullscreen: true` opens it full screen, which macOS's View menu leaves; on Windows and Linux the app gives no way out of it. An option the build cannot honour stops it, naming the option.":
        'サイズはページのサイズで、ウィンドウが周囲に付けるフレームにかかわらず、16384 までの整数のピクセルで指定します。ウィンドウより小さいディスプレイでは、ウィンドウはディスプレイのサイズに収められます。ウィンドウは画面の中央に、`width` と `height` がなければ 1024 × 768 で開き、`resizable` が false でない限りサイズを変更できます。`minWidth`、`minHeight`、`maxWidth`、`maxHeight` がなければ、どのサイズにも縮小・拡大できます。これらはサイズを変更できるウィンドウを必要とします。`fullscreen: true` はウィンドウをフルスクリーンで開き、macOS では「View」メニューで解除できます。Windows と Linux では、アプリにフルスクリーンを解除する方法はありません。ビルドが守れないオプションがあると、そのオプションを示してビルドは停止します。',
    "`titleBar: 'hidden'` lays a macOS app's page under its title bar: the title and the bar's background go, and its buttons stay at the window's top left, over the page, which draws its own toolbar there and leaves them room. The page moves the window by an element of `data-crossbind-drag`, as a window without a frame does. Windows and Linux keep their title bar; `'visible'`, the default, keeps it on macOS as well.":
        "`titleBar: 'hidden'` は、macOS アプリのページをタイトルバーの下に敷きます：タイトルとバーの背景はなくなり、ボタンはウィンドウの左上でページの上に残ります。ページはそこに独自のツールバーを描き、ボタンのための余白を空けます。ページは、フレームのないウィンドウと同じように、`data-crossbind-drag` を持つ要素でウィンドウを移動させます。Windows と Linux はタイトルバーを保ちます。既定値の `'visible'` では、macOS でもタイトルバーが保たれます。",
    "`backgroundColor`, as `#rrggbb`, is what the app shows until its page paints, and behind a page without a background of its own: in the window on the desktop, and from the launch screen on iOS and Android, where the system bars' icons turn light on a dark color and dark on a light one. Without it, each platform shows its own. A page that follows the system's light and dark appearance gives two, `{ light: '#f2f2f2', dark: '#1e1e1e' }`: an iOS or Android app shows the one of the appearance the system has, from its launch screen on and as the system switches, and a desktop the light one.":
        "`#rrggbb` の形の `backgroundColor` は、ページが描画されるまでと、独自の背景を持たないページの背後にアプリが表示する色です：デスクトップではウィンドウの中に、iOS と Android では起動画面から表示され、暗い色ではシステムバーのアイコンが明るく、明るい色では暗くなります。指定しなければ、各プラットフォームが独自の色を表示します。システムのライトとダークの外観に従うページは、`{ light: '#f2f2f2', dark: '#1e1e1e' }` のように 2 つ指定します：iOS や Android のアプリは、起動画面から、またシステムが切り替わるたびに、システムの外観に合った色を表示し、デスクトップはライトの色を表示します。",
    'On the desktop the page shows an element full screen with `element.requestFullscreen()`, as in a browser: the window fills the screen until the page leaves it. On Windows and Linux a menu bar the page set stays above the element.':
        'デスクトップでは、ブラウザーと同じように、ページは `element.requestFullscreen()` で要素をフルスクリーンで表示します：ページがフルスクリーンを終了するまで、ウィンドウが画面全体を占めます。Windows と Linux では、ページが設定したメニューバーは要素の上に残ります。',
    "A macOS app opens with the app, Edit, View and Window menus every Mac app has, so ⌘C, ⌘V, ⌘Z, ⌘A, ⌘W and ⌘Q reach it, and the page may set its own ([Menus](/reference/js/app/#menus)). The host's extensions answer the page's requests, and an extension may take their roles:":
        'macOS アプリは、すべての Mac アプリが持つアプリ、「Edit」、「View」、「Window」の各メニューとともに開くので、⌘C、⌘V、⌘Z、⌘A、⌘W、⌘Q がアプリに届き、ページは独自のメニューを設定することもできます（[メニュー](/reference/js/app/#menus)）。ページのリクエストにはホストの拡張機能が応答し、その役割は拡張機能が引き受けられます：',
    "`alert()`, `confirm()` and `prompt()` show as the system's own dialogs, titled with the app's name, and the page waits for their answer, as in a browser; a page of an origin an extension serves gets them titled with that origin's label, as a project's name, and they close as the origin ends; `beforeunload` never asks, and the page leaves at once. A file input shows the system's picker. The host's `page-dialogs` and `page-files` show them ([The page's requests](/reference/extension-api/page/#the-page-s-requests)).":
        '`alert()`、`confirm()`、`prompt()` は、アプリの名前をタイトルとしたシステム自身のダイアログとして表示され、ブラウザーと同じく、ページはその応答を待ちます。拡張機能が配信するオリジンのページでは、プロジェクトの名前のようなそのオリジンのラベルがタイトルになり、オリジンが終了するとダイアログは閉じます。`beforeunload` が確認することはなく、ページはすぐに移動します。ファイル入力はシステムの選択画面を表示します。これらはホストの `page-dialogs` と `page-files` が表示します（[ページのリクエスト](/reference/extension-api/page/#the-page-s-requests)）。',
    "A download the page starts, such as an `<a download>` link, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder, and on Windows WebView2 shows its own downloads. The host's `page-downloads` saves them ([Downloads](/reference/extension-api/page/#downloads)).":
        '`<a download>` リンクのように、ページが開始したダウンロードでは、保存先を尋ねます：macOS では保存パネル、iOS ではシステムの書き出しシート、Android では保存先の選択画面を使います。Linux ではユーザーのダウンロードフォルダーに保存され、Windows では WebView2 が独自のダウンロード表示を出します。保存はホストの `page-downloads` が行います（[ダウンロード](/reference/extension-api/page/#downloads)）。',
    "On Android, while the keyboard shows, Back takes it down first. Otherwise Back goes to the newest listener of the page's `back.take()` while one holds it ([The app's functions](/reference/js/app/#the-app-s-functions)); with none, it goes back in the page's history first, and leaves the app when there is none. Once an origin an extension served has ended, the app's page that shows holds none of that origin's history, behind or ahead of it, so Back on it leaves the app ([Origins](/reference/extension-api/routes/#origins)).":
        'Android では、キーボードが表示されている間、戻るボタンはまずキーボードを閉じます。それ以外の場合、ページの `back.take()` のリスナーが戻るボタンを確保している間は、最も新しいリスナーに届きます（[アプリの関数](/reference/js/app/#the-app-s-functions)）。リスナーがなければ、まずページの履歴を戻り、履歴がなければアプリを終了します。拡張機能が提供したオリジンが終了すると、表示されているアプリのページは、前にも後ろにもそのオリジンの履歴を持たないので、そこで戻るボタンを押すとアプリを終了します（[オリジン](/reference/extension-api/routes/#origins)）。',
    'An app that cannot start, for want of the WebView2 Runtime or of a file it carries, writes why to its output; a desktop app its user opened says so in a message box as well.':
        'WebView2 Runtime や同梱するファイルがないために起動できないアプリは、その理由を出力に書き出します。ユーザーが開いたデスクトップアプリは、メッセージボックスでもそれを示します。',
    'More windows': 'ウィンドウを増やす',
    "A desktop page opens more windows of the app's own pages with `crossbind/app`'s `windows`, as an iPad page does where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)), as [More windows](/guide/windows/#more) shows.":
        'デスクトップのページは、[ウィンドウを増やす](/guide/windows/#more)にあるように、`crossbind/app` の `windows` でアプリ自身のページのウィンドウをさらに開けます。`app({ ios: { multipleWindows } })` で許可された iPad のページも同様です（[iOS](/reference/app/ios-and-android/#ios)）。',
    "A window opens in front with the page at its `path`, `/` by default, which may carry a query and a hash, and with these options beside it, its own, as `app({ window })`'s are the first window's:":
        'ウィンドウは、`path`（既定値は `/` で、クエリとハッシュを含められます）のページとともに前面に開き、`app({ window })` のオプションが最初のウィンドウのものであるのと同じく、次のオプションをそのウィンドウ独自のものとして受け取ります：',
    '`title`, `app({ name })` by default.': '`title`。既定値は `app({ name })`。',
    "`width` and `height`, 1024 × 768 by default, `minWidth`, `minHeight`, `maxWidth` and `maxHeight`, the page's, in whole pixels, with `resizable` and `fullscreen`, as `app({ window })` takes them; and `backgroundColor`, `app({ window })`'s by default.":
        '`width` と `height`（既定値は 1024 × 768）、`minWidth`、`minHeight`、`maxWidth`、`maxHeight`（ページのサイズで、整数のピクセル）、そして `resizable` と `fullscreen`。いずれも `app({ window })` と同じように指定します。さらに `backgroundColor`（既定値は `app({ window })` のもの）。',
    "`x` and `y` together, the place of the window's frame from the top left of the main screen, without which it opens in the middle of the screen.":
        '`x` と `y` の組み合わせで、メイン画面の左上からのウィンドウのフレームの位置を指定します。指定しなければ、ウィンドウは画面の中央に開きます。',
    "`alwaysOnTop`, which keeps it above the other apps' windows.": '`alwaysOnTop`。ウィンドウをほかのアプリのウィンドウより上に保ちます。',
    '`frame: false`, which takes its title bar and its buttons away.': '`frame: false`。タイトルバーとボタンを取り除きます。',
    "`titleBar: 'hidden'`, as `app({ window })` takes it: a macOS page under the title bar, whose buttons stay. Windows and Linux keep their title bar and list it in `ignored`, and a window without a frame, which has none, refuses it.":
        "`titleBar: 'hidden'`。`app({ window })` と同じく、macOS でページをタイトルバーの下に敷き、ボタンは残ります。Windows と Linux はタイトルバーを保ってこれを `ignored` に挙げ、タイトルバーのないフレームなしのウィンドウはこれを拒否します。",
    "`parent`, the id of a window it stays above, and minimizes and closes with; and `modal`, which with a parent makes it a sheet of the parent's on macOS, and on Windows and Linux a window its parent takes no input under until it closes.":
        '`parent`。このウィンドウが常にその上に表示され、一緒に最小化され閉じられるウィンドウの ID です。`modal` は、親とともに指定すると、macOS では親のシートに、Windows と Linux ではこのウィンドウが閉じるまで親が入力を受け付けないウィンドウにします。',
    "`name`, of the app's own: a name already open brings that window to the front, and opens no other.":
        '`name`。アプリ独自の名前です：すでに開いている名前を指定すると、そのウィンドウが前面に出て、ほかのウィンドウは開きません。',
    "`open()` resolves with the window's `id` and the options its platform went without, `ignored`, as the window opens without them all the same: a Wayland compositor places a window and keeps it among the others itself, so `x`, `y` and `alwaysOnTop` go there; a macOS sheet stays where its parent shows it; and an iPad window takes its path, its title and its name alone. A path of another origin, an option it does not know, limits `app({ window })` would refuse and a modal window without a parent reject.":
        '`open()` は、ウィンドウの `id` と、プラットフォームが使わなかったオプション `ignored` で解決されます。ウィンドウはそれらのオプションなしでそのまま開きます：Wayland のコンポジターはウィンドウを自ら配置してほかのウィンドウとの重なりを管理するので、そこでは `x`、`y`、`alwaysOnTop` は使われません。macOS のシートは親が表示する場所に留まり、iPad のウィンドウが受け付けるのはパス、タイトル、名前だけです。別のオリジンのパス、知らないオプション、`app({ window })` が拒否するような制限、親のないモーダルウィンドウは拒否されます。',
    "`windows.set()` changes the page's own window, or the window of an id given first, and resolves with what it went without, as `open()` does, a Wayland window's `center` among them. It takes `title`, the sizes and limits, `x` and `y` or `center`, which moves the window to the middle of its screen, `resizable`, `alwaysOnTop` and `fullscreen`. The others take the id of a window, or none for the page's own:":
        '`windows.set()` は、ページ自身のウィンドウ、または最初の引数に ID を指定したウィンドウを変更し、`open()` と同じく、使わなかったもの（Wayland のウィンドウの `center` など）で解決されます。受け付けるのは、`title`、サイズと制限、`x` と `y` または `center`（ウィンドウを画面の中央に移動します）、`resizable`、`alwaysOnTop`、`fullscreen` です。ほかの関数はウィンドウの ID を受け取り、省略するとページ自身のウィンドウが対象になります：',
    '`close()` closes a window as its user does, which an extension may keep open;':
        '`close()` は、ユーザーが閉じるのと同じようにウィンドウを閉じます。拡張機能はそれを開いたままにできます。',
    '`focus()` brings one to the front, restored if it was minimized; a Wayland compositor without the xdg-activation protocol, as Weston, does this for no window;':
        '`focus()` はウィンドウを（最小化されていれば元に戻して）前面に出します。Weston のように xdg-activation プロトコルのない Wayland のコンポジターでは、どのウィンドウでもこれは行われません。',
    '`minimize()` and `toggleMaximize()` do what they say.': '`minimize()` と `toggleMaximize()` は、名前のとおりの動作をします。',
    '`windows.list()` gives the open windows, the oldest first, and `windows.current()` the page\'s own, each as `{ id, name, title, x, y, width, height, isMaximized, isMinimized, isFullscreen, isFocused }`. Every page hears of each window that opens and closes, as the events `window-opened` and `window-closed` of `{ id, name }`. The app\'s native code reaches each function by name with an extension\'s `invoke`, as `invoke("windows.open", ...)`, and names a window by its id, as its own call comes from no page\'s window.':
        '`windows.list()` は開いているウィンドウを古い順に、`windows.current()` はページ自身のウィンドウを返し、それぞれ `{ id, name, title, x, y, width, height, isMaximized, isMinimized, isFullscreen, isFocused }` の形です。すべてのページは、ウィンドウが開いたり閉じたりするたびに、`{ id, name }` を持つ `window-opened` と `window-closed` イベントとしてそれを受け取ります。アプリのネイティブコードは、`invoke("windows.open", ...)` のように拡張機能の `invoke` で各関数を名前で呼び出し、ウィンドウは ID で指定します。その呼び出しはどのページのウィンドウからでもないからです。',
    'A window without a frame moves as its page lets it: its user drags it by an element of `data-crossbind-drag`, and a double click there maximizes or restores it, as on a title bar, but for a press on what takes one, as a button, a link or a field, or within an element of `data-crossbind-drag="false"`. `windows.startDrag()` moves it from the page\'s own mousedown of the primary button, while that is down. [A window without a frame](/guide/windows/#frameless) draws one.':
        'フレームのないウィンドウは、ページが許可するとおりに移動します：ユーザーは `data-crossbind-drag` を持つ要素でウィンドウをドラッグし、タイトルバーと同じように、そこでダブルクリックするとウィンドウが最大化または元に戻ります。ただし、ボタン、リンク、入力欄のように押下を受け付けるものの上や、`data-crossbind-drag="false"` を持つ要素の中で押した場合は除きます。`windows.startDrag()` は、ページ自身の主ボタンの mousedown から、ボタンが押されている間ウィンドウを移動させます。[フレームのないウィンドウ](/guide/windows/#frameless)に、その描き方があります。',
    'Every window\'s page reaches the app\'s one module and its C++ state, but holds its objects alone: another page\'s handle reaches none of them, and a page that goes, as its window closes or it reloads, frees what it held. The pages talk to each other as pages of one origin do, through `BroadcastChannel` and the `storage` event of `localStorage`. `window.open()` and a link of `target="_blank"` open no window of the app\'s: one of the app\'s own pages opens nowhere, but on Android, whose WebView loads it in the page\'s place, and one of another origin goes to `page-navigation`, as [Security](/reference/app/security/) tells.':
        '各ウィンドウのページは、アプリの 1 つのモジュールとその C++ の状態にアクセスしますが、オブジェクトはそれぞれのページだけが保持します：ほかのページのハンドルはそれらにアクセスできず、ウィンドウが閉じたり再読み込みしたりしてページがなくなると、保持していたものは解放されます。ページ同士は、同じオリジンのページと同じように、`BroadcastChannel` と `localStorage` の `storage` イベントを通じてやり取りします。`window.open()` と `target="_blank"` のリンクは、アプリのウィンドウを開きません：アプリ自身のページはどこにも開かれず（ただし Android では、WebView がそれを現在のページの代わりに読み込みます）、別のオリジンのページは、[セキュリティ](/reference/app/security/)にあるように `page-navigation` に渡されます。',
    "The app quits as its last window closes, on every desktop. iOS sizes, places and closes an app's windows itself: an iPhone shows one window of an app, so `windows.open()` rejects there; `set()` takes the title alone; `close()` of the last window rejects, asking no extension, one of a window in the background brings it to the front as it closes, as iOS lets a window in front alone go, and the app's window used last takes the front from one that closes, where iOS would show the Home Screen; and `minimize()`, `toggleMaximize()` and `startDrag()` reject. From iOS 17 the page of a window in the background runs on while the app does, as a desktop window's hidden page does. An Android app shows its activity's one, and rejects every function of `windows`.":
        'どのデスクトップでも、最後のウィンドウが閉じるとアプリは終了します。iOS はアプリのウィンドウのサイズ、配置、終了を自ら管理します：iPhone はアプリのウィンドウを 1 つだけ表示するので、そこでは `windows.open()` は拒否されます。`set()` が受け付けるのはタイトルだけです。最後のウィンドウの `close()` は、拡張機能に尋ねることなく拒否されます。iOS は前面のウィンドウしか閉じさせないので、バックグラウンドのウィンドウを閉じる場合は、そのウィンドウを前面に出してから閉じます。また、iOS がホーム画面を表示するところでは、閉じるウィンドウに代わって、最後に使ったアプリのウィンドウが前面に出ます。`minimize()`、`toggleMaximize()`、`startDrag()` は拒否されます。iOS 17 以降、バックグラウンドのウィンドウのページは、デスクトップのウィンドウの非表示のページと同じように、アプリが動いている間は動き続けます。Android アプリはアクティビティの 1 つのウィンドウを表示し、`windows` のすべての関数を拒否します。',
    'The icon': 'アイコン',
    "`app({ icon })` names a square PNG, at best 1024 × 1024, and the build makes each platform's icon from it:":
        '`app({ icon })` は正方形の PNG（1024 × 1024 が最適）を指定し、ビルドはそれから各プラットフォームのアイコンを作ります：',
    'macOS: `icon.icns` in the bundle, 16 to 1024 pixels, which the Dock and Finder show as the PNG is: a Mac icon keeps a transparent margin of its own.':
        'macOS：バンドル内の `icon.icns`（16～1024 ピクセル）。Dock と Finder は PNG のとおりに表示します：Mac のアイコンは、透明な余白を自身の中に持ちます。',
    "Windows: the executable's icon, 16 to 256 pixels, which Explorer, the taskbar and the window show.":
        'Windows：実行可能ファイルのアイコン（16～256 ピクセル）。Explorer、タスクバー、ウィンドウに表示されます。',
    "Linux: the window's icon, 512 pixels, and the menu's, which the Debian package installs. GNOME on Wayland shows the menu's for the window too.":
        'Linux：ウィンドウのアイコン（512 ピクセル）と、Debian パッケージがインストールするメニューのアイコン。Wayland 上の GNOME は、ウィンドウにもメニューのアイコンを表示します。',
    'iOS: one 1024 × 1024 image, its transparent parts white, from which Xcode makes every size and whose corners iOS rounds: the App Store takes no transparent icon.':
        'iOS：透明な部分を白にした 1 枚の 1024 × 1024 の画像。Xcode はこれからすべてのサイズを作り、iOS が角を丸めます：App Store は透明なアイコンを受け付けません。',
    'Android: an adaptive icon, the whole PNG, its margin too, in the middle two thirds of a white square, which the launcher shapes.':
        'Android：アダプティブアイコン。PNG 全体を余白も含めて白い正方形の中央 3 分の 2 に置いたもので、ランチャーがその形を決めます。',
    "Without `app({ icon })` an app has the system's default icon. A path that names no square PNG stops the build. Each size is resampled from the PNG, so a small one blurs when enlarged.":
        '`app({ icon })` がない場合、アプリにはシステムの既定のアイコンが付きます。正方形の PNG を指さないパスはビルドを停止させます。各サイズは PNG からリサンプリングされるので、小さな PNG は拡大されるとぼやけます。',
    'What the app holds': 'アプリが保持するもの',
    "A Linux app links Hermes into its executable and runs on the system's WebKitGTK; a Windows app links it in too and runs on the system's WebView2. An Android release APK carries the libraries of both ABIs, of which Google Play delivers one, and a Java side that R8, off by default, would shrink. What a sample app weighs on each platform is on [Performance and size](/guide/performance/#size).":
        'Linux アプリは Hermes を実行可能ファイルにリンクし、システムの WebKitGTK で動きます。Windows アプリも同様に Hermes をリンクし、システムの WebView2 で動きます。Android のリリース APK には両方の ABI のライブラリ（Google Play はそのうち 1 つを配信します）と、既定では無効の R8 が縮小できる Java 側のコードが含まれます。サンプルアプリの各プラットフォームでのサイズは[パフォーマンスとサイズ](/guide/performance/#size)にあります。',
    Windows: 'Windows',
};
