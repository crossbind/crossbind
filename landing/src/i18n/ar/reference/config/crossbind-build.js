// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Arabic, keyed by its English.
export default {
    'crossbind.build.js': 'crossbind.build.js',
    "Every export of a package's build hooks file, and when the CLI calls each.":
        'كل تصدير في ملف خطافات البناء للحزمة، ومتى يستدعي CLI كلًّا منها.',
    "A package author's file: how to fetch and build the upstream library a package wraps. Apps never write it. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'ملف خاص بمؤلف الحزمة: كيف تُجلب مكتبة المشروع الأصلي (upstream) التي تغلّفها الحزمة وتُبنى. ولا تكتبه التطبيقات أبدًا. ويدمج البناء تصديراته في `config.build` الخاص بملف `crossbind.config.js` المجاور له.',
    Shape: 'الشكل',
    Source: 'المصدر',
    'The URL of the upstream tarball, which the CLI downloads and extracts into `state.config.paths.build`. `version` is the `nativeVersion` field of `package.json`.':
        'عنوان URL لأرشيف tarball الخاص بالمشروع الأصلي، الذي ينزّله CLI ويستخرجه في `state.config.paths.build`. وقيمة `version` هي الحقل `nativeVersion` في `package.json`.',
    'Other https URLs that serve the same tarball. When the download from `getURL` fails, or its bytes miss `sha256`, the CLI tries these in order. License and SBOM rows still name `getURL`.':
        'عناوين https أخرى تقدّم أرشيف tarball نفسه. وحين يفشل التنزيل من `getURL`، أو لا تطابق بايتاته `sha256`، يجرّب CLI هذه العناوين بالترتيب. وتظل صفوف الترخيص وقائمة SBOM تسمّي `getURL`.',
    'The checksum of the tarball `getURL` returns, checked on download. License and SBOM rows and the provenance block of a `-bin` package take it from here, and a package that publishes binaries needs it.':
        'المجموع الاختباري لأرشيف tarball الذي يعيده `getURL`، ويُتحقق منه عند التنزيل. وتأخذه من هنا صفوف الترخيص وقائمة SBOM، وكتلة إثبات المصدر في حزمة `-bin`، وتحتاج إليه الحزمة التي تنشر ملفات ثنائية.',
    'Build system': 'نظام البناء',
    "`'cmake'` runs CMake's configure and build steps. `'configure'` runs `./configure && make`, for an autotools project, as [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) does.":
        "يشغّل `'cmake'` خطوتي التهيئة والبناء في CMake. ويشغّل `'configure'` الأمر `./configure && make`، لمشروع autotools، كما يفعل [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl).",
    "With `buildType: 'configure'`: the configure script to run. OpenSSL's is `./Configure`, with a capital C.":
        "مع `buildType: 'configure'`: نص التهيئة البرمجي الذي يُشغَّل. ونص OpenSSL هو `./Configure`، بحرف C كبير.",
    "With `buildType: 'configure'`: the make step split into phases, where one `make` is not enough, as OpenSSL needs `make all` and then `make install`.":
        "مع `buildType: 'configure'`: خطوة make مقسّمة إلى مراحل، حيث لا يكفي `make` واحد، كما يحتاج OpenSSL إلى `make all` ثم `make install`.",
    'Tools and vendored copies': 'الأدوات والنسخ المضمَّنة في المصدر',
    'In a `-bin` package alone: the map of its tools. From it the build derives the npm command shims, `.npmignore`, `crossbind-bin.json` and the multicall tool, and writes `crossbind.provenance` and the compound license into `package.json`. Its schema is in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).':
        'في حزمة `-bin` وحدها: خريطة أدواتها. ومنها يشتق البناء أغلفة أوامر npm (shims)، و `.npmignore`، و `crossbind-bin.json`، والأداة متعددة الاستدعاء (multicall)، ويكتب `crossbind.provenance` والترخيص المركّب في `package.json`. ومخططها في [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).',
    "Third-party code the upstream compiles into the artifact, by platform, as GDAL's built-in codecs. `crossbind licenses` makes notice and SBOM rows of them, with license texts from the source tree, which the build copies to `dist/licenses/<name>/`, so a package installed from npm still has them.":
        'كود الأطراف الثالثة الذي يحوّله المشروع الأصلي برمجيًا إلى الملف المبني، بحسب المنصة، مثل برامج الترميز (codecs) المضمّنة في GDAL. ويصنع منها `crossbind licenses` صفوف الإشعارات وقائمة SBOM، مع نصوص التراخيص من شجرة المصدر، التي ينسخها البناء إلى `dist/licenses/<name>/`، لذا تبقى لدى الحزمة المثبّتة من npm.',
    'Configure step': 'خطوة التهيئة',
    "Extra CMake `-D` flags, or arguments of `configure`. `target` is the build target, `{ platform, arch, runtime, … }`; `depPaths` the paths of this target's dependencies, `depPaths.<libName>.header` and `.lib`; `ext` `'so'` on Android and `'a'` elsewhere; and `buildPath` the target's build folder. Branch on `target.platform`, as `'wasm'`, `'android'` or `'ios'`, and on `target.runtime`, `'st'` or `'mt'`.":
        "علامات CMake إضافية من نوع `-D`، أو وسائط `configure`. وقيمة `target` هي هدف البناء، `{ platform, arch, runtime, … }`؛ و `depPaths` مسارات تبعيات هذا الهدف، `depPaths.<libName>.header` و `.lib`؛ و `ext` هي `'so'` على Android و `'a'` في غيره؛ و `buildPath` مجلد بناء الهدف. ويمكن التفرع بحسب `target.platform`، مثل `'wasm'` أو `'android'` أو `'ios'`، وبحسب `target.runtime`، `'st'` أو `'mt'`.",
    'Environment variables of the build, as `CFLAGS`, `CXXFLAGS` and `LDFLAGS`, each a `NAME=value` string. Not `targetSpecs[].specs.env` of `crossbind.config.js`, which sets the environment the code runs in.':
        'متغيرات بيئة البناء، مثل `CFLAGS` و `CXXFLAGS` و `LDFLAGS`، وكل منها سلسلة نصية بصيغة `NAME=value`. وهي غير `targetSpecs[].specs.env` في `crossbind.config.js`، الذي يعيّن البيئة التي يعمل فيها الكود.',
    'Libraries added to the link line beyond those `dependencies` link. Rarely needed: most upstream libraries declare their own.':
        'مكتبات تُضاف إلى سطر الربط إلى جانب ما تربطه `dependencies`. ونادرًا ما يُحتاج إليها: إذ تعلن معظم مكتبات المشاريع الأصلية مكتباتها بنفسها.',
    'Changing the source': 'تغيير المصدر',
    "Changes the extracted source before configure: `regex` is matched against the files `paths` names, globs relative to `state.config.paths.build`, and replaced with `replacement`. GDAL's wasm build gates a CPU intrinsic this way, curl's swaps in Emscripten's Fetch API, and SQLite's Android build fixes its Makefile.":
        'يغيّر المصدر المستخرج قبل التهيئة: إذ يُطابَق `regex` مع الملفات التي يسمّيها `paths`، وهي أنماط glob نسبية إلى `state.config.paths.build`، ويُستبدل ما يطابقه بالقيمة `replacement`. وبهذه الطريقة يقيّد بناء wasm في GDAL دالة CPU مضمّنة (intrinsic)، ويستخدم بناء curl بدلًا من ذلك واجهة Fetch API في Emscripten، ويصلح بناء SQLite على Android ملف Makefile الخاص به.',
    "`replaceList` as a function, for a regex or a replacement made from the target and its dependencies' paths.":
        '`replaceList` على شكل دالة، لتعبير نمطي (regex) أو بديل يُصنع من الهدف ومسارات تبعياته.',
    'Unified diffs against the released source, with paths relative to its root, applied once with `git apply` before `replaceList`, so git must be on the `PATH`. A patch that does not apply stops the build, and adding, changing or dropping one extracts the source again and rebuilds every target. `advisories` names what a patch fixes, so the dependency bot stops reporting those advisories against the pinned release. A patch goes once a release includes it. zlib, jpegturbo and expat carry upstream security fixes this way.':
        'فروق موحّدة (unified diffs) مقابل المصدر المنشور، بمسارات نسبية إلى جذره، تُطبَّق مرة واحدة عبر `git apply` قبل `replaceList`، لذا يجب أن يكون git في `PATH`. والتصحيح الذي لا ينطبق يوقف البناء، وإضافة تصحيح أو تغييره أو حذفه يستخرج المصدر من جديد ويعيد بناء كل هدف. ويسمّي `advisories` ما يصلحه التصحيح، فيتوقف روبوت التبعيات عن الإبلاغ عن تلك التنبيهات الأمنية مقابل الإصدار المثبَّت. ويُزال التصحيح حين يتضمنه إصدار. وتحمل zlib و jpegturbo و expat إصلاحات أمنية من المشروع الأصلي بهذه الطريقة.',
    'Files copied into the build folder before configure, each to the paths it lists. GDAL adds an empty `.cpp` this way, which makes the linker include object files it would miss.':
        'ملفات تُنسخ إلى مجلد البناء قبل التهيئة، كلٌّ منها إلى المسارات التي يسردها. وبهذه الطريقة يضيف GDAL ملف `.cpp` فارغًا، يجعل الرابط (linker) يتضمن ملفات كائنات كان سيفوّتها.',
    'Files shipped beside the built artifacts, each to the paths it lists under the output folder. OpenSSL ships its CA bundle this way.':
        'ملفات تُرفق بالملفات المبنية، كلٌّ منها إلى المسارات التي يسردها تحت مجلد الإخراج. وبهذه الطريقة يرفق OpenSSL حزمة شهادات CA الخاصة به.',
    Lifecycle: 'دورة الحياة',
    'Changes `state` once, after the configuration loads and before any target builds. Most packages never need it.':
        'يغيّر `state` مرة واحدة، بعد تحميل الإعدادات وقبل بناء أي هدف. ولا تحتاج إليه معظم الحزم أبدًا.',
    "Commands run before CMake's configure step, as an autotools project regenerates its configure script after `replaceList` changes it.":
        'أوامر تُشغَّل قبل خطوة التهيئة في CMake، كما يعيد مشروع autotools توليد نص التهيئة البرمجي بعد أن يغيّره `replaceList`.',
    'How the CLI uses these hooks': 'كيف يستخدم CLI هذه الخطافات',
    'For each platform package (`-wasm`, `-android`, `-ios` and the rest), the build:':
        'لكل حزمة منصة (`-wasm` و `-android` و `-ios` والبقية)، يقوم البناء بما يلي:',
    "Reads the package's `nativeVersion` from `package.json`.": 'يقرأ `nativeVersion` الخاص بالحزمة من `package.json`.',
    'Calls `getURL(version)` to populate `state.config.paths.build`, then each of `getMirrors(version)` in turn while a download fails or misses the `sha256`.':
        'يستدعي `getURL(version)` لملء `state.config.paths.build`، ثم كل عنوان من `getMirrors(version)` بالترتيب ما دام التنزيل يفشل أو لا يطابق `sha256`.',
    "Builds it: with `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; with `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.":
        "يبنيها: مع `buildType: 'cmake'`، `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`؛ ومع `buildType: 'configure'`، `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.",
    'Collects artifacts (`.a`, `include/`, …) into `state.config.paths.output`.':
        'يجمع الملفات المبنية (`.a` و `include/` وغيرها) في `state.config.paths.output`.',
};
