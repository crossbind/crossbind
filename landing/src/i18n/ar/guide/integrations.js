// The Integrations page of the guide (src/guide/pages/integrations.js) in Arabic, keyed by its English: its rows and what search reads.
export default {
    Integrations: 'التكاملات',
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'أدوات التجميع وأطر عمل الأجهزة المحمولة وسطح المكتب وبيئات التشغيل وسجلات الحزم التي يعمل معها crossbind، وكل منها يفتح صفحة إعداده.',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        'الأدوات التي يعمل معها crossbind، من أداة التجميع في مشروعك إلى سجل الحزم الذي يأتي منه كودك الأصلي.',
    Bundlers: 'أدوات التجميع',
    'Saving a native file rebuilds the wasm and reloads the page': 'حفظ ملف أصلي يعيد بناء ملف wasm ويعيد تحميل الصفحة',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        'crossbind()\u200e ضمن مكوّناته الإضافية، فيضيف قاعدة أداة التحميل وترويسات خادم التطوير',
    "The same crossbind(), through Rspack's Webpack-compatible API":
        'crossbind()\u200e نفسه، عبر واجهة API في Rspack المتوافقة مع Webpack',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        'crossbind()\u200e ضمن المكوّنات الإضافية في Rsbuild، مع البرمجيات الوسيطة لخادم التطوير وترويساته',
    'crossbind() in a plain Rollup or Rolldown build': 'crossbind()\u200e في بناء Rollup أو Rolldown عادي',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        'crossbind()\u200e ضمن المكوّنات الإضافية في esbuild، والكود اللاصق (glue code) مكتوب بجوار البناء',
    "The same crossbind() in Bun.build's plugins": 'crossbind()\u200e نفسه ضمن المكوّنات الإضافية في Bun.build',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        'crossbind(nextConfig)\u200e حول إعداداته، مع Turbopack أو webpack',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles':
        'يحوّل عمليات استيراد ملفات الرأس و `.i` و `.rs` إلى وحدات أثناء تجميع Metro',
    'The CLI builds a loader and its wasm for a classic script tag':
        'تبني CLI أداة تحميل وملف wasm الخاص بها لوسم script تقليدي',
    'Mobile and desktop': 'الأجهزة المحمولة وسطح المكتب',
    'Your C++ runs as native code on iOS and Android, called over JSI':
        'يعمل كود C++\u200e لديك ككود أصلي على iOS و Android، ويُستدعى عبر JSI',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        'الحزم نفسها ومكوّن إضافي للإعدادات (config plugin)، في بناء تطويري (development build)، لأن Expo Go لا يستطيع تحميل C++\u200e',
    'The main process loads your C++ as a Node-API addon': 'تحمّل العملية الرئيسية كود C++\u200e لديك كإضافة Node-API',
    Runtimes: 'بيئات التشغيل',
    'WebAssembly, or a Node-API addon for native memory and system access':
        'WebAssembly، أو إضافة Node-API للذاكرة الأصلية والوصول إلى النظام',
    'The Worker imports the loader and its wasm, and Wrangler bundles both':
        'يستورد Worker أداة التحميل وملف wasm الخاص بها، ويجمّعهما Wrangler',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        'يشغّل كود C و C++\u200e المبني كأمر WASI، ويخدم مكوّن WASI HTTP',
    'Serves the same WASI HTTP component with `spin up`': 'يخدم مكوّن WASI HTTP نفسه باستخدام `spin up`',
    'Serves the same WASI HTTP component with `wash dev`': 'يخدم مكوّن WASI HTTP نفسه باستخدام `wash dev`',
    'Package registries': 'سجلات الحزم',
    'The crossbind ports: {count} C and C++ libraries, prebuilt from pinned upstream sources':
        'مكتبات crossbind المنقولة: مكتبات C و C++\u200e عددها {count}، مبنية مسبقًا من مصادر المشروع الأصلي بإصدارات مثبَّتة',
    'Crates declared in `cargo({ … })` and imported with `cargo:`':
        'حزم crate معلنة في `cargo({ … })` ومستوردة باستخدام `cargo:`',
    'Packages declared in `conan({ … })`, built from source for each target':
        'حزم معلنة في `conan({ … })`، تُبنى من المصدر لكل هدف',
    'Coding agents': 'وكلاء البرمجة',
    'Teaches a coding agent to check the fit, pick the integration and verify the build':
        'يعلّم وكيل البرمجة التحقق من الملاءمة، واختيار التكامل، والتحقق من البناء',
    '[{name}]({href}): {summary}': '[{name}]({href}): {summary}',
    Vite: 'Vite',
    Webpack: 'Webpack',
    Rspack: 'Rspack',
    Rsbuild: 'Rsbuild',
    Rollup: 'Rollup',
    esbuild: 'esbuild',
    Bun: 'Bun',
    'Next.js': 'Next.js',
    Metro: 'Metro',
    'No bundler': 'دون أداة تجميع',
    'React Native': 'React Native',
    Expo: 'Expo',
    Electron: 'Electron',
    'Node.js': 'Node.js',
    'Cloudflare Workers': 'Cloudflare Workers',
    wasmtime: 'wasmtime',
    Spin: 'Spin',
    wasmCloud: 'wasmCloud',
    npm: 'npm',
    'crates.io': 'crates.io',
    ConanCenter: 'ConanCenter',
    'crossbind skill': 'مهارة crossbind',
    'A bundler with no plugin here can still drive the build: [Another bundler](/guide/bundler-plugins/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        'أداة التجميع التي ليس لها مكوّن إضافي هنا تستطيع رغم ذلك تشغيل البناء: تسرد صفحة [أداة تجميع أخرى](/guide/bundler-plugins/#own-plugin) الدوال التي يستدعيها المكوّن الإضافي. ولأي شيء آخر، يمكنك السؤال في [Discussions](https://github.com/crossbind/crossbind/discussions).',
};
