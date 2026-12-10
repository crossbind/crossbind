// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Arabic, keyed by its English.
export default {
    'Customizing a build': 'تخصيص البناء',
    "Change what crossbind builds: a setting per target, a dependency built your way, or a library's own recipe, starting with the least invasive.":
        'تغيير ما يبنيه crossbind: إعداد لكل هدف، أو تبعية تُبنى بطريقتك، أو وصفة المكتبة نفسها، بدءًا بالأقل تدخلًا.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. When one does not fit, change the least you can: a `targetSpecs` entry before a dependency override, and an override before a recipe of your own.':
        'يختار crossbind قيمة افتراضية لكل علامة بناء، ومتغير بيئة، ومسار، وسلسلة أدوات. وحين لا تناسب إحداها، يُغيَّر أقل ما يمكن: إدخال في `targetSpecs` قبل تجاوز (override) تبعية، والتجاوز قبل وصفة خاصة.',
    'Start with the least invasive': 'البدء بالأقل تدخلًا',
    'Each override makes the build differ from the default in a way that is easy to miss: a `crossbind.build.js` hook doing what `targetSpecs[].specs.binary.emccFlags` could do makes the project harder to keep and to reason about. In order of preference:':
        'كل تجاوز يجعل البناء يختلف عن الافتراضي بطريقة يسهل إغفالها: فالخطاف في `crossbind.build.js` الذي يؤدي ما يستطيع `targetSpecs[].specs.binary.emccFlags` أداءه يجعل صيانة المشروع وفهمه أصعب. وبترتيب الأفضلية:',
    'No override: restate the constraint as a [target filter](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).':
        'دون تجاوز: يُعاد صوغ القيد على شكل [مرشِّح أهداف](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).',
    "`targetSpecs[].specs`, for a declarative change per target, the running module's environment variables included ([targetSpecs](/reference/config/crossbind-config/#target-specs)).":
        '`targetSpecs[].specs`، لتغيير تصريحي لكل هدف، بما في ذلك متغيرات البيئة للوحدة قيد التشغيل ([targetSpecs](/reference/config/crossbind-config/#target-specs)).',
    "`crossbind.build.js` hooks, which a library's author writes to fetch its source and run its build ([below](#recipes)).":
        'خطافات `crossbind.build.js`، التي يكتبها مؤلف المكتبة لجلب مصدرها وتشغيل بنائها ([أدناه](#recipes)).',
    "`~/.crossbind/config.json`, for this machine's defaults.":
        '`~/.crossbind/config.json`، للقيم الافتراضية الخاصة بهذا الحاسوب.',
    'You want to': 'المطلوب',
    Use: 'الاستخدام',
    'Change something for every build': 'تغيير شيء في كل بناء',
    'Probably nothing: a `targetSpecs` entry with a precise filter':
        'على الأرجح لا شيء: إدخال في `targetSpecs` بمرشِّح دقيق',
    'Change something for one platform, runtime or build type': 'تغيير شيء لمنصة واحدة أو بيئة تشغيل أو نوع بناء',
    'A `targetSpecs` entry with that filter': 'إدخال في `targetSpecs` بذلك المرشِّح',
    'Pass an environment variable to the running module': 'تمرير متغير بيئة إلى الوحدة قيد التشغيل',
    '`targetSpecs[].specs.env`, a function where it depends on the state':
        '`targetSpecs[].specs.env`، ودالة حين يعتمد على الحالة',
    'Build a dependency another way, or leave it out': 'بناء تبعية بطريقة أخرى، أو استبعادها',
    '`overrides` or `without` in `crossbind.config.js` ([below](#dependencies))':
        '`overrides` أو `without` في `crossbind.config.js` ([أدناه](#dependencies))',
    'Patch the source of a library you wrap': 'تصحيح مصدر مكتبة يجري تغليفها',
    '`replaceList` or `sourceReplaceList` in its `crossbind.build.js`':
        '`replaceList` أو `sourceReplaceList` في ملف `crossbind.build.js` الخاص بها',
    'Set the Xcode team, or pick a runner other than Docker': 'تعيين فريق Xcode، أو اختيار مشغّل غير Docker',
    'Every override point, with what it changes and an example: [Override points](/reference/config/overrides/).':
        'كل نقطة تجاوز، مع ما تغيّره ومثال عليها: [نقاط التجاوز](/reference/config/overrides/).',
    'Build a dependency your way': 'بناء تبعية بطريقتك',
    "An app that needs a library, as `@crossbind/extension-zlib`, built otherwise than its published prebuilt (another version, more build flags, patched sources, a feature its prebuilt lacks), or left out or replaced, says so with `overrides` and `without` in its `crossbind.config.js`. crossbind then rebuilds the named libraries from source on every platform, wasm through the bundler plugins, Android through the React Native Gradle plugin and iOS through `pod install`, and links them instead of the prebuilt ones. Both are read in the project being built alone: a library's own config changes nothing for the app that links it.":
        'التطبيق الذي يحتاج إلى مكتبة، مثل `@crossbind/extension-zlib`، مبنية بغير طريقة نسختها المبنية مسبقًا المنشورة (إصدار آخر، أو علامات بناء أكثر، أو مصادر مصحّحة، أو ميزة تفتقدها النسخة المبنية مسبقًا)، أو مستبعدة أو مستبدلة، يذكر ذلك عبر `overrides` و `without` في `crossbind.config.js` الخاص به. عندها يعيد crossbind بناء المكتبات المذكورة من المصدر على كل منصة، و wasm عبر المكوّنات الإضافية لأدوات التجميع، ونظام Android عبر مكوّن Gradle الإضافي في React Native، ونظام iOS عبر `pod install`، ويربطها بدلًا من النسخ المبنية مسبقًا. ولا يُقرأ كلاهما إلا في المشروع الذي يجري بناؤه: فإعدادات المكتبة نفسها لا تغيّر شيئًا في التطبيق الذي يربطها.',
    "A library's own features, as `gdal({ features: { jpeg2000: true, curl: false } })`, need no override: its call asks for them, and a prebuilt built otherwise rebuilds from source as one with a recipe override does ([Libraries](/reference/extension-api/libraries/#libraries)).":
        'لا تحتاج ميزات المكتبة نفسها، مثل `gdal({ features: { jpeg2000: true, curl: false } })`، إلى تجاوز: فاستدعاؤها يطلبها، والنسخة المبنية مسبقًا التي بُنيت بطريقة أخرى يُعاد بناؤها من المصدر كما يحدث مع تجاوز الوصفة ([المكتبات](/reference/extension-api/libraries/#libraries)).',
    "Overridable recipe keys: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (append by default; `{ set: [...] }` to replace), `getBuildParams` (chained: receives the base recipe function first, then the recipe's own arguments, which it must pass on to `base`), `targetSpecs`, `export`.":
        'مفاتيح الوصفة القابلة للتجاوز: `nativeVersion` و `getURL` و `buildType` و `env` و `copyToSource` و `copyToDist` و `beforeRun` و `useIOSCMake` و `sourceReplaceList` و `getExtraLibs` و `replaceList` (يُلحَق افتراضيًا؛ و `{ set: [...] }` للاستبدال)، و `getBuildParams` (متسلسل: يتلقى دالة الوصفة الأساسية أولًا، ثم وسائط الوصفة نفسها، التي يجب أن يمررها إلى `base`)، و `targetSpecs` و `export`.',
    'One-off rebuilds without a file: `CROSSBIND_REBUILD_DEPS=all` (or a comma-separated name list) as an environment variable, or `crossbind build --rebuild-deps <names>`.':
        'إعادة البناء لمرة واحدة دون ملف: `CROSSBIND_REBUILD_DEPS=all` (أو قائمة أسماء مفصولة بفواصل) كمتغير بيئة، أو `crossbind build --rebuild-deps <names>`.',
    "In a library's own build, an override or a `without` that changes a dependency is said at each build, and stops the build npm runs before publishing (`prepublishOnly`, `prepack`): its users would link the dependency as its recipe says. The old `crossbind.overrides.js` stops the build, naming where its entries go now.":
        'في بناء المكتبة نفسها، يُذكر عند كل بناء التجاوزُ أو `without` الذي يغيّر تبعية، ويوقف البناءَ الذي يشغّله npm قبل النشر (`prepublishOnly` و `prepack`): إذ سيربط مستخدموها التبعية كما تقول وصفتها. ويوقف الملف القديم `crossbind.overrides.js` البناء، ذاكرًا أين تذهب إدخالاته الآن.',
    'How a rebuild works': 'كيف تعمل إعادة البناء',
    "The build compiles the dependency from source into `<app>/.crossbind/deps/<name>/` and writes a `.crossbind-rebuild.json` marker, keyed by a hash of its name, `nativeVersion`, package version and override. A new release of the dependency's package rebuilds it, since its recipe can build the same upstream release otherwise, as one that adds a patch does.":
        'يحوّل البناء التبعية برمجيًا من المصدر إلى `<app>/.crossbind/deps/<name>/` ويكتب علامة `.crossbind-rebuild.json`، مفتاحها قيمة تجزئة لاسمها و `nativeVersion` وإصدار الحزمة والتجاوز. ويعيد الإصدار الجديد من حزمة التبعية بناءها، لأن وصفتها قد تبني إصدار المشروع الأصلي نفسه بطريقة أخرى، كما تفعل وصفة تضيف تصحيحًا.',
    "Every config load takes a marker whose key still matches, and the dependency's paths switch to the rebuilt `dist`. This holds across processes: Android rebuilds as Gradle configures, and CMake's configure step picks the new paths up.":
        'يأخذ كل تحميل للإعدادات العلامةَ التي لا يزال مفتاحها مطابقًا، فتتحول مسارات التبعية إلى `dist` المعاد بناؤه. ويسري ذلك عبر العمليات: إذ يُعاد بناء Android أثناء تهيئة Gradle، وتلتقط خطوة التهيئة في CMake المسارات الجديدة.',
    "The Android plugin passes a stamp of the rebuilt set to CMake (`-DCROSSBIND_DEPS_STAMP`), so changing the overrides runs CMake's configure again, with no `.cxx` folder to clean by hand.":
        'يمرر المكوّن الإضافي لنظام Android ختمًا للمجموعة المعاد بناؤها إلى CMake (`-DCROSSBIND_DEPS_STAMP`)\u200e، لذا يؤدي تغيير التجاوزات إلى تشغيل خطوة التهيئة في CMake من جديد، دون مجلد `.cxx` يحتاج إلى تنظيف يدوي.',
    'Rebuilds go target by target: adding a platform or an ABI later compiles only the missing targets. Builds of the same dependency at once wait for each other on a lock file (`<name>.lock`).':
        'تجري إعادة البناء هدفًا بهدف: فإضافة منصة أو واجهة ABI لاحقًا لا تحوّل برمجيًا إلا الأهداف الناقصة. وتنتظر عمليات بناء التبعية نفسها في الوقت نفسه بعضها بعضًا عبر ملف قفل (`<name>.lock`).',
    'Removing an override': 'إزالة التجاوز',
    "An override that changes the recipe, anything beyond `rebuild: true`, changes the marker's key, so deleting it goes back to the prebuilt artifacts at the next build.":
        'التجاوز الذي يغيّر الوصفة، أي شيء يتعدى `rebuild: true`، يغيّر مفتاح العلامة، لذا يعيد حذفه البناءَ إلى الملفات المبنية مسبقًا في البناء التالي.',
    'A bare `{ rebuild: true }` has the key of no override, as its output is the same, so its artifacts stay in use after you delete it. To bring the prebuilt ones back, drop the cache:':
        'أما `{ rebuild: true }` وحده فله مفتاح عدم وجود تجاوز، لأن ناتجه هو نفسه، لذا تبقى ملفاته المبنية قيد الاستخدام بعد حذفه. ولإعادة الملفات المبنية مسبقًا، تُحذف ذاكرة التخزين المؤقت:',
    'Sharp edges': 'نقاط تستدعي الحذر',
    '**Override functions are keyed by their source text.** A value they capture from outside does not change the key, so editing it keeps the old cache: write every value inside the function.':
        '**يُشتق مفتاح دوال التجاوز من نص مصدرها.** والقيمة التي تلتقطها من الخارج لا تغيّر المفتاح، لذا يُبقي تعديلها ذاكرة التخزين المؤقت القديمة: يُرجى كتابة كل قيمة داخل الدالة.',
    'An incomplete rebuild, as one a killed build left or one without `dist/prebuilt/CMakeLists.txt`, counts as missing and builds again; a process that only reads it logs a line and falls back to the prebuilt artifacts.':
        'إعادة البناء غير المكتملة، مثل التي خلّفها بناء أُوقف قسرًا أو التي تفتقد `dist/prebuilt/CMakeLists.txt`، تُعدّ مفقودة وتُبنى من جديد؛ والعملية التي تقرؤها فقط تسجّل سطرًا وتعود إلى الملفات المبنية مسبقًا.',
    'A dependency without a `crossbind.build` recipe, which publishes no source build, logs `using prebuilt` and is not rebuilt.':
        'التبعية التي ليس لها وصفة `crossbind.build`، فلا تنشر بناءً من المصدر، تسجّل `using prebuilt` ولا يُعاد بناؤها.',
    "**iOS takes overrides as the pods install:** the podspec's prepare command runs the rebuild and vendors the xcframework. After changing `overrides` or `without`, run `pod install` again, as an Xcode build alone keeps the previous artifacts.":
        '**يأخذ iOS التجاوزات عند تثبيت حزم pods:** إذ يشغّل أمر التحضير في ملف podspec إعادة البناء ويضمّن حزمة xcframework. وبعد تغيير `overrides` أو `without`، يُعاد تشغيل `pod install`، لأن بناء Xcode وحده يُبقي الملفات المبنية السابقة.',
    "A library's recipe": 'وصفة المكتبة',
    "A library's `crossbind.build.js` says how to fetch and build the upstream code it wraps; an app never writes one. In crossbind's own libraries each platform variant has one, at `extensions/<name>/<platform>/crossbind.build.js`, which imports or extends the shared recipe in `extensions/<name>/base/build.mjs`. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'يحدد `crossbind.build.js` الخاص بالمكتبة كيفية جلب كود المشروع الأصلي الذي تغلّفه وبنائه؛ ولا يكتبه التطبيق أبدًا. وفي مكتبات crossbind نفسها، لكل متغيّر منصة ملف منه، في `extensions/<name>/<platform>/crossbind.build.js`، يستورد الوصفة المشتركة في `extensions/<name>/base/build.mjs` أو يوسّعها. ويدمج البناء صادراته في `config.build` من `crossbind.config.js` المجاور له.',
    'You need to': 'المطلوب',
    'Download an upstream tarball': 'تنزيل أرشيف tarball من المشروع الأصلي',
    'Pass CMake or configure flags': 'تمرير علامات CMake أو configure',
    'Patch source files between the download and the build': 'تصحيح ملفات المصدر بين التنزيل والبناء',
    '`replaceList`, or `sourceReplaceList` per target in a `configure` build':
        '`replaceList`، أو `sourceReplaceList` لكل هدف في بناء `configure`',
    'Backport an upstream fix the pinned release lacks': 'نقل إصلاح من المشروع الأصلي يفتقده الإصدار المثبَّت',
    'Start with the simplest hook that works: most libraries need only `getURL`, `buildType` and `getBuildParams`. zlib, the smallest:':
        'يُبدأ بأبسط خطاف يؤدي الغرض: فمعظم المكتبات لا تحتاج إلا إلى `getURL` و `buildType` و `getBuildParams`. وهذه zlib، أصغرها:',
    "An autotools build, as OpenSSL's, names its configure program and passes flags per platform:":
        'بناء autotools، مثل بناء OpenSSL، يسمّي برنامج configure الخاص به ويمرر العلامات لكل منصة:',
    "`replaceList` patches the extracted source once, for every target. A `configure` build can also patch each target's copy: `sourceReplaceList(target, depPaths)` runs after the source is copied into the target's build directory, and its `paths` are relative to that directory.":
        'يصحّح `replaceList` المصدر المستخرَج مرة واحدة، لكل الأهداف. ويمكن لبناء `configure` أيضًا تصحيح نسخة كل هدف: إذ يعمل `sourceReplaceList(target, depPaths)` بعد نسخ المصدر إلى مجلد بناء الهدف، وتكون `paths` فيه نسبية إلى ذلك المجلد.',
    'Every hook, with its arguments: [crossbind.build.js](/reference/config/crossbind-build/), and the `state` and `target` they receive: [Build state and targets](/reference/config/build-state/). Making a library package of your own: [Publishing a library](/guide/publishing-a-library/).':
        'كل خطاف مع وسائطه: [crossbind.build.js](/reference/config/crossbind-build/)، و `state` و `target` اللذان تتلقاهما: [حالة البناء والأهداف](/reference/config/build-state/). ولإنشاء حزمة مكتبة خاصة: [نشر الحزم](/guide/publishing-a-library/).',
    'Anti-patterns': 'أنماط يُستحسن تجنّبها',
    'Replacing the build runner with `build: async (state)` where `getBuildParams` would do: you re-implement what crossbind already does. Override flags first.':
        'استبدال مشغّل البناء عبر `build: async (state)` حيث يكفي `getBuildParams`: فذلك إعادة تنفيذ لما يفعله crossbind أصلًا. ويُبدأ بتجاوز العلامات أولًا.',
    "A project's settings in `~/.crossbind/config.json`: it is this machine's, and CI does not have it. They go in `crossbind.config.js`.":
        'وضع إعدادات المشروع في `~/.crossbind/config.json`: فهو خاص بهذا الجهاز، ولا يملكه CI. ومكانها `crossbind.config.js`.',
    'Emscripten flags in both `targetSpecs` and `getBuildParams`: pick one place.':
        'علامات Emscripten في `targetSpecs` و `getBuildParams` معًا: يُكتفى بمكان واحد.',
    'Editing the extracted upstream source by hand instead of with `replaceList`: a `replaceList` patch holds across version bumps, a hand edit does not.':
        'تعديل مصدر المشروع الأصلي المستخرَج يدويًا بدلًا من `replaceList`: فتصحيح `replaceList` يصمد عبر ترقيات الإصدار، والتعديل اليدوي لا يصمد.',
};
