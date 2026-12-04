// The esbuild extension's page, its README (extensions/esbuild/README.md), in Arabic, keyed by its English.
export default {
    esbuild: 'esbuild',
    "`crossbind()` in esbuild's plugin list, and Bun's.":
        '`crossbind()` في قائمة المكوّنات الإضافية في esbuild، وفي Bun كذلك.',
    npm: 'npm',
    Source: 'المصدر',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'هو من تبعيات crossbind: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    "The plugin turns header and `.rs` imports into modules and a `cargo:` import or a dependency's header into its file. After each build it puts `crossbind.js` and `crossbind.wasm` beside the build's output, or where `crossbind.config.js` names, and the page loads them from `publicPath`, or from the root. esbuild's own server sends no headers, so a multithreaded page needs a server that isolates it.":
        'يحوّل المكوّن الإضافي عمليات استيراد ملفات الرأس و `.rs` إلى وحدات، ويحوّل استيراد `cargo:` أو ملف رأس من إحدى التبعيات إلى ملفه. وبعد كل بناء يضع `crossbind.js` و `crossbind.wasm` بجوار ناتج البناء، أو حيث يحدد `crossbind.config.js`، وتحمّلهما الصفحة من `publicPath`، أو من الجذر. ولا يرسل خادم esbuild نفسه أي ترويسات، لذا تحتاج الصفحة متعددة سلاسل التنفيذ إلى خادم يعزلها.',
    Replace: 'الاستبدال',
    'An extension named `esbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'ويحل محله ملحق اسمه `esbuild` يدرجه `crossbind.config.js`، وله تكامل خاص به.',
};
