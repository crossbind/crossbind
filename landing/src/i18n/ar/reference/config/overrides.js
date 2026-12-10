// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Arabic, keyed by its English.
export default {
    '33': '33',
    'Override points': 'نقاط التجاوز',
    'The sixteen places a build can be changed, from the least invasive to the most, and the defaults they change.':
        'المواضع الستة عشر التي يمكن فيها تغيير البناء، من الأقل تدخلًا إلى الأكثر، والقيم الافتراضية التي تغيّرها.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. These are the sixteen places to change one, in five layers from the least invasive to the most; start with the least invasive one that does the job.':
        'يختار crossbind قيمة افتراضية لكل علامة بناء ومتغير بيئة ومسار وسلسلة أدوات. وهذه هي المواضع الستة عشر لتغيير إحداها، في خمس طبقات من الأقل تدخلًا إلى الأكثر؛ ويُبدأ بأقلها تدخلًا مما يؤدي المهمة.',
    'Layer 1: Target filter (narrow the build matrix)': 'الطبقة 1: مرشِّح الأهداف (تضييق مصفوفة البناء)',
    '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}':
        '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}',
    'Restrict which built-in targets build. It changes no default; it skips the targets you do not need.':
        'يقيّد الأهداف المضمّنة التي تُبنى. ولا يغيّر أي قيمة افتراضية؛ بل يتخطى الأهداف التي لا حاجة إليها.',
    "When to reach for this **first**: shipping faster (don't build iOS for an internal Node tool), or constraining a per-package build (a wasm-only package has no reason to define ios/android variants).":
        'متى يُلجأ إليه **أولًا**: لتسريع التسليم (فلا داعي لبناء iOS لأداة Node داخلية)، أو لتقييد بناء خاص بحزمة (فالحزمة التي لا تستهدف إلا wasm لا داعي لأن تعرّف متغيّرات ios/android).',
    'Layer 2: Per-target declarative overrides': 'الطبقة 2: تجاوزات تصريحية لكل هدف',
    '2. targetSpecs[].specs.cmake.compileOptions': '2. targetSpecs[].specs.cmake.compileOptions',
    "Add compiler flags to the sources crossbind compiles with its own CMakeLists (your native sources and the generated bindings) for matching targets. Entries from dependencies are added too. CMake configure flags (`-D…`) for an upstream library belong in its recipe's `getBuildParams` (#11); an array under `specs.cmake` is rejected.":
        'يضيف علامات المحوّل البرمجي إلى المصادر التي يحوّلها crossbind برمجيًا بملف CMakeLists الخاص به (مصادرك الأصلية وطبقات الربط المولَّدة) للأهداف المطابقة. وتُضاف أيضًا العناصر الآتية من التبعيات. أما علامات تهيئة CMake (`-D…`) لمكتبة المشروع الأصلي (upstream) فمكانها `getBuildParams` في وصفتها (البند 11)؛ وتُرفض المصفوفة الموضوعة تحت `specs.cmake`.',
    '3. targetSpecs[].specs.binary.emccFlags': '3. targetSpecs[].specs.binary.emccFlags',
    'Append `-s` / `-O` flags to emcc command. Wasm only.': 'يُلحق علامات `-s` / `-O` بأمر emcc. على Wasm فقط.',
    '4. targetSpecs[].specs.env': '4. targetSpecs[].specs.env',
    'Environment variables of the running module. A value can be a pure function of `(state, target)`, which crossbind calls wherever it reads the env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), and `_CROSSBIND_DATA_PATH_` in a value becomes the runtime data folder. `crossbind.config.js` has no top-level `env`.':
        'متغيرات بيئة الوحدة أثناء تشغيلها. ويمكن أن تكون القيمة دالة نقية في `(state, target)`، يستدعيها crossbind حيثما يقرأ البيئة ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md))، ويصبح `_CROSSBIND_DATA_PATH_` في القيمة مجلد البيانات وقت التشغيل. وليس في `crossbind.config.js` مفتاح `env` في المستوى الأعلى.',
    '5. targetSpecs[].specs.data': '5. targetSpecs[].specs.data',
    'Bundle data files into the `.data` preload.': 'يضمّن ملفات البيانات في التحميل المسبق `.data`.',
    '6. targetSpecs[].specs.ignoreLibName': '6. targetSpecs[].specs.ignoreLibName',
    'Suppress specific `.a` names from the link line. Use when an upstream lib clashes with another transitive dep.':
        'يحذف أسماء `.a` محددة من سطر الربط. ويُستخدم حين تتعارض مكتبة من المشروع الأصلي مع تبعية متعدية أخرى.',
    'Layer 3: crossbind.config.js global': 'الطبقة 3: الإعدادات العامة في crossbind.config.js',
    '7. functions.isEnabled: (target) => boolean': '7. functions.isEnabled: (target) => boolean',
    'Override the default "is this target buildable?" check (default: returns true if the target\'s output binary already exists). Useful for skipping heavy targets in CI subsets.':
        'يتجاوز الفحص الافتراضي «هل يمكن بناء هذا الهدف؟» (افتراضيًا: يعيد true إذا كان الملف الثنائي الناتج للهدف موجودًا من قبل). ومفيد لتخطي الأهداف الثقيلة في مجموعات CI الفرعية.',
    '8. extensions: [...], without and overrides': '8. extensions: [...]\u200e و without و overrides',
    "`extensions` lists what the project builds with: libraries, package sources, languages and an app's extensions, each called with its options, as `gdal({ features: ['jpeg2000'] })` ([The graph](/reference/extension-api/libraries/#the-graph)). A library's platform packages link in the order their `package.json` files give (pnpm topological per ADR-0002), and a library of the graph whose `target.runtime` is `'mt'` auto-promotes you to `mt`.":
        "يسرد `extensions` ما يُبنى به المشروع: المكتبات، ومصادر الحزم، واللغات، وملحقات التطبيق، وكل منها مستدعًى بخياراته، مثل `gdal({ features: ['jpeg2000'] })`؛ والتفاصيل في [الرسم البياني](/reference/extension-api/libraries/#the-graph). وتُربط حزم المنصات للمكتبة بالترتيب الذي تعطيه ملفات `package.json` الخاصة بها (الترتيب الطوبولوجي في pnpm وفق ADR-0002)، والمكتبة في الرسم البياني التي تكون قيمة `target.runtime` فيها `'mt'` ترقّي بناءك تلقائيًا إلى `mt`.",
    "`without: ['lerc']` leaves out a library or an extension the graph would bring, and `overrides: { proj: { getBuildParams } }` rebuilds a library from source with other flags ([Customizing a build](/guide/customizing-a-build/)). Both are read in the project being built alone.":
        "يستبعد `without: ['lerc']` مكتبة أو ملحقًا كان الرسم البياني سيجلبه، ويعيد `overrides: { proj: { getBuildParams } }` بناء مكتبة من المصدر بعلامات أخرى ([تخصيص البناء](/guide/customizing-a-build/)). ولا يُقرأ كلاهما إلا في المشروع الجاري بناؤه.",
    '9. paths.cmake': '9. paths.cmake',
    "Point at a custom `CMakeLists.txt` instead of the project default. Rarely needed: crossbind's bundled CMakeLists works for almost every project.":
        'يشير إلى ملف `CMakeLists.txt` مخصص بدلًا من الافتراضي للمشروع. ونادرًا ما يُحتاج إليه: إذ يصلح ملف CMakeLists المضمّن في crossbind لكل مشروع تقريبًا.',
    'Layer 4: crossbind.build.js hooks (package authors only)':
        'الطبقة 4: خطافات crossbind.build.js (لمؤلفي الحزم فقط)',
    "These are for the authors of the library families in `extensions/`, wrapping an upstream library. Consumer apps don't write `crossbind.build.js`.":
        'هذه لمؤلفي عائلات المكتبات في `extensions/`، التي تغلّف مكتبة من مشروع أصلي. ولا تكتب التطبيقات المستهلكة `crossbind.build.js`.',
    '10. getURL: (version) => string': '10. getURL: (version) => string',
    'Source acquisition: the CLI downloads the tarball at this URL and extracts it.':
        'جلب المصدر: ينزّل CLI أرشيف tarball من عنوان URL هذا ويستخرجه.',
    '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]':
        '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]',
    "Returns flags appended to `cmake configure` (or `configureProgram`, default `./configure`, if `buildType: 'configure'`). Receives the current `target`, this target's dependency paths (`depPaths.<libName>.header`, `.lib`), the library extension (`'so'` on Android, `'a'` elsewhere) and the target's build directory.":
        "يعيد علامات تُضاف إلى نهاية `cmake configure` (أو إلى `configureProgram`، وافتراضيًا `./configure`، إذا كان `buildType: 'configure'`). ويتلقى `target` الحالي، ومسارات تبعيات هذا الهدف (`depPaths.<libName>.header` و `.lib`)، وامتداد المكتبة (`'so'` على Android و `'a'` في غيره)، ومجلد بناء الهدف.",
    '12. getExtraLibs: (target) => string[]': '12. getExtraLibs: (target) => string[]',
    'Returns extra libs to add to the link line beyond what `dependencies` already wires up.':
        'يعيد مكتبات إضافية تُضاف إلى سطر الربط إلى جانب ما يربطه `dependencies` أصلًا.',
    '13. env: ((target) => string[]) | string[]': '13. env: ((target) => string[]) | string[]',
    'Build-time env vars (CFLAGS, CXXFLAGS, LDFLAGS as string literals). Different from `targetSpecs[].specs.env` (#4), which is runtime.':
        'متغيرات البيئة وقت البناء (CFLAGS و CXXFLAGS و LDFLAGS كقيم نصية حرفية). وهي غير `targetSpecs[].specs.env` (البند 4)، الخاص بوقت التشغيل.',
    '14. replaceList: [{regex, replacement, paths}] or sourceReplaceList: (target, depPaths) => Array<...>':
        '14. replaceList: [{regex, replacement, paths}]\u200e أو sourceReplaceList: (target, depPaths) => Array<...>',
    "Patch upstream source via regex. Use when the upstream lib has CPU intrinsics, raw pointers, or platform-specific assembly that doesn't compile for your target.":
        'يصحّح مصدر المشروع الأصلي عبر تعبير نمطي (regex). ويُستخدم حين تحتوي مكتبة المشروع الأصلي على دوال CPU مضمّنة (intrinsics)، أو مؤشرات خام، أو كود تجميع خاص بالمنصة لا يُحوَّل برمجيًا لهدفك.',
    'Real example: gdal-wasm uses this to gate CPU intrinsics; curl-wasm uses it to swap socket calls for `emscripten_fetch`.':
        'مثال حقيقي: يستخدمه gdal-wasm لتقييد دوال CPU المضمّنة؛ ويستخدمه curl-wasm لوضع `emscripten_fetch` مكان استدعاءات المقابس.',
    "`replaceList` patches the extracted source once, for every target. `sourceReplaceList` runs per target in a `configure` build, on the target's copy of the source.":
        'يصحّح `replaceList` المصدر المستخرج مرة واحدة، لكل الأهداف. ويعمل `sourceReplaceList` لكل هدف على حدة في بناء `configure`، على نسخة الهدف من المصدر.',
    "An upstream fix the pinned release lacks goes in `patches` instead, as the unified diff upstream published: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. It is applied with `git apply` before `replaceList`, and a patch that does not apply stops the build ([crossbind.build.js](/reference/config/crossbind-build/)).":
        "أما إصلاح المشروع الأصلي الذي ينقص الإصدار المثبَّت فيوضع في `patches` بدلًا من ذلك، كالفرق الموحّد (unified diff) الذي نشره المشروع الأصلي: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. ويُطبَّق عبر `git apply` قبل `replaceList`، والتصحيح الذي لا ينطبق يوقف البناء ([crossbind.build.js](/reference/config/crossbind-build/)).",
    '15. beforeRun: (cmakeDir) => Array<{program, parameters}>':
        '15. beforeRun: (cmakeDir) => Array<{program, parameters}>',
    'Run shell commands before cmake configure (e.g. `autoreconf -fi` for autotools projects).':
        'يشغّل أوامر shell قبل تهيئة cmake (مثل `autoreconf -fi` لمشاريع autotools).',
    "16. copyToSource / copyToDist: { 'src': ['dest', ...] }":
        "16. copyToSource / copyToDist: { 'src': ['dest', ...] }",
    "`copyToSource` injects files into the build dir before configure (gdal's empty.cpp linker hint). `copyToDist` ships extra files alongside artifacts (openssl's cacert.pem).":
        'يحقن `copyToSource` ملفات في مجلد البناء قبل التهيئة (تلميح الرابط empty.cpp في gdal). ويرفق `copyToDist` ملفات إضافية بالملفات المبنية (cacert.pem في openssl).',
    'Layer 5: System (machine-wide)': 'الطبقة 5: النظام (على مستوى الجهاز)',
    '~/.crossbind/config.json: host-wide keys': '\u200e~/.crossbind/config.json: مفاتيح على مستوى المضيف',
    'Required for iOS device builds (not the simulator).': 'مطلوب لأبنية iOS على الأجهزة (لا على Simulator).',
    "This machine's upload key, which signs an Android app's release and its bundle; `crossbind app key upload` sets it ([The upload key](/guide/google-play/#upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.":
        'مفتاح الرفع لهذا الجهاز، الذي يوقّع إصدار تطبيق Android وحزمته؛ ويعيّنه `crossbind app key upload` ([مفتاح الرفع](/guide/google-play/#upload-key)). متغير البيئة: `CROSSBIND_ANDROID_KEYSTORE`.',
    "The upload key's alias in `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'الاسم المستعار لمفتاح الرفع في `ANDROID_KEYSTORE`. متغير البيئة: `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The `.p8` file of an App Store Connect API key, with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go in place of Xcode's account and Apple notarizes a macOS app ([Signing a macOS app](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` keeps its full path and refuses the key's own text. Env: `CROSSBIND_APPLE_API_KEY`.":
        'ملف `.p8` الخاص بمفتاح API في App Store Connect، الذي يصل به `crossbind app store --send` و `crossbind app release` إلى App Store Connect، وتذهب به عمليات الرفع بدلًا من حساب Xcode، ويُستخدم في التصديق لدى Apple (notarization) على تطبيق macOS ([توقيع تطبيق macOS](/reference/app/installers/#signing-a-macos-app)). ويحفظ `crossbind config set` مساره الكامل ويرفض نص المفتاح نفسه. متغير البيئة: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.":
        'معرّف المفتاح، الذي يكشفه اسم الملف حين يكون `AuthKey_<key id>.p8`. متغير البيئة: `CROSSBIND_APPLE_API_KEY_ID`.',
    "The key's issuer ID, which App Store Connect shows above its keys. Env: `CROSSBIND_APPLE_API_ISSUER`.":
        'معرّف الجهة المُصدِرة (issuer ID) للمفتاح، الذي يعرضه App Store Connect فوق مفاتيحه. متغير البيئة: `CROSSBIND_APPLE_API_ISSUER`.',
    "Where toolchain steps run. `'DOCKER_EXEC'` reuses a long-lived container that you create yourself. crossbind never creates one; when it is missing or wrong, it prints the exact `docker run` command, name and both mounts. `'LOCAL'` skips Docker and needs every toolchain installed. `'REMOTE'` sends each image's steps to that image's runner, without waiting on the lock below, and stops a step whose image has no address ([Remote builds](/guide/remote-builds/)). On a Mac, `@crossbind/bridge-tools` makes every bridge but Android's under any runner, so a macOS or iOS build, which Xcode compiles, runs on the Mac alone. Under either Docker runner, builds running at the same time compile one at a time, as their containers share the memory of Docker's VM; a waiting build says so and names `~/.crossbind/docker-compile.lock`. Env: `CROSSBIND_RUNNER`.":
        "مكان تشغيل خطوات سلسلة الأدوات. يعيد `'DOCKER_EXEC'` استخدام حاوية طويلة العمر تنشئها بنفسك. ولا ينشئ crossbind حاوية كهذه أبدًا؛ وحين تكون مفقودة أو غير صحيحة، يطبع أمر `docker run` الدقيق، والاسم، وكلا التركيبين. ويتخطى `'LOCAL'` Docker ويحتاج إلى تثبيت كل سلاسل الأدوات. ويرسل `'REMOTE'` خطوات كل صورة إلى مشغّل تلك الصورة، دون انتظار القفل المذكور أدناه، ويوقف الخطوة التي ليس لصورتها عنوان ([عمليات البناء البعيدة](/guide/remote-builds/)). وعلى جهاز Mac، يصنع `@crossbind/bridge-tools` كل جسر عدا جسر Android تحت أي مشغّل، لذا يعمل بناء macOS أو iOS، الذي يحوّله Xcode برمجيًا، على جهاز Mac وحده. وتحت أيٍّ من مشغّلَي Docker، تُحوَّل عمليات البناء التي تعمل في الوقت نفسه برمجيًا واحدةً تلو الأخرى، لأن حاوياتها تتشارك ذاكرة آلة Docker الافتراضية؛ ويذكر البناء المنتظر ذلك ويسمّي `~/.crossbind/docker-compile.lock`. متغير البيئة: `CROSSBIND_RUNNER`.",
    "Under `RUNNER=REMOTE`, the address of that image's runner. Its token comes only from `CROSSBIND_TOKEN_<IMAGE>` in the environment. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.":
        'مع `RUNNER=REMOTE`، عنوان مشغّل تلك الصورة. ولا يأتي رمزه المميز إلا من `CROSSBIND_TOKEN_<IMAGE>` في البيئة. متغير البيئة: `CROSSBIND_REMOTE_URL_<IMAGE>`.',
    'Under `RUNNER=REMOTE`, the runner of every image without an address of its own; its token comes from `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.':
        'مع `RUNNER=REMOTE`، مشغّل كل صورة ليس لها عنوان خاص بها؛ ويأتي رمزه المميز من `CROSSBIND_TOKEN`. متغير البيئة: `CROSSBIND_REMOTE_URL`.',
    'A registry prefix to pull the build images from, such as `registry.example.dev/crossbind`. crossbind appends the release digest, so builds stay reproducible. Env: `CROSSBIND_REGISTRY_MIRROR`.':
        'بادئة سجل تُسحب منها صور البناء، مثل `registry.example.dev/crossbind`. ويُلحق crossbind ملخص الإصدار (digest)، لذا تبقى عمليات البناء قابلة لإعادة الإنتاج. متغير البيئة: `CROSSBIND_REGISTRY_MIRROR`.',
    'The image for wasm and wasi builds instead of the pinned one. A reference without the release digest loses the reproducibility guarantee. Env: `CROSSBIND_IMAGE_WEB`.':
        'الصورة المستخدمة لأبنية wasm و wasi بدلًا من الصورة المثبَّتة. والمرجع الذي لا يحمل ملخص الإصدار يفقد ضمان قابلية إعادة الإنتاج. متغير البيئة: `CROSSBIND_IMAGE_WEB`.',
    'The same, for android builds. Env: `CROSSBIND_IMAGE_ANDROID`.':
        'الأمر نفسه، لأبنية android. متغير البيئة: `CROSSBIND_IMAGE_ANDROID`.',
    'The same, for Android apps, which build and package in the android-app image. Env: `CROSSBIND_IMAGE_ANDROID_APP`.':
        'الأمر نفسه، لتطبيقات Android، التي تُبنى وتُحزَّم في صورة android-app. متغير البيئة: `CROSSBIND_IMAGE_ANDROID_APP`.',
    "Environment only. An image of this machine's Docker that builds of that image mount as Rust's tool image, to test one. It loses the reproducibility guarantee. Mounting an image takes Docker Engine 28 or later.":
        'من البيئة فقط. صورة من Docker في هذا الجهاز تركّبها أبنية تلك الصورة كصورة أداة Rust، لاختبار واحدة. وتفقد ضمان قابلية إعادة الإنتاج. ويتطلب تركيب صورة Docker Engine 28 أو أحدث.',
    "These apply to every crossbind project on the machine. Use them sparingly: they don't travel with the project.":
        'تنطبق هذه على كل مشروع crossbind على الجهاز. ويُستحسن الاقتصاد في استخدامها: فهي لا تنتقل مع المشروع.',
    "`~/.crossbind/` keeps the rest of what crossbind has on the machine: the crossbind cloud sign-in (`credentials.json`), the Android upload key (`keys/`), Android's debug key (`android/`) and, on Windows, extensions' secrets (`secrets/`). What crossbind downloads or builds again (crates, Conan packages, Hermes, Gradle's caches) is in `~/.crossbind/cache/`, which can be deleted whenever no build runs. Earlier releases kept the settings in `~/.crossbind.json` and their caches in `~/.crossbind/` itself; the first run after upgrading from one moves the settings to `~/.crossbind/config.json` and deletes those caches, which builds then download again into `cache/`. A `RUNNER=DOCKER_EXEC` container mounts parts of `cache/`: make it again after the upgrade, and after deleting `cache/`.":
        'يحفظ `~/.crossbind/` بقية ما لدى crossbind على الجهاز: تسجيل الدخول إلى crossbind cloud (`credentials.json`)، ومفتاح الرفع في Android (`keys/`)، ومفتاح التصحيح في Android (`android/`)، وعلى Windows أسرار الملحقات (`secrets/`). وما ينزّله crossbind أو يبنيه من جديد (حزم crate، وحزم Conan، و Hermes، وذاكرات التخزين المؤقت في Gradle) موجود في `~/.crossbind/cache/`، الذي يمكن حذفه متى لم يكن أي بناء قيد التشغيل. وكانت الإصدارات السابقة تحفظ الإعدادات في `~/.crossbind.json` وذاكرات التخزين المؤقت في `~/.crossbind/` نفسه؛ وأول تشغيل بعد الترقية من أحدها ينقل الإعدادات إلى `~/.crossbind/config.json` ويحذف ذاكرات التخزين المؤقت تلك، التي تنزّلها الأبنية من جديد بعد ذلك إلى `cache/`. وتركّب حاوية `RUNNER=DOCKER_EXEC` أجزاءً من `cache/`: لذا تُنشأ من جديد بعد الترقية، وبعد حذف `cache/`.',
    '`CROSSBIND_SCCACHE=1`, set in the environment only, sends every C, C++, Objective-C and Objective-C++ compile through [sccache](https://github.com/mozilla/sccache), which its own `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` and the `AWS_*` keys.':
        'يرسل `CROSSBIND_SCCACHE=1`، الذي لا يُعيَّن إلا في البيئة، كل عملية تحويل برمجي لكود C و C++\u200e و Objective-C و Objective-C++\u200e عبر [sccache](https://github.com/mozilla/sccache)، الذي توجّهه متغيراته `SCCACHE_*` إلى ذاكرة تخزين مؤقت: مجلد افتراضيًا، أو S3 و R2 مع `SCCACHE_BUCKET` و `SCCACHE_ENDPOINT` و `SCCACHE_REGION` ومفاتيح `AWS_*`.',
    "A wasm build compiles without it: sccache can cache none of emscripten's compiles.":
        'يُحوَّل بناء wasm برمجيًا دونه: إذ لا يستطيع sccache تخزين أي من عمليات التحويل البرمجي في emscripten مؤقتًا.',
    "crossbind appends the target's platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes into every key, as the Windows image's compilers take their target from their own names.":
        'يضيف crossbind منصة الهدف ومعماريته إلى `SCCACHE_C_CUSTOM_CACHE_BUSTER`، الذي يُدخله sccache في تجزئة كل مفتاح، لأن المحوّلات البرمجية في صورة Windows تأخذ هدفها من أسمائها.',
    "A Mac needs sccache on the `PATH` (`brew install sccache`). Docker builds run the image's own, from image family 1.0.21, and get the settings by name, so no key sits on the command line; `SCCACHE_DIR` is mounted, and under `DOCKER_EXEC` it must be inside the project.":
        'يحتاج جهاز Mac إلى sccache في `PATH` (`brew install sccache`). وتشغّل أبنية Docker النسخة الموجودة في الصورة، بدءًا من عائلة الصور 1.0.21، وتأخذ الإعدادات بأسمائها، لذا لا يظهر أي مفتاح في سطر الأوامر؛ ويُركَّب `SCCACHE_DIR`، ويجب أن يكون داخل المشروع مع `DOCKER_EXEC`.',
    "`RUNNER=REMOTE` refuses it, as the runner would need your cache's keys.":
        'يرفضه `RUNNER=REMOTE`، لأن المشغّل كان سيحتاج إلى مفاتيح ذاكرة التخزين المؤقت الخاصة بك.',
    'Defaults reference': 'مرجع القيم الافتراضية',
    'Emscripten flags (always-on, set by buildWasm.js)': 'علامات Emscripten (مفعّلة دائمًا، يعيّنها buildWasm.js)',
    '🔒 leave it, ✅ safe to override, ⚠️ change it only for the reason given.':
        '🔒 تُترك كما هي، ✅ يمكن تجاوزها بأمان، ⚠️ لا تُغيَّر إلا للسبب المذكور.',
    '🔒 **`-O3`**, release: maximum optimization. Leave it unless you are debugging a codegen issue.':
        '🔒 **`-O3`**، في release: أقصى تحسين. وتُترك إلا عند تصحيح مشكلة في توليد الكود.',
    '✅ **`-O0`**, debug: no optimization.': '✅ **`-O0`**، في debug: دون تحسين.',
    '🔒 **`-msimd128`**, wasm: the SIMD128 instruction set.': '🔒 **`-msimd128`**، في wasm: مجموعة تعليمات SIMD128.',
    '🔒 **`-sMEMORY64=1`**, wasm64 only: 64-bit memory, set by `target.arch`, not by a flag.':
        '🔒 **`-sMEMORY64=1`**، في wasm64 فقط: ذاكرة 64 بت، يعيّنها `target.arch` لا علامة.',
    "✅ **`-sSTACK_SIZE=1MB`** (and `-sSTACK_OVERFLOW_CHECK=1` in debug), when the link includes Rust: the stack for Rust code; a C++ build keeps Emscripten's 64KB. A size in the config wins (see `STACK_SIZE` below).":
        '✅ **`-sSTACK_SIZE=1MB`** (و `-sSTACK_OVERFLOW_CHECK=1` في debug)، حين يتضمن الربط Rust: المكدّس لكود Rust؛ ويحتفظ بناء C++\u200e بقيمة Emscripten البالغة 64\u00a0KB. والحجم المحدد في الإعدادات هو الذي يُعتمد (والتفاصيل في `STACK_SIZE` أدناه).',
    '✅ **`-pthread`** and **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt only: a thread pool of at most 2 workers, 1 where `hardwareConcurrency` is unavailable. `PTHREAD_POOL_SIZE` is tunable (see below).':
        '✅ **`-pthread`** و **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**، في mt فقط: مجمع سلاسل تنفيذ يضم عاملين على الأكثر، وعاملًا واحدًا حيث لا يتوفر `hardwareConcurrency`. ويمكن ضبط `PTHREAD_POOL_SIZE` (كما يأتي أدناه).',
    '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt only: abort when more pthreads are asked for than the pool holds; no growth. Lower it to `1` (warn and grow) or `0` (grow silently) only if your code starts threads without bound.':
        '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**، في mt فقط: إيقاف التشغيل حين يُطلب عدد من سلاسل pthread أكبر مما يحمله المجمع؛ دون توسع. ولا تُخفَّض إلى `1` (تحذير ثم توسع) أو `0` (توسع بصمت) إلا إذا كان كودك يبدأ سلاسل تنفيذ بلا حد.',
    '🔒 **`-lembind`**, always: the embind binding library. Required.':
        '🔒 **`-lembind`**، دائمًا: مكتبة الربط embind. مطلوبة.',
    '✅ **`-Wl,--whole-archive`**, the Bridge archive only: keeps embind registrations (static initializers) alive. `export.wholeArchive: true` on the app restores the old all-archives layout; a library can declare the same in its own config.':
        '✅ **`-Wl,--whole-archive`**، لأرشيف Bridge فقط: يُبقي تسجيلات embind (المُهيِّئات الثابتة) حية. وتعيد `export.wholeArchive: true` في التطبيق التخطيط القديم لكل الأرشيفات؛ ويمكن للمكتبة أن تعلن الشيء نفسه في إعداداتها.',
    '🔒 **`-fwasm-exceptions`**, always: C++ exceptions through Wasm EH. Required for `throw` to work.':
        '🔒 **`-fwasm-exceptions`**، دائمًا: استثناءات C++\u200e عبر Wasm EH. وهي مطلوبة كي يعمل `throw`.',
    '🔒 **`-sWASM=1`**, always: wasm output, not asm.js.': '🔒 **`-sWASM=1`**، دائمًا: ناتج wasm، لا asm.js.',
    "🔒 **`-sMODULARIZE=1`**, always: the ES module wrapper crossbind's bundling depends on.":
        '🔒 **`-sMODULARIZE=1`**، دائمًا: غلاف وحدة ES الذي يعتمد عليه التجميع في crossbind.',
    '🔒 **`-sDYNAMIC_EXECUTION=0`**, always: no `eval` or `new Function`. Required under a strict Content Security Policy.':
        '🔒 **`-sDYNAMIC_EXECUTION=0`**، دائمًا: لا `eval` ولا `new Function`. وهي مطلوبة مع سياسة أمان محتوى (Content Security Policy) صارمة.',
    '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, always: the function table size. Raise it on "Cannot enlarge function table".':
        '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**، دائمًا: حجم جدول الدوال. ويُرفع عند ظهور «Cannot enlarge function table».',
    '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, always: the heap grows at run time. Do not disable it.':
        '🔒 **`-sALLOW_MEMORY_GROWTH=1`**، دائمًا: تنمو الكومة وقت التشغيل. ولا تُعطَّل.',
    "🔒 **`-sFORCE_FILESYSTEM=1`**, always: always includes the filesystem, which crossbind's fs adapters depend on.":
        '🔒 **`-sFORCE_FILESYSTEM=1`**، دائمًا: يتضمن نظام الملفات دائمًا، الذي تعتمد عليه مهايئات fs في crossbind.',
    '🔒 **`-sWASMFS`**, browser and node: the new filesystem backend, which OPFS depends on.':
        '🔒 **`-sWASMFS`**، في browser و node: الواجهة الخلفية الجديدة لنظام الملفات، التي يعتمد عليها OPFS.',
    "🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` and `fdatasync` on a host file succeed instead of trapping in WasmFS's Node backend.":
        '🔒 **`-Wl,--wrap=__wasi_fd_sync` و `-Wl,--wrap=__syscall_fdatasync`**، في node: ينجح `fsync` و `fdatasync` على ملف في المضيف بدلًا من الاعتراض (trap) في واجهة Node الخلفية في WasmFS.',
    "🔒 **`-sEXPORT_NAME=Module2`**, always: the JavaScript namespace crossbind's bundling depends on.":
        '🔒 **`-sEXPORT_NAME=Module2`**، دائمًا: مساحة أسماء JavaScript التي يعتمد عليها التجميع في crossbind.',
    'Emscripten 6.0.13 enables WebAssembly BigInt integration for every supported engine. Crossbind therefore relies on that toolchain default instead of passing the deprecated `WASM_BIGINT` setting; `i64` values still cross the JavaScript boundary as `bigint`.':
        'يفعّل Emscripten 6.0.13 تكامل BigInt في WebAssembly لكل محرك مدعوم. لذلك يعتمد crossbind على هذا الإعداد الافتراضي في سلسلة الأدوات بدلًا من تمرير الإعداد المهمل `WASM_BIGINT`؛ ولا تزال قيم `i64` تعبر حدود JavaScript كقيم `bigint`.',
    'Per-runtimeEnv flags': 'العلامات بحسب runtimeEnv',
    runtimeEnv: 'runtimeEnv',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    'CMake flags (set by getCmakeParameters.js)': 'علامات CMake (يعيّنها getCmakeParameters.js)',
    '🔒 **`-DPROJECT_NAME`**: `general.name`; internal.': '🔒 **`-DPROJECT_NAME`**: `general.name`؛ داخلية.',
    '🔒 **`-DPROJECT_TARGET_*`**: the platform, arch, runtime and buildType, for routing.':
        '🔒 **`-DPROJECT_TARGET_*`**: platform و arch و runtime و buildType، للتوجيه.',
    '🔒 **`-DBUILD_TYPE=STATIC`**, wasm and ios: static libraries, which emcc and iOS frameworks require.':
        '🔒 **`-DBUILD_TYPE=STATIC`**، في wasm و ios: مكتبات ثابتة، تتطلبها emcc وأطر عمل iOS.',
    "🔒 **`-DBUILD_TYPE=SHARED`**, android: shared libraries, which Android's dynamic loading requires.":
        '🔒 **`-DBUILD_TYPE=SHARED`**، في android: مكتبات مشتركة، يتطلبها التحميل الديناميكي في Android.',
    '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm and ios: the inverse of the above.':
        '🔒 **`-DBUILD_SHARED_LIBS=OFF`**، في wasm و ios: عكس ما سبق.',
    '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per platform: the toolchain pin.':
        '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**، لكل منصة: تثبيت سلسلة الأدوات.',
    '🔒 **`-DANDROID_PLATFORM=android-33`**, android: the NDK API level, fixed (see Android API level below).':
        '🔒 **`-DANDROID_PLATFORM=android-33`**، في android: مستوى NDK API، ثابت (والتفاصيل في مستوى Android API أدناه).',
    '🔒 **`-DANDROID_STL=c++_shared`**, android: one C++ runtime. Every library of an app links the one `libc++_shared.so` it ships, as Android compares `type_info` by address.':
        '🔒 **`-DANDROID_STL=c++_shared`**، في android: بيئة تشغيل C++\u200e واحدة. إذ تربط كل مكتبة في التطبيق ملف `libc++_shared.so` الواحد الذي يحمله، لأن Android يقارن `type_info` بالعنوان.',
    '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: the iOS minimum, fixed (see iOS deployment target below).':
        '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**، في ios: الحد الأدنى لإصدار iOS، ثابت (والتفاصيل في هدف نشر iOS أدناه).',
    'System defaults': 'القيم الافتراضية للنظام',
    Variable: 'المتغير',
    Source: 'المصدر',
    'Android NDK': 'Android NDK',
    'Docker image pin': 'تثبيت صورة Docker',
    'Android API': 'Android API',
    'CMake flag': 'علامة CMake',
    'iOS deployment': 'هدف نشر iOS',
    '15.1': '15.1',
    Bitcode: 'Bitcode',
    'embedded (release) / marker (debug)': 'مضمَّن (release) / علامة فارغة (debug)',
    'iOS only': 'iOS فقط',
    'Emscripten cache': 'ذاكرة التخزين المؤقت في Emscripten',
    '`/emsdk/upstream/emscripten/cache` in the web image': '`/emsdk/upstream/emscripten/cache` في صورة web',
    'WASI flags (`-p wasi`)': 'علامات WASI (`-p wasi`)',
    "Compile (C and C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` for C++). The explicit `--target` matters: the sdk's clang still defaults to wasip1. The `-mexception-handling` target feature is what unlocks wasi-libc's `setjmp.h`; engines only run the standard EH format, hence the legacy toggle.":
        'التحويل البرمجي (C و C++\u200e): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (ويُضاف `-fwasm-exceptions` لكود C++\u200e). وللخيار `--target` الصريح أهميته: إذ لا يزال clang في sdk يستخدم wasip1 افتراضيًا. وميزة الهدف `-mexception-handling` هي ما يتيح `setjmp.h` في wasi-libc؛ فالمحركات لا تشغّل إلا صيغة EH القياسية، ومن هنا جاء تعطيل الصيغة القديمة (legacy).',
    'Link (after every archive, as order matters): `-lunwind -lsetjmp -lwasi-emulated-*`, plus `assets/wasi-runtime/stubs.c` (clean-failing `dlopen` family, no-op `pthread_atfork`).':
        'الربط (بعد كل أرشيف، لأن الترتيب مهم): `-lunwind -lsetjmp -lwasi-emulated-*`، إضافةً إلى `assets/wasi-runtime/stubs.c` (عائلة `dlopen` التي تفشل بنظافة، و `pthread_atfork` الذي لا يفعل شيئًا).',
    "`-Wl,--wrap=lseek` routes `SEEK_END` through `fstat` and an absolute `SEEK_SET`. This keeps subsequent writes at the returned position with wasi-sdk 34's p3 libc, including negative end-relative offsets.":
        'يوجّه `-Wl,--wrap=lseek` القيمة `SEEK_END` عبر `fstat` و `SEEK_SET` مطلق. وهذا يُبقي عمليات الكتابة اللاحقة عند الموضع المُعاد مع مكتبة p3 libc في wasi-sdk 34، بما في ذلك الإزاحات السالبة نسبةً إلى النهاية.',
    'Extra flags per target: `targetSpecs[].specs.binary.wasiFlags`.':
        'علامات إضافية لكل هدف: `targetSpecs[].specs.binary.wasiFlags`.',
};
