// The guide's "Webpack and Rspack" page (src/guide/pages/webpack-rspack.js) in Arabic, keyed by its English.
export default {
    'Webpack and Rspack': 'Webpack و Rspack',
    "Add crossbind to a Webpack or Rspack project: crossbind() in the plugins, with the loader's rule and the dev server's headers and middleware.":
        'إضافة crossbind إلى مشروع Webpack أو Rspack: crossbind()\u200e ضمن المكوّنات الإضافية، مع قاعدة أداة التحميل وترويسات خادم التطوير ووسيطه.',
    "Webpack and Rspack take the same `crossbind()` in their plugins: each calls a plugin's `apply(compiler)` first, and crossbind's webpack integration answers either. It makes headers and `.rs` files modules, serves the compiled module from the dev server with the isolation headers, and writes it beside the build.":
        'يأخذ Webpack و Rspack الدالة `crossbind()` نفسها ضمن مكوّناتهما الإضافية: إذ يستدعي كلٌّ منهما `apply(compiler)` الخاصة بالمكوّن الإضافي أولًا، ويستجيب تكامل crossbind مع webpack لأيٍّ منهما. وهو يجعل ملفات الرأس وملفات `.rs` وحدات، ويقدّم الوحدة المحوّلة برمجيًا من خادم التطوير مع ترويسات العزل، ويكتبها بجوار ناتج البناء.',
    'If both webpack and Rspack have configs, set `page` to the desired tool. Include the Rspack config when selecting `rspack`.':
        'إذا كانت لكل من webpack و Rspack ملفات إعدادات، يُعيَّن `page` إلى الأداة المطلوبة. ويُضمَّن ملف إعدادات Rspack عند اختيار `rspack`.',
    'Set up': 'الإعداد',
    'Add `crossbind()` to the plugins. In Rspack:': 'يُضاف `crossbind()` إلى المكوّنات الإضافية. في Rspack:',
    'In Webpack, the same:': 'وفي Webpack، الأمر نفسه:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'وبقية المشروع، أي `crossbind.config.js`، وكود C++\u200e في `src/native`، وملف الرأس الذي تستورده الصفحة، واحدة لكل أدوات التجميع: والتفاصيل في [المتصفح](/guide/browser/#setup).',
    'What crossbind() adds': 'ما يضيفه crossbind()\u200e',
    'As the compiler applies it, `crossbind()` adds:': 'حين يطبّقه المحوّل البرمجي، يضيف `crossbind()`:',
    'the rule whose loader makes headers and `.rs` files modules, and resolves `cargo:` crate imports, `conan:` header imports and bare Rust package imports;':
        'القاعدة التي تجعل أداة التحميل فيها ملفات الرأس وملفات `.rs` وحدات، وتحل عمليات استيراد حزم crate عبر `cargo:`، واستيراد ملفات الرأس عبر `conan:`، واستيراد حزم Rust بأسمائها المجردة؛',
    "the dev server's isolation headers and, in front of your own middleware, the one that links and serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt`, reloading the page after a change under `nativeDir`.":
        'ترويسات العزل لخادم التطوير، وأمام الوسيط الخاص بك، الوسيط الذي يربط `/crossbind.js` و `/crossbind.wasm` و `/crossbind.data.txt` ويقدّمها، ويعيد تحميل الصفحة بعد أي تغيير تحت `nativeDir`.',
    "The runtime loads from `output.publicPath` as webpack resolves it, `auto` included, so an app served from `/app/` finds it there. A production build writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` beside webpack's output.":
        'يُحمَّل وقت التشغيل من `output.publicPath` كما يحله webpack، بما في ذلك `auto`، لذا يجده التطبيق المقدَّم من `/app/` هناك. ويكتب بناء الإنتاج `crossbind.js` و `crossbind.wasm`، و `crossbind.data.txt` مع [ملفات البيانات](/guide/data-files/)، بجوار ناتج webpack.',
    'Your own devServer': 'إعداد devServer الخاص بك',
    'A `devServer` block of your own stays as it is: crossbind adds its headers to yours, and puts its middleware in front of those your `setupMiddlewares` gives.':
        'تبقى كتلة `devServer` الخاصة بك كما هي: إذ يضيف crossbind ترويساته إلى ترويساتك، ويضع وسيطه أمام الوسطاء التي يقدّمها `setupMiddlewares` الخاص بك.',
    "A header of yours named `Cross-Origin-Opener-Policy` or `Cross-Origin-Embedder-Policy` takes the place of crossbind's, and a multithreaded build needs them to be `same-origin` and `require-corp`. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        'الترويسة الخاصة بك باسم `Cross-Origin-Opener-Policy` أو `Cross-Origin-Embedder-Policy` تحل محل ترويسة crossbind، ويحتاج البناء متعدد سلاسل التنفيذ إلى أن تكون قيمتاهما `same-origin` و `require-corp`. وفي بيئة الإنتاج يرسلها المضيف: [سلاسل التنفيذ والعاملون](/guide/threads/#coop-coep).',
    'Check it': 'التحقق',
    'The dev server starts, and the page loads with no 404 for `/crossbind.js` or `/crossbind.wasm`.':
        'يبدأ خادم التطوير، وتُحمَّل الصفحة دون أي 404 للملف `/crossbind.js` أو `/crossbind.wasm`.',
    'Saving a `.cpp` or `.h` file under `src/native` rebuilds and reloads the page.':
        'يؤدي حفظ ملف `.cpp` أو `.h` تحت `src/native` إلى إعادة البناء وإعادة تحميل الصفحة.',
    'The production build writes `dist/` with `crossbind.js` and `crossbind.wasm`, and `crossbind.data.txt` when data files are preloaded.':
        'يكتب بناء الإنتاج المجلد `dist/` مع `crossbind.js` و `crossbind.wasm`، و `crossbind.data.txt` حين تُحمَّل ملفات البيانات مسبقًا.',
    'A call into the C++ returns after `await initNative()`, and a multithreaded page has `crossOriginIsolated === true`.':
        'يعود استدعاء كود C++\u200e بعد `await initNative()`، وتكون لدى الصفحة متعددة سلاسل التنفيذ القيمة `crossOriginIsolated === true`.',
    Pitfalls: 'المزالق',
    '**A rule of your own for headers.** `crossbind()` adds the rule for `.h` files; another would hand them to Babel or SWC, which cannot parse C.':
        '**قاعدة مخصصة لملفات الرأس.** يضيف `crossbind()` القاعدة الخاصة بملفات `.h`؛ وأي قاعدة أخرى ستسلّمها إلى Babel أو SWC، اللذين لا يستطيعان تحليل C.',
    '**Other isolation headers.** Values other than `same-origin` and `require-corp` in `devServer.headers` stop a multithreaded build.':
        '**ترويسات عزل أخرى.** القيم غير `same-origin` و `require-corp` في `devServer.headers` توقف البناء متعدد سلاسل التنفيذ.',
    '**Next.js.** Its config takes `crossbind(nextConfig)` around it, not a plugin: see [Next.js](/guide/nextjs/).':
        '**Next.js.** تأخذ إعداداته `crossbind(nextConfig)` حولها، لا مكوّنًا إضافيًا: والتفاصيل في [Next.js](/guide/nextjs/).',
    'A complete project: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).':
        'مشروع كامل: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).',
};
