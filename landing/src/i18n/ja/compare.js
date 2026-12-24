// The comparison pages (src/compare/) in Japanese, keyed by their English; their controls are in ui.js.
export default {
    'How crossbind compares': 'crossbind とほかのツールの比較',
    'crossbind vs Electron, Tauri, Emscripten and more': 'crossbind vs Electron、Tauri、Emscripten など',
    'Most tools cover one platform or one language. crossbind builds one JavaScript codebase for web, mobile, desktop, server and CLI. See which tool covers what.':
        '多くのツールは特定の環境や言語向けです。crossbind は同じ JavaScript コードを Web、モバイル、デスクトップ、サーバー、CLI 向けにビルドします。対応範囲を比べます。',
    'crossbind {is} The other tools here cover part of that.': 'crossbind は {is}ここで紹介するほかのツールは、その一部に対応しています。',
    'is the cross-platform toolchain for JavaScript. It builds and ships one codebase across web, mobile, desktop, server and CLI, and lets you use C++ and Rust without writing bindings.':
        'JavaScript 向けのクロスプラットフォーム開発ツールです。1 つのコードベースで Web、モバイル、デスクトップ、サーバー、CLI 向けに開発・公開でき、バインディングを書かずに C++ と Rust を使えます。',
    'What each tool covers': '各ツールの対応範囲',
    'Select a tool to see it next to crossbind.': 'ツールを選ぶと、crossbind と並べて比較できます。',
    Experimental: '実験的',
    'In web views': 'WebView 内',
    'Community only': 'コミュニティ製のみ',
    'In Electron': 'Electron で',
    Server: 'サーバー',
    'Terminal UI': 'ターミナル UI',
    'Import directly': '直接インポート',
    'Through an addon': 'アドオン経由',
    'Rust, C++ (FFI)': 'Rust、C++（FFI）',
    'Through FFI': 'FFI 経由',
    'Through Go': 'Go 経由',
    'Separate process': '別プロセス',
    'Through Swift, Kotlin': 'Swift、Kotlin 経由',
    'C++ (Turbo Modules)': 'C++（Turbo Modules）',
    'C++ (Nitro spec)': 'C++（Nitro の spec）',
    'Store upload': 'ストアへのアップロード',
    'One command': '1 コマンド',
    'Snap Store only': 'Snap Store のみ',
    'Separate service': '別サービス',
    'App Store only': 'App Store のみ',
    'A check means the tool builds your code for that platform. You can also host the page of an Electron or Tauri app as a website, but its native code runs only in the app.':
        'チェックマークは、そのツールがコードをそのプラットフォーム向けにビルドすることを示します。Electron や Tauri のアプリのページは Web サイトとしても公開できますが、ネイティブコードが動くのはアプリの中だけです。',
    'Tools that build apps': 'アプリを作るツール',
    'JavaScript, Rust': 'JavaScript、Rust',
    'JavaScript, Zig, Rust, Go': 'JavaScript、Zig、Rust、Go',
    'Go, JavaScript': 'Go、JavaScript',
    'JavaScript, React': 'JavaScript、React',
    'Contract, TypeScript, Rust': 'Contract、TypeScript、Rust',
    'TSX, Rust': 'TSX、Rust',
    'Programming language': 'プログラミング言語',
    'Web engine': 'ブラウザーエンジン',
    'System web view': 'システムの WebView',
    'Bundled Chromium': 'Chromium を同梱',
    'System, or bundled Chromium': 'システムの WebView、または Chromium を同梱',
    'Not used': '不使用',
    'Lists, forms, menus, dialogs': 'リスト、フォーム、メニュー、ダイアログ',
    'Menus, dialogs': 'メニュー、ダイアログ',
    'Dialogs, action sheets': 'ダイアログ、アクションシート',
    Everything: 'すべて',
    'Not on Windows, Linux': 'Windows、Linux は非対応',
    'Node.js APIs (fs, http)': 'Node.js の API（fs、http）',
    'In Bun': 'Bun で',
    'In Deno': 'Deno で',
    'Looking for a desktop framework that does not bundle a browser? See [Electron alternatives](/compare/electron-alternatives/).':
        'ブラウザーを同梱しないデスクトップ向けのフレームワークをお探しですか？[Electron の代替ツール](/compare/electron-alternatives/)をご覧ください。',
    'Tools that call C++ and Rust from JavaScript': 'JavaScript から C++ と Rust を呼び出すツール',
    'C++, Rust': 'C++、Rust',
    'C, C++': 'C、C++',
    'C++, Swift, Kotlin': 'C++、Swift、Kotlin',
    Automatic: '自動',
    'By hand': '手書き',
    'Rust attributes': 'Rust の属性',
    'TypeScript spec': 'TypeScript の spec',
    'TypeScript types': 'TypeScript の型',
    'With a flag': 'フラグが必要',
    "We make crossbind. The other tools' rows come from their own documentation, read on {day}: {docs}. [Suggest a correction]({correction}).":
        'この比較は crossbind の開発元が作成しています。ほかのツールの行は、各ツールのドキュメントに基づいています（確認日：{day}）：{docs}。誤りを見つけたら、[修正を提案]({correction})してください。',
    'crossbind vs {tool}': 'crossbind vs {tool}',
    'crossbind vs Electron: apps for desktop, mobile and web': 'crossbind vs Electron：デスクトップ、モバイル、Web アプリ',
    'Electron builds desktop apps with Chromium inside. crossbind builds one codebase for desktop, mobile, web and server, and the same app is {ourSize}, not {theirSize}.':
        'Electron は Chromium を同梱したデスクトップアプリを作ります。crossbind は 1 つのコードでモバイル、Web、サーバーにも対応し、アプリは {theirSize} ではなく {ourSize} です。',
    '{value} MB': '{value} MB',
    'Electron builds desktop apps. crossbind builds them too, and takes the same code to phones, the web and the server.':
        'Electron はデスクトップアプリを作るツールです。crossbind でもデスクトップアプリを作れ、さらに同じコードをスマートフォン、Web、サーバーでも使えます。',
    '**{tool}** {is}': '**{tool}**：{is}',
    'puts Chromium and Node.js inside every app.': 'すべてのアプリに Chromium と Node.js を同梱します。',
    'C++ and Rust in browsers': 'ブラウザーでの C++ と Rust',
    'macOS, Windows, Linux': 'macOS、Windows、Linux',
    'iOS, Android': 'iOS、Android',
    'App size': 'アプリのサイズ',
    'Startup time': '起動時間',
    '{value} ms': '{value} ms',
    'Clean build time': 'クリーンビルドの時間',
    '{value} s': '{value} 秒',
    'Build for every system on one Mac': '1 台の Mac で全システム向けにビルド',
    'With Docker': 'Docker を使用',
    'With caveats': '制限あり',
    'Auto-update': '自動アップデート',
    'macOS, Windows': 'macOS、Windows',
    'App stores': 'アプリストア',
    'Apple, Google, Microsoft': 'Apple、Google、Microsoft',
    'Apple, Microsoft, Snap': 'Apple、Microsoft、Snap',
    MIT: 'MIT',
    'When to pick {tool}': '{tool} が向いているケース',
    'You want the same app on desktops and phones.': '同じアプリをデスクトップとスマートフォンの両方で提供したい場合。',
    'You want a small app: {ourSize} instead of {theirSize}.': 'アプリを小さくしたい場合（{theirSize} ではなく {ourSize}）。',
    'You have C++ or Rust code to call from the page.': 'ページから呼び出したい C++ や Rust のコードがある場合。',
    'Your app needs Node.js, or npm packages that use it.': 'アプリに Node.js や、Node.js を使う npm パッケージが必要な場合。',
    'Every user should get the same browser engine.': 'どのユーザーの環境でも、同じブラウザーエンジンで動かす必要がある場合。',
    'You need global shortcuts, start at login, or an AppImage, Snap, Flatpak or rpm package. crossbind does not have these yet.':
        'グローバルショートカット、ログイン時の自動起動、または AppImage、Snap、Flatpak、rpm のパッケージが必要な場合。crossbind はまだこれらに対応していません。',
    'Call C++ from the page': 'ページから C++ を呼び出す',
    'You only need this if your app uses C++. Both pages call the same function:':
        'これが必要なのは、アプリで C++ を使う場合だけです。どちらのページも同じ関数を呼び出します：',
    'With {tool}': '{tool} の場合',
    'The build generates the binding. To start a project:': 'バインディングはビルド時に生成されます。プロジェクトを始めるには：',
    "[Electron's guide](https://www.electronjs.org/docs/latest/tutorial/native-code-and-electron) explains these files. If you stay with Electron, crossbind can [build the addon](/guide/electron/) for you.":
        'これらのファイルについては、[Electron のガイド](https://www.electronjs.org/docs/latest/tutorial/native-code-and-electron)に説明があります。Electron を使い続ける場合でも、crossbind で[アドオンをビルド](/guide/electron/)できます。',
    'We make crossbind. We built {what} with both and measured it on {day}, {where}: crossbind {crossbind} and {measuredTool} {version}. {note} The other rows come from [the {tool} documentation]({docs}). [Raw results]({results}). [Run it yourself]({scripts}). [Suggest a correction]({correction}).':
        'この比較は crossbind の開発元が作成しています。{what}を両方のツールで作り、{where}計測しました（{day}、crossbind {crossbind}、{measuredTool} {version}）。{note}ほかの行は [{tool} のドキュメント]({docs})に基づいています。[計測の生データ]({results})と[計測スクリプト]({scripts})を公開しているので、手元でも確かめられます。誤りを見つけたら、[修正を提案]({correction})してください。',
    'the same small app': '同じ小さなアプリ',
    'on macOS with an {cpu}': '{cpu} 搭載の Mac で',
    'App size is the macOS disk image, and memory counts every process.':
        'アプリのサイズは macOS のディスクイメージのサイズ、メモリは全プロセスの合計です。',
    'crossbind vs Tauri: apps, web and server from one codebase': 'crossbind vs Tauri：1 つのコードからアプリ、Web、サーバーへ',
    'Tauri builds desktop and mobile apps around a Rust core. crossbind starts from your JavaScript project and also builds for web, server, CLI and React Native.':
        'Tauri は Rust のコアを中心にデスクトップとモバイルのアプリを作ります。crossbind は JavaScript が出発点で、Web、サーバー、CLI、React Native にも対応します。',
    'Tauri builds desktop and mobile apps. crossbind builds them too, and takes the same code to the web, the server and the command line.':
        'Tauri はデスクトップとモバイルのアプリを作るツールです。crossbind も両方に対応し、さらに同じコードを Web、サーバー、コマンドラインでも使えます。',
    'has a Rust core, which the page calls through commands and plugins.': 'Rust のコアを持ち、ページはコマンドとプラグインを通してそれを呼び出します。',
    'Through Rust': 'Rust 経由',
    'Rust commands': 'Rust のコマンド',
    'Apple, Google, Microsoft, Snap': 'Apple、Google、Microsoft、Snap',
    'MIT or Apache-2.0': 'MIT または Apache-2.0',
    'You want to write the whole app in JavaScript, with no Rust project to maintain.':
        'アプリ全体を JavaScript で書き、Rust のプロジェクトを管理せずに済ませたい場合。',
    'You have C++ code to call from the page.': 'ページから呼び出したい C++ のコードがある場合。',
    'You want to use the same C++ or Rust code in browsers, Node.js or React Native too.':
        '同じ C++ や Rust のコードを、ブラウザー、Node.js、React Native でも使いたい場合。',
    'You want to write the core of the app in Rust.': 'アプリのコアを Rust で書きたい場合。',
    'You need global shortcuts or start at login. Tauri has a plugin for each, and crossbind does not have them yet.':
        'グローバルショートカットやログイン時の自動起動が必要な場合。Tauri にはそれぞれのプラグインがありますが、crossbind はまだ対応していません。',
    'You ship to Linux as an AppImage, Snap, Flatpak or rpm package.':
        'Linux 向けに AppImage、Snap、Flatpak、rpm のパッケージで配布する場合。',
    'Call Rust from the page': 'ページから Rust を呼び出す',
    'You only need this if your app uses native code. Both pages call the same function:':
        'これが必要なのは、アプリでネイティブコードを使う場合だけです。どちらのページも同じ関数を呼び出します：',
    'crossbind imports a C++ header the same way. In Tauri, Rust calls the C++ code, for example through the [cxx](https://cxx.rs/) crate.':
        'crossbind では、C++ のヘッダーファイルも同じようにインポートできます。Tauri では、[cxx](https://cxx.rs/) クレートなどを使って Rust から C++ のコードを呼び出します。',
    'crossbind vs Electrobun: desktop, mobile and web apps': 'crossbind vs Electrobun：デスクトップ、モバイル、Web アプリ',
    'Electrobun builds desktop apps in TypeScript on Bun. crossbind builds one codebase for desktop, mobile, web and server, and imports C++ and Rust directly.':
        'Electrobun は Bun と TypeScript でデスクトップアプリを作ります。crossbind はモバイル、Web、サーバーにも対応し、C++ と Rust を直接インポートできます。',
    'Electrobun builds desktop apps in TypeScript. crossbind builds them too, and takes the same code to phones, the web and the server.':
        'Electrobun は TypeScript でデスクトップアプリを作るツールです。crossbind でもデスクトップアプリを作れ、さらに同じコードをスマートフォン、Web、サーバーでも使えます。',
    'opens your web page in a desktop window, with a main process in TypeScript that runs on Bun.':
        'Web ページをデスクトップのウィンドウで開きます。メインプロセスは TypeScript で書き、Bun で動かします。',
    'Not documented': '記載なし',
    'You want to call C++ or Rust from the page, with the binding written for you.':
        'バインディングを自分で書かずに、ページから C++ や Rust を呼び出したい場合。',
    'You want to build for macOS, Windows and Linux on one Mac.': 'macOS、Windows、Linux 向けのビルドを 1 台の Mac で行いたい場合。',
    "You want the main process in TypeScript, with Bun's APIs and npm packages.":
        'Bun の API と npm パッケージを使って、メインプロセスを TypeScript で書きたい場合。',
    'You want updates that download only what changed.': '変更された部分だけをダウンロードするアップデートが必要な場合。',
    'You want to bundle Chromium, so every user gets the same browser engine.':
        'Chromium を同梱して、どのユーザーの環境でも同じブラウザーエンジンで動かしたい場合。',
    'To start a project:': 'プロジェクトを始めるには：',
    "In Electrobun, the page asks the main process, which calls the library through Bun's [foreign function interface](https://bun.com/docs/runtime/ffi). Bun calls that interface experimental. `build.copy` in `electrobun.config.ts` puts the library inside the app, and `index.html` must load the page's script, `index.js`.":
        'Electrobun では、ページがメインプロセスに処理を要求し、メインプロセスが Bun の[外部関数インターフェイス（FFI）](https://bun.com/docs/runtime/ffi)を通してライブラリを呼び出します。Bun はこのインターフェイスを実験的なものとしています。ライブラリは `electrobun.config.ts` の `build.copy` でアプリに含めます。また、ページのスクリプト `index.js` は `index.html` で読み込む必要があります。',
    'We make crossbind. The {tool} column comes from [its documentation]({docs}), read on {day}. [Suggest a correction]({correction}).':
        'この比較は crossbind の開発元が作成しています。{tool} の列は、[公式ドキュメント]({docs})に基づいています（確認日：{day}）。誤りを見つけたら、[修正を提案]({correction})してください。',
    'crossbind vs Deno desktop: apps for desktop, mobile and web': 'crossbind vs Deno desktop：Web、モバイル、デスクトップアプリ',
    'Deno desktop turns a Deno program into a desktop app. crossbind also builds for phones, and runs your C++ and Rust in browsers, Node.js and React Native.':
        'Deno desktop は Deno のプログラムをデスクトップアプリにします。crossbind はモバイルにも対応し、C++ と Rust がブラウザー、Node.js、React Native で動きます。',
    'Deno desktop turns a Deno program into a desktop app. crossbind builds desktop apps too, and the same code also becomes an iOS and Android app.':
        'Deno desktop は、Deno のプログラムをデスクトップアプリにします。crossbind でもデスクトップアプリを作れ、同じコードから iOS と Android のアプリも作れます。',
    'turns a Deno program into a desktop app that shows a web page.': 'Deno のプログラムを、Web ページを表示するデスクトップアプリにします。',
    'macOS, Linux': 'macOS、Linux',
    'You want the same app on phones too.': '同じアプリをスマートフォンでも提供したい場合。',
    'You want to import a C++ header or a Rust file, without describing each function for FFI.':
        'FFI 用の定義を関数ごとに書かずに、C++ のヘッダーファイルや Rust のファイルをインポートしたい場合。',
    'You want the same C++ or Rust in browsers or React Native.': '同じ C++ や Rust のコードを、ブラウザーや React Native でも使いたい場合。',
    'Your app needs Node.js APIs, or npm packages that use them.': 'アプリに Node.js の API や、それを使う npm パッケージが必要な場合。',
    'You already use Deno for your server or your scripts.': 'サーバーやスクリプトで、すでに Deno を使っている場合。',
    'You want to build for every desktop from any computer, without Docker.':
        'Docker を使わず、どのコンピューターからでもすべてのデスクトップ OS 向けにビルドしたい場合。',
    'To build the app:': 'アプリをビルドするには：',
    "In Deno, `main.ts` also serves the page, with `Deno.serve`. [Deno's guide](https://docs.deno.com/runtime/desktop/bindings/) explains how the page calls it.":
        'Deno では、`main.ts` が `Deno.serve` でページの配信も行います。ページから呼び出す方法は、[Deno のガイド](https://docs.deno.com/runtime/desktop/bindings/)に説明があります。',
    'crossbind vs Wails: write your app in JavaScript or in Go': 'crossbind vs Wails：アプリを書くのは JavaScript か Go か',
    'Wails pairs a web page with a Go program, on desktops and phones. crossbind needs no Go: write the app in JavaScript, and import C++ or Rust when you need it.':
        'Wails は、デスクトップとモバイルで Web ページと Go を組み合わせます。crossbind に Go は不要です。JavaScript で書き、必要なら C++ や Rust をインポートします。',
    'Wails builds desktop and mobile apps with Go behind a web page. With crossbind you write the whole app in JavaScript, and call C++ or Rust only where you need it.':
        'Wails では、画面を Web ページで、その裏側を Go で書いて、デスクトップとモバイルのアプリを作ります。crossbind ではアプリ全体を JavaScript で書き、必要なところだけ C++ や Rust を呼び出します。',
    'pairs a web page with a Go program, whose methods the page calls.':
        'Web ページと Go のプログラムを組み合わせ、Go のメソッドをページから呼び出します。',
    'You want to write the whole app in JavaScript or TypeScript.': 'アプリ全体を JavaScript か TypeScript で書きたい場合。',
    'You want the same native code in browsers, Node.js or React Native.':
        '同じネイティブコードを、ブラウザー、Node.js、React Native でも使いたい場合。',
    'You write Go, or have a Go program that needs a window.': 'Go で開発している場合や、ウィンドウを付けたい Go のプログラムがある場合。',
    'You need global shortcuts or start at login. crossbind does not have these yet.':
        'グローバルショートカットやログイン時の自動起動が必要な場合。crossbind はまだこれらに対応していません。',
    'You ship to Linux as an AppImage, rpm or Arch package.': 'Linux 向けに AppImage、rpm、Arch のパッケージで配布する場合。',
    'In Wails the page calls Go, and Go calls the C++ code through [cgo](https://pkg.go.dev/cmd/cgo). Code that is already in Go needs only the Go file. `changeme` is what a new project calls its Go module.':
        'Wails では、ページが Go を呼び出し、Go が [cgo](https://pkg.go.dev/cmd/cgo) を通して C++ のコードを呼び出します。すでに Go で書かれているコードなら、必要なのは Go のファイルだけです。`changeme` は、新しいプロジェクトの Go モジュールに付いている名前です。',
    'crossbind vs Neutralinojs: web, desktop and mobile apps': 'crossbind vs Neutralinojs：Web、デスクトップ、モバイルアプリ',
    'Neutralinojs turns a web page into a desktop app without compiling anything. crossbind also builds for phones, and calls your C++ and Rust from JavaScript.':
        'Neutralinojs は何もコンパイルせずに Web ページをデスクトップアプリにします。crossbind はスマートフォンにも対応し、JavaScript から C++ と Rust を呼び出せます。',
    'Neutralinojs turns a web page into a desktop app without a compiler. crossbind also builds it for phones, and lets the page call C++ and Rust.':
        'Neutralinojs は、コンパイラーなしで Web ページをデスクトップアプリにします。crossbind はスマートフォン向けにもビルドでき、ページから C++ と Rust を呼び出せます。',
    'opens a web page as a desktop app, with a ready-made JavaScript API for files, commands and windows.':
        'Web ページをデスクトップアプリとして開きます。ファイル、コマンド、ウィンドウを扱う JavaScript API が最初から用意されています。',
    'Community plugin': 'コミュニティ製プラグイン',
    'Web files only': 'Web ファイルのみ',
    'You want to call C++ or Rust functions straight from the page.': 'ページから C++ や Rust の関数を直接呼び出したい場合。',
    'You want installers and store uploads from the same tool.': 'インストーラーの作成とストアへのアップロードを、同じツールで行いたい場合。',
    'You do not want to install a compiler, an SDK or Docker.': 'コンパイラー、SDK、Docker をインストールしたくない場合。',
    'You want to read files and run commands from JavaScript, without native code.':
        'ネイティブコードを書かずに、JavaScript からファイルを読んだりコマンドを実行したりしたい場合。',
    'Your native code is a program of its own, in any language.': 'ネイティブコードが独立したプログラムになっている場合（言語は問いません）。',
    'You only need this if your app uses C++. Both pages use the same function:':
        'これが必要なのは、アプリで C++ を使う場合だけです。どちらのページも同じ関数を使います：',
    'In Neutralinojs, C++ is a program of its own: the page runs it and reads what it prints. An [extension](https://neutralino.js.org/docs/how-to/extensions-overview) keeps such a program running, and talks to it through a WebSocket.':
        'Neutralinojs では、C++ のコードは独立したプログラムになります。ページはそのプログラムを実行し、出力を読み取ります。[拡張機能](https://neutralino.js.org/docs/how-to/extensions-overview)を使うと、プログラムを動かしたまま WebSocket で通信できます。',
    'crossbind vs Capacitor: web apps on phones and desktops': 'crossbind vs Capacitor：Web アプリをモバイルとデスクトップへ',
    'Both turn a web app into an iOS and Android app. Capacitor uses plugins in Swift and Kotlin. crossbind calls C++ and Rust, and also builds desktop apps.':
        'どちらも Web アプリを iOS と Android のアプリにします。Capacitor は Swift と Kotlin のプラグインを使います。crossbind は C++、Rust、デスクトップにも対応します。',
    'Capacitor turns a web app into an iOS and Android app. crossbind does that too, and builds the same app for macOS, Windows and Linux.':
        'Capacitor は、Web アプリを iOS と Android のアプリにします。crossbind でも同じことができ、さらにそのアプリを macOS、Windows、Linux 向けにもビルドできます。',
    'puts a web app in a native iOS or Android project, with plugins in Swift and Kotlin.':
        'Web アプリを iOS や Android のネイティブプロジェクトに組み込みます。プラグインは Swift と Kotlin で書きます。',
    UI: 'UI',
    'HTML, CSS, any framework': 'HTML、CSS、任意のフレームワーク',
    'Swift, Kotlin': 'Swift、Kotlin',
    'Through an extension': '拡張機能経由',
    'In plugins': 'プラグインで',
    'Xcode, Android projects': 'Xcode、Android のプロジェクト',
    Generated: '自動生成',
    'In your repository': 'リポジトリで管理',
    'Updates without a store': 'ストアを介さないアップデート',
    'On desktops': 'デスクトップで',
    'Apple, Google': 'Apple、Google',
    'You want the same app on desktops too.': '同じアプリをデスクトップでも提供したい場合。',
    'You want to call C++ or Rust from the page, without a plugin for each platform.':
        'プラットフォームごとにプラグインを書かずに、ページから C++ や Rust を呼び出したい場合。',
    'You do not want Xcode and Android projects in your repository.': 'Xcode や Android のプロジェクトをリポジトリに置きたくない場合。',
    'You want to write native code in Swift, and in Java or Kotlin.': 'ネイティブコードを、Swift と、Java または Kotlin で書きたい場合。',
    'You want to open and change the iOS and Android projects yourself.': 'iOS と Android のプロジェクトを自分で開いて変更したい場合。',
    'You need one of its many plugins, or a Cordova plugin.': '豊富なプラグインや、Cordova のプラグインを使いたい場合。',
    'Call native code from the page': 'ページからネイティブコードを呼び出す',
    'You only need this if your app has native code of its own. crossbind imports one C++ header on every platform. A Capacitor plugin is written twice, in Swift for iOS and in Java or Kotlin for Android:':
        'これが必要なのは、アプリに独自のネイティブコードがある場合だけです。crossbind では、どのプラットフォームでも同じ C++ のヘッダーファイルをインポートします。Capacitor のプラグインは、iOS 用に Swift で、Android 用に Java か Kotlin で、それぞれ書きます：',
    'On iOS, also change `CapacitorView.swift` so that it returns `MyViewController()`. Capacitor explains these files for [iOS](https://capacitorjs.com/docs/ios/custom-code) and for [Android](https://capacitorjs.com/docs/android/custom-code). With crossbind, Swift and Kotlin go in [an extension](/guide/using-extensions/#write).':
        'iOS では、`CapacitorView.swift` も `MyViewController()` を返すように変更します。これらのファイルについては、Capacitor の [iOS](https://capacitorjs.com/docs/ios/custom-code) と [Android](https://capacitorjs.com/docs/android/custom-code) のドキュメントに説明があります。crossbind では、Swift と Kotlin のコードは[拡張機能](/guide/using-extensions/#write)に書きます。',
    'crossbind vs Expo: apps from web code or React Native': 'crossbind vs Expo：Web 技術で作るか React Native で作るか',
    'Expo builds iOS, Android and web apps with React Native. crossbind builds them from HTML and CSS, adds desktop apps, and also works inside an Expo app.':
        'Expo は React Native で iOS、Android、Web のアプリを作ります。crossbind は HTML と CSS から作り、デスクトップにも対応します。Expo アプリの中でも使えます。',
    'Expo builds apps with React Native, whose screens are native views. crossbind builds apps from HTML and CSS, for desktops as well as phones. It can also add C++ and Rust to an Expo app.':
        'Expo は React Native でアプリを作り、画面はネイティブビューで構成されます。crossbind は、スマートフォンだけでなくデスクトップ向けのアプリも HTML と CSS から作ります。Expo アプリに C++ と Rust を追加することもできます。',
    'is a framework for React Native apps, with services that build, submit and update them.':
        'React Native アプリのフレームワークです。アプリのビルド、ストアへの提出、アップデートを行うサービスもあります。',
    'React Native components': 'React Native のコンポーネント',
    'Expo Modules': 'Expo Modules',
    'You have a web app, and want it on phones and desktops with the same HTML and CSS.':
        '今ある Web アプリを、同じ HTML と CSS のままスマートフォンとデスクトップでも提供したい場合。',
    'You want desktop apps from the same code.': '同じコードからデスクトップアプリも作りたい場合。',
    'You want the same C++ or Rust in the app and in browsers.': '同じ C++ や Rust のコードを、アプリとブラウザーの両方で使いたい場合。',
    'You want every screen made of native views.': 'すべての画面をネイティブビューで作りたい場合。',
    "You want to use React Native's libraries.": 'React Native のライブラリを使いたい場合。',
    'You want to send JavaScript changes to phones without a store review.': 'JavaScript の変更を、ストアの審査なしでスマートフォンに届けたい場合。',
    'The same screen in both': '同じ画面を両方で書く',
    'A field for a name, and a greeting that follows it:': '名前の入力欄と、入力に合わせて変わるあいさつです：',
    'Vue, Svelte and plain JavaScript work too. To start a project and open it in the iOS Simulator:':
        'Vue、Svelte、素の JavaScript でも書けます。プロジェクトを始めて iOS シミュレーターで開くには：',
    'To start a project and open it in the iOS Simulator:': 'プロジェクトを始めて iOS シミュレーターで開くには：',
    'You can also use both: crossbind [adds C++ and Rust to an Expo app](/guide/react-native/#expo), and to [its web build](/guide/metro/#web).':
        '両方を一緒に使うこともできます。crossbind は、[Expo アプリに C++ と Rust を追加](/guide/react-native/#expo)でき、[その Web ビルド](/guide/metro/#web)でも使えます。',
    'crossbind vs NitroUI: web or native UI for mobile apps': 'crossbind vs NitroUI：モバイルの UI は Web かネイティブか',
    'NitroUI builds iOS and Android apps from React and native views. crossbind builds them from HTML and CSS, together with desktop apps and the web version.':
        'NitroUI は React とネイティブビューで iOS と Android のアプリを作ります。crossbind は HTML と CSS から、デスクトップアプリや Web 版も合わせて作れます。',
    "NitroUI draws a React app with the phone's own native views. crossbind shows your HTML and CSS in the phone's web view, and builds the same app for desktops and the web.":
        'NitroUI は、React アプリをスマートフォンのネイティブビューで描画します。crossbind は HTML と CSS をスマートフォンの WebView で表示し、同じアプリをデスクトップと Web 向けにもビルドします。',
    'renders React components as native iOS and Android views.': 'React のコンポーネントを、iOS と Android のネイティブビューとして描画します。',
    'React, its own components': 'React と独自のコンポーネント',
    'Through a Nitro spec': 'Nitro の spec 経由',
    'You want to keep your HTML, CSS and web components.': '今の HTML、CSS、Web のコンポーネントをそのまま使いたい場合。',
    'You want the same app on desktops and the web.': '同じアプリをデスクトップと Web でも提供したい場合。',
    'You want to call C++ or Rust without writing a spec.': 'spec を書かずに C++ や Rust を呼び出したい場合。',
    'You build only for phones, and want every view to be native.': 'スマートフォン向けにだけ開発し、すべてのビューをネイティブにしたい場合。',
    'You want to write the screens in React, and native code in Swift or Kotlin.':
        '画面を React で、ネイティブコードを Swift か Kotlin で書きたい場合。',
    'You want native functions that answer at once, without a promise.': 'Promise を介さず、すぐに結果を返すネイティブ関数が必要な場合。',
    'crossbind vs Exact: one codebase for web, mobile and desktop': 'crossbind vs Exact：Web、モバイル、デスクトップ共通のコード',
    'Both build one codebase for web, mobile and desktop. Exact has its own UI language and native views. crossbind takes your HTML and CSS, C++ and Rust.':
        'どちらも 1 つのコードで Web、モバイル、デスクトップに対応します。Exact は独自の UI 言語とネイティブビュー、crossbind は HTML、CSS、C++、Rust を使います。',
    'Exact builds web, phone and desktop apps from a UI language of its own. crossbind builds them from the HTML, CSS and JavaScript you already have.':
        'Exact は、独自の UI 言語で Web、スマートフォン、デスクトップのアプリを作ります。crossbind は、今ある HTML、CSS、JavaScript から作ります。',
    'builds the screens from Contract, a UI language of its own, with the logic in TypeScript or Rust.':
        '画面を独自の UI 言語 Contract で、ロジックを TypeScript か Rust で書きます。',
    'Contract, its own language': 'Contract（独自の言語）',
    'In modules': 'モジュールで',
    'Linux in progress': 'Linux は開発中',
    'You want to use HTML, CSS and the npm packages you know.': 'HTML、CSS、使い慣れた npm パッケージを使いたい場合。',
    'You want to build for every system on one Mac.': '1 台の Mac で、すべてのシステム向けにビルドしたい場合。',
    'You want to use C++ and Rust libraries on every platform, browsers included.':
        'C++ と Rust のライブラリを、ブラウザーも含むすべてのプラットフォームで使いたい場合。',
    'You want native views on phones and on macOS.': 'スマートフォンと macOS でネイティブビューを使いたい場合。',
    'You want a compiler that checks screens, state and data together.': '画面、状態、データをまとめて検査するコンパイラーが欲しい場合。',
    'You want the same app in a terminal too.': '同じアプリをターミナルでも動かしたい場合。',
    'Exact is built from source for now. To install it, start a project and open it in the iOS Simulator:':
        'Exact は、今のところソースからビルドします。インストールしてプロジェクトを始め、iOS シミュレーターで開くには：',
    'We make crossbind. The {tool} column comes from [its documentation]({docs}), read on {day}. {note} [Suggest a correction]({correction}).':
        'この比較は crossbind の開発元が作成しています。{tool} の列は、[公式ドキュメント]({docs})に基づいています（確認日：{day}）。{note}誤りを見つけたら、[修正を提案]({correction})してください。',
    'Exact calls itself an early preview, and crossbind is in beta.': 'Exact は自らを早期プレビューと位置づけています。crossbind はベータ版です。',
    'crossbind vs One: HTML and CSS apps on every platform': 'crossbind vs One：HTML と CSS のアプリをあらゆる環境で',
    'Both turn HTML, CSS and JavaScript into web, phone and desktop apps. One draws React natively. crossbind takes any web framework, and your C++ and Rust.':
        'どちらも HTML と CSS で Web、モバイル、デスクトップアプリを作れます。One は React をネイティブに描画し、crossbind は任意のフレームワーク、C++、Rust を使えます。',
    "One runs the same React, HTML and CSS on the web and as native apps, without a web view. crossbind shows your page in the system's web view, with any framework, and adds C++ and Rust.":
        'One では、同じ React、HTML、CSS が、Web でも、WebView を使わないネイティブアプリとしても動きます。crossbind は、どのフレームワークで書いたページでもシステムの WebView で表示し、C++ と Rust も使えるようにします。',
    'is a React framework that runs on the web, and draws the same HTML and CSS with native views in apps.':
        'Web で動く React フレームワークです。アプリでは、同じ HTML と CSS をネイティブビューで描画します。',
    'React, HTML, CSS': 'React、HTML、CSS',
    'macOS, others experimental': 'macOS、ほかは実験的',
    'iOS only': 'iOS のみ',
    Apple: 'Apple',
    'You use Vue, Svelte or plain JavaScript, or a React library that needs a browser.':
        'Vue、Svelte、素の JavaScript、またはブラウザーが必要な React のライブラリを使っている場合。',
    'You want to release on Google Play or for Windows now.': '今すぐ Google Play や Windows 向けにリリースしたい場合。',
    'You have C++ or Rust code to call.': '呼び出したい C++ や Rust のコードがある場合。',
    'You want native views, and still write React with HTML and CSS.': 'ネイティブビューを使いながら、React を HTML と CSS で書きたい場合。',
    'You want server code and API routes in the same framework.': 'サーバーのコードや API ルートも、同じフレームワークで書きたい場合。',
    'You want to update your iPhone app without a store review.': 'iPhone アプリを、ストアの審査なしでアップデートしたい場合。',
    'One is in alpha, and crossbind is in beta.': 'One はアルファ版、crossbind はベータ版です。',
    'crossbind vs Native Shell: web or native UI for your app': 'crossbind vs Native Shell：アプリの UI は Web かネイティブか',
    'Native Shell builds apps from native views, in TSX or Rust. crossbind builds them from HTML and CSS, so one codebase runs on the web, phones and desktops.':
        'Native Shell は TSX か Rust でネイティブビューのアプリを作ります。crossbind は HTML と CSS から作り、1 つのコードが Web、モバイル、デスクトップで動きます。',
    'Native Shell builds apps from native views for phones, desktops, the web and the terminal. crossbind builds apps for phones, desktops and the web from your HTML and CSS, and adds C++.':
        'Native Shell は、スマートフォン、デスクトップ、Web、ターミナル向けのアプリをネイティブビューで作ります。crossbind は、スマートフォン、デスクトップ、Web 向けのアプリを今ある HTML と CSS から作り、C++ にも対応します。',
    'builds apps from native views, written in TSX or entirely in Rust.':
        'ネイティブビューでアプリを作ります。TSX で書くことも、すべて Rust で書くこともできます。',
    'TSX or Rust components': 'TSX か Rust のコンポーネント',
    'Apple, Google, Microsoft, Flathub': 'Apple、Google、Microsoft、Flathub',
    'Apache-2.0': 'Apache-2.0',
    'You have a web app, and want to keep its HTML, CSS and npm packages.':
        '今ある Web アプリの HTML、CSS、npm パッケージをそのまま使いたい場合。',
    'You have C++ code to call.': '呼び出したい C++ のコードがある場合。',
    'You want native views on phones and on desktops.': 'スマートフォンとデスクトップでネイティブビューを使いたい場合。',
    'You want to write the whole app in Rust.': 'アプリ全体を Rust で書きたい場合。',
    'You want to update the app without a store review.': 'アプリを、ストアの審査なしでアップデートしたい場合。',
    'Electron alternatives': 'Electron の代替ツール',
    'Electron alternatives that keep your web UI': 'Web の UI をそのまま使える Electron の代替ツール',
    'Tauri, Electrobun, Deno desktop, Wails, Neutralinojs and crossbind run your web UI without bundling a browser. See which also run on phones and the web.':
        'Tauri、Electrobun、Deno desktop、Wails、Neutralinojs、crossbind は、ブラウザーを同梱せずに Web の UI を動かします。スマートフォンや Web への対応も比べます。',
    'Electron puts a whole browser and Node.js inside every app. The other tools here use the web view the system already has, so their apps are smaller.':
        'Electron は、すべてのアプリにブラウザー全体と Node.js を同梱します。ここで紹介するほかのツールは、システムに備わっている WebView を使うので、アプリが小さくなります。',
    'C++, Rust (addons)': 'C++、Rust（アドオン）',
    'Zig, Rust, Go': 'Zig、Rust、Go',
    'C, C++, Rust (FFI)': 'C、C++、Rust（FFI）',
    Go: 'Go',
    'All seven build apps for macOS, Windows and Linux. Electrobun and Deno desktop can bundle Chromium too, when you ask them to.':
        '7 つのツールはすべて、macOS、Windows、Linux 向けのアプリをビルドできます。Electrobun と Deno desktop は、設定すれば Chromium を同梱することもできます。',
    'App size, memory and startup time': 'アプリのサイズ、メモリ、起動時間',
    'We built the same small app with three of them:': 'そのうちの 3 つで、同じ小さなアプリを作りました：',
    'When to pick each': 'それぞれが向いているケース',
    'when you want the same code on phones and the web too, or have C++ or Rust to call from the page.':
        '同じコードをスマートフォンや Web でも使いたい場合や、ページから呼び出したい C++ や Rust のコードがある場合。',
    'when the app needs Node.js, or the same browser engine on every computer.':
        'アプリに Node.js が必要な場合や、どのコンピューターでも同じブラウザーエンジンで動かす必要がある場合。',
    'when you want the app on phones too, and its core in Rust.': 'アプリをスマートフォンでも提供し、そのコアを Rust で書きたい場合。',
    'when you want to write the whole app in TypeScript, on Bun.': 'アプリ全体を、Bun で動く TypeScript で書きたい場合。',
    "when you want Node.js APIs and npm packages, but a smaller app than Electron's.":
        'Node.js の API と npm パッケージを使いながら、Electron より小さなアプリにしたい場合。',
    'when you write Go.': 'Go で開発している場合。',
    'when a small app in plain JavaScript is enough.': '素の JavaScript で書いた小さなアプリで十分な場合。',
    "We make crossbind. The other tools' rows come from their own documentation, read on {day}: {docs}. {note} [Suggest a correction]({correction}).":
        'この比較は crossbind の開発元が作成しています。ほかのツールの行は、各ツールのドキュメントに基づいています（確認日：{day}）：{docs}。{note}誤りを見つけたら、[修正を提案]({correction})してください。',
    'We measured on {day}, {where}, with crossbind {crossbind}, Electron {electron} and Tauri {tauri}. App size is the macOS disk image, and memory counts every process. [Raw results]({results}). [Run it yourself]({scripts}).':
        'サイズ、メモリ、時間は、{where}計測しました（{day}、crossbind {crossbind}、Electron {electron}、Tauri {tauri}）。アプリのサイズは macOS のディスクイメージのサイズ、メモリは全プロセスの合計です。[計測の生データ]({results})と[計測スクリプト]({scripts})を公開しているので、手元でも確かめられます。',
    'crossbind vs Emscripten: C++ for web, mobile and desktop': 'crossbind vs Emscripten：Web、モバイル、デスクトップの C++',
    'Emscripten compiles C++ to WebAssembly. crossbind runs it for you, writes the bindings, and builds the same C++ for Node.js, React Native, desktop and mobile.':
        'Emscripten は C++ を WebAssembly にコンパイルします。crossbind はその実行とバインディングの生成を行い、Node.js、React Native、アプリ向けにもビルドします。',
    'Emscripten compiles C++ to WebAssembly. crossbind runs Emscripten for you, and also builds the same C++ natively for Node.js, React Native, desktop and mobile.':
        'Emscripten は、C++ を WebAssembly にコンパイルします。crossbind は Emscripten を自動で実行し、同じ C++ を Node.js、React Native、デスクトップ、モバイル向けにネイティブでもビルドします。',
    'is the compiler itself. You write the bindings with embind and run `em++`.':
        'コンパイラーそのものです。embind でバインディングを書き、`em++` を実行するのは自分です。',
    'Desktop and mobile apps': 'デスクトップとモバイルのアプリ',
    'Web worker': 'Web Worker',
    'By default': '既定で使用',
    'Ready-made libraries': 'すぐに使えるライブラリ',
    'npm packages': 'npm パッケージ',
    'Emscripten Ports': 'Emscripten Ports',
    'Bundle size': 'バンドルサイズ',
    '{value} KB': '{value} KB',
    '{calls} calls': '{calls} 回の呼び出し',
    'MIT or NCSA': 'MIT または NCSA',
    'You want to import a C++ header without writing bindings.': 'バインディングを書かずに、C++ のヘッダーファイルをインポートしたい場合。',
    'You want the same C++ in Node.js, in React Native or in an app too.':
        '同じ C++ のコードを、Node.js、React Native、アプリでも使いたい場合。',
    'You want libraries such as GDAL, SQLite and OpenSSL ready to install from npm.':
        'GDAL、SQLite、OpenSSL などのライブラリを、npm からインストールしてすぐに使いたい場合。',
    'You only need the browser, and want the smallest bundle.': 'ブラウザーだけで使い、バンドルをできるだけ小さくしたい場合。',
    'You want to choose every compiler option yourself.': 'コンパイラーのオプションをすべて自分で決めたい場合。',
    'You are porting a whole C or C++ program, such as a game with SDL and OpenGL.':
        'SDL と OpenGL を使うゲームのように、C や C++ のプログラム全体を移植する場合。',
    'Both pages call the same function:': 'どちらのページも同じ関数を呼び出します：',
    "By default crossbind runs native code in a web worker, so a long call never freezes the page. Each call then returns a promise and takes about {time}. The table was measured with `useWorker: false`, which runs it on the page's own thread.":
        'crossbind は既定で、ネイティブコードを Web Worker で実行します。そのため、時間のかかる呼び出しがあってもページは止まりません。この場合、呼び出しは Promise を返し、1 回に約 {time} かかります。表の値は、ページ自身のスレッドで実行する `useWorker: false` で計測しました。',
    '{value} µs': '{value} µs',
    "[Emscripten's guide](https://emscripten.org/docs/porting/connecting_cpp_and_javascript/embind.html) explains embind.":
        'embind については、[Emscripten のガイド](https://emscripten.org/docs/porting/connecting_cpp_and_javascript/embind.html)に説明があります。',
    'the same page': '同じページ',
    "Bundle size is the page's JavaScript and WebAssembly, compressed with gzip. crossbind's includes a web worker, and a file system for the native code.":
        'バンドルサイズは、ページの JavaScript と WebAssembly を gzip で圧縮したサイズです。crossbind のバンドルには、Web Worker と、ネイティブコード用のファイルシステムも含まれます。',
    'crossbind vs wasm-bindgen: Rust for web, mobile and Node.js':
        'crossbind vs wasm-bindgen：Rust を Web、モバイル、Node.js へ',
    'wasm-bindgen connects Rust to JavaScript in WebAssembly. crossbind needs no attributes, and builds the same Rust for Node.js, React Native and apps.':
        'wasm-bindgen は、WebAssembly の Rust を JavaScript につなぎます。crossbind に属性は不要で、同じ Rust を Node.js、React Native、アプリ向けにもビルドします。',
    'wasm-bindgen connects Rust to JavaScript in browsers. crossbind does that without attributes, and builds the same Rust natively for Node.js, React Native, desktop and mobile.':
        'wasm-bindgen は、ブラウザーで Rust を JavaScript につなぎます。crossbind は属性（attribute）を付けずに同じことができ、同じ Rust を Node.js、React Native、デスクトップ、モバイル向けにネイティブでもビルドします。',
    'connects Rust functions marked with `#[wasm_bindgen]` to JavaScript, in WebAssembly.':
        '`#[wasm_bindgen]` を付けた Rust の関数を、WebAssembly で JavaScript につなぎます。',
    'Async Rust functions': 'Rust の非同期関数',
    'Browser APIs from Rust': 'Rust からのブラウザー API',
    'You want to import a Rust file as it is, without attributes.': '属性を付けずに、Rust のファイルをそのままインポートしたい場合。',
    'You want the same Rust, built natively, in Node.js, React Native or an app.':
        '同じ Rust のコードを、ネイティブにビルドして Node.js、React Native、アプリでも使いたい場合。',
    'You have C++ code as well.': 'C++ のコードもある場合。',
    'Your Rust code uses the DOM, `fetch` or other browser APIs.': 'Rust のコードが DOM や `fetch` などのブラウザー API を使う場合。',
    'You want async Rust functions that return a promise.': 'Promise を返す Rust の非同期関数が必要な場合。',
    'The [wasm-bindgen guide](https://wasm-bindgen.github.io/wasm-bindgen/examples/without-a-bundler.html) explains these files.':
        'これらのファイルについては、[wasm-bindgen のガイド](https://wasm-bindgen.github.io/wasm-bindgen/examples/without-a-bundler.html)に説明があります。',
    'crossbind vs napi-rs: Rust for Node.js, web and mobile': 'crossbind vs napi-rs：Rust を Node.js、Web、モバイルへ',
    'napi-rs builds Node.js addons from Rust. crossbind takes one Rust or C++ library to Node.js, browsers, React Native, and desktop and mobile apps.':
        'napi-rs は Rust から Node.js アドオンをビルドします。crossbind なら、Rust や C++ のライブラリがブラウザー、React Native、デスクトップやモバイルでも動きます。',
    'napi-rs builds Node.js addons from Rust. crossbind builds them from Rust and C++, and takes the same code to browsers, React Native, and desktop and mobile apps.':
        'napi-rs は、Rust から Node.js アドオンをビルドします。crossbind は Rust と C++ のどちらからでもビルドでき、同じコードをブラウザー、React Native、デスクトップやモバイルのアプリでも使えます。',
    'builds a Node.js addon from Rust code that you mark with `#[napi]`.':
        '`#[napi]` を付けた Rust のコードから、Node.js アドオンをビルドします。',
    'Needs COOP, COEP': 'COOP、COEP が必要',
    'Addon size': 'アドオンのサイズ',
    'You want the same code in React Native or in an app too.': '同じコードを、React Native やアプリでも使いたい場合。',
    'You only need Node.js, and want the smallest addon and the fastest calls.': 'Node.js だけで使い、最小のアドオンと最速の呼び出しを求める場合。',
    'You publish the addon on npm, and want a template that builds and publishes a package for each platform.':
        'アドオンを npm で公開し、プラットフォームごとのパッケージをビルドして公開するテンプレートが欲しい場合。',
    'Call Rust from Node.js': 'Node.js から Rust を呼び出す',
    'Both programs call the same function:': 'どちらのプログラムも同じ関数を呼び出します：',
    'To build and run it:': 'ビルドして実行するには：',
    'the same addon': '同じアドオン',
    'Both are release builds, and ran in Node.js {node}.': 'どちらもリリースビルドで、Node.js {node} で実行しました。',
    'crossbind vs node-addon-api: C++ for Node.js, web and mobile':
        'crossbind vs node-addon-api：C++ を Node.js、Web、モバイルへ',
    'With node-addon-api you write a Node.js addon by hand. crossbind reads your C++ header, and builds the same code for browsers, React Native and apps.':
        'node-addon-api では Node.js アドオンを手書きします。crossbind は C++ ヘッダーファイルを読み、同じコードをブラウザー、React Native、アプリ向けにもビルドします。',
    'node-addon-api helps you write Node.js addons by hand in C++. crossbind writes the binding for you, and takes the same C++ to browsers, React Native, and desktop and mobile apps.':
        'node-addon-api は、Node.js アドオンを C++ で手書きするためのライブラリです。crossbind はバインディングを自動で生成し、同じ C++ をブラウザー、React Native、デスクトップやモバイルのアプリでも使えるようにします。',
    'is a set of C++ classes over Node-API, from the Node.js project. You write the binding with them.':
        'Node.js プロジェクトが提供する、Node-API をラップする C++ のクラス群です。これらを使って、バインディングを自分で書きます。',
    'Async functions': '非同期関数',
    'Browsers, crossbind apps': 'ブラウザー、crossbind アプリ',
    'You want the same C++ in browsers, React Native or an app.': '同じ C++ のコードを、ブラウザー、React Native、アプリでも使いたい場合。',
    'You only need Node.js or Electron, and want the smallest addon.': 'Node.js か Electron だけで使い、アドオンをできるだけ小さくしたい場合。',
    'You want to decide yourself how each value passes between C++ and JavaScript.':
        'C++ と JavaScript の間でそれぞれの値をどう受け渡すかを、自分で決めたい場合。',
    'You want C++ functions that run in the background and return a promise.': 'バックグラウンドで動き、Promise を返す C++ の関数が必要な場合。',
    'Call C++ from Node.js': 'Node.js から C++ を呼び出す',
    'The [node-addon-api documentation](https://github.com/nodejs/node-addon-api/blob/main/doc/README.md) explains these files. In an Electron app, crossbind [builds the addon](/guide/electron/) for you.':
        'これらのファイルについては、[node-addon-api のドキュメント](https://github.com/nodejs/node-addon-api/blob/main/doc/README.md)に説明があります。Electron アプリでは、crossbind が[アドオンをビルド](/guide/electron/)します。',
    'crossbind vs Nitro Modules: C++ for mobile, web and Node.js': 'crossbind vs Nitro Modules：C++ をモバイル、Web、Node.js へ',
    'Nitro Modules connects C++, Swift and Kotlin to React Native. crossbind takes one C++ or Rust library to React Native, browsers, Node.js and desktop apps.':
        'Nitro Modules は C++、Swift、Kotlin を React Native につなぎます。crossbind なら、C++ や Rust のライブラリがブラウザー、Node.js、デスクトップでも動きます。',
    'Nitro Modules connects C++, Swift and Kotlin to React Native. crossbind connects C++ and Rust, and the same code also runs in browsers, Node.js and desktop apps.':
        'Nitro Modules は、C++、Swift、Kotlin を React Native につなぎます。crossbind は C++ と Rust をつなぎ、同じコードがブラウザー、Node.js、デスクトップアプリでも動きます。',
    'generates bindings for C++, Swift and Kotlin from a TypeScript spec that you write.':
        '自分で書いた TypeScript の spec から、C++、Swift、Kotlin のバインディングを生成します。',
    'Apps without React Native': 'React Native を使わないアプリ',
    'Native views': 'ネイティブビュー',
    'In crossbind apps': 'crossbind アプリで',
    '{calls} calls, iOS': '{calls} 回の呼び出し（iOS）',
    '{calls} calls, Android': '{calls} 回の呼び出し（Android）',
    'You want to import a C++ header or a Rust file without writing a spec.':
        'spec を書かずに、C++ のヘッダーファイルや Rust のファイルをインポートしたい場合。',
    'You want the same code on the web or in Node.js too.': '同じコードを、Web や Node.js でも使いたい場合。',
    "You want to use the phone's own APIs from Swift or Kotlin.": 'スマートフォン自体の API を、Swift や Kotlin から使いたい場合。',
    'You want your own native views in React Native.': 'React Native で独自のネイティブビューを作りたい場合。',
    'You want native functions in React Native that run in the background and return a promise.':
        'React Native で、バックグラウンドで動き、Promise を返すネイティブ関数が必要な場合。',
    'Call C++ from React Native': 'React Native から C++ を呼び出す',
    'Both apps call the same function:': 'どちらのアプリも同じ関数を呼び出します：',
    "[Nitro's guide](https://nitro.margelo.com/docs/getting-started/how-to-build-a-nitro-module) explains these files. React Native's own [C++ Turbo Modules](https://reactnative.dev/docs/the-new-architecture/pure-cxx-modules) also start from a TypeScript spec and a C++ class, which you then register for iOS and for Android.":
        'これらのファイルについては、[Nitro のガイド](https://nitro.margelo.com/docs/getting-started/how-to-build-a-nitro-module)に説明があります。React Native 自身の [C++ Turbo Modules](https://reactnative.dev/docs/the-new-architecture/pure-cxx-modules) も、TypeScript の spec と C++ のクラスを書くところから始まり、そのクラスを iOS と Android のそれぞれに登録します。',
    'the same React Native app': '同じ React Native アプリ',
    'The calls ran in the iOS Simulator and in the Android emulator, in release builds.':
        '呼び出しの時間は、iOS シミュレーターと Android エミュレーターで動かしたリリースビルドのものです。',
    'crossbind vs UniFFI: Rust and C++ for JavaScript': 'crossbind vs UniFFI：Rust と C++ を JavaScript で使う',
    'UniFFI connects Rust to Kotlin, Swift and Python. crossbind connects Rust and C++ to JavaScript in browsers, Node.js, React Native, desktop and mobile apps.':
        'UniFFI は Rust を Kotlin、Swift、Python につなぎます。crossbind は Rust と C++ を JavaScript につなぎ、ブラウザー、Node.js、React Native、アプリで使えます。',
    'UniFFI connects Rust to Kotlin, Swift and Python. crossbind connects Rust and C++ to JavaScript, in browsers, Node.js, React Native, and desktop and mobile apps.':
        'UniFFI は、Rust を Kotlin、Swift、Python につなぎます。crossbind は、Rust と C++ を JavaScript につなぎます。ブラウザー、Node.js、React Native、デスクトップやモバイルのアプリで使えます。',
    'generates bindings for Kotlin, Swift, Python and Ruby. A separate tool, [uniffi-bindgen-react-native](https://jhugman.github.io/uniffi-bindgen-react-native/), adds JavaScript.':
        'Kotlin、Swift、Python、Ruby のバインディングを生成します。JavaScript には、別のツール [uniffi-bindgen-react-native](https://jhugman.github.io/uniffi-bindgen-react-native/) が対応します。',
    'Built in': '標準対応',
    'Separate tool': '別ツール',
    'Kotlin, Swift, Python': 'Kotlin、Swift、Python',
    'MPL-2.0': 'MPL-2.0',
    'You call the Rust code only from JavaScript.': 'Rust のコードを JavaScript からだけ呼び出す場合。',
    'You call the same Rust code from Kotlin, Swift or Python too.': '同じ Rust のコードを、Kotlin、Swift、Python からも呼び出す場合。',
    'You want async Rust functions.': 'Rust の非同期関数が必要な場合。',
    'You want a tool that is proven in production: Firefox uses it on desktop and mobile.':
        '本番環境での実績があるツールを使いたい場合。UniFFI は、デスクトップ版とモバイル版の Firefox で使われています。',
    'Call Rust from React Native': 'React Native から Rust を呼び出す',
    "In React Native, UniFFI's code lives in a library of its own. The [uniffi-bindgen-react-native guide](https://jhugman.github.io/uniffi-bindgen-react-native/guides/rn/getting-started.html) shows how to make one.":
        'React Native では、UniFFI のコードを独立したライブラリに置きます。作り方は、[uniffi-bindgen-react-native のガイド](https://jhugman.github.io/uniffi-bindgen-react-native/guides/rn/getting-started.html)にあります。',
    "The calls ran in the iOS Simulator and in the Android emulator, in release builds. UniFFI passes a string as a byte buffer, which takes several native calls each time. What the table says about JavaScript comes from [uniffi-bindgen-react-native's documentation](https://jhugman.github.io/uniffi-bindgen-react-native/).":
        '呼び出しの時間は、iOS シミュレーターと Android エミュレーターで動かしたリリースビルドのものです。UniFFI は文字列をバイトバッファーとして渡すので、呼び出しのたびに複数のネイティブ呼び出しが必要です。表の JavaScript に関する内容は、[uniffi-bindgen-react-native のドキュメント](https://jhugman.github.io/uniffi-bindgen-react-native/)に基づいています。',
};
