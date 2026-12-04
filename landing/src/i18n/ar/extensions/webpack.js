// The webpack extension's page, its README (extensions/webpack/README.md), in Arabic, keyed by its English.
export default {
    webpack: 'webpack',
    "`crossbind()` in webpack's plugin list, and Rspack's, with the loader and the dev server's part it needs.":
        '`crossbind()` في قائمة المكوّنات الإضافية في webpack، وفي Rspack كذلك، مع أداة التحميل والجزء الذي يحتاج إليه من خادم التطوير.',
    npm: 'npm',
    Source: 'المصدر',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'هو من تبعيات crossbind: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    "The plugin adds the rule for headers and `.rs` files, and gives the dev server the headers that isolate the page and the middleware that links and serves the glue the boot code asks for, under the public path. A production build puts `crossbind.js` and `crossbind.wasm` beside webpack's output, or where `crossbind.config.js` names.":
        'يضيف المكوّن الإضافي قاعدة ملفات الرأس وملفات `.rs`، ويعطي خادم التطوير الترويسات التي تعزل الصفحة والبرمجيات الوسيطة التي تربط الكود اللاصق الذي يطلبه كود الإقلاع وتخدمه، تحت المسار العام (public path). ويضع بناء الإنتاج `crossbind.js` و `crossbind.wasm` بجوار ناتج webpack، أو حيث يحدد `crossbind.config.js`.',
    Replace: 'الاستبدال',
    'An extension named `webpack` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'ويحل محله ملحق اسمه `webpack` يدرجه `crossbind.config.js`، وله تكامل خاص به.',
};
