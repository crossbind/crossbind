// The guide's "esbuild and Bun" page (src/guide/pages/esbuild-bun.js) in Arabic, keyed by its English.
export default {
    'esbuild and Bun': 'esbuild و Bun',
    "Add crossbind to a build script of esbuild's JS API or of Bun.build: crossbind() in the plugins, and the glue written beside the output.":
        'إضافة crossbind إلى نص بناء يستخدم واجهة JS البرمجية في esbuild أو Bun.build: crossbind()\u200e ضمن المكوّنات الإضافية، والكود اللاصق مكتوب بجوار الناتج.',
    "esbuild's JS API and `Bun.build` take `crossbind()` in their plugins. Header and `.rs` imports become modules, a `cargo:` import or a dependency's header resolves to its file, and each build writes `crossbind.js` and `crossbind.wasm` beside its output.":
        'تأخذ واجهة JS البرمجية في esbuild و `Bun.build` الدالة `crossbind()` ضمن مكوّناتهما الإضافية. فتصبح عمليات استيراد ملفات الرأس وملفات `.rs` وحدات، ويُحل استيراد `cargo:` أو ملف رأس التبعية إلى ملفه، ويكتب كل بناء `crossbind.js` و `crossbind.wasm` بجوار ناتجه.',
    'Set up': 'الإعداد',
    'esbuild 0.17 or later takes it through its JS API (`esbuild.build`, `esbuild.context`), with `bundle: true`; its command line alone takes no plugins:':
        'يأخذه esbuild 0.17 أو أحدث عبر واجهة JS البرمجية الخاصة به (`esbuild.build` و `esbuild.context`)، مع `bundle: true`؛ أما سطر الأوامر وحده فلا يقبل مكوّنات إضافية:',
    'Bun 1.2.22 or later, through `Bun.build`:': 'Bun 1.2.22 أو أحدث، عبر `Bun.build`:',
    "The page loads the glue from the build's `publicPath`, or from the site root: set `publicPath` when `outdir` is served from a subfolder. The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'تحمّل الصفحة الكود اللاصق من `publicPath` الخاص بالبناء، أو من جذر الموقع: يُعيَّن `publicPath` حين يُقدَّم `outdir` من مجلد فرعي. وبقية المشروع واحدة لكل أدوات التجميع: [المتصفح](/guide/browser/#setup).',
    "As an app's page": 'كصفحة لتطبيق',
    "No config file shows crossbind which script builds the page, so `crossbind.config.js` names it, as `app({ build: ['node', 'build.mjs'] })` or `['bun', 'build.bun.mjs']` ([Apps](/guide/apps/)). The script runs with the app's platform in `CROSSBIND_APP_PLATFORM`, and `crossbind()` builds the app's host and puts the page into the app once the build has written it, beside the build's `outdir`. `crossbind app dev` runs the script anew at each edit and serves the page itself: [The tool](/reference/cli/app/#tool).":
        "لا يوجد ملف إعدادات يُعلم crossbind بالنص البرمجي الذي يبني الصفحة، لذا يسمّيه `crossbind.config.js`، مثل `app({ build: ['node', 'build.mjs'] })` أو `['bun', 'build.bun.mjs']` ([التطبيقات](/guide/apps/)). ويعمل النص البرمجي مع منصة التطبيق في `CROSSBIND_APP_PLATFORM`، ويبني `crossbind()` مضيف التطبيق ويضع الصفحة في التطبيق بعد أن يكتبها البناء، بجوار `outdir` الخاص بالبناء. ويشغّل `crossbind app dev` النص البرمجي من جديد عند كل تعديل ويقدّم الصفحة بنفسه: [الأداة](/reference/cli/app/#tool).",
    Threads: 'سلاسل التنفيذ',
    "esbuild's `serve` sends no headers of yours, so a multithreaded page needs another server in development, any static server that sends the two, as `serve` with a `serve.json`, and the host's headers in production: [Threads and workers](/guide/threads/#coop-coep).":
        'لا يرسل `serve` في esbuild أي ترويسات مخصصة، لذا تحتاج الصفحة متعددة سلاسل التنفيذ إلى خادم آخر أثناء التطوير، أي خادم ثابت يرسل الترويستين، مثل `serve` مع ملف `serve.json`، وإلى ترويسات المضيف في بيئة الإنتاج: [سلاسل التنفيذ والعاملون](/guide/threads/#coop-coep).',
    'Check it': 'التحقق',
    'The build exits 0, and `dist/` holds the bundle, `crossbind.js` and `crossbind.wasm`.':
        'ينتهي البناء بالرمز 0، ويضم `dist/` الحزمة المجمّعة و `crossbind.js` و `crossbind.wasm`.',
    "Served with the page's `index.html`, the C++ call returns.":
        'عند تقديم الصفحة مع `index.html` الخاص بها، يعود استدعاء C++\u200e بنتيجته.',
    Pitfalls: 'المزالق',
    '**No bundling.** With `bundle: false`, esbuild leaves the header import as it is, and the browser cannot load a header.':
        '**دون تجميع.** مع `bundle: false`، يترك esbuild استيراد ملف الرأس كما هو، ولا يستطيع المتصفح تحميل ملف رأس.',
    '**Bun before 1.2.22.** The plugin links in `onEnd`, which Bun added in 1.2.22: an older Bun stops the build.':
        '**إصدارات Bun قبل 1.2.22.** يجري المكوّن الإضافي الربط في `onEnd`، الذي أضافه Bun في الإصدار 1.2.22: لذا يوقف إصدار Bun الأقدم البناء.',
    '**Watch mode.** `context.watch()` builds again and relinks after a C++ edit; reload the page for the new wasm.':
        '**وضع المراقبة.** يعيد `context.watch()` البناء والربط بعد تعديل كود C++\u200e؛ ويُعاد تحميل الصفحة للحصول على ملف wasm الجديد.',
};
