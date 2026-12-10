// The guide's "Vite" page (src/guide/pages/vite.js) in Arabic, keyed by its English.
export default {
    Vite: 'Vite',
    "Add crossbind to a Vite project: crossbind() beside your framework's plugin, a dev server that rebuilds the wasm, and a build that ships it.":
        'إضافة crossbind إلى مشروع Vite: crossbind()\u200e بجوار المكوّن الإضافي لإطار العمل، وخادم تطوير يعيد بناء ملف wasm، وبناء يطرحه.',
    "`crossbind()` in Vite's plugins turns each header and `.rs` file you import into a module. `vite` rebuilds the wasm when a native file changes and reloads the page, and `vite build` puts it beside your bundle. React, Vue, Svelte, Solid and Preact need nothing beyond their own plugin.":
        'يحوّل `crossbind()` ضمن المكوّنات الإضافية في Vite كل ملف رأس وملف `.rs` يُستورد إلى وحدة. ويعيد `vite` بناء ملف wasm حين يتغير ملف أصلي ويعيد تحميل الصفحة، ويضعه `vite build` بجوار الحزمة المجمّعة. ولا تحتاج React و Vue و Svelte و Solid و Preact إلى أكثر من المكوّن الإضافي الخاص بكلٍّ منها.',
    'Set up': 'الإعداد',
    "Add `crossbind()` to the plugins, beside your framework's:":
        'يُضاف `crossbind()` إلى المكوّنات الإضافية، بجوار مكوّن إطار العمل:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'وبقية المشروع، أي `crossbind.config.js`، وكود C++\u200e في `src/native`، وملف الرأس الذي تستورده الصفحة، واحدة لكل أدوات التجميع: والتفاصيل في [المتصفح](/guide/browser/#setup).',
    'Develop and build': 'التطوير والبناء',
    'The plugin:': 'المكوّن الإضافي:',
    'sends `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` from the dev server and from `vite preview`, so a multithreaded build runs with no server config of yours;':
        'يرسل `Cross-Origin-Opener-Policy` و `Cross-Origin-Embedder-Policy` من خادم التطوير ومن `vite preview`، لذا يعمل البناء متعدد سلاسل التنفيذ دون أي إعداد للخادم من جهتك؛',
    'watches the native sources, `paths.native` (`src/native` unless set): saving a `.cpp`, `.h` or `.rs` file there rebuilds the wasm and reloads the page;':
        'يراقب المصادر الأصلية، `paths.native` (وقيمته `src/native` ما لم يُعيَّن): فحفظ ملف `.cpp` أو `.h` أو `.rs` هناك يعيد بناء ملف wasm ويعيد تحميل الصفحة؛',
    'serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt` from the newest build;':
        'يقدّم `/crossbind.js` و `/crossbind.wasm` و `/crossbind.data.txt` من أحدث بناء؛',
    "loads them from Vite's `base`, so a build with `--base /app/` runs from `/app/`.":
        'يحمّلها من `base` في Vite، لذا يعمل البناء مع `--base /app/` من `/app/`.',
    '`crossbind app dev` and `crossbind app build` run Vite as well, to make an app of the page: see [Apps](/guide/apps/).':
        'ويشغّل `crossbind app dev` و `crossbind app build` أداة Vite أيضًا، لصنع تطبيق من الصفحة: والتفاصيل في [التطبيقات](/guide/apps/).',
    'Threads in production': 'سلاسل التنفيذ في بيئة الإنتاج',
    "The plugin sends the isolation headers from the dev server and `vite preview` alone. A multithreaded build (`target.runtime: 'mt'`) runs in `vite preview` and fails on a host that does not send them, with nothing in the build's output to warn you: set them on the host, as [Threads and workers](/guide/threads/#coop-coep) shows for each. A single-threaded build needs none.":
        "لا يرسل المكوّن الإضافي ترويسات العزل إلا من خادم التطوير و `vite preview`. فالبناء متعدد سلاسل التنفيذ (`target.runtime: 'mt'`) يعمل في `vite preview` ويفشل على مضيف لا يرسلها، دون أي تنبيه في ناتج البناء: يُرجى تعيينها على المضيف، كما تبيّن صفحة [سلاسل التنفيذ والعاملون](/guide/threads/#coop-coep) لكل مضيف. أما البناء أحادي سلسلة التنفيذ فلا يحتاج إليها.",
    'Check it': 'التحقق',
    '`npx vite` starts, and the Network tab shows no 404 for `/crossbind.js`, `/crossbind.wasm` or `/crossbind.data.txt`.':
        'يبدأ `npx vite`، ولا تعرض علامة التبويب «Network» أي 404 للملفات `/crossbind.js` أو `/crossbind.wasm` أو `/crossbind.data.txt`.',
    'A call into the C++ returns, after `await initNative()`.': 'يعود استدعاء كود C++\u200e، بعد `await initNative()`.',
    '`npx vite build` writes `dist/` with the bundle, `crossbind.js` and `crossbind.wasm`.':
        'يكتب `npx vite build` المجلد `dist/` مع الحزمة المجمّعة و `crossbind.js` و `crossbind.wasm`.',
    '`npx vite preview` serves the build, and a multithreaded page has `crossOriginIsolated === true` in the console.':
        'يقدّم `npx vite preview` ناتج البناء، وتُظهر وحدة التحكم `crossOriginIsolated === true` للصفحة متعددة سلاسل التنفيذ.',
    Pitfalls: 'المزالق',
    '**Isolation headers of your own.** The plugin already sends them in development and preview: another layer only confuses the next reader of the config.':
        '**ترويسات عزل مخصصة.** يرسلها المكوّن الإضافي أصلًا أثناء التطوير والمعاينة: وطبقة أخرى لا تفعل سوى إرباك من يقرأ الإعدادات بعد ذلك.',
    "**crossbind's paths in the Vite config.** The plugin reads them from `crossbind.config.js`: change them there.":
        '**مسارات crossbind في إعدادات Vite.** يقرؤها المكوّن الإضافي من `crossbind.config.js`: فتُغيَّر هناك.',
    "**Another runtime than you meant.** Threads do not run unless `crossbind.config.js` sets `target.runtime: 'mt'`.":
        "**وقت تشغيل غير المقصود.** لا تعمل سلاسل التنفيذ ما لم يعيّن `crossbind.config.js` القيمة `target.runtime: 'mt'`.",
    '**A build error while the page still loads.** The dev server shows the failure in its overlay, and the page runs the last build that worked: `npx vite build` once shows the error in full.':
        '**خطأ في البناء بينما لا تزال الصفحة تُحمَّل.** يعرض خادم التطوير الفشل في طبقته العلوية (overlay)، وتشغّل الصفحة آخر بناء نجح: وتشغيل `npx vite build` مرة واحدة يعرض الخطأ كاملًا.',
    '**No rebuild after a C++ edit.** The dev server watches `paths.native`: if the sources moved out of `src/native`, point it at them.':
        '**لا إعادة بناء بعد تعديل كود C++\u200e.** يراقب خادم التطوير `paths.native`: فإن نُقلت المصادر خارج `src/native`، يُوجَّه إليها.',
    'Complete projects: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) and [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).':
        'مشاريع كاملة: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite)، و [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite)، و [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).',
};
