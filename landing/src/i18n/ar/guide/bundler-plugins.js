// The guide's "Bundler plugins" page (src/guide/pages/bundler-plugins.js) in Arabic, keyed by its English.
export default {
    'Bundler plugins': 'المكوّنات الإضافية لأدوات التجميع',
    "One plugin for every tool, crossbind(): in the plugin lists of Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild and Bun, around Metro's and Next.js's configs, and how another tool joins.":
        'مكوّن إضافي واحد لكل أداة، هو crossbind()\u200e: في قوائم المكوّنات الإضافية في Vite و Webpack و Rspack و Rsbuild و Rollup و esbuild و Bun، وحول إعدادات Metro و Next.js، وكيف تنضم أداة أخرى.',
    "One plugin serves every tool: `crossbind()`. It turns each header and `.rs` file you import into a JavaScript module. For the web it also compiles the wasm while you develop and emits it with your bundle; in a React Native app, the app's Xcode and Gradle builds compile the native code.":
        'مكوّن إضافي واحد يخدم كل أداة: `crossbind()`. يحوّل كل ملف رأس وكل ملف `.rs` مستورد إلى وحدة JavaScript. وللويب يحوّل أيضًا ملف wasm برمجيًا أثناء التطوير ويُخرجه مع حزمتك المجمّعة؛ وفي تطبيق React Native، تحوّل عمليات البناء في Xcode و Gradle الكود الأصلي برمجيًا.',
    'What each tool takes': 'ما تأخذه كل أداة',
    Tool: 'الأداة',
    'Where `crossbind()` goes': 'مكان `crossbind()`',
    'Builds for': 'البناء من أجل',
    '[Vite](#vite)': '[Vite](#vite)',
    '[Browser](/guide/browser/) and [Apps](/guide/apps/)': '[المتصفح](/guide/browser/) و[التطبيقات](/guide/apps/)',
    '[Webpack](#webpack)': '[Webpack](#webpack)',
    Browser: 'المتصفح',
    '[Rspack](#rspack)': '[Rspack](#rspack)',
    '[Rsbuild](#rsbuild)': '[Rsbuild](#rsbuild)',
    '[Rollup](#rollup) and Rolldown': '[Rollup](#rollup) و Rolldown',
    '[esbuild](#esbuild) and Bun': '[esbuild](#esbuild) و Bun',
    '[Metro](#metro)': '[Metro](#metro)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'حول الإعدادات: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/)، وبناء الويب في Expo',
    '[Next.js](#nextjs)': '[Next.js](#nextjs)',
    'around the config: `crossbind(nextConfig)`': 'حول الإعدادات: `crossbind(nextConfig)`',
    'Browser, under Turbopack or webpack': 'المتصفح، مع Turbopack أو webpack',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in. A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'أول استخدام تجريه الأداة للدالة `crossbind()` يحدد التكامل الذي يجيب عنه: يجلب crossbind تكاملات Vite و Rollup و Webpack و Rsbuild و esbuild و Metro و Next.js، وتنضم [أداة أخرى](#own-plugin) عبر ملحق. ويقرأ كل منها `crossbind.config.js` الخاص بالمشروع، أو `crossbind.config.mjs`، من المجلد الذي تعمل فيه الأداة. أما الصفحة دون أداة تجميع فتُبنى باستخدام CLI بدلًا من ذلك: والتفاصيل في [دون أداة تجميع](/guide/browser/#no-bundler).',
    Vite: 'Vite',
    "It sits next to your framework's plugin; React, Vue and Svelte need nothing more.":
        'يوضع بجوار المكوّن الإضافي لإطار العمل لديك؛ ولا تحتاج React و Vue و Svelte إلى أكثر من ذلك.',
    Webpack: 'Webpack',
    "As the compiler applies it, `crossbind()` adds the rule that makes headers and `.rs` files modules, and the dev server's COOP/COEP headers and the middleware that serves the compiled module. A `devServer` block of your own stays as it is: crossbind's headers join its `headers`, and its middleware goes in front of your `setupMiddlewares`.":
        'حين يطبّقه المحوّل البرمجي، يضيف `crossbind()` القاعدة التي تجعل ملفات الرأس وملفات `.rs` وحدات، وترويسات COOP/COEP لخادم التطوير، والبرمجيات الوسيطة التي تخدم الوحدة المحوّلة. ويبقى قسم `devServer` الخاص بك كما هو: تنضم ترويسات crossbind إلى `headers` فيه، وتوضع برمجياته الوسيطة قبل `setupMiddlewares` لديك.',
    Rspack: 'Rspack',
    'Rspack takes the same plugin through its Webpack-compatible API.':
        'يقبل Rspack المكوّن الإضافي نفسه عبر واجهة API المتوافقة مع Webpack.',
    Rsbuild: 'Rsbuild',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`: from there it builds the page on Rsbuild's Rspack, gives the dev and preview servers COOP/COEP, and the dev server the middleware that serves the compiled module.":
        'يوضع في `plugins` الخاص بأداة Rsbuild، لا في `tools.rspack`: ومن هناك يبني الصفحة على Rspack الخاص بأداة Rsbuild، ويعطي خادمي التطوير والمعاينة ترويسات COOP/COEP، ويعطي خادم التطوير البرمجيات الوسيطة التي تخدم الوحدة المحوّلة.',
    Rollup: 'Rollup',
    'For a plain Rollup or Rolldown build. Rollup has no dev server: `rollup -c -w` rebuilds the wasm when a native file changes, and nothing reloads a page.':
        'لبناء Rollup أو Rolldown عادي. ليس لأداة Rollup خادم تطوير: يعيد `rollup -c -w` بناء ملف wasm حين يتغير ملف أصلي، ولا شيء يعيد تحميل الصفحة.',
    'The bundle step writes `crossbind.js` and `crossbind.wasm` into the output directory. Plain Rollup has no base path, so the generated code loads them from the site root.':
        'تكتب خطوة التجميع `crossbind.js` و `crossbind.wasm` في مجلد الناتج. وليس لأداة Rollup العادية مسار أساسي (base path)، لذا يحمّلهما الكود المولَّد من جذر الموقع.',
    'esbuild and Bun': 'esbuild و Bun',
    'Bun, from 1.2.22, takes the same plugin in `Bun.build`:':
        'يقبل Bun، بدءًا من 1.2.22، المكوّن الإضافي نفسه في `Bun.build`:',
    "Each build writes `crossbind.js` and `crossbind.wasm` beside its output, and the page loads them from `publicPath`, or from the site root. esbuild's own server sends no headers, so a multithreaded page needs a server that does.":
        'يكتب كل بناء `crossbind.js` و `crossbind.wasm` بجوار ناتجه، وتحمّلهما الصفحة من `publicPath`، أو من جذر الموقع. ولا يرسل خادم esbuild نفسه أي ترويسات، لذا تحتاج الصفحة متعددة سلاسل التنفيذ إلى خادم يرسلها.',
    Metro: 'Metro',
    'Metro has no plugin list, so `crossbind()` wraps its config, as the outermost wrapper. It is set up with the rest of a React Native app: see [React Native](/guide/react-native/#metro), and [Expo](/guide/react-native/#expo) for the web build it makes as well.':
        'ليس لأداة Metro قائمة مكوّنات إضافية، لذا يغلّف `crossbind()` إعداداتها، كالغلاف الخارجي. ويُعدّ مع بقية تطبيق React Native: والتفاصيل في [React Native](/guide/react-native/#metro)، وفي [Expo](/guide/react-native/#expo) لبناء الويب الذي ينتجه أيضًا.',
    'Next.js': 'Next.js',
    'Next.js has no plugin list either, so `crossbind()` wraps its config, from Next 16, under Turbopack or webpack.':
        'وليس لإطار Next.js قائمة مكوّنات إضافية أيضًا، لذا يغلّف `crossbind()` إعداداته، بدءًا من Next 16، مع Turbopack أو webpack.',
    'The C++ runs in the browser, so call it from a client component, `initNative()` in an effect. `next build` puts the compiled module under `/_next/static/crossbind/`, `next dev` serves it as the page asks, and a multithreaded page gets COOP/COEP on every route. Under Turbopack, `next dev` finds a new `cargo:` import or package header after a restart.':
        'يعمل كود C++\u200e في المتصفح، لذا يُستدعى من مكوّن عميل (client component)، مع `initNative()` داخل تأثير (effect). ويضع `next build` الوحدة المحوّلة في `/_next/static/crossbind/`، ويخدمها `next dev` كلما طلبتها الصفحة، وتحصل الصفحة متعددة سلاسل التنفيذ على COOP/COEP في كل مسار. ومع Turbopack، لا يجد `next dev` أي استيراد `cargo:` جديد أو ملف رأس جديد لحزمة إلا بعد إعادة التشغيل.',
    'Another bundler': 'أداة تجميع أخرى',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'الأداة التي لا يعرفها crossbind تنضم عبر ملحق يقدّم `integration`: يحدد `claims` فيه أي أول استخدام للدالة `crossbind()` يخص أداته، ويصنع `plugin(api)` فيه المكوّن الإضافي للأداة من واجهة api التي يسلّمها crossbind إليه. أما الأداة التي ليس لها قائمة مكوّنات إضافية فتأخذ `crossbind(config)` حول إعداداتها بدلًا من ذلك، عبر `wraps` و `wrap`. ويضم قسم [التكاملات](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) في مرجع الملحقات العقد كاملًا، و `extensions/rollup` في المستودع هو أصغر مثال يُنسخ؛ ويُدرج ملحقك في `extensions` ضمن `crossbind.config.js`.',
};
