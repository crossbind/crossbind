// The guide's "Rollup" page (src/guide/pages/rollup.js) in Arabic, keyed by its English.
export default {
    Rollup: 'Rollup',
    'Build a library or a tool with Rollup or Rolldown and crossbind(): headers as modules, a watch of the native sources, and the glue beside the bundle.':
        'بناء مكتبة أو أداة باستخدام Rollup أو Rolldown و crossbind()\u200e: ملفات الرأس كوحدات، ومراقبة المصادر الأصلية، والكود اللاصق بجوار الحزمة المجمّعة.',
    "For a library or a tool you bundle with Rollup or Rolldown directly. An app wants [Vite](/guide/vite/) instead, which runs Rollup's plugin hooks, crossbind's among them, with a dev server and the isolation headers.":
        'للمكتبة أو الأداة التي تُجمَّع باستخدام Rollup أو Rolldown مباشرة. أما التطبيق فيناسبه [Vite](/guide/vite/) بدلًا من ذلك، الذي يشغّل خطافات المكوّنات الإضافية في Rollup، ومنها خطافات crossbind، مع خادم تطوير وترويسات العزل.',
    'Set up': 'الإعداد',
    'Rolldown takes the same `crossbind()` in `rolldown.config.js`. It resolves packages itself, so it needs no node-resolve plugin.':
        'يأخذ Rolldown الدالة `crossbind()` نفسها في `rolldown.config.js`. وهو يحل الحزم بنفسه، لذا لا يحتاج إلى المكوّن الإضافي node-resolve.',
    'What the plugin does': 'ما يفعله المكوّن الإضافي',
    "Leaves `/crossbind.js`, the glue, out of the bundle, which loads it as it runs, and resolves `cargo:` imports and dependencies' headers to their files.":
        'يُبقي `/crossbind.js`، أي الكود اللاصق، خارج الحزمة المجمّعة، التي تحمّله أثناء تشغيلها، ويحل عمليات استيراد `cargo:` وملفات رأس التبعيات إلى ملفاتها.',
    'Turns each header and `.rs` file into the JavaScript of its bindings.':
        'يحوّل كل ملف رأس وملف `.rs` إلى كود JavaScript لطبقة الربط الخاصة به.',
    "Builds the dependencies, and adds the native sources, `paths.native`, to Rollup's watch.":
        'يبني التبعيات، ويضيف المصادر الأصلية، `paths.native`، إلى ما يراقبه Rollup.',
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        'يربط ملف wasm، ويُخرج `crossbind.js` و `crossbind.wasm` و `crossbind.data.txt` كأصول (assets) للحزمة المجمّعة.',
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        'ليس لأداة Rollup العادية مسار أساسي، لذا تحمّلها الحزمة المجمّعة من جذر الموقع. وليس لها خادم تطوير أيضًا: يعيد `rollup -c -w` بناء ملف wasm حين يتغير ملف أصلي، ولا شيء يعيد تحميل الصفحة.',
    "As an app's page": 'كصفحة لتطبيق',
    "`crossbind app build` runs `rollup -c`, or `rolldown -c` for a project with a `rolldown.config.js`, and makes a desktop or mobile app of the page ([Apps](/guide/apps/)). `crossbind app dev` serves the page itself, which the tool's watch builds again, and opens the app on it: [The tool](/reference/cli/app/#tool) has the watch's options and the page's folder.":
        'يشغّل `crossbind app build` الأمر `rollup -c`، أو `rolldown -c` لمشروع فيه `rolldown.config.js`، ويصنع من الصفحة تطبيق سطح مكتب أو تطبيق جوال ([التطبيقات](/guide/apps/)). ويقدّم `crossbind app dev` الصفحة بنفسه، والتي تعيد مراقبة الأداة بناءها، ويفتح التطبيق عليها: وفي [الأداة](/reference/cli/app/#tool) خيارات المراقبة ومجلد الصفحة.',
    Threads: 'سلاسل التنفيذ',
    "A library built with `target.runtime: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "المكتبة المبنية مع `target.runtime: 'mt'` تحتاج إلى ترويسات العزل أينما عملت، و Rollup لا يكتب إلا الحزمة المجمّعة: فالتطبيق الذي يستخدمها هو الذي يرسلها ([سلاسل التنفيذ والعاملون](/guide/threads/#coop-coep)).",
    'Check it': 'التحقق',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        'يعمل `npx rollup -c` دون أخطاء، ويضم `dist/` الحزمة المجمّعة الخاصة بك و `crossbind.js` و `crossbind.wasm`.',
    'With `-w`, editing a `.cpp` file builds again.': 'مع `-w`، يؤدي تعديل ملف `.cpp` إلى البناء من جديد.',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        'يستدعيها المشروع الذي يستخدم المكتبة: `await initNative()`، ثم الدالة.',
    Pitfalls: 'المزالق',
    '**Native sources elsewhere.** The watch takes `paths.native`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**مصادر أصلية في مكان آخر.** تأخذ المراقبة `paths.native`، وقيمته `src/native` ما لم يُعيَّن: فالمصادر المنقولة إلى مكان آخر تحتاج إلى تعيينه، وإلا فلا تبني تعديلاتها شيئًا.',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**مكتبة IIFE أو UMD لبيئة Node.** تتوقع أداة التحميل وحدات قياسية: يُستخدم `esm` أو `cjs`.',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**الكود اللاصق مجمَّعًا داخل المكتبة.** يُبقي المكوّن الإضافي `/crossbind.js` خارجها، لذا يحمّل المشروع الذي يستخدم المكتبة النسخة المبنية: يُرجى عدم تجميعه.',
};
