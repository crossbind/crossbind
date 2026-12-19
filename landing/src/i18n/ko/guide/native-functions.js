// The guide's "Native functions and events" page (src/guide/pages/native-functions.js) in Korean, keyed by its English.
export default {
    'Native functions and events': '네이티브 함수와 이벤트',
    "Call what an app's host does from its page through @crossbind/extension-app/page, add functions with extensions, and send progress and events from C++ back to the page.":
        '@crossbind/extension-app/page로 페이지에서 앱 호스트의 기능을 호출하고, 확장으로 함수를 추가하며, C++에서 진행 상황과 이벤트를 페이지로 보냅니다.',
    "An app's page calls what its host does for it, as its dialogs, its folders and its shell, through `@crossbind/extension-app/page`, and your C++ through the headers it imports, as a web page does. Native code answers through callbacks and events.":
        '앱의 페이지는 대화 상자, 폴더, 셸처럼 호스트가 해 주는 기능을 `@crossbind/extension-app/page`으로 호출하고, 직접 작성한 C++는 웹 페이지처럼 가져온 헤더 파일로 호출합니다. 네이티브 코드는 콜백과 이벤트로 응답합니다.',
    'Call the host': '호스트 호출하기',
    "Import the host's functions from `@crossbind/extension-app/page`. Each returns a promise once `initNative()` has run, and rejects on a platform that has not got it. A save dialog that hands its path to your C++, and the app's own folders:":
        '`@crossbind/extension-app/page`에서 호스트의 함수를 가져오세요. 각 함수는 `initNative()`가 실행된 뒤 Promise를 반환하며, 함수가 없는 플랫폼에서는 거부됩니다. 다음은 경로를 C++에 넘기는 저장 대화 상자와 앱 자체의 폴더입니다.',
    "Your C++ reaches the same folders, and quitting, through `<crossbind/app.h>`, which an app's build finds, with `CROSSBIND_APP` defined:":
        'C++는 `<crossbind/app.h>`를 통해 같은 폴더와 종료 기능에 접근합니다. 앱의 빌드는 `CROSSBIND_APP`을 정의한 상태로 이 헤더 파일을 찾습니다.',
    'A message dialog answers the index of the button its user clicks. Put the choice that changes nothing last, where each platform puts Cancel:':
        '메시지 대화 상자는 사용자가 클릭한 버튼의 인덱스를 반환합니다. 아무것도 바꾸지 않는 선택지는 각 플랫폼이 취소 버튼을 두는 마지막 자리에 두세요.',
    'Every function, its options and what each platform does: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).':
        '모든 함수, 그 옵션, 플랫폼별 동작: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).',
    'More functions from extensions': '확장으로 더하는 함수',
    "An app takes more functions from extensions: `extensions` in `crossbind.config.js` lists them, and the app's host builds their native code in. `crossbind add <package>` installs one and lists it:":
        '앱은 확장에서 더 많은 함수를 얻습니다. `crossbind.config.js`의 `extensions`에 확장을 나열하면 앱의 호스트가 그 네이티브 코드를 함께 빌드합니다. `crossbind add <package>`는 확장을 설치하고 나열합니다.',
    "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), for one, reads and writes the clipboard's text on every platform. An extension's package calls its functions by name with `invoke` from `@crossbind/extension-app/page`, as `invoke('clipboard.readText')`, and the page imports the package's own functions:":
        "예를 들어 [`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md)는 모든 플랫폼에서 클립보드의 텍스트를 읽고 씁니다. 확장의 패키지는 `invoke('clipboard.readText')`처럼 `@crossbind/extension-app/page`의 `invoke`로 함수를 이름으로 호출하며, 페이지는 패키지 자체의 함수를 가져옵니다.",
    'Writing one: [Writing an extension](/guide/writing-an-extension/).':
        '확장 작성 방법: [확장 작성](/guide/writing-an-extension/).',
    'Progress through a callback': '콜백으로 진행 상황 전달하기',
    'Native code reaches the page in two ways, each one way. A function the page passes to the module, as a progress callback, runs in the page when native code calls it:':
        '네이티브 코드가 페이지에 닿는 방법은 두 가지이며, 둘 다 한 방향입니다. 진행 상황 콜백처럼 페이지가 모듈에 넘긴 함수는 네이티브 코드가 호출하면 페이지에서 실행됩니다.',
    "Native code goes on at once and gets `undefined` for an answer, so pass a function where native code calls one whose answer it does not use, as an `emscripten::val`, a Rust `JsFunction` or a `void` callback. It calls it on the module's thread; from another thread, emit an event instead. The rules: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        '네이티브 코드는 즉시 계속 진행하고 응답으로 `undefined`를 받으므로, `emscripten::val`, Rust의 `JsFunction`, `void` 콜백처럼 네이티브 코드가 응답을 쓰지 않는 함수를 호출하는 곳에 함수를 넘기세요. 네이티브 코드는 모듈의 스레드에서 이 함수를 호출합니다. 다른 스레드에서는 대신 이벤트를 발생시키세요. 규칙: [이벤트와 콜백](/reference/js/app/#events-and-callbacks).',
    'Events from C++': 'C++에서 보내는 이벤트',
    "An event the app's C++ emits reaches every page's listeners of its name, with the value its JSON text holds. Any thread may emit one:":
        '앱의 C++가 발생시킨 이벤트는 그 이름을 듣는 모든 페이지의 리스너에 JSON 텍스트가 담은 값과 함께 전달됩니다. 어떤 스레드에서든 발생시킬 수 있습니다.',
    '`events.on` returns at once the function that stops it.': '`events.on`은 수신을 멈추는 함수를 즉시 반환합니다.',
    'Events a page must not miss': '페이지가 놓치면 안 되는 이벤트',
    'An event that may come before the page listens, as one of a launch, the C++ holds with `holdEvent`. The page listens first, then asks for the ones it missed with `events.held()`:':
        '실행 시의 이벤트처럼 페이지가 듣기 전에 올 수 있는 이벤트는 C++가 `holdEvent`로 보류합니다. 페이지는 먼저 리스너를 등록한 뒤 `events.held()`로 놓친 이벤트를 요청합니다.',
    "Each held event reaches one page once. How long the host keeps them, and which page each of the host's own events reaches, as `suspend`, `resume`, `active`, `inactive` and `drop`: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        '보류된 각 이벤트는 한 페이지에 한 번 전달됩니다. 호스트가 이벤트를 보관하는 기간과 `suspend`, `resume`, `active`, `inactive`, `drop` 같은 호스트 자체 이벤트가 어느 페이지에 전달되는지: [이벤트와 콜백](/reference/js/app/#events-and-callbacks).',
};
