// The comparison pages (src/compare/) in Korean, keyed by their English; their controls are in ui.js.
export default {
    'How crossbind compares': 'crossbind와 다른 도구 비교',
    'crossbind vs Electron, Tauri, Emscripten and more': 'crossbind vs Electron, Tauri, Emscripten 등',
    'Most tools cover one platform or one language. crossbind builds one JavaScript codebase for web, mobile, desktop, server and CLI. See which tool covers what.':
        '대부분의 도구는 한 플랫폼이나 한 언어만 지원합니다. crossbind는 JavaScript 코드 하나로 웹, 모바일, 데스크톱, 서버, CLI 앱을 빌드합니다. 지원 범위를 비교하세요.',
    'crossbind {is} The other tools here cover part of that.': 'crossbind{is} 여기서 비교하는 다른 도구는 이 중 일부를 지원합니다.',
    'is the cross-platform toolchain for JavaScript. It builds and ships one codebase across web, mobile, desktop, server and CLI, and lets you use C++ and Rust without writing bindings.':
        '는 JavaScript를 위한 크로스 플랫폼 도구 모음입니다. 하나의 코드베이스로 웹, 모바일, 데스크톱, 서버, CLI 앱을 빌드하고 배포하며, 바인딩을 작성하지 않고 C++와 Rust를 사용할 수 있습니다.',
    'What each tool covers': '도구별 지원 범위',
    'Select a tool to see it next to crossbind.': '도구를 선택하면 crossbind와 나란히 비교할 수 있습니다.',
    Experimental: '실험적',
    'In web views': '웹뷰에서',
    'Community only': '커뮤니티 지원만',
    'In Electron': 'Electron에서',
    Server: '서버',
    'Terminal UI': '터미널 UI',
    'Import directly': '직접 가져오기',
    'Through an addon': '애드온으로',
    'Rust, C++ (FFI)': 'Rust, C++(FFI)',
    'Through FFI': 'FFI로',
    'Through Go': 'Go를 통해',
    'Separate process': '별도 프로세스',
    'Through Swift, Kotlin': 'Swift, Kotlin을 통해',
    'C++ (Turbo Modules)': 'C++(Turbo Modules)',
    'C++ (Nitro spec)': 'C++(Nitro 명세)',
    'Store upload': '스토어 업로드',
    'One command': '명령 하나로',
    'Snap Store only': 'Snap Store만',
    'Separate service': '별도 서비스',
    'App Store only': 'App Store만',
    'A check means the tool builds your code for that platform. You can also host the page of an Electron or Tauri app as a website, but its native code runs only in the app.':
        '체크 표시는 도구가 해당 플랫폼용으로 코드를 빌드한다는 뜻입니다. Electron이나 Tauri 앱의 페이지는 웹사이트로도 호스팅할 수 있지만, 네이티브 코드는 앱에서만 실행됩니다.',
    'Tools that build apps': '앱을 빌드하는 도구',
    'JavaScript, Rust': 'JavaScript, Rust',
    'JavaScript, Zig, Rust, Go': 'JavaScript, Zig, Rust, Go',
    'Go, JavaScript': 'Go, JavaScript',
    'JavaScript, React': 'JavaScript, React',
    'Contract, TypeScript, Rust': 'Contract, TypeScript, Rust',
    'TSX, Rust': 'TSX, Rust',
    'Web engine': '웹 엔진',
    'System web view': '시스템 웹뷰',
    'Bundled Chromium': '내장 Chromium',
    'System, or bundled Chromium': '시스템 웹뷰 또는 내장 Chromium',
    'Not used': '사용 안 함',
    'Lists, forms, menus, dialogs': '목록, 양식, 메뉴, 대화 상자',
    'Menus, dialogs': '메뉴, 대화 상자',
    'Dialogs, action sheets': '대화 상자, 액션 시트',
    Everything: 'UI 전체',
    'Not on Windows, Linux': 'Windows, Linux 제외',
    'Node.js APIs (fs, http)': 'Node.js API(fs, http)',
    'In Bun': 'Bun에서',
    'In Deno': 'Deno에서',
    'Looking for a desktop framework that does not bundle a browser? See [Electron alternatives](/compare/electron-alternatives/).':
        '브라우저를 내장하지 않는 데스크톱 프레임워크를 찾고 있다면 [Electron 대안](/compare/electron-alternatives/)을 참고하세요.',
    'Tools that call C++ and Rust from JavaScript': 'JavaScript에서 C++와 Rust를 호출하는 도구',
    'C++, Rust': 'C++, Rust',
    'C, C++': 'C, C++',
    'C++, Swift, Kotlin': 'C++, Swift, Kotlin',
    Automatic: '자동',
    'By hand': '수동',
    'Rust attributes': 'Rust 속성',
    'TypeScript spec': 'TypeScript 명세',
    'TypeScript types': 'TypeScript 타입',
    'With a flag': '플래그 사용',
    "We make crossbind. The other tools' rows come from their own documentation, read on {day}: {docs}. [Suggest a correction]({correction}).":
        'crossbind는 저희가 만듭니다. 다른 도구의 행은 {day}에 확인한 각 도구의 공식 문서({docs})를 바탕으로 작성했습니다. [수정 제안하기]({correction}).',
    'crossbind vs {tool}': 'crossbind vs {tool}',
    'crossbind vs Electron: apps for desktop, mobile and web': 'crossbind vs Electron: 데스크톱, 모바일, 웹 앱',
    'Electron builds desktop apps with Chromium inside. crossbind builds one codebase for desktop, mobile, web and server, and the same app is {ourSize}, not {theirSize}.':
        'Electron은 Chromium을 내장한 데스크톱 앱을 빌드합니다. crossbind는 한 코드베이스로 데스크톱, 모바일, 웹, 서버 앱을 빌드하며, 같은 앱이 {theirSize} 대신 {ourSize}입니다.',
    '{value} MB': '{value} MB',
    'Electron builds desktop apps. crossbind builds them too, and takes the same code to phones, the web and the server.':
        'Electron은 데스크톱 앱을 빌드합니다. crossbind도 데스크톱 앱을 빌드하며, 같은 코드를 휴대폰과 웹, 서버에서도 실행합니다.',
    '**{tool}** {is}': '**{tool}**{is}',
    'puts Chromium and Node.js inside every app.': '은 모든 앱에 Chromium과 Node.js를 넣습니다.',
    'C++ and Rust in browsers': '브라우저에서 C++와 Rust 사용',
    'macOS, Windows, Linux': 'macOS, Windows, Linux',
    'iOS, Android': 'iOS, Android',
    'App size': '앱 크기',
    'Startup time': '시작 시간',
    '{value} ms': '{value} ms',
    'Clean build time': '클린 빌드 시간',
    '{value} s': '{value}초',
    'Build for every system on one Mac': 'Mac 한 대로 모든 시스템용 빌드',
    'With Docker': 'Docker 사용',
    'With caveats': '제약 있음',
    'Auto-update': '자동 업데이트',
    'macOS, Windows': 'macOS, Windows',
    'App stores': '앱 스토어',
    'Apple, Google, Microsoft': 'Apple, Google, Microsoft',
    'Apple, Microsoft, Snap': 'Apple, Microsoft, Snap',
    MIT: 'MIT',
    'When to pick {tool}': '{tool} 사용이 적합한 경우',
    'You want the same app on desktops and phones.': '같은 앱을 데스크톱과 휴대폰에서 제공하려는 경우.',
    'You want a small app: {ourSize} instead of {theirSize}.': '작은 앱이 필요한 경우({theirSize} 대신 {ourSize}).',
    'You have C++ or Rust code to call from the page.': '페이지에서 호출할 C++ 또는 Rust 코드가 있는 경우.',
    'Your app needs Node.js, or npm packages that use it.': '앱에 Node.js나 Node.js를 사용하는 npm 패키지가 필요한 경우.',
    'Every user should get the same browser engine.': '모든 사용자에게 같은 브라우저 엔진을 제공해야 하는 경우.',
    'You need global shortcuts, start at login, or an AppImage, Snap, Flatpak or rpm package. crossbind does not have these yet.':
        '전역 단축키, 로그인 시 자동 실행, 또는 AppImage, Snap, Flatpak, rpm 패키지가 필요한 경우. crossbind는 아직 지원하지 않습니다.',
    'Call C++ from the page': '페이지에서 C++ 호출하기',
    'You only need this if your app uses C++. Both pages call the same function:':
        '이 부분은 앱에서 C++를 사용할 때만 필요합니다. 두 페이지는 같은 함수를 호출합니다.',
    'With {tool}': '{tool}의 경우',
    'The build generates the binding. To start a project:': '바인딩은 빌드할 때 생성됩니다. 다음 명령으로 프로젝트를 시작하세요.',
    "[Electron's guide](https://www.electronjs.org/docs/latest/tutorial/native-code-and-electron) explains these files. If you stay with Electron, crossbind can [build the addon](/guide/electron/) for you.":
        '각 파일에 대한 설명은 [Electron 가이드](https://www.electronjs.org/docs/latest/tutorial/native-code-and-electron)에 있습니다. Electron을 계속 사용하더라도 [애드온 빌드](/guide/electron/)는 crossbind에 맡길 수 있습니다.',
    'We make crossbind. We built {what} with both and measured it on {day}, {where}: crossbind {crossbind} and {measuredTool} {version}. {note} The other rows come from [the {tool} documentation]({docs}). [Raw results]({results}). [Run it yourself]({scripts}). [Suggest a correction]({correction}).':
        'crossbind는 저희가 만듭니다. {what} 두 도구로 각각 만들어 {day}에 {where} 측정했습니다. 사용한 버전은 crossbind {crossbind}, {measuredTool} {version}입니다. {note} 나머지 행은 [{tool} 문서]({docs})를 바탕으로 작성했습니다. [측정 결과 원본]({results}). [직접 측정해 보기]({scripts}). [수정 제안하기]({correction}).',
    'the same small app': '동일한 작은 앱을',
    'on macOS with an {cpu}': 'macOS({cpu})에서',
    'App size is the macOS disk image, and memory counts every process.':
        '앱 크기는 macOS 디스크 이미지의 크기이며, 메모리는 모든 프로세스를 합한 값입니다.',
    'crossbind vs Tauri: apps, web and server from one codebase': 'crossbind vs Tauri: 앱, 웹, 서버를 하나의 코드베이스로',
    'Tauri builds desktop and mobile apps around a Rust core. crossbind starts from your JavaScript project and also builds for web, server, CLI and React Native.':
        'Tauri는 Rust 코어를 중심으로 데스크톱과 모바일 앱을 빌드합니다. crossbind는 JavaScript 프로젝트에서 시작하며 웹, 서버, CLI, React Native용으로도 빌드합니다.',
    'Tauri builds desktop and mobile apps. crossbind builds them too, and takes the same code to the web, the server and the command line.':
        'Tauri는 데스크톱과 모바일 앱을 빌드합니다. crossbind도 이런 앱을 빌드하며, 같은 코드를 웹과 서버, 명령줄에서도 실행합니다.',
    'has a Rust core, which the page calls through commands and plugins.':
        '에는 Rust 코어가 있으며, 페이지는 명령과 플러그인으로 코어를 호출합니다.',
    'Through Rust': 'Rust를 통해',
    'Rust commands': 'Rust 명령',
    'Apple, Google, Microsoft, Snap': 'Apple, Google, Microsoft, Snap',
    'MIT or Apache-2.0': 'MIT 또는 Apache-2.0',
    'You want to write the whole app in JavaScript, with no Rust project to maintain.':
        '관리할 Rust 프로젝트 없이 앱 전체를 JavaScript로 작성하려는 경우.',
    'You have C++ code to call from the page.': '페이지에서 호출할 C++ 코드가 있는 경우.',
    'You want to use the same C++ or Rust code in browsers, Node.js or React Native too.':
        '같은 C++ 또는 Rust 코드를 브라우저, Node.js, React Native에서도 사용하려는 경우.',
    'You want to write the core of the app in Rust.': '앱의 코어를 Rust로 작성하려는 경우.',
    'You need global shortcuts or start at login. Tauri has a plugin for each, and crossbind does not have them yet.':
        '전역 단축키나 로그인 시 자동 실행이 필요한 경우. Tauri에는 기능마다 플러그인이 있지만 crossbind는 아직 지원하지 않습니다.',
    'You ship to Linux as an AppImage, Snap, Flatpak or rpm package.':
        'Linux용 앱을 AppImage, Snap, Flatpak, rpm 패키지로 배포하는 경우.',
    'Call Rust from the page': '페이지에서 Rust 호출하기',
    'You only need this if your app uses native code. Both pages call the same function:':
        '이 부분은 앱에서 네이티브 코드를 사용할 때만 필요합니다. 두 페이지는 같은 함수를 호출합니다.',
    'crossbind imports a C++ header the same way. In Tauri, Rust calls the C++ code, for example through the [cxx](https://cxx.rs/) crate.':
        'crossbind에서는 C++ 헤더 파일도 같은 방식으로 가져옵니다. Tauri에서는 [cxx](https://cxx.rs/) 같은 크레이트를 통해 Rust가 C++ 코드를 호출합니다.',
    'crossbind vs Electrobun: desktop, mobile and web apps': 'crossbind vs Electrobun: 데스크톱, 모바일, 웹 앱',
    'Electrobun builds desktop apps in TypeScript on Bun. crossbind builds one codebase for desktop, mobile, web and server, and imports C++ and Rust directly.':
        'Electrobun은 Bun에서 TypeScript로 데스크톱 앱을 빌드합니다. crossbind는 한 코드베이스로 데스크톱, 모바일, 웹, 서버 앱을 빌드하고 C++와 Rust를 직접 가져옵니다.',
    'Electrobun builds desktop apps in TypeScript. crossbind builds them too, and takes the same code to phones, the web and the server.':
        'Electrobun은 TypeScript로 데스크톱 앱을 빌드합니다. crossbind도 데스크톱 앱을 빌드하며, 같은 코드를 휴대폰과 웹, 서버에서도 실행합니다.',
    'opens your web page in a desktop window, with a main process in TypeScript that runs on Bun.':
        '은 웹 페이지를 데스크톱 창에서 열고, TypeScript로 작성한 메인 프로세스를 Bun에서 실행합니다.',
    'Not documented': '문서에 없음',
    'You want to call C++ or Rust from the page, with the binding written for you.':
        '바인딩을 직접 작성하지 않고 페이지에서 C++ 또는 Rust를 호출하려는 경우.',
    'You want to build for macOS, Windows and Linux on one Mac.': 'Mac 한 대로 macOS, Windows, Linux용 앱을 빌드하려는 경우.',
    "You want the main process in TypeScript, with Bun's APIs and npm packages.":
        '메인 프로세스를 TypeScript로 작성하고 Bun의 API와 npm 패키지를 사용하려는 경우.',
    'You want updates that download only what changed.': '바뀐 부분만 다운로드하는 업데이트가 필요한 경우.',
    'You want to bundle Chromium, so every user gets the same browser engine.':
        'Chromium을 내장해 모든 사용자에게 같은 브라우저 엔진을 제공하려는 경우.',
    'To start a project:': '다음 명령으로 프로젝트를 시작하세요.',
    "In Electrobun, the page asks the main process, which calls the library through Bun's [foreign function interface](https://bun.com/docs/runtime/ffi). Bun calls that interface experimental. `build.copy` in `electrobun.config.ts` puts the library inside the app, and `index.html` must load the page's script, `index.js`.":
        'Electrobun에서는 페이지가 메인 프로세스에 요청하고, 메인 프로세스가 Bun의 [외부 함수 인터페이스(FFI)](https://bun.com/docs/runtime/ffi)로 라이브러리를 호출합니다. Bun은 이 인터페이스가 실험적이라고 밝히고 있습니다. `electrobun.config.ts`의 `build.copy`가 라이브러리를 앱에 넣으며, `index.html`에서 페이지의 스크립트인 `index.js`를 불러와야 합니다.',
    'We make crossbind. The {tool} column comes from [its documentation]({docs}), read on {day}. [Suggest a correction]({correction}).':
        'crossbind는 저희가 만듭니다. {tool} 열은 {day}에 확인한 [공식 문서]({docs})를 바탕으로 작성했습니다. [수정 제안하기]({correction}).',
    'crossbind vs Deno desktop: apps for desktop, mobile and web': 'crossbind vs Deno desktop: 데스크톱, 모바일, 웹 앱',
    'Deno desktop turns a Deno program into a desktop app. crossbind also builds for phones, and runs your C++ and Rust in browsers, Node.js and React Native.':
        'Deno desktop은 Deno 프로그램을 데스크톱 앱으로 만듭니다. crossbind는 휴대폰용으로도 빌드하며, C++와 Rust를 브라우저, Node.js, React Native에서 실행합니다.',
    'Deno desktop turns a Deno program into a desktop app. crossbind builds desktop apps too, and the same code also becomes an iOS and Android app.':
        'Deno desktop은 Deno 프로그램을 데스크톱 앱으로 만듭니다. crossbind도 데스크톱 앱을 빌드하며, 같은 코드로 iOS와 Android 앱도 만듭니다.',
    'turns a Deno program into a desktop app that shows a web page.': '은 Deno 프로그램을 데스크톱 앱으로 만들며, 앱은 웹 페이지를 표시합니다.',
    'macOS, Linux': 'macOS, Linux',
    'You want the same app on phones too.': '같은 앱을 휴대폰에서도 제공하려는 경우.',
    'You want to import a C++ header or a Rust file, without describing each function for FFI.':
        'FFI용 함수 선언을 일일이 작성하지 않고 C++ 헤더 파일이나 Rust 파일을 가져오려는 경우.',
    'You want the same C++ or Rust in browsers or React Native.': '같은 C++ 또는 Rust 코드를 브라우저나 React Native에서 사용하려는 경우.',
    'Your app needs Node.js APIs, or npm packages that use them.': '앱에 Node.js API나 이를 사용하는 npm 패키지가 필요한 경우.',
    'You already use Deno for your server or your scripts.': '서버나 스크립트에 이미 Deno를 사용하고 있는 경우.',
    'You want to build for every desktop from any computer, without Docker.':
        'Docker 없이 어떤 컴퓨터에서든 모든 데스크톱 시스템용으로 빌드하려는 경우.',
    'To build the app:': '다음 명령으로 앱을 빌드하세요.',
    "In Deno, `main.ts` also serves the page, with `Deno.serve`. [Deno's guide](https://docs.deno.com/runtime/desktop/bindings/) explains how the page calls it.":
        'Deno에서는 `main.ts`가 `Deno.serve`로 페이지도 제공합니다. 페이지에서 이 코드를 호출하는 방법은 [Deno 가이드](https://docs.deno.com/runtime/desktop/bindings/)에 있습니다.',
    'crossbind vs Wails: write your app in JavaScript or in Go': 'crossbind vs Wails: JavaScript로 만드는 앱, Go로 만드는 앱',
    'Wails pairs a web page with a Go program, on desktops and phones. crossbind needs no Go: write the app in JavaScript, and import C++ or Rust when you need it.':
        'Wails는 데스크톱과 휴대폰에서 웹 페이지와 Go 프로그램을 결합합니다. crossbind에서는 Go 없이 앱을 JavaScript로 작성하고, C++나 Rust는 필요할 때 가져옵니다.',
    'Wails builds desktop and mobile apps with Go behind a web page. With crossbind you write the whole app in JavaScript, and call C++ or Rust only where you need it.':
        'Wails는 웹 페이지 뒤에서 Go가 동작하는 데스크톱과 모바일 앱을 빌드합니다. crossbind에서는 앱 전체를 JavaScript로 작성하고, C++나 Rust는 필요한 곳에서만 호출합니다.',
    'pairs a web page with a Go program, whose methods the page calls.':
        '는 웹 페이지와 Go 프로그램을 결합하며, 페이지가 Go 프로그램의 메서드를 호출합니다.',
    'You want to write the whole app in JavaScript or TypeScript.': '앱 전체를 JavaScript나 TypeScript로 작성하려는 경우.',
    'You want the same native code in browsers, Node.js or React Native.':
        '같은 네이티브 코드를 브라우저, Node.js, React Native에서 사용하려는 경우.',
    'You write Go, or have a Go program that needs a window.': 'Go로 개발하거나, 창이 필요한 Go 프로그램이 있는 경우.',
    'You need global shortcuts or start at login. crossbind does not have these yet.':
        '전역 단축키나 로그인 시 자동 실행이 필요한 경우. crossbind는 아직 지원하지 않습니다.',
    'You ship to Linux as an AppImage, rpm or Arch package.': 'Linux용 앱을 AppImage, rpm, Arch 패키지로 배포하는 경우.',
    'In Wails the page calls Go, and Go calls the C++ code through [cgo](https://pkg.go.dev/cmd/cgo). Code that is already in Go needs only the Go file. `changeme` is what a new project calls its Go module.':
        'Wails에서는 페이지가 Go를 호출하고, Go가 [cgo](https://pkg.go.dev/cmd/cgo)로 C++ 코드를 호출합니다. 이미 Go로 작성한 코드라면 Go 파일만 있으면 됩니다. `changeme`는 새 프로젝트가 Go 모듈에 붙이는 이름입니다.',
    'crossbind vs Neutralinojs: web, desktop and mobile apps': 'crossbind vs Neutralinojs: 웹, 데스크톱, 모바일 앱',
    'Neutralinojs turns a web page into a desktop app without compiling anything. crossbind also builds for phones, and calls your C++ and Rust from JavaScript.':
        'Neutralinojs는 아무것도 컴파일하지 않고 웹 페이지를 데스크톱 앱으로 만듭니다. crossbind는 휴대폰용으로도 빌드하며, JavaScript에서 C++와 Rust를 호출합니다.',
    'Neutralinojs turns a web page into a desktop app without a compiler. crossbind also builds it for phones, and lets the page call C++ and Rust.':
        'Neutralinojs는 컴파일러 없이 웹 페이지를 데스크톱 앱으로 만듭니다. crossbind는 휴대폰용으로도 빌드하며, 페이지에서 C++와 Rust를 호출할 수 있습니다.',
    'opens a web page as a desktop app, with a ready-made JavaScript API for files, commands and windows.':
        '는 웹 페이지를 데스크톱 앱으로 열고, 파일, 명령, 창을 다루는 JavaScript API를 기본으로 제공합니다.',
    'Community plugin': '커뮤니티 플러그인',
    'Web files only': '웹 파일만',
    'You want to call C++ or Rust functions straight from the page.': '페이지에서 C++ 또는 Rust 함수를 직접 호출하려는 경우.',
    'You want installers and store uploads from the same tool.': '설치 프로그램 제작과 스토어 업로드를 한 도구로 하려는 경우.',
    'You do not want to install a compiler, an SDK or Docker.': '컴파일러, SDK, Docker를 설치하고 싶지 않은 경우.',
    'You want to read files and run commands from JavaScript, without native code.':
        '네이티브 코드 없이 JavaScript에서 파일을 읽고 명령을 실행하려는 경우.',
    'Your native code is a program of its own, in any language.': '네이티브 코드가 독립된 프로그램인 경우. 언어는 상관없습니다.',
    'You only need this if your app uses C++. Both pages use the same function:':
        '이 부분은 앱에서 C++를 사용할 때만 필요합니다. 두 페이지는 같은 함수를 사용합니다.',
    'In Neutralinojs, C++ is a program of its own: the page runs it and reads what it prints. An [extension](https://neutralino.js.org/docs/how-to/extensions-overview) keeps such a program running, and talks to it through a WebSocket.':
        'Neutralinojs에서 C++는 독립된 프로그램입니다. 페이지가 프로그램을 실행하고 출력을 읽습니다. [확장](https://neutralino.js.org/docs/how-to/extensions-overview)은 이런 프로그램을 계속 실행해 두고 WebSocket으로 통신합니다.',
    'crossbind vs Capacitor: web apps on phones and desktops': 'crossbind vs Capacitor: 휴대폰과 데스크톱용 웹 앱',
    'Both turn a web app into an iOS and Android app. Capacitor uses plugins in Swift and Kotlin. crossbind calls C++ and Rust, and also builds desktop apps.':
        '둘 다 웹 앱을 iOS와 Android 앱으로 만듭니다. Capacitor는 Swift와 Kotlin 플러그인을 사용합니다. crossbind는 C++와 Rust를 호출하며 데스크톱 앱도 빌드합니다.',
    'Capacitor turns a web app into an iOS and Android app. crossbind does that too, and builds the same app for macOS, Windows and Linux.':
        'Capacitor는 웹 앱을 iOS와 Android 앱으로 만듭니다. crossbind도 마찬가지이며, 같은 앱을 macOS, Windows, Linux용으로도 빌드합니다.',
    'puts a web app in a native iOS or Android project, with plugins in Swift and Kotlin.':
        '는 웹 앱을 네이티브 iOS 또는 Android 프로젝트에 넣고, Swift와 Kotlin으로 작성한 플러그인을 사용합니다.',
    UI: 'UI',
    'HTML, CSS, any framework': 'HTML, CSS, 모든 프레임워크',
    'Swift, Kotlin': 'Swift, Kotlin',
    'Through an extension': '확장으로',
    'In plugins': '플러그인으로',
    'Xcode, Android projects': 'Xcode, Android 프로젝트',
    Generated: '자동 생성',
    'In your repository': '저장소에 포함',
    'Updates without a store': '스토어 없이 업데이트',
    'On desktops': '데스크톱에서',
    'Apple, Google': 'Apple, Google',
    'You want the same app on desktops too.': '같은 앱을 데스크톱에서도 제공하려는 경우.',
    'You want to call C++ or Rust from the page, without a plugin for each platform.':
        '플랫폼마다 플러그인을 만들지 않고 페이지에서 C++ 또는 Rust를 호출하려는 경우.',
    'You do not want Xcode and Android projects in your repository.': '저장소에 Xcode와 Android 프로젝트를 두고 싶지 않은 경우.',
    'You want to write native code in Swift, and in Java or Kotlin.': '네이티브 코드를 Swift와 Java 또는 Kotlin으로 작성하려는 경우.',
    'You want to open and change the iOS and Android projects yourself.': 'iOS와 Android 프로젝트를 직접 열어 수정하려는 경우.',
    'You need one of its many plugins, or a Cordova plugin.': 'Capacitor의 다양한 플러그인이나 Cordova 플러그인이 필요한 경우.',
    'Call native code from the page': '페이지에서 네이티브 코드 호출하기',
    'You only need this if your app has native code of its own. crossbind imports one C++ header on every platform. A Capacitor plugin is written twice, in Swift for iOS and in Java or Kotlin for Android:':
        '이 부분은 앱에 자체 네이티브 코드가 있을 때만 필요합니다. crossbind는 모든 플랫폼에서 C++ 헤더 파일 하나를 가져옵니다. Capacitor 플러그인은 iOS용은 Swift로, Android용은 Java나 Kotlin으로 각각 작성합니다.',
    'On iOS, also change `CapacitorView.swift` so that it returns `MyViewController()`. Capacitor explains these files for [iOS](https://capacitorjs.com/docs/ios/custom-code) and for [Android](https://capacitorjs.com/docs/android/custom-code). With crossbind, Swift and Kotlin go in [an extension](/guide/using-extensions/#write).':
        'iOS에서는 `CapacitorView.swift`가 `MyViewController()`를 반환하도록 함께 수정하세요. 각 파일에 대한 설명은 Capacitor의 [iOS](https://capacitorjs.com/docs/ios/custom-code) 문서와 [Android](https://capacitorjs.com/docs/android/custom-code) 문서에 있습니다. crossbind에서는 Swift와 Kotlin 코드를 [확장](/guide/using-extensions/#write)에 작성합니다.',
    'crossbind vs Expo: apps from web code or React Native': 'crossbind vs Expo: 웹 코드로 만드는 앱과 React Native 앱',
    'Expo builds iOS, Android and web apps with React Native. crossbind builds them from HTML and CSS, adds desktop apps, and also works inside an Expo app.':
        'Expo는 React Native로 iOS, Android, 웹 앱을 빌드합니다. crossbind는 HTML과 CSS로 이런 앱을 빌드하고 데스크톱 앱도 빌드하며, Expo 앱 안에서도 동작합니다.',
    'Expo builds apps with React Native, whose screens are native views. crossbind builds apps from HTML and CSS, for desktops as well as phones. It can also add C++ and Rust to an Expo app.':
        'Expo는 화면을 네이티브 뷰로 그리는 React Native로 앱을 빌드합니다. crossbind는 HTML과 CSS로 휴대폰은 물론 데스크톱용 앱도 빌드합니다. Expo 앱에 C++와 Rust를 추가할 수도 있습니다.',
    'is a framework for React Native apps, with services that build, submit and update them.':
        '는 React Native 앱을 위한 프레임워크로, 앱의 빌드, 제출, 업데이트 서비스도 제공합니다.',
    'React Native components': 'React Native 컴포넌트',
    'Expo Modules': 'Expo Modules',
    'You have a web app, and want it on phones and desktops with the same HTML and CSS.':
        '웹 앱이 있고, 같은 HTML과 CSS로 휴대폰과 데스크톱에서도 제공하려는 경우.',
    'You want desktop apps from the same code.': '같은 코드로 데스크톱 앱도 만들려는 경우.',
    'You want the same C++ or Rust in the app and in browsers.': '같은 C++ 또는 Rust 코드를 앱과 브라우저에서 사용하려는 경우.',
    'You want every screen made of native views.': '모든 화면을 네이티브 뷰로 구성하려는 경우.',
    "You want to use React Native's libraries.": 'React Native 라이브러리를 사용하려는 경우.',
    'You want to send JavaScript changes to phones without a store review.':
        '스토어 심사 없이 JavaScript 변경 사항을 휴대폰에 배포하려는 경우.',
    'The same screen in both': '같은 화면을 두 도구로 만들기',
    'A field for a name, and a greeting that follows it:': '이름을 입력하는 필드와, 입력에 따라 바뀌는 인사말입니다.',
    'Vue, Svelte and plain JavaScript work too. To start a project and open it in the iOS Simulator:':
        'Vue, Svelte, 일반 JavaScript도 사용할 수 있습니다. 다음 명령으로 프로젝트를 시작하고 iOS 시뮬레이터에서 여세요.',
    'To start a project and open it in the iOS Simulator:': '다음 명령으로 프로젝트를 시작하고 iOS 시뮬레이터에서 여세요.',
    'You can also use both: crossbind [adds C++ and Rust to an Expo app](/guide/react-native/#expo), and to [its web build](/guide/metro/#web).':
        '둘을 함께 사용할 수도 있습니다. crossbind로 [Expo 앱에 C++와 Rust를 추가](/guide/react-native/#expo)하고, [앱의 웹 빌드](/guide/metro/#web)에도 추가할 수 있습니다.',
    'crossbind vs NitroUI: web or native UI for mobile apps': 'crossbind vs NitroUI: 모바일 앱의 웹 UI와 네이티브 UI',
    'NitroUI builds iOS and Android apps from React and native views. crossbind builds them from HTML and CSS, together with desktop apps and the web version.':
        'NitroUI는 React와 네이티브 뷰로 iOS와 Android 앱을 빌드합니다. crossbind는 HTML과 CSS로 이런 앱을 빌드하며, 데스크톱 앱과 웹 버전도 함께 만듭니다.',
    "NitroUI draws a React app with the phone's own native views. crossbind shows your HTML and CSS in the phone's web view, and builds the same app for desktops and the web.":
        'NitroUI는 React 앱을 휴대폰의 네이티브 뷰로 그립니다. crossbind는 HTML과 CSS를 휴대폰의 웹뷰에 표시하며, 같은 앱을 데스크톱과 웹용으로도 빌드합니다.',
    'renders React components as native iOS and Android views.': '는 React 컴포넌트를 iOS와 Android의 네이티브 뷰로 렌더링합니다.',
    'React, its own components': 'React, 자체 컴포넌트',
    'Through a Nitro spec': 'Nitro 명세로',
    'You want to keep your HTML, CSS and web components.': 'HTML, CSS, 웹 컴포넌트를 그대로 사용하려는 경우.',
    'You want the same app on desktops and the web.': '같은 앱을 데스크톱과 웹에서도 제공하려는 경우.',
    'You want to call C++ or Rust without writing a spec.': '명세(spec)를 작성하지 않고 C++ 또는 Rust를 호출하려는 경우.',
    'You build only for phones, and want every view to be native.': '휴대폰용으로만 빌드하며 모든 뷰가 네이티브여야 하는 경우.',
    'You want to write the screens in React, and native code in Swift or Kotlin.':
        '화면은 React로, 네이티브 코드는 Swift나 Kotlin으로 작성하려는 경우.',
    'You want native functions that answer at once, without a promise.': 'Promise 없이 결과를 바로 반환하는 네이티브 함수가 필요한 경우.',
    'crossbind vs Exact: one codebase for web, mobile and desktop': 'crossbind vs Exact: 웹, 모바일, 데스크톱을 코드베이스 하나로',
    'Both build one codebase for web, mobile and desktop. Exact has its own UI language and native views. crossbind takes your HTML and CSS, C++ and Rust.':
        '둘 다 하나의 코드베이스로 웹, 모바일, 데스크톱 앱을 빌드합니다. Exact는 자체 UI 언어와 네이티브 뷰를, crossbind는 기존 HTML, CSS, C++, Rust 코드를 사용합니다.',
    'Exact builds web, phone and desktop apps from a UI language of its own. crossbind builds them from the HTML, CSS and JavaScript you already have.':
        'Exact는 자체 UI 언어로 웹, 휴대폰, 데스크톱 앱을 빌드합니다. crossbind는 이미 있는 HTML, CSS, JavaScript 코드로 이런 앱을 빌드합니다.',
    'builds the screens from Contract, a UI language of its own, with the logic in TypeScript or Rust.':
        '는 자체 UI 언어인 Contract로 화면을 만들고, 로직은 TypeScript나 Rust로 작성합니다.',
    'Contract, its own language': '자체 언어 Contract',
    'In modules': '모듈로',
    'Linux in progress': 'Linux는 개발 중',
    'You want to use HTML, CSS and the npm packages you know.': '익숙한 HTML, CSS, npm 패키지를 사용하려는 경우.',
    'You want to build for every system on one Mac.': 'Mac 한 대로 모든 시스템용 앱을 빌드하려는 경우.',
    'You want to use C++ and Rust libraries on every platform, browsers included.':
        '브라우저를 포함한 모든 플랫폼에서 C++와 Rust 라이브러리를 사용하려는 경우.',
    'You want native views on phones and on macOS.': '휴대폰과 macOS에서 네이티브 뷰가 필요한 경우.',
    'You want a compiler that checks screens, state and data together.': '화면, 상태, 데이터를 함께 검사하는 컴파일러가 필요한 경우.',
    'You want the same app in a terminal too.': '같은 앱을 터미널에서도 제공하려는 경우.',
    'Exact is built from source for now. To install it, start a project and open it in the iOS Simulator:':
        '현재 Exact는 소스에서 빌드해야 합니다. 다음 명령으로 설치하고, 프로젝트를 시작해 iOS 시뮬레이터에서 여세요.',
    'We make crossbind. The {tool} column comes from [its documentation]({docs}), read on {day}. {note} [Suggest a correction]({correction}).':
        'crossbind는 저희가 만듭니다. {tool} 열은 {day}에 확인한 [공식 문서]({docs})를 바탕으로 작성했습니다. {note} [수정 제안하기]({correction}).',
    'Exact calls itself an early preview, and crossbind is in beta.':
        'Exact는 스스로를 초기 미리 보기 버전으로 소개하며, crossbind는 베타입니다.',
    'crossbind vs One: HTML and CSS apps on every platform': 'crossbind vs One: 모든 플랫폼을 위한 HTML, CSS 앱',
    'Both turn HTML, CSS and JavaScript into web, phone and desktop apps. One draws React natively. crossbind takes any web framework, and your C++ and Rust.':
        '둘 다 HTML, CSS, JavaScript를 웹, 휴대폰, 데스크톱 앱으로 만듭니다. One은 React를 네이티브로 그립니다. crossbind는 모든 웹 프레임워크와 C++, Rust를 지원합니다.',
    "One runs the same React, HTML and CSS on the web and as native apps, without a web view. crossbind shows your page in the system's web view, with any framework, and adds C++ and Rust.":
        'One은 같은 React, HTML, CSS 코드를 웹에서 실행하고, 웹뷰 없이 네이티브 앱으로도 실행합니다. crossbind는 어떤 프레임워크를 쓰든 페이지를 시스템 웹뷰에 표시하며, C++와 Rust도 지원합니다.',
    'is a React framework that runs on the web, and draws the same HTML and CSS with native views in apps.':
        '은 웹에서 실행되는 React 프레임워크로, 앱에서는 같은 HTML과 CSS를 네이티브 뷰로 그립니다.',
    'React, HTML, CSS': 'React, HTML, CSS',
    'macOS, others experimental': 'macOS, 나머지는 실험적',
    'iOS only': 'iOS만',
    Apple: 'Apple',
    'You use Vue, Svelte or plain JavaScript, or a React library that needs a browser.':
        'Vue, Svelte, 일반 JavaScript, 또는 브라우저가 필요한 React 라이브러리를 사용하는 경우.',
    'You want to release on Google Play or for Windows now.': '지금 Google Play나 Windows에 출시하려는 경우.',
    'You have C++ or Rust code to call.': '호출할 C++ 또는 Rust 코드가 있는 경우.',
    'You want native views, and still write React with HTML and CSS.': 'HTML과 CSS로 React를 작성하면서 네이티브 뷰를 사용하려는 경우.',
    'You want server code and API routes in the same framework.': '서버 코드와 API 라우트를 같은 프레임워크로 작성하려는 경우.',
    'You want to update your iPhone app without a store review.': '스토어 심사 없이 iPhone 앱을 업데이트하려는 경우.',
    'One is in alpha, and crossbind is in beta.': 'One은 알파, crossbind는 베타입니다.',
    'crossbind vs Native Shell: web or native UI for your app': 'crossbind vs Native Shell: 앱의 웹 UI와 네이티브 UI',
    'Native Shell builds apps from native views, in TSX or Rust. crossbind builds them from HTML and CSS, so one codebase runs on the web, phones and desktops.':
        'Native Shell은 TSX나 Rust로 작성한 네이티브 뷰로 앱을 빌드합니다. crossbind는 HTML과 CSS로 빌드하므로 하나의 코드베이스가 웹, 휴대폰, 데스크톱에서 실행됩니다.',
    'Native Shell builds apps from native views for phones, desktops, the web and the terminal. crossbind builds apps for phones, desktops and the web from your HTML and CSS, and adds C++.':
        'Native Shell은 네이티브 뷰로 휴대폰, 데스크톱, 웹, 터미널용 앱을 빌드합니다. crossbind는 HTML과 CSS로 휴대폰, 데스크톱, 웹용 앱을 빌드하며, C++도 지원합니다.',
    'builds apps from native views, written in TSX or entirely in Rust.':
        '은 네이티브 뷰로 앱을 빌드합니다. 뷰는 TSX로 작성하거나 전부 Rust로 작성합니다.',
    'TSX or Rust components': 'TSX 또는 Rust 컴포넌트',
    'Apple, Google, Microsoft, Flathub': 'Apple, Google, Microsoft, Flathub',
    'Apache-2.0': 'Apache-2.0',
    'You have a web app, and want to keep its HTML, CSS and npm packages.':
        '웹 앱이 있고, 그 HTML, CSS, npm 패키지를 그대로 사용하려는 경우.',
    'You have C++ code to call.': '호출할 C++ 코드가 있는 경우.',
    'You want native views on phones and on desktops.': '휴대폰과 데스크톱에서 네이티브 뷰가 필요한 경우.',
    'You want to write the whole app in Rust.': '앱 전체를 Rust로 작성하려는 경우.',
    'You want to update the app without a store review.': '스토어 심사 없이 앱을 업데이트하려는 경우.',
    'Electron alternatives': 'Electron 대안',
    'Electron alternatives that keep your web UI': '웹 UI를 그대로 쓰는 Electron 대안',
    'Tauri, Electrobun, Deno desktop, Wails, Neutralinojs and crossbind run your web UI without bundling a browser. See which also run on phones and the web.':
        'Tauri, Electrobun, Deno desktop, Wails, Neutralinojs, crossbind는 브라우저를 내장하지 않고 웹 UI를 실행합니다. 휴대폰과 웹에서도 실행되는 도구를 알아보세요.',
    'Electron puts a whole browser and Node.js inside every app. The other tools here use the web view the system already has, so their apps are smaller.':
        'Electron은 모든 앱에 브라우저 전체와 Node.js를 넣습니다. 여기 있는 다른 도구는 시스템에 이미 있는 웹뷰를 사용하므로 앱이 더 작습니다.',
    'C++, Rust (addons)': 'C++, Rust(애드온)',
    'Zig, Rust, Go': 'Zig, Rust, Go',
    'C, C++, Rust (FFI)': 'C, C++, Rust(FFI)',
    Go: 'Go',
    'All seven build apps for macOS, Windows and Linux. Electrobun and Deno desktop can bundle Chromium too, when you ask them to.':
        '일곱 도구 모두 macOS, Windows, Linux용 앱을 빌드합니다. Electrobun과 Deno desktop은 원하면 Chromium을 내장할 수도 있습니다.',
    'App size, memory and startup time': '앱 크기, 메모리, 시작 시간',
    'We built the same small app with three of them:': '동일한 작은 앱을 이 중 세 도구로 만들었습니다.',
    'When to pick each': '도구별 선택 기준',
    'when you want the same code on phones and the web too, or have C++ or Rust to call from the page.':
        '는 같은 코드를 휴대폰과 웹에서도 사용하려 하거나, 페이지에서 호출할 C++ 또는 Rust 코드가 있을 때 선택하세요.',
    'when the app needs Node.js, or the same browser engine on every computer.':
        '은 앱에 Node.js가 필요하거나, 모든 컴퓨터에서 같은 브라우저 엔진을 써야 할 때 선택하세요.',
    'when you want the app on phones too, and its core in Rust.': '는 앱을 휴대폰에서도 제공하고 코어를 Rust로 작성하려 할 때 선택하세요.',
    'when you want to write the whole app in TypeScript, on Bun.': '은 앱 전체를 TypeScript로 작성해 Bun에서 실행하려 할 때 선택하세요.',
    "when you want Node.js APIs and npm packages, but a smaller app than Electron's.":
        '은 Node.js API와 npm 패키지가 필요하지만 Electron보다 작은 앱을 원할 때 선택하세요.',
    'when you write Go.': '는 Go로 개발할 때 선택하세요.',
    'when a small app in plain JavaScript is enough.': '는 일반 JavaScript로 만든 작은 앱으로 충분할 때 선택하세요.',
    "We make crossbind. The other tools' rows come from their own documentation, read on {day}: {docs}. {note} [Suggest a correction]({correction}).":
        'crossbind는 저희가 만듭니다. 다른 도구의 행은 {day}에 확인한 각 도구의 공식 문서({docs})를 바탕으로 작성했습니다. {note} [수정 제안하기]({correction}).',
    'We measured on {day}, {where}, with crossbind {crossbind}, Electron {electron} and Tauri {tauri}. App size is the macOS disk image, and memory counts every process. [Raw results]({results}). [Run it yourself]({scripts}).':
        '{day}에 {where} 측정했습니다. 사용한 버전은 crossbind {crossbind}, Electron {electron}, Tauri {tauri}입니다. 앱 크기는 macOS 디스크 이미지의 크기이며, 메모리는 모든 프로세스를 합한 값입니다. [측정 결과 원본]({results}). [직접 측정해 보기]({scripts}).',
    'crossbind vs Emscripten: C++ for web, mobile and desktop': 'crossbind vs Emscripten: 웹, 모바일, 데스크톱용 C++',
    'Emscripten compiles C++ to WebAssembly. crossbind runs it for you, writes the bindings, and builds the same C++ for Node.js, React Native, desktop and mobile.':
        'Emscripten은 C++를 WebAssembly로 컴파일합니다. crossbind는 이를 대신 실행하고 바인딩을 작성하며, Node.js, React Native, 데스크톱, 모바일용으로도 빌드합니다.',
    'Emscripten compiles C++ to WebAssembly. crossbind runs Emscripten for you, and also builds the same C++ natively for Node.js, React Native, desktop and mobile.':
        'Emscripten은 C++를 WebAssembly로 컴파일합니다. crossbind는 Emscripten을 대신 실행해 주며, 같은 C++를 Node.js, React Native, 데스크톱, 모바일용 네이티브 코드로도 빌드합니다.',
    'is the compiler itself. You write the bindings with embind and run `em++`.':
        '은 컴파일러 자체입니다. embind로 바인딩을 작성하고 `em++`를 실행합니다.',
    'Desktop and mobile apps': '데스크톱과 모바일 앱',
    'Web worker': 'Web Worker',
    'By default': '기본 사용',
    'Ready-made libraries': '바로 쓸 수 있는 라이브러리',
    'npm packages': 'npm 패키지',
    'Emscripten Ports': 'Emscripten Ports',
    'Bundle size': '번들 크기',
    '{value} KB': '{value} KB',
    '{calls} calls': '호출 {calls}회',
    'MIT or NCSA': 'MIT 또는 NCSA',
    'You want to import a C++ header without writing bindings.': '바인딩을 작성하지 않고 C++ 헤더 파일을 가져오려는 경우.',
    'You want the same C++ in Node.js, in React Native or in an app too.':
        '같은 C++ 코드를 Node.js, React Native 또는 앱에서도 사용하려는 경우.',
    'You want libraries such as GDAL, SQLite and OpenSSL ready to install from npm.':
        'GDAL, SQLite, OpenSSL 같은 라이브러리를 npm에서 바로 설치하려는 경우.',
    'You only need the browser, and want the smallest bundle.': '브라우저만 지원하면 되고, 번들이 가장 작아야 하는 경우.',
    'You want to choose every compiler option yourself.': '컴파일러 옵션을 하나하나 직접 선택하려는 경우.',
    'You are porting a whole C or C++ program, such as a game with SDL and OpenGL.':
        'SDL과 OpenGL을 사용하는 게임처럼 C 또는 C++ 프로그램 전체를 이식하는 경우.',
    'Both pages call the same function:': '두 페이지는 같은 함수를 호출합니다.',
    "By default crossbind runs native code in a web worker, so a long call never freezes the page. Each call then returns a promise and takes about {time}. The table was measured with `useWorker: false`, which runs it on the page's own thread.":
        'crossbind는 기본적으로 네이티브 코드를 Web Worker에서 실행하므로, 호출이 오래 걸려도 페이지가 멈추지 않습니다. 이때 각 호출은 Promise를 반환하며 약 {time} 걸립니다. 표의 값은 네이티브 코드를 페이지 스레드에서 실행하는 `useWorker: false`로 측정했습니다.',
    '{value} µs': '{value} µs',
    "[Emscripten's guide](https://emscripten.org/docs/porting/connecting_cpp_and_javascript/embind.html) explains embind.":
        'embind에 대한 설명은 [Emscripten 가이드](https://emscripten.org/docs/porting/connecting_cpp_and_javascript/embind.html)에 있습니다.',
    'the same page': '동일한 페이지를',
    "Bundle size is the page's JavaScript and WebAssembly, compressed with gzip. crossbind's includes a web worker, and a file system for the native code.":
        '번들 크기는 페이지의 JavaScript와 WebAssembly를 gzip으로 압축한 크기입니다. crossbind의 번들에는 Web Worker와 네이티브 코드용 파일 시스템이 포함됩니다.',
    'crossbind vs wasm-bindgen: Rust for web, mobile and Node.js': 'crossbind vs wasm-bindgen: 웹, 모바일, Node.js용 Rust',
    'wasm-bindgen connects Rust to JavaScript in WebAssembly. crossbind needs no attributes, and builds the same Rust for Node.js, React Native and apps.':
        'wasm-bindgen은 WebAssembly에서 Rust를 JavaScript와 연결합니다. crossbind에는 속성이 필요 없으며, 같은 Rust를 Node.js, React Native, 앱용으로도 빌드합니다.',
    'wasm-bindgen connects Rust to JavaScript in browsers. crossbind does that without attributes, and builds the same Rust natively for Node.js, React Native, desktop and mobile.':
        'wasm-bindgen은 브라우저에서 Rust를 JavaScript와 연결합니다. crossbind는 속성(attribute) 없이 같은 일을 하며, 같은 Rust를 Node.js, React Native, 데스크톱, 모바일용 네이티브 코드로도 빌드합니다.',
    'connects Rust functions marked with `#[wasm_bindgen]` to JavaScript, in WebAssembly.':
        '은 `#[wasm_bindgen]`으로 표시한 Rust 함수를 WebAssembly에서 JavaScript와 연결합니다.',
    'Async Rust functions': '비동기 Rust 함수',
    'Browser APIs from Rust': 'Rust에서 브라우저 API 사용',
    'You want to import a Rust file as it is, without attributes.': '속성을 붙이지 않고 Rust 파일을 그대로 가져오려는 경우.',
    'You want the same Rust, built natively, in Node.js, React Native or an app.':
        '같은 Rust 코드를 네이티브로 빌드해 Node.js, React Native 또는 앱에서 사용하려는 경우.',
    'You have C++ code as well.': 'C++ 코드도 있는 경우.',
    'Your Rust code uses the DOM, `fetch` or other browser APIs.': 'Rust 코드가 DOM, `fetch` 또는 다른 브라우저 API를 사용하는 경우.',
    'You want async Rust functions that return a promise.': 'Promise를 반환하는 비동기 Rust 함수가 필요한 경우.',
    'The [wasm-bindgen guide](https://wasm-bindgen.github.io/wasm-bindgen/examples/without-a-bundler.html) explains these files.':
        '각 파일에 대한 설명은 [wasm-bindgen 가이드](https://wasm-bindgen.github.io/wasm-bindgen/examples/without-a-bundler.html)에 있습니다.',
    'crossbind vs napi-rs: Rust for Node.js, web and mobile': 'crossbind vs napi-rs: Node.js, 웹, 모바일용 Rust',
    'napi-rs builds Node.js addons from Rust. crossbind takes one Rust or C++ library to Node.js, browsers, React Native, and desktop and mobile apps.':
        'napi-rs는 Rust로 Node.js 애드온을 빌드합니다. crossbind는 Rust 또는 C++ 라이브러리 하나를 Node.js, 브라우저, React Native, 데스크톱과 모바일 앱에서 실행합니다.',
    'napi-rs builds Node.js addons from Rust. crossbind builds them from Rust and C++, and takes the same code to browsers, React Native, and desktop and mobile apps.':
        'napi-rs는 Rust로 Node.js 애드온을 빌드합니다. crossbind는 Rust와 C++로 애드온을 빌드하며, 같은 코드를 브라우저, React Native, 데스크톱과 모바일 앱에서도 실행합니다.',
    'builds a Node.js addon from Rust code that you mark with `#[napi]`.':
        '는 `#[napi]`로 표시한 Rust 코드로 Node.js 애드온을 빌드합니다.',
    'Needs COOP, COEP': 'COOP, COEP 필요',
    'Addon size': '애드온 크기',
    'You want the same code in React Native or in an app too.': '같은 코드를 React Native나 앱에서도 사용하려는 경우.',
    'You only need Node.js, and want the smallest addon and the fastest calls.':
        'Node.js만 지원하면 되고, 가장 작은 애드온과 가장 빠른 호출이 필요한 경우.',
    'You publish the addon on npm, and want a template that builds and publishes a package for each platform.':
        '애드온을 npm에 게시하며, 플랫폼별 패키지를 빌드하고 게시하는 템플릿이 필요한 경우.',
    'Call Rust from Node.js': 'Node.js에서 Rust 호출하기',
    'Both programs call the same function:': '두 프로그램은 같은 함수를 호출합니다.',
    'To build and run it:': '다음 명령으로 빌드하고 실행하세요.',
    'the same addon': '동일한 애드온을',
    'Both are release builds, and ran in Node.js {node}.': '둘 다 릴리스 빌드이며 Node.js {node}에서 실행했습니다.',
    'crossbind vs node-addon-api: C++ for Node.js, web and mobile': 'crossbind vs node-addon-api: Node.js, 웹, 모바일용 C++',
    'With node-addon-api you write a Node.js addon by hand. crossbind reads your C++ header, and builds the same code for browsers, React Native and apps.':
        'node-addon-api로는 Node.js 애드온을 직접 작성합니다. crossbind는 C++ 헤더 파일을 읽고, 같은 코드를 브라우저, React Native, 앱용으로도 빌드합니다.',
    'node-addon-api helps you write Node.js addons by hand in C++. crossbind writes the binding for you, and takes the same C++ to browsers, React Native, and desktop and mobile apps.':
        'node-addon-api는 C++로 Node.js 애드온을 직접 작성하도록 돕습니다. crossbind는 바인딩을 대신 작성해 주며, 같은 C++를 브라우저, React Native, 데스크톱과 모바일 앱에서도 실행합니다.',
    'is a set of C++ classes over Node-API, from the Node.js project. You write the binding with them.':
        '는 Node.js 프로젝트가 제공하는 Node-API용 C++ 클래스 모음입니다. 이 클래스로 바인딩을 작성합니다.',
    'Async functions': '비동기 함수',
    'Browsers, crossbind apps': '브라우저, crossbind 앱',
    'You want the same C++ in browsers, React Native or an app.': '같은 C++ 코드를 브라우저, React Native 또는 앱에서 사용하려는 경우.',
    'You only need Node.js or Electron, and want the smallest addon.': 'Node.js나 Electron만 지원하면 되고, 애드온이 가장 작아야 하는 경우.',
    'You want to decide yourself how each value passes between C++ and JavaScript.':
        'C++와 JavaScript 사이에서 값을 주고받는 방식을 하나하나 직접 정하려는 경우.',
    'You want C++ functions that run in the background and return a promise.':
        '백그라운드에서 실행되고 Promise를 반환하는 C++ 함수가 필요한 경우.',
    'Call C++ from Node.js': 'Node.js에서 C++ 호출하기',
    'The [node-addon-api documentation](https://github.com/nodejs/node-addon-api/blob/main/doc/README.md) explains these files. In an Electron app, crossbind [builds the addon](/guide/electron/) for you.':
        '각 파일에 대한 설명은 [node-addon-api 문서](https://github.com/nodejs/node-addon-api/blob/main/doc/README.md)에 있습니다. Electron 앱의 [애드온 빌드](/guide/electron/)는 crossbind에 맡길 수 있습니다.',
    'crossbind vs Nitro Modules: C++ for mobile, web and Node.js': 'crossbind vs Nitro Modules: 모바일, 웹, Node.js용 C++',
    'Nitro Modules connects C++, Swift and Kotlin to React Native. crossbind takes one C++ or Rust library to React Native, browsers, Node.js and desktop apps.':
        'Nitro Modules는 C++, Swift, Kotlin을 React Native와 연결합니다. crossbind는 C++나 Rust 라이브러리 하나를 React Native, 웹, Node.js, 데스크톱 앱에서 실행합니다.',
    'Nitro Modules connects C++, Swift and Kotlin to React Native. crossbind connects C++ and Rust, and the same code also runs in browsers, Node.js and desktop apps.':
        'Nitro Modules는 C++, Swift, Kotlin을 React Native와 연결합니다. crossbind는 C++와 Rust를 연결하며, 같은 코드가 브라우저, Node.js, 데스크톱 앱에서도 실행됩니다.',
    'generates bindings for C++, Swift and Kotlin from a TypeScript spec that you write.':
        '는 직접 작성한 TypeScript 명세(spec)에서 C++, Swift, Kotlin 바인딩을 생성합니다.',
    'Apps without React Native': 'React Native 없는 앱',
    'Native views': '네이티브 뷰',
    'In crossbind apps': 'crossbind 앱에서',
    '{calls} calls, iOS': 'iOS 호출 {calls}회',
    '{calls} calls, Android': 'Android 호출 {calls}회',
    'You want to import a C++ header or a Rust file without writing a spec.':
        '명세를 작성하지 않고 C++ 헤더 파일이나 Rust 파일을 가져오려는 경우.',
    'You want the same code on the web or in Node.js too.': '같은 코드를 웹이나 Node.js에서도 사용하려는 경우.',
    "You want to use the phone's own APIs from Swift or Kotlin.": 'Swift나 Kotlin으로 휴대폰의 자체 API를 사용하려는 경우.',
    'You want your own native views in React Native.': 'React Native에서 직접 만든 네이티브 뷰를 사용하려는 경우.',
    'You want native functions in React Native that run in the background and return a promise.':
        'React Native에서 백그라운드로 실행되고 Promise를 반환하는 네이티브 함수가 필요한 경우.',
    'Call C++ from React Native': 'React Native에서 C++ 호출하기',
    'Both apps call the same function:': '두 앱은 같은 함수를 호출합니다.',
    "[Nitro's guide](https://nitro.margelo.com/docs/getting-started/how-to-build-a-nitro-module) explains these files. React Native's own [C++ Turbo Modules](https://reactnative.dev/docs/the-new-architecture/pure-cxx-modules) also start from a TypeScript spec and a C++ class, which you then register for iOS and for Android.":
        '각 파일에 대한 설명은 [Nitro 가이드](https://nitro.margelo.com/docs/getting-started/how-to-build-a-nitro-module)에 있습니다. React Native 자체의 [C++ Turbo Modules](https://reactnative.dev/docs/the-new-architecture/pure-cxx-modules)도 TypeScript 명세와 C++ 클래스에서 시작하며, 이 클래스를 iOS와 Android에 각각 등록합니다.',
    'the same React Native app': '동일한 React Native 앱을',
    'The calls ran in the iOS Simulator and in the Android emulator, in release builds.':
        '호출은 iOS 시뮬레이터와 Android 에뮬레이터에서 릴리스 빌드로 실행했습니다.',
    'crossbind vs UniFFI: Rust and C++ for JavaScript': 'crossbind vs UniFFI: JavaScript를 위한 Rust와 C++',
    'UniFFI connects Rust to Kotlin, Swift and Python. crossbind connects Rust and C++ to JavaScript in browsers, Node.js, React Native, desktop and mobile apps.':
        'UniFFI는 Rust를 Kotlin, Swift, Python과 연결합니다. crossbind는 브라우저, Node.js, React Native, 데스크톱, 모바일 앱에서 Rust와 C++를 JavaScript와 연결합니다.',
    'UniFFI connects Rust to Kotlin, Swift and Python. crossbind connects Rust and C++ to JavaScript, in browsers, Node.js, React Native, and desktop and mobile apps.':
        'UniFFI는 Rust를 Kotlin, Swift, Python과 연결합니다. crossbind는 브라우저, Node.js, React Native, 데스크톱과 모바일 앱에서 Rust와 C++를 JavaScript와 연결합니다.',
    'generates bindings for Kotlin, Swift, Python and Ruby. A separate tool, [uniffi-bindgen-react-native](https://jhugman.github.io/uniffi-bindgen-react-native/), adds JavaScript.':
        '는 Kotlin, Swift, Python, Ruby 바인딩을 생성합니다. JavaScript는 별도 도구인 [uniffi-bindgen-react-native](https://jhugman.github.io/uniffi-bindgen-react-native/)로 지원합니다.',
    'Built in': '기본 지원',
    'Separate tool': '별도 도구',
    'Kotlin, Swift, Python': 'Kotlin, Swift, Python',
    'MPL-2.0': 'MPL-2.0',
    'You call the Rust code only from JavaScript.': 'Rust 코드를 JavaScript에서만 호출하는 경우.',
    'You call the same Rust code from Kotlin, Swift or Python too.': '같은 Rust 코드를 Kotlin, Swift, Python에서도 호출하는 경우.',
    'You want async Rust functions.': '비동기 Rust 함수가 필요한 경우.',
    'You want a tool that is proven in production: Firefox uses it on desktop and mobile.':
        '프로덕션 환경에서 검증된 도구가 필요한 경우. Firefox는 데스크톱과 모바일에서 UniFFI를 사용합니다.',
    'Call Rust from React Native': 'React Native에서 Rust 호출하기',
    "In React Native, UniFFI's code lives in a library of its own. The [uniffi-bindgen-react-native guide](https://jhugman.github.io/uniffi-bindgen-react-native/guides/rn/getting-started.html) shows how to make one.":
        'React Native에서 UniFFI 코드는 별도 라이브러리에 들어 있습니다. 라이브러리를 만드는 방법은 [uniffi-bindgen-react-native 가이드](https://jhugman.github.io/uniffi-bindgen-react-native/guides/rn/getting-started.html)에 있습니다.',
    "The calls ran in the iOS Simulator and in the Android emulator, in release builds. UniFFI passes a string as a byte buffer, which takes several native calls each time. What the table says about JavaScript comes from [uniffi-bindgen-react-native's documentation](https://jhugman.github.io/uniffi-bindgen-react-native/).":
        '호출은 iOS 시뮬레이터와 Android 에뮬레이터에서 릴리스 빌드로 실행했습니다. UniFFI는 문자열을 바이트 버퍼로 전달하므로 매번 네이티브 호출이 여러 번 필요합니다. 표에서 JavaScript에 관한 내용은 [uniffi-bindgen-react-native 문서](https://jhugman.github.io/uniffi-bindgen-react-native/)를 바탕으로 작성했습니다.',
    'Programming language': '프로그래밍 언어',
};
