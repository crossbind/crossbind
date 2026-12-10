// The guide's "Rsbuild" page (src/guide/pages/rsbuild.js) in Arabic, keyed by its English.
export default {
    Rsbuild: 'Rsbuild',
    "Add crossbind to an Rsbuild project: crossbind() in Rsbuild's plugins, built on its Rspack, with the dev and preview servers' headers.":
        'إضافة crossbind إلى مشروع Rsbuild: crossbind()\u200e ضمن المكوّنات الإضافية في Rsbuild، مبنيًا على Rspack الخاص به، مع ترويسات خادمي التطوير والمعاينة.',
    "`crossbind()` in Rsbuild's plugins builds the page on Rsbuild's Rspack, in each web environment, and gives Rsbuild's dev and preview servers what the page needs. It takes Rsbuild 2, with any of its framework plugins.":
        'يبني `crossbind()` ضمن المكوّنات الإضافية في Rsbuild الصفحةَ على Rspack الخاص بأداة Rsbuild، في كل بيئة ويب، ويعطي خادمي التطوير والمعاينة في Rsbuild ما تحتاجه الصفحة. ويعمل مع Rsbuild 2، مع أي من المكوّنات الإضافية لأطر العمل فيه.',
    'Set up': 'الإعداد',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`. Rspack without Rsbuild takes it as Webpack does: see [Webpack and Rspack](/guide/webpack-rspack/). The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'ويوضع في `plugins` الخاص بأداة Rsbuild نفسها، لا في `tools.rspack`. أما Rspack دون Rsbuild فيأخذه كما يفعل Webpack: والتفاصيل في [Webpack و Rspack](/guide/webpack-rspack/). وبقية المشروع واحدة لكل أدوات التجميع: [المتصفح](/guide/browser/#setup).',
    'What crossbind() adds': 'ما يضيفه crossbind()\u200e',
    'Header and `.rs` imports become modules in every web environment.':
        'تصبح عمليات استيراد ملفات الرأس وملفات `.rs` وحدات في كل بيئة ويب.',
    '`rsbuild build` puts `crossbind.js` and `crossbind.wasm` beside the build.':
        'يضع `rsbuild build` الملفين `crossbind.js` و `crossbind.wasm` بجوار ناتج البناء.',
    '`rsbuild dev` serves the glue, links it again and reloads the page after a C++ change, and sends the isolation headers; `rsbuild preview` sends them too. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).':
        'يقدّم `rsbuild dev` الكود اللاصق، ويعيد ربطه ويعيد تحميل الصفحة بعد تغيير في كود C++\u200e، ويرسل ترويسات العزل؛ ويرسلها `rsbuild preview` أيضًا. وفي بيئة الإنتاج يرسلها المضيف: [سلاسل التنفيذ والعاملون](/guide/threads/#coop-coep).',
    'Check it': 'التحقق',
    "`npx rsbuild dev`: the page's C++ call returns, with no 404 for `/crossbind.js` or `/crossbind.wasm`.":
        '`npx rsbuild dev`: يعود استدعاء C++\u200e في الصفحة، دون أي 404 للملف `/crossbind.js` أو `/crossbind.wasm`.',
    '`npx rsbuild build`: `dist/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx rsbuild build`: يضم `dist/` الملفين `crossbind.js` و `crossbind.wasm`.',
    '`npx rsbuild preview`: the same page works from the build.':
        '`npx rsbuild preview`: تعمل الصفحة نفسها من ناتج البناء.',
    Pitfalls: 'المزالق',
    "**The plugin among Rspack's tools.** In `tools.rspack.plugins` it builds, as Webpack's integration, but Rsbuild's servers get neither the glue's middleware nor the headers: put it in `plugins`.":
        '**المكوّن الإضافي ضمن أدوات Rspack.** في `tools.rspack.plugins` يبني كما يفعل تكامل Webpack، لكن خادمي Rsbuild لا يحصلان على وسيط الكود اللاصق ولا على الترويسات: يُرجى وضعه في `plugins`.',
    '**A server environment.** crossbind adds its part to web environments only: the C++ runs in the browser.':
        '**بيئة خادم.** لا يضيف crossbind دوره إلا إلى بيئات الويب: فكود C++\u200e يعمل في المتصفح.',
};
