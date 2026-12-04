// The rsbuild extension's page, its README (extensions/rsbuild/README.md), in Arabic, keyed by its English.
export default {
    rsbuild: 'rsbuild',
    "`crossbind()` in Rsbuild's plugin list.": '`crossbind()` في قائمة المكوّنات الإضافية في Rsbuild.',
    npm: 'npm',
    Source: 'المصدر',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'هو من تبعيات crossbind: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    "Rsbuild builds with Rspack, on which crossbind's webpack extension builds the page: it adds the rule for headers and `.rs` files and puts `crossbind.js` and `crossbind.wasm` beside the production build. Rsbuild's dev and preview servers send the headers that isolate the page, and the dev server gets the middleware that links and serves the glue the boot code asks for, and reloads the page after a native source changes.":
        'يبني Rsbuild باستخدام Rspack، الذي يبني عليه ملحق webpack في crossbind الصفحة: فيضيف قاعدة ملفات الرأس وملفات `.rs` ويضع `crossbind.js` و `crossbind.wasm` بجوار بناء الإنتاج. ويرسل خادما التطوير والمعاينة في Rsbuild الترويسات التي تعزل الصفحة، ويحصل خادم التطوير على البرمجيات الوسيطة التي تربط الكود اللاصق الذي يطلبه كود الإقلاع وتخدمه، ويعيد تحميل الصفحة بعد تغيّر أي مصدر أصلي.',
    Replace: 'الاستبدال',
    'An extension named `rsbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'ويحل محله ملحق اسمه `rsbuild` يدرجه `crossbind.config.js`، وله تكامل خاص به.',
};
