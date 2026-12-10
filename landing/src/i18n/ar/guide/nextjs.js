// The guide's "Next.js" page (src/guide/pages/nextjs.js) in Arabic, keyed by its English.
export default {
    'Next.js': 'Next.js',
    'Add crossbind to a Next.js app: crossbind(nextConfig) around its config, under Turbopack or webpack, with the C++ called from a client component.':
        'إضافة crossbind إلى تطبيق Next.js: crossbind(nextConfig)\u200e حول إعداداته، مع Turbopack أو webpack، مع استدعاء كود C++\u200e من مكوّن عميل.',
    'Next.js has no plugin list, so `crossbind()` wraps its config, from Next 16, under Turbopack, its default, or webpack (`--webpack`). The C++ runs in the browser, so a client component calls it.':
        'ليس لإطار Next.js قائمة مكوّنات إضافية، لذا يغلّف `crossbind()` إعداداته، بدءًا من Next 16، مع Turbopack، وهو الافتراضي فيه، أو webpack (`--webpack`)\u200e. ويعمل كود C++\u200e في المتصفح، لذا يستدعيه مكوّن عميل (client component).',
    'Set up': 'الإعداد',
    'A CommonJS config takes it the same way, `module.exports = crossbind(nextConfig)`, and a config that is a function stays one: `crossbind((phase) => ({ ... }))`. The App Router and the Pages Router take it alike.':
        'وتأخذه إعدادات CommonJS بالطريقة نفسها، `module.exports = crossbind(nextConfig)`، والإعدادات التي هي دالة تبقى دالة: `crossbind((phase) => ({ ... }))`. ويأخذه App Router و Pages Router على حد سواء.',
    'Call the C++ from a client component, `initNative()` in an effect:':
        'يُستدعى كود C++\u200e من مكوّن عميل، مع استدعاء `initNative()` داخل تأثير (effect):',
    'What the wrapper adds': 'ما يضيفه الغلاف',
    '`next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, which `next start` serves.':
        'يضع `next build` الملفين `crossbind.js` و `crossbind.wasm` تحت `/_next/static/crossbind/`، الذي يقدّمه `next start`.',
    '`next dev` serves the debug glue under `/_crossbind/`, linked again after a C++ change as the page asks for it: reload the page.':
        'يقدّم `next dev` الكود اللاصق لبناء التصحيح تحت `/_crossbind/`، ويُعاد ربطه بعد تغيير في كود C++\u200e حين تطلبه الصفحة: يُرجى إعادة تحميل الصفحة.',
    "A multithreaded page, with `target.runtime: 'mt'`, gets the isolation headers on every route, from `next dev` and `next start`. A static export (`output: 'export'`) has no server, so its host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        "تحصل الصفحة متعددة سلاسل التنفيذ، مع `target.runtime: 'mt'`، على ترويسات العزل في كل مسار، من `next dev` و `next start`. أما التصدير الثابت (`output: 'export'`) فلا خادم له، لذا يرسلها مضيفه: [سلاسل التنفيذ والعاملون](/guide/threads/#coop-coep).",
    "Beside your own keys, the wrapper adds Turbopack's `rules` and `resolveAlias`, the `webpack` hook, under `next dev` a `rewrites` entry for `/_crossbind/:file`, the isolation `headers` for an `mt` build, and `compiler.runAfterProductionCompile`, which runs after yours.":
        'إلى جانب مفاتيحك الخاصة، يضيف الغلاف المفتاحين `rules` و `resolveAlias` في Turbopack، والخطاف `webpack`، ومع `next dev` إدخالًا في `rewrites` للمسار `/_crossbind/:file`، و `headers` الخاصة بالعزل لبناء `mt`، و `compiler.runAfterProductionCompile`، الذي يعمل بعد الدالة الخاصة بك.',
    'C++ on the server, and apps': 'C++\u200e على الخادم، والتطبيقات',
    "The wrapper builds the browser's wasm. A route handler or a server component that needs C++ on the server uses a Node build: see [Node.js](/guide/node/). `crossbind app build` makes a desktop or mobile app of the site's static export, its C++ running natively in the app: see [Apps](/guide/apps/), and [The tool](/reference/cli/app/#tool) for how it runs Next.":
        'يبني الغلاف ملف wasm للمتصفح. أما معالج المسار (route handler) أو مكوّن الخادم الذي يحتاج إلى C++\u200e على الخادم فيستخدم بناء Node: والتفاصيل في [Node.js](/guide/node/). ويصنع `crossbind app build` تطبيق سطح مكتب أو تطبيق جوال من التصدير الثابت للموقع، مع تشغيل كود C++\u200e الخاص به تشغيلًا أصليًا في التطبيق: والتفاصيل في [التطبيقات](/guide/apps/)، وفي [الأداة](/reference/cli/app/#tool) عن كيفية تشغيله لإطار Next.',
    'Check it': 'التحقق',
    '`npx next dev`: the C++ call returns, and the glue answers 200 at `/_crossbind/crossbind.js`.':
        '`npx next dev`: يعود استدعاء C++\u200e، ويُجيب الكود اللاصق بالرمز 200 على `/_crossbind/crossbind.js`.',
    '`npx next build`: `.next/static/crossbind/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx next build`: يضم `.next/static/crossbind/` الملفين `crossbind.js` و `crossbind.wasm`.',
    '`npx next start`: the same page works.': '`npx next start`: تعمل الصفحة نفسها.',
    'Both again with `--webpack`, if the project builds with webpack.':
        'والأمران مجددًا مع `--webpack`، إن كان المشروع يُبنى باستخدام webpack.',
    Pitfalls: 'المزالق',
    '**A server component calling C++.** Call it from a client component, `initNative()` in an effect.':
        '**مكوّن خادم يستدعي C++\u200e.** يُستدعى من مكوّن عميل، مع استدعاء `initNative()` داخل تأثير.',
    "**A new import under Turbopack.** Turbopack takes `cargo:` imports and dependencies' headers as the config loads: after adding one, restart `next dev`.":
        '**استيراد جديد مع Turbopack.** يأخذ Turbopack عمليات استيراد `cargo:` وملفات رأس التبعيات عند تحميل الإعدادات: فبعد إضافة واحد منها، يُعاد تشغيل `next dev`.',
    '**Another host name.** Next refuses its `/_next/*` files to a dev server opened by a host name other than its own, as `127.0.0.1` for one on `localhost`: open the host it prints, or set `allowedDevOrigins`.':
        '**اسم مضيف آخر.** يرفض Next تقديم ملفات `/_next/*` لخادم تطوير فُتح باسم مضيف غير اسمه، مثل `127.0.0.1` لخادم على `localhost`: يُرجى فتح المضيف الذي يطبعه، أو تعيين `allowedDevOrigins`.',
    '**Next 15 or older.** `crossbind(nextConfig)` needs Next 16: its build hook and its dev output folder.':
        '**Next 15 أو أقدم.** يحتاج `crossbind(nextConfig)` إلى Next 16: لخطاف البناء ومجلد ناتج التطوير فيه.',
};
