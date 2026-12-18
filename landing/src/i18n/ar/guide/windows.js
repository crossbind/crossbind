// The guide's "Windows" page (src/guide/pages/windows.js) in Arabic, keyed by its English.
export default {
    'App windows': 'نوافذ التطبيق',
    "Size an app's first window, open more windows of its pages, and draw a window without a frame, from crossbind.config.js and the page.":
        'تحديد حجم النافذة الأولى للتطبيق، وفتح مزيد من النوافذ لصفحاته، ورسم نافذة دون إطار، من crossbind.config.js ومن الصفحة.',
    "An app opens with one window, which `app({ window })` sizes. A desktop page opens more, each with one of the app's own pages, through `windows` in `@crossbind/extension-app/page`, and a window without a frame draws its own title bar.":
        'يُفتح التطبيق بنافذة واحدة، يحدد `app({ window })` حجمها. وتفتح صفحة سطح المكتب مزيدًا من النوافذ، في كلٍّ منها صفحة من صفحات التطبيق نفسه، عبر `windows` في `@crossbind/extension-app/page`، والنافذة التي لا إطار لها ترسم شريط عنوانها بنفسها.',
    'The first window': 'النافذة الأولى',
    "`app({ name })` is the window's title, and `app({ window })` sizes it and colors what shows before the page paints:":
        'يكون `app({ name })` عنوان النافذة، ويحدد `app({ window })` حجمها ويلوّن ما يظهر قبل أن تُرسم الصفحة:',
    "Every option is in [The window](/reference/app/window/#the-window): the limits, `titleBar: 'hidden'` for a toolbar of your own under a macOS title bar, and full screen, which a page asks for with `element.requestFullscreen()`, as in a browser.":
        "كل خيار موجود في [النافذة](/reference/app/window/#the-window): الحدود، و `titleBar: 'hidden'` لشريط أدوات خاص بك تحت شريط عنوان macOS، وملء الشاشة، الذي تطلبه الصفحة عبر `element.requestFullscreen()`، كما في المتصفح.",
    'More windows': 'مزيد من النوافذ',
    "A desktop page opens a window of another of the app's pages with `windows.open`, and hears of it closing as the event `window-closed`:":
        'تفتح صفحة سطح المكتب نافذة لصفحة أخرى من صفحات التطبيق عبر `windows.open`، وتعلم بإغلاقها عبر الحدث `window-closed`:',
    "Opening a `name` again brings its window to the front. `open()` resolves with the window's `id`, which `windows.set()`, `close()` and `focus()` take to change it, and with `ignored`, the options its platform went without. Each window's page reaches the app's one module; the pages talk to each other as pages of one origin do. Every option and function: [Windows](/reference/app/window/#windows).":
        'فتح `name` مرة أخرى يُحضر نافذته إلى المقدمة. ويُحل `open()` مع `id` الخاص بالنافذة، الذي تأخذه `windows.set()` و `close()` و `focus()` لتغييرها، ومع `ignored`، أي الخيارات التي استغنت عنها منصتها. وتصل صفحة كل نافذة إلى الوحدة الواحدة للتطبيق؛ وتتواصل الصفحات فيما بينها كما تفعل صفحات الأصل الواحد. وكل خيار ودالة: [النوافذ](/reference/app/window/#windows).',
    'A window without a frame': 'نافذة دون إطار',
    '`frame: false` opens a window without its title bar and buttons. Its page draws its own, and its user drags the window by an element of `data-crossbind-drag`, where a double click maximizes or restores it, as on a title bar:':
        'يفتح `frame: false` نافذة دون شريط عنوانها وأزرارها. فترسم صفحتها شريطها الخاص، ويسحب المستخدم النافذة من عنصر يحمل `data-crossbind-drag`، حيث يكبّرها النقر المزدوج أو يعيدها إلى حجمها، كما في شريط العنوان:',
    'A button, a link or a field in the bar takes its own presses, and an element of `data-crossbind-drag="false"` keeps its part from dragging.':
        'يتلقى الزر أو الرابط أو الحقل في الشريط نقراته الخاصة، ويمنع العنصر الذي يحمل `data-crossbind-drag="false"` الجزء الخاص به من السحب.',
    'On iPad, iPhone and Android': 'على iPad و iPhone و Android',
    "iOS sizes, places and closes an app's windows itself. An iPad page opens more windows where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)); an iPhone shows one window of an app, and an Android app its activity's one, so `windows.open()` rejects there. What each function does on iOS: [Windows](/reference/app/window/#windows).":
        'يحدد iOS حجم نوافذ التطبيق ومواضعها ويغلقها بنفسه. وتفتح صفحة iPad مزيدًا من النوافذ حيث يسمح بذلك `app({ ios: { multipleWindows } })` ([iOS](/reference/app/ios-and-android/#ios))\u200e؛ أما iPhone فيعرض نافذة واحدة للتطبيق، ويعرض تطبيق Android نافذة نشاطه (activity)، لذا يُرفض `windows.open()` هناك. وما تفعله كل دالة على iOS: [النوافذ](/reference/app/window/#windows).',
    Windows: 'Windows',
};
