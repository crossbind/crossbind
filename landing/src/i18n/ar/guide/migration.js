// The guide's "Migrating from cpp.js 1.x" page (src/guide/pages/migration.js) in Arabic, keyed by its English.
export default {
    'Migrating from cpp.js 1.x': 'الانتقال من cpp.js \u200e1.x',
    'What changed between cpp.js 1.0.4 and crossbind 2.0: names, packages, config, CLI and runtime API, with the steps to move a project.':
        'ما تغيّر بين cpp.js 1.0.4 و crossbind 2.0: الأسماء، والحزم، والإعدادات، و CLI، وواجهة API لوقت التشغيل، مع خطوات نقل المشروع.',
    'crossbind is cpp.js under a new name, with the same header-import model. Work through the steps in order; most projects need the first five. The [cpp.js 1.x documentation](https://v1.crossbind.dev) stays online.':
        'crossbind هو cpp.js باسم جديد، بنموذج استيراد ملفات الرأس نفسه. تُتبع الخطوات بالترتيب؛ ولا تحتاج معظم المشروعات إلا إلى الخمس الأولى. وتبقى [توثيق cpp.js 1.x](https://v1.crossbind.dev) متاحة على الإنترنت.',
    'What was renamed': 'ما أُعيدت تسميته',
    'cpp.js 1.x': 'cpp.js \u200e1.x',
    'crossbind 2.x': 'crossbind \u200e2.x',
    '`cpp.js`, the CLI and core': '`cpp.js`، أي CLI والنواة',
    '`@cpp.js/plugin-*`, the seven plugins': '`@cpp.js/plugin-*`، أي المكوّنات الإضافية السبعة',
    '`crossbind()` from `crossbind`, one plugin for every bundler ([step 4](#bundler))':
        '`crossbind()` من `crossbind`، مكوّن إضافي واحد لكل أداة تجميع ([الخطوة 4](#bundler))',
    '`@cpp.js/package-<name>`, every platform in one package': '`@cpp.js/package-<name>`، كل المنصات في حزمة واحدة',
    '`@crossbind/extension-<name>`, split per platform: `-wasm`, `-android`, `-ios`, `-wasi`':
        '`@crossbind/extension-<name>`، مقسّمة حسب المنصة: `-wasm` و `-android` و `-ios` و `-wasi`',
    '`cppjs.build.js`, package authors only': '`cppjs.build.js`، لمؤلفي الحزم فقط',
    '`.cppjs/` cache directory': 'مجلد ذاكرة التخزين المؤقت `.cppjs/`',
    '`~/.cppjs.json` system config': 'إعدادات النظام `~/.cppjs.json`',
    '`_CPPJS_DATA_PATH_` placeholder in `env`': 'العنصر النائب `_CPPJS_DATA_PATH_` في `env`',
    '`org.js.cpp.<name>` iOS bundle and framework identifiers':
        'معرّفات الحزم (bundle) والأطر في iOS بصيغة `org.js.cpp.<name>`',
    '`bugra9/cpp.js` Docker image': 'صورة Docker المسماة `bugra9/cpp.js`',
    '`ghcr.io/crossbind/web` and `ghcr.io/crossbind/android`, pinned by digest inside the CLI':
        '`ghcr.io/crossbind/web` و `ghcr.io/crossbind/android`، مثبَّتتان بقيمة التجزئة (digest) داخل CLI',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current, on the npm `{tag}` tag; the [changelog](/changelog/) covers both lines.':
        'كان cpp.js 1.0.4، الصادر في يناير 2025، آخر إصدار من السلسلة \u200e1.x. والإصدار الحالي هو crossbind {release}، على الوسم `{tag}` في npm؛ ويغطي [سجل التغييرات](/changelog/) السلسلتين.',
    'Coming from a cpp.js 2.0 beta?': 'الانتقال من إصدار بيتا من cpp.js 2.0',
    'The 2.0 betas published as cpp.js already had the config, CLI and runtime API described here; only the renames in the table apply to you: package names, the config file name, the CLI name and the native identifiers. The last cpp.js documentation stays online at [cpp.js.org](https://cpp.js.org/).':
        'كانت إصدارات بيتا من 2.0 المنشورة باسم cpp.js تتضمن بالفعل الإعدادات و CLI وواجهة API لوقت التشغيل الموصوفة هنا؛ لذا لا ينطبق إلا ما في الجدول من إعادة تسمية: أسماء الحزم، واسم ملف الإعدادات، واسم CLI، والمعرّفات الأصلية. وتبقى آخر وثائق cpp.js متاحة على [cpp.js.org](https://cpp.js.org/).',
    '1. Requirements': '1. المتطلبات',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged. Until the first stable release, crossbind packages are on the npm `{tag}` tag, so install commands carry `{suffix}`.':
        'يحتاج crossbind إلى **Node.js 24.20 أو أحدث**؛ وكان cpp.js يحتاج إلى 18. ولم يتغير Docker، ولا CMake \u200e3.28+\u200e للأجهزة المحمولة، ولا Xcode مع CocoaPods لنظام iOS. وحتى أول إصدار مستقر، تكون حزم crossbind على الوسم `{tag}` في npm، لذا تحمل أوامر التثبيت `{suffix}`.',
    '2. Replace the packages': '2. استبدال الحزم',
    'A 1.x package carried the Web, Android and iOS binaries together. A 2.x library is split per platform: `-wasm` for the browser, Node.js and edge, `-android` and `-ios` for apps and React Native, `-wasi` for WASI. `crossbind add` installs the meta package, `@crossbind/extension-gdal`, with the variant of each platform you build.':
        'كانت حزمة 1.x تحمل الملفات الثنائية للويب و Android و iOS معًا. أما مكتبة 2.x فمقسّمة حسب المنصة: `-wasm` للمتصفح و Node.js و edge، و `-android` و `-ios` للتطبيقات وتطبيقات React Native، و `-wasi` لنظام WASI. ويثبّت `crossbind add` الحزمة الوصفية، `@crossbind/extension-gdal`، مع متغيّر كل منصة تبنيها.',
    'All eleven 1.x libraries (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP and zlib) are published, with new ones beside them; [Libraries](/extensions/#libraries) lists them.':
        'نُشرت مكتبات \u200e1.x الإحدى عشرة كلها (expat و GDAL و GEOS و GeoTIFF و iconv و PROJ و SpatiaLite و SQLite3 و libTIFF و WebP و zlib)، ومعها مكتبات جديدة؛ وتسردها صفحة [المكتبات](/extensions/#libraries).',
    '3. Rename and update the config': '3. إعادة تسمية الإعدادات وتحديثها',
    'Rename `cppjs.config.js` to `crossbind.config.js`. Move project settings to the top level and list the extensions the project uses.':
        'تُعاد تسمية `cppjs.config.js` إلى `crossbind.config.js`. وتُنقل إعدادات المشروع إلى المستوى الأعلى، وتُدرج الملحقات التي يستخدمها المشروع.',
    '**Libraries become extensions.** `dependencies: [proj]` becomes `extensions: [proj()]`, imported from `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` installs it with its packages for the platforms you build.':
        '**تصبح المكتبات ملحقات.** يصبح `dependencies: [proj]` هو `extensions: [proj()]`، مستوردًا من `@crossbind/extension-proj`؛ ويثبّته `crossbind add @crossbind/extension-proj` مع حزمه للمنصات التي تبنيها.',
    '**Per-platform settings move.** Select platforms and outputs in the project. Write data, environment and flags as functions when they vary by target.':
        '**تنتقل الإعدادات الخاصة بكل منصة.** تُختار المنصات والنواتج في المشروع. وتُكتب البيانات والبيئة والعلامات كدوال حين تختلف باختلاف الهدف.',
    'For the settings available in the new format, see [Configuration](/reference/config/crossbind-config/).':
        'وتسرد صفحة [الإعدادات](/reference/config/crossbind-config/) الإعدادات المتاحة في الصيغة الجديدة.',
    '4. Swap the bundler plugin': '4. تبديل المكوّن الإضافي لأداة التجميع',
    "Rollup, Webpack and Rspack take the same `crossbind()` where the cpp.js plugin was; Webpack and Rspack also drop the plugin's `getRule()` and `getDevServerConfig()` lines, as `crossbind()` adds both. Metro's config goes inside `crossbind(...)`, and a React Native app installs `@crossbind/extension-react-native` and `@crossbind/extension-react-native-ios` in place of `@cpp.js/plugin-react-native`. See [Bundler plugins](/reference/extension-options/tools/) and [React Native](/guide/react-native/#metro).":
        'تأخذ Rollup و Webpack و Rspack الدالة `crossbind()` نفسها مكان المكوّن الإضافي من cpp.js؛ وتحذف Webpack و Rspack أيضًا سطري `getRule()` و `getDevServerConfig()` الخاصين بالمكوّن الإضافي، لأن `crossbind()` يضيف الاثنين. وتوضع إعدادات Metro داخل `crossbind(...)`، ويثبّت تطبيق React Native الحزمتين `@crossbind/extension-react-native` و `@crossbind/extension-react-native-ios` بدلًا من `@cpp.js/plugin-react-native`. والتفاصيل في [المكوّنات الإضافية لأدوات التجميع](/reference/extension-options/tools/) و [React Native](/guide/react-native/#metro).',
    '5. Update the JavaScript': '5. تحديث كود JavaScript',
    'Header imports keep their paths, with the new package names for libraries, such as `@crossbind/extension-gdal/gdal.h`. `initNative()` takes options, which `initCppJs()` did not: worker mode, persistent storage, environment variables ([Runtime API](/reference/js/init-native/#options)).':
        'تحتفظ عمليات استيراد ملفات الرأس بمساراتها، مع أسماء الحزم الجديدة للمكتبات، مثل `@crossbind/extension-gdal/gdal.h`. ويقبل `initNative()` خيارات لم يكن يقبلها `initCppJs()`: وضع العامل، والتخزين الدائم، ومتغيرات البيئة ([Runtime API](/reference/js/init-native/#options)).',
    'The helpers on the returned module keep their names: `toArray`, `toVector`, `getFileBytes`, `getFileList` and `autoMountFiles`. Two things moved:':
        'تحتفظ الدوال المساعدة في الوحدة المُعادة بأسمائها: `toArray` و `toVector` و `getFileBytes` و `getFileList` و `autoMountFiles`. وتغيّر أمران:',
    '`generateVirtualPath()` is now `getRandomPath()`.': 'أصبح `generateVirtualPath()` الآن `getRandomPath()`.',
    'Browser files no longer live under `/virtual/`. They mount under `/memfs/<app>/`, or `/opfs/<app>/` with persistent storage ([Files](/guide/files/)). `autoMountFiles` returns the new paths, so code that only uses what it returns keeps working; hard-coded `/virtual/...` paths do not.':
        'لم تعد ملفات المتصفح موجودة تحت `/virtual/`. بل تُركَّب تحت `/memfs/<app>/`، أو `/opfs/<app>/` مع التخزين الدائم ([الملفات](/guide/files/)). ويعيد `autoMountFiles` المسارات الجديدة، لذا يستمر الكود الذي لا يستخدم إلا ما يعيده في العمل؛ أما مسارات `/virtual/...` المكتوبة صراحةً في الكود فلا.',
    '`process.env.CROSSBIND_APP_PLATFORM`, from earlier 2.0 betas, is now `process.env.CROSSBIND_PLATFORM` ([Page and device](/reference/app/page/#the-device)): the build replaces only the new name.':
        'أصبح `process.env.CROSSBIND_APP_PLATFORM`، من إصدارات بيتا السابقة من 2.0، الآن `process.env.CROSSBIND_PLATFORM` ([الصفحة والجهاز](/reference/app/page/#the-device)): إذ لا يستبدل البناء إلا الاسم الجديد.',
    '6. CLI and output names': '6. CLI وأسماء الناتج',
    'Run `crossbind build`. Use `-p` for platforms, `-a` for architectures, `-t` for threading (`st` or `mt`), `-o` for outputs and `-b` for the build type. For example, `crossbind build -p wasm -o node -t st` builds the single-threaded Node module.':
        'يُشغَّل `crossbind build`. ويُستخدم `-p` للمنصات، و `-a` للمعماريات، و `-t` لسلاسل التنفيذ (`st` أو `mt`)، و `-o` للنواتج، و `-b` لنوع البناء. فمثلًا، يبني `crossbind build -p wasm -o node -t st` وحدة Node أحادية سلسلة التنفيذ.',
    'Run `crossbind config` to inspect the settings, `crossbind config set NAME value` to change one or `crossbind config delete NAME` to remove it.':
        'يُشغَّل `crossbind config` لعرض الإعدادات، أو `crossbind config set NAME value` لتغيير أحدها، أو `crossbind config delete NAME` لحذفه.',
    'With `CROSSBIND_RUNNER=docker-exec crossbind build` the container starts automatically. `crossbind docker-exec delete` removes the containers for the workspace and interrupts any builds still using them.':
        'مع `CROSSBIND_RUNNER=docker-exec crossbind build` تبدأ الحاوية تلقائيًا. ويحذف `crossbind docker-exec delete` حاويات مساحة العمل ويقطع أي عمليات بناء لا تزال تستخدمها.',
    'Earlier versions could save a default runner when you changed another setting. Crossbind reads `DOCKER_RUN`, `DOCKER_EXEC` and `LOCAL` in `~/.crossbind/config.json` as `docker`, `docker-exec` and `local` without rewriting the file. To save the new name, run `crossbind config set RUNNER docker`, for example. For `REMOTE`, choose `remote` for your own server or `cloud` for crossbind cloud. `CROSSBIND_RUNNER` takes precedence over the file and requires the new names.':
        'كان بإمكان الإصدارات السابقة حفظ مشغّل افتراضي عند تغيير إعداد آخر. ويقرأ crossbind القيم `DOCKER_RUN` و `DOCKER_EXEC` و `LOCAL` في `~/.crossbind/config.json` على أنها `docker` و `docker-exec` و `local` دون إعادة كتابة الملف. ولحفظ الاسم الجديد، يُشغَّل مثلًا `crossbind config set RUNNER docker`. أما `REMOTE`، فيُختار `remote` للخادم الخاص أو `cloud` لخدمة crossbind cloud. ويتقدم `CROSSBIND_RUNNER` على الملف ويتطلب الأسماء الجديدة.',
    'New in 2.x.': 'جديد في \u200e2.x.',
    '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: the target is part of the file name.':
        '`dist/<name>-wasm-wasm32-st-release.browser.js` و `.node.js` و `.edge.js`: فالهدف جزء من اسم الملف.',
    '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, for example `wasm-wasm32-mt-release` or `android-arm64-v8a-mt-release`. Only a library writes it: an app keeps its own archive in `.crossbind/prebuilt/`, and a `dist/prebuilt/` an earlier version left in an app is no longer used, so delete it.':
        '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`، مثل `wasm-wasm32-mt-release` أو `android-arm64-v8a-mt-release`. ولا يكتب هذا المجلد إلا المكتبة: إذ يحتفظ التطبيق بأرشيفه الخاص في `.crossbind/prebuilt/`، ولم يعد `dist/prebuilt/` الذي تركه إصدار سابق في تطبيق مستخدمًا، لذا يُحذف.',
    'A script or a Cloudflare Worker that imports the built module by file name needs the new path; [Node.js](/guide/node/) and [Edge](/guide/edge/) show the current names.':
        'يحتاج النص البرمجي أو Cloudflare Worker الذي يستورد الوحدة المبنية باسم الملف إلى المسار الجديد؛ وتعرض صفحتا [Node.js](/guide/node/) و [الحافة](/guide/edge/) الأسماء الحالية.',
    '7. Rebuild native apps': '7. إعادة بناء التطبيقات الأصلية',
    'iOS frameworks are identified as `dev.crossbind.<name>` instead of `org.js.cpp.<name>`. In a React Native project run `pod install` again and rebuild both platforms; the JavaScript side needs nothing beyond step 5.':
        'تُعرَّف أطر iOS الآن بالمعرّف `dev.crossbind.<name>` بدلًا من `org.js.cpp.<name>`. وفي مشروع React Native، يُعاد تشغيل `pod install` ويُعاد بناء المنصتين؛ ولا يحتاج جانب JavaScript إلى شيء بعد الخطوة 5.',
    'What you gain, optional': 'المكاسب الاختيارية',
    '[Rust](/guide/rust/): `.rs` imports, `cargo({ … })` and `rust({ crate })` packages.':
        '[Rust](/guide/rust/): استيرادات `.rs`، و `cargo({ … })`، وحزم `rust({ crate })`.',
    "[Executables](/guide/executables/): `platform: 'wasi'` builds and the `-standalone-wasi` command tools.":
        "[الملفات التنفيذية](/guide/executables/): عمليات بناء `platform: 'wasi'` وأدوات الأوامر في `-standalone-wasi`.",
    "[Threads and workers](/guide/threads/): `threading: 'mt'` and worker mode.":
        "[سلاسل التنفيذ والعاملون](/guide/threads/): `threading: 'mt'` ووضع العامل.",
    '[Files](/guide/files/): persistent OPFS storage in the browser.':
        '[الملفات](/guide/files/): تخزين OPFS الدائم في المتصفح.',
    'Generated TypeScript types through `dts`, see [Configuration](/reference/config/crossbind-config/).':
        'أنواع TypeScript مولَّدة عبر `dts`؛ والتفاصيل في [الإعدادات](/reference/config/crossbind-config/).',
    Checklist: 'قائمة التحقق',
    'Node.js 24.20 or newer.': 'Node.js 24.20 أو أحدث.',
    'Packages swapped; one library variant per platform.': 'استُبدلت الحزم؛ متغيّر واحد من المكتبة لكل منصة.',
    '`crossbind.config.js` renamed, dependency imports and target settings updated.':
        'أُعيدت تسمية `crossbind.config.js`، وحُدّثت عمليات استيراد التبعيات وإعدادات الأهداف.',
    'Bundler plugin import renamed.': 'أُعيدت تسمية استيراد المكوّن الإضافي لأداة التجميع.',
    '`initCppJs` is `initNative`; no hard-coded `/virtual/` paths.':
        'أصبح `initCppJs` الآن `initNative`؛ ولا مسارات `/virtual/` مكتوبة صراحةً.',
    'Build scripts use the new CLI flags and output names.':
        'تستخدم نصوص البناء البرمجية علامات CLI وأسماء الناتج الجديدة.',
    'Mobile: pods reinstalled, both apps rebuilt.': 'الأجهزة المحمولة: أُعيد تثبيت حزم pods، وأُعيد بناء التطبيقين.',
    Versions: 'الإصدارات',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current; the [changelog](/changelog/) covers both lines.':
        'كان cpp.js 1.0.4، الصادر في يناير 2025، آخر إصدار من السلسلة \u200e1.x. والإصدار الحالي هو crossbind {release}؛ ويغطي [سجل التغييرات](/changelog/) السلسلتين.',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged.':
        'يحتاج crossbind إلى **Node.js 24.20 أو أحدث**؛ وكان cpp.js يحتاج إلى 18. ولم يتغير Docker، ولا CMake \u200e3.28+\u200e للأجهزة المحمولة، ولا Xcode مع CocoaPods لنظام iOS.',
};
