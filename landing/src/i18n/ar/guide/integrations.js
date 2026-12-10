// The Integrations page of the guide (src/guide/pages/integrations.js) in Arabic, keyed by its English: its rows and what search reads.
export default {
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'أدوات التجميع وأطر عمل الأجهزة المحمولة وسطح المكتب وبيئات التشغيل وسجلات الحزم التي يعمل معها crossbind، وكل منها يفتح صفحة إعداده.',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        'الأدوات التي يعمل معها crossbind، من أداة التجميع في مشروعك إلى سجل الحزم الذي يأتي منه كودك الأصلي.',
    Bundlers: 'أدوات التجميع',
    '[{name}]({href}): {summary}': '[{name}]({href}): {summary}',
    Vite: 'Vite',
    'Saving a native file rebuilds the wasm and reloads the page': 'حفظ ملف أصلي يعيد بناء ملف wasm ويعيد تحميل الصفحة',
    Webpack: 'Webpack',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        'crossbind()\u200e ضمن مكوّناته الإضافية، فيضيف قاعدة أداة التحميل وترويسات خادم التطوير',
    Rspack: 'Rspack',
    "The same crossbind(), through Rspack's Webpack-compatible API":
        'crossbind()\u200e نفسه، عبر واجهة API في Rspack المتوافقة مع Webpack',
    Rsbuild: 'Rsbuild',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        'crossbind()\u200e ضمن المكوّنات الإضافية في Rsbuild، مع البرمجيات الوسيطة لخادم التطوير وترويساته',
    Rollup: 'Rollup',
    'crossbind() in a plain Rollup or Rolldown build': 'crossbind()\u200e في بناء Rollup أو Rolldown عادي',
    esbuild: 'esbuild',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        'crossbind()\u200e ضمن المكوّنات الإضافية في esbuild، والكود اللاصق (glue code) مكتوب بجوار البناء',
    Bun: 'Bun',
    "The same crossbind() in Bun.build's plugins": 'crossbind()\u200e نفسه ضمن المكوّنات الإضافية في Bun.build',
    'Next.js': 'Next.js',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        'crossbind(nextConfig)\u200e حول إعداداته، مع Turbopack أو webpack',
    Metro: 'Metro',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles':
        'يحوّل عمليات استيراد ملفات الرأس و `.i` و `.rs` إلى وحدات أثناء تجميع Metro',
    'No bundler': 'دون أداة تجميع',
    'The CLI builds a loader and its wasm for a classic script tag':
        'تبني CLI أداة تحميل وملف wasm الخاص بها لوسم script تقليدي',
    'Mobile and desktop': 'الأجهزة المحمولة وسطح المكتب',
    'React Native': 'React Native',
    'Your C++ runs as native code on iOS and Android, called over JSI':
        'يعمل كود C++\u200e لديك ككود أصلي على iOS و Android، ويُستدعى عبر JSI',
    Expo: 'Expo',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        'الحزم نفسها ومكوّن إضافي للإعدادات (config plugin)، في بناء تطويري (development build)، لأن Expo Go لا يستطيع تحميل C++\u200e',
    Electron: 'Electron',
    'The main process loads your C++ as a Node-API addon': 'تحمّل العملية الرئيسية كود C++\u200e لديك كإضافة Node-API',
    Runtimes: 'بيئات التشغيل',
    'Node.js': 'Node.js',
    'WebAssembly, or a Node-API addon for native memory and system access':
        'WebAssembly، أو إضافة Node-API للذاكرة الأصلية والوصول إلى النظام',
    'Cloudflare Workers': 'Cloudflare Workers',
    'The Worker imports the loader and its wasm, and Wrangler bundles both':
        'يستورد Worker أداة التحميل وملف wasm الخاص بها، ويجمّعهما Wrangler',
    wasmtime: 'wasmtime',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        'يشغّل كود C و C++\u200e المبني كأمر WASI، ويخدم مكوّن WASI HTTP',
    Spin: 'Spin',
    'Serves the same WASI HTTP component with `spin up`': 'يخدم مكوّن WASI HTTP نفسه باستخدام `spin up`',
    wasmCloud: 'wasmCloud',
    'Serves the same WASI HTTP component with `wash dev`': 'يخدم مكوّن WASI HTTP نفسه باستخدام `wash dev`',
    'Package registries': 'سجلات الحزم',
    npm: 'npm',
    'Prebuilt libraries: {count} C and C++ libraries, built from pinned upstream sources':
        'المكتبات المبنية مسبقًا: مكتبات C و C++\u200e عددها {count}، مبنية من مصادر المشروع الأصلي بإصدارات مثبَّتة',
    'crates.io': 'crates.io',
    'Crates declared in `cargo({ … })` and imported with `cargo:`':
        'حزم crate معلنة في `cargo({ … })` ومستوردة باستخدام `cargo:`',
    ConanCenter: 'ConanCenter',
    'Packages declared in `conan({ … })`, built from source for each target':
        'حزم معلنة في `conan({ … })`، تُبنى من المصدر لكل هدف',
    'Coding agents': 'وكلاء البرمجة',
    'crossbind skill': 'مهارة crossbind',
    'Teaches a coding agent to check the fit, pick the integration and verify the build':
        'يعلّم وكيل البرمجة التحقق من الملاءمة، واختيار التكامل، والتحقق من البناء',
    'A bundler with no plugin here can still drive the build: [Another bundler](/reference/extension-options/tools/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        'أداة التجميع التي ليس لها مكوّن إضافي هنا تستطيع رغم ذلك تشغيل البناء: تسرد صفحة [أداة تجميع أخرى](/reference/extension-options/tools/#own-plugin) الدوال التي يستدعيها المكوّن الإضافي. ولأي شيء آخر، يمكنك السؤال في [النقاشات](https://github.com/crossbind/crossbind/discussions).',
    Integrations: 'التكاملات',
};
