// The guide's "Windows" page (src/guide/pages/windows.js) in Korean, keyed by its English.
export default {
    'App windows': '앱 창',
    "Size an app's first window, open more windows of its pages, and draw a window without a frame, from crossbind.config.js and the page.":
        'crossbind.config.js와 페이지에서 앱의 첫 창 크기를 정하고, 앱의 페이지로 창을 더 열고, 프레임 없는 창을 그립니다.',
    "An app opens with one window, which `app({ window })` sizes. A desktop page opens more, each with one of the app's own pages, through `windows` in `@crossbind/extension-app/page`, and a window without a frame draws its own title bar.":
        '앱은 창 하나로 열리며, 그 크기는 `app({ window })`가 정합니다. 데스크톱 페이지는 `@crossbind/extension-app/page`의 `windows`를 통해 각각 앱 자체 페이지 하나를 담은 창을 더 열며, 프레임 없는 창은 제목 표시줄을 직접 그립니다.',
    'The first window': '첫 창',
    "`app({ name })` is the window's title, and `app({ window })` sizes it and colors what shows before the page paints:":
        '`app({ name })`은 창의 제목이 되고, `app({ window })`는 창의 크기를 정하고 페이지가 그려지기 전에 보이는 부분의 색을 정합니다.',
    "Every option is in [The window](/reference/app/window/#the-window): the limits, `titleBar: 'hidden'` for a toolbar of your own under a macOS title bar, and full screen, which a page asks for with `element.requestFullscreen()`, as in a browser.":
        "모든 옵션은 [창](/reference/app/window/#the-window)에 있습니다. 크기 제한, macOS 제목 표시줄 밑으로 직접 만든 도구 막대를 넣는 `titleBar: 'hidden'`, 그리고 브라우저에서처럼 페이지가 `element.requestFullscreen()`으로 요청하는 전체 화면입니다.",
    'More windows': '창 더 열기',
    "A desktop page opens a window of another of the app's pages with `windows.open`, and hears of it closing as the event `window-closed`:":
        '데스크톱 페이지는 `windows.open`으로 앱의 다른 페이지를 담은 창을 열고, 창이 닫히면 `window-closed` 이벤트로 알게 됩니다.',
    "Opening a `name` again brings its window to the front. `open()` resolves with the window's `id`, which `windows.set()`, `close()` and `focus()` take to change it, and with `ignored`, the options its platform went without. Each window's page reaches the app's one module; the pages talk to each other as pages of one origin do. Every option and function: [Windows](/reference/app/window/#windows).":
        '같은 `name`을 다시 열면 그 창이 앞으로 옵니다. `open()`은 창의 `id`와, 플랫폼이 적용하지 못한 옵션인 `ignored`로 이행됩니다. 창을 바꾸는 `windows.set()`, `close()`, `focus()`는 이 ID를 받습니다. 각 창의 페이지는 앱의 하나뿐인 모듈에 닿으며, 페이지끼리는 같은 출처의 페이지처럼 서로 통신합니다. 모든 옵션과 함수: [창](/reference/app/window/#windows).',
    'A window without a frame': '프레임 없는 창',
    '`frame: false` opens a window without its title bar and buttons. Its page draws its own, and its user drags the window by an element of `data-crossbind-drag`, where a double click maximizes or restores it, as on a title bar:':
        '`frame: false`는 제목 표시줄과 버튼이 없는 창을 엽니다. 페이지가 이를 직접 그리며, 사용자는 `data-crossbind-drag` 요소를 잡고 창을 끌 수 있습니다. 제목 표시줄에서처럼 그 요소를 두 번 클릭하면 창이 최대화되거나 원래대로 돌아옵니다.',
    'A button, a link or a field in the bar takes its own presses, and an element of `data-crossbind-drag="false"` keeps its part from dragging.':
        '막대 안의 버튼, 링크, 입력란은 자체 클릭을 받으며, `data-crossbind-drag="false"` 요소는 그 부분이 창을 끌지 않게 합니다.',
    'On iPad, iPhone and Android': 'iPad, iPhone, Android에서',
    "iOS sizes, places and closes an app's windows itself. An iPad page opens more windows where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)); an iPhone shows one window of an app, and an Android app its activity's one, so `windows.open()` rejects there. What each function does on iOS: [Windows](/reference/app/window/#windows).":
        'iOS는 앱의 창 크기, 위치, 닫기를 직접 정합니다. iPad 페이지는 `app({ ios: { multipleWindows } })`가 허용하면 창을 더 엽니다([iOS](/reference/app/ios-and-android/#ios)). iPhone은 앱의 창을 하나만 보여 주고 Android 앱은 액티비티의 창 하나만 보여 주므로, 그곳에서는 `windows.open()`이 거부됩니다. iOS에서 각 함수가 하는 일: [창](/reference/app/window/#windows).',
    Windows: 'Windows',
};
