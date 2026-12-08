// The guide's "Electron" page (src/guide/pages/electron.js) in Arabic, keyed by its English.
export default {
    Electron: 'Electron',
    "Load a Node-API addon in Electron's main process, call it from the window, and package the app.":
        'تحميل إضافة Node-API في العملية الرئيسية لتطبيق Electron، واستدعاؤها من النافذة، وتحزيم التطبيق.',
    "Electron's main process is Node.js, so it loads the same Node-API addon crossbind builds for [Node.js](/guide/node/#addon). The window has no Node.js: a preload script exposes the calls it needs, and the main process answers them over IPC.":
        'العملية الرئيسية في Electron هي Node.js، لذا تحمّل إضافة Node-API نفسها التي يبنيها crossbind لبيئة [Node.js](/guide/node/#addon). ولا يوجد Node.js في النافذة: إذ يتيح نص برمجي للتحميل المسبق (preload script) الاستدعاءات التي تحتاج إليها، وتجيب العملية الرئيسية عنها عبر IPC.',
    Setup: 'الإعداد',
    'Start from the template:': 'البدء من القالب:',
    'Or, in an existing app, add this config and build the addon:':
        'أو، في تطبيق قائم، تُضاف هذه الإعدادات وتُبنى الإضافة:',
    "C++ goes in `src/native`. The build writes this machine's addons, one per architecture, as `dist/my-app.<platform>-<arch>.node`, and the loader `dist/my-app.native.cjs`, which picks one at run time. `-p darwin,linux,win32` builds all three desktop platforms.":
        'يوضع كود C++\u200e في `src/native`. ويكتب البناء إضافات هذا الجهاز، واحدة لكل معمارية، باسم `dist/my-app.<platform>-<arch>.node`، وأداة التحميل `dist/my-app.native.cjs`، التي تختار واحدة منها وقت التشغيل. ويبني `-p darwin,linux,win32` منصات سطح المكتب الثلاث.',
    'The addon in the main process': 'الإضافة في العملية الرئيسية',
    'Load the addon in the main process and answer the window over IPC:':
        'تُحمَّل الإضافة في العملية الرئيسية، ويُجاب عن النافذة عبر IPC:',
    "The page calls `await window.native.sample()` and keeps Electron's sandbox. A prebuilt library works the same way: install its `-standalone-napi` package and import it in the main process, as on [Node.js](/guide/node/#addon).":
        'تستدعي الصفحة `await window.native.sample()` وتحتفظ ببيئة Electron المعزولة. وتعمل المكتبة المبنية مسبقًا بالطريقة نفسها: تُثبَّت حزمة `-standalone-napi` الخاصة بها وتُستورد في العملية الرئيسية، كما في [Node.js](/guide/node/#addon).',
    'Nothing is rebuilt per Electron version: Node-API is ABI-stable, so the same addon loads in Node.js and in Electron, on Windows too, and `electron-rebuild` is not needed.':
        'لا يُعاد بناء أي شيء لكل إصدار من Electron: فواجهة Node-API مستقرة على مستوى ABI، لذا تُحمَّل الإضافة نفسها في Node.js وفي Electron، وعلى Windows أيضًا، ولا حاجة إلى `electron-rebuild`.',
    Packaging: 'التحزيم',
    "Keep crossbind's output outside the asar archive: a library's native code reads its data, such as `proj.db`, with file APIs that cannot open a file inside the archive. With electron-builder:":
        'يُبقى ناتج crossbind خارج أرشيف asar: فالكود الأصلي للمكتبة يقرأ بياناتها، مثل `proj.db`، بواجهات API للملفات لا تستطيع فتح ملف داخل الأرشيف. مع electron-builder:',
    "`directories.output` moves electron-builder's output out of `dist`, where crossbind writes, and `dist/prebuilt` (the static archives the addon was linked from) stays out of the app. Package each platform with its addons in `dist`; the loader picks the one for the machine.":
        'ينقل `directories.output` ناتج electron-builder خارج `dist`، حيث يكتب crossbind، ويبقى `dist/prebuilt` (الأرشيفات الثابتة التي رُبطت منها الإضافة) خارج التطبيق. وتُحزَّم كل منصة مع إضافاتها في `dist`؛ وتختار أداة التحميل الإضافة الخاصة بالجهاز.',
    "A library's `-standalone-napi` package keeps its data in its own `dist/data`, so unpack `node_modules/@crossbind/**` as well. Electron Forge takes `packagerConfig.asar.unpackDir: 'dist'`, and under pnpm it also wants `node-linker=hoisted`.":
        "تحتفظ حزمة `-standalone-napi` الخاصة بالمكتبة ببياناتها في `dist/data` الخاص بها، لذا يُستثنى `node_modules/@crossbind/**` من الأرشيف أيضًا. ويأخذ Electron Forge الخيار `packagerConfig.asar.unpackDir: 'dist'`، ومع pnpm يحتاج أيضًا إلى `node-linker=hoisted`.",
    Limits: 'القيود',
    "**macOS addons build only on a Mac** with Xcode's command line tools. Linux and Windows addons build in Docker on any host, a Mac included.":
        '**لا تُبنى إضافات macOS إلا على جهاز Mac** عليه أدوات سطر الأوامر في Xcode. أما إضافات Linux و Windows فتُبنى داخل Docker على أي مضيف، بما في ذلك Mac.',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker of the main process; `initNative()` there rejects with an error.':
        '**بيئة Node واحدة لكل عملية.** لا يمكن تحميل الإضافة مرة أخرى في عامل `worker_threads` تابع للعملية الرئيسية؛ إذ يُرفض الوعد الذي يعيده `initNative()` هناك بخطأ.',
    '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) is a complete app with electron-builder packaging, and a test that CI runs on macOS, Linux and Windows.':
        'يضم [examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) تطبيقًا كاملًا مع تحزيم electron-builder، واختبارًا يشغّله CI على macOS و Linux و Windows.',
};
