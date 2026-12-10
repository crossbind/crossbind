// The reference's "Bundler plugins" page (src/reference/pages/extension-options/tools.js) in Arabic, keyed by its English.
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
    '[Vite](/guide/vite/)': '[Vite](/guide/vite/)',
    'Browser, apps': 'المتصفح، والتطبيقات',
    '[Webpack](/guide/webpack-rspack/)': '[Webpack](/guide/webpack-rspack/)',
    '[Rspack](/guide/webpack-rspack/)': '[Rspack](/guide/webpack-rspack/)',
    '[Rsbuild](/guide/rsbuild/)': '[Rsbuild](/guide/rsbuild/)',
    '[Rollup and Rolldown](/guide/rollup/)': '[Rollup و Rolldown](/guide/rollup/)',
    '[esbuild and Bun](/guide/esbuild-bun/)': '[esbuild و Bun](/guide/esbuild-bun/)',
    'Browser, apps through `app({ build })`': 'المتصفح، والتطبيقات عبر `app({ build })`',
    '[Metro](/guide/metro/)': '[Metro](/guide/metro/)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'حول الإعدادات: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/)، وبناء الويب في Expo',
    '[Next.js](/guide/nextjs/)': '[Next.js](/guide/nextjs/)',
    'around the config: `crossbind(nextConfig)`': 'حول الإعدادات: `crossbind(nextConfig)`',
    'Browser under Turbopack or webpack, apps from its static export':
        'المتصفح مع Turbopack أو webpack، والتطبيقات من تصديره الثابت',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in, and each tool's page in the guide sets it up. A page is built for the [browser](/guide/browser/), and for an [app](/guide/apps/) as `crossbind app` runs the tool ([The tool](/reference/cli/app/#tool)). A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'أول استخدام تجريه الأداة للدالة `crossbind()` يحدد التكامل الذي يجيب عنه: يجلب crossbind تكاملات Vite و Rollup و Webpack و Rsbuild و esbuild و Metro و Next.js، وتنضم [أداة أخرى](#own-plugin) عبر ملحق. ويقرأ كل منها `crossbind.config.js` الخاص بالمشروع، أو `crossbind.config.mjs`، من المجلد الذي تعمل فيه الأداة، وتشرح صفحة كل أداة في الدليل إعداده. وتُبنى الصفحة من أجل [المتصفح](/guide/browser/)، ومن أجل [تطبيق](/guide/apps/) حين يشغّل `crossbind app` الأداة ([الأداة](/reference/cli/app/#tool)). أما الصفحة دون أداة تجميع فتُبنى باستخدام CLI بدلًا من ذلك: والتفاصيل في [دون أداة تجميع](/guide/browser/#no-bundler).',
    'Another bundler': 'أداة تجميع أخرى',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](/reference/extension-api/languages/#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'الأداة التي لا يعرفها crossbind تنضم عبر ملحق يقدّم `integration`: يحدد `claims` فيه أي أول استخدام للدالة `crossbind()` يخص أداته، ويصنع `plugin(api)` فيه المكوّن الإضافي للأداة من واجهة api التي يسلّمها crossbind إليه. أما الأداة التي ليس لها قائمة مكوّنات إضافية فتأخذ `crossbind(config)` حول إعداداتها بدلًا من ذلك، عبر `wraps` و `wrap`. ويضم قسم [التكاملات](/reference/extension-api/languages/#integrations) في مرجع الملحقات العقد، و `extensions/rollup` في المستودع هو أصغر مثال يُنسخ؛ ويُدرج ملحقك في `extensions` ضمن `crossbind.config.js`.',
    Browser: 'المتصفح',
};
