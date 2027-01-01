// The reference's "conan()" page (src/reference/pages/extension-options/conan.js) in Arabic, keyed by its English.
export default {
    'conan()': 'conan()\u200e',
    'The options of conan(), what a recipe can reach, conan.lock, types, licenses and limits.':
        'خيارات conan()\u200e، وما يمكن أن تصل إليه الوصفة، و conan.lock، والأنواع، والتراخيص، والحدود.',
    '`conan()` gives a project the C and C++ packages of ConanCenter. This page lists what it needs, what a recipe can reach, its lock file, the types it binds, the licenses it reports and its limits.':
        'يعطي `conan()` المشروع حزم C و C++\u200e من ConanCenter. وتسرد هذه الصفحة ما يحتاج إليه، وما يمكن أن تصل إليه الوصفة، وملف القفل (lockfile) الخاص به، والأنواع التي يربطها، والتراخيص التي يذكرها، وحدوده.',
    Options: 'الخيارات',
    '`conan({ … })` takes the packages `conan:` imports, each by its Conan package name:':
        'يأخذ `conan({ … })` الحزم التي تستوردها استيرادات `conan:`، كلًّا باسم حزمتها في Conan:',
    'A value is a version, a Conan version range, or `{ version, options, cmake }`. `options` holds options the recipe defines. `cmake` holds CMake variables for what the recipe has no option for, as in `cmake: { HDF5_ENABLE_THREADS: false }`.':
        'القيمة إصدار، أو نطاق إصدارات Conan، أو `{ version, options, cmake }`. يحمل `options` خيارات تعرّفها الوصفة، ويحمل `cmake` متغيرات CMake لما لا خيار له في الوصفة، مثل `cmake: { HDF5_ENABLE_THREADS: false }`.',
    "Where the project links the zlib port, as `gdal()` and `tiff()` do, packages that require zlib are built against it, at the port's version.":
        'حين يربط المشروع مكتبة zlib المنقولة، كما يفعل `gdal()` و `tiff()`، تُبنى الحزم التي تتطلب zlib عليها وبإصدارها.',
    "A library or an extension the project uses may declare packages of its own the same way, as gdal's `jpeg2000` feature declares openjpeg. Each package is installed once: the project's own declaration wins, else the highest version where their options agree, which a line says; options that differ stop the build until the project declares the package.":
        'ويمكن لمكتبة أو ملحق يستخدمه المشروع أن يعلن حزمًا خاصة به بالطريقة نفسها، كما تعلن ميزة `jpeg2000` في gdal حزمة openjpeg. وتُثبَّت كل حزمة مرة واحدة: فإعلان المشروع نفسه هو المعتمد، وإلا فأعلى إصدار حيث تتفق خياراتها، وهو ما يذكره سطر؛ أما الخيارات المختلفة فتوقف البناء حتى يعلن المشروع الحزمة.',
    'An option the recipe does not have stops the build after `conan install`. A default option the recipe drops for a target, as zlib drops `fPIC` on Windows, is skipped there.':
        'والخيار الذي ليس في الوصفة يوقف البناء بعد `conan install`. والخيار الافتراضي الذي تُسقطه الوصفة لهدف ما، كما تُسقط zlib الخيار `fPIC` على Windows، يُتجاوز هناك.',
    "`conan:<package>/<header>` names a header under the package's include directory, subdirectories included: `conan:libxml2/libxml/parser.h`.":
        'يسمّي `conan:<package>/<header>` ملف رأس تحت مجلد include الخاص بالحزمة، بما فيه المجلدات الفرعية: `conan:libxml2/libxml/parser.h`.',
    'Importing a package that `conan({ … })` does not declare fails the build. A package that another one requires, as zlib under libpng, is built and linked either way, and importable once it is declared.':
        'واستيراد حزمة لا يعلنها `conan({ … })` يُفشل البناء. والحزمة التي تتطلبها حزمة أخرى، مثل zlib تحت libpng، تُبنى وتُربط في الحالتين، ويمكن استيرادها بعد إعلانها.',
    'A `conan:` import in a project that does not list conan stops the build, naming `crossbind add @crossbind/extension-conan`.':
        'واستيراد `conan:` في مشروع لا يسرد conan يوقف البناء، مسمّيًا `crossbind add @crossbind/extension-conan`.',
    '`shared` is not an option you can set: every package links statically into the module.':
        'ليس `shared` خيارًا يمكن تعيينه: إذ تُربط كل حزمة ربطًا ثابتًا في الوحدة.',
    Requirement: 'المتطلبات',
    'With the default Docker runner, web, Android, Linux addon and Windows addon builds need nothing installed: the toolchain images carry Conan (2.33, from image family 1.0.11). iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH` (`brew install conan`, or `pipx install conan`); a Conan release older than your Xcode still takes its clang. `crossbind doctor` says whether the `conan` on the `PATH` does. The first build of a package needs the network, for ConanCenter and the sources its recipe downloads.':
        'مع مشغّل Docker الافتراضي، لا تحتاج عمليات بناء الويب و Android وإضافات Node.js لنظامي Linux و Windows إلى تثبيت أي شيء: فصور سلسلة الأدوات تحمل Conan، بالإصدار 2.33 من عائلة الصور 1.0.11. أما حزم iOS و macOS فتُبنى على جهاز Mac لديك باستخدام Xcode مع أي مشغّل، لذا تحتاج إلى Conan 2.19 أو أحدث و CMake في `PATH` (`brew install conan`، أو `pipx install conan`)؛ ويظل إصدار Conan الأقدم من Xcode لديك يأخذ clang الخاص به. ويذكر `crossbind doctor` هل يفعل ذلك `conan` الموجود في `PATH`. ويحتاج البناء الأول للحزمة إلى الشبكة، من أجل ConanCenter والمصادر التي تنزّلها وصفتها.',
    "Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`. Android, Linux and Windows packages are refused there: they need the images' NDK, sysroots and llvm-mingw.":
        'مع `RUNNER=local`، تحتاج عمليات بناء الويب إلى Conan 2.19 أو أحدث، و Emscripten، و CMake في `PATH`. وتُرفض حزم Android و Linux و Windows هناك: إذ تحتاج إلى NDK وأدوات sysroot و llvm-mingw الموجودة في الصور.',
    'What a recipe can reach': 'ما يمكن أن تصل إليه الوصفة',
    "A recipe is Python, and it runs the package's own build system. crossbind keeps that away from everything else:":
        'الوصفة كود Python، وهي تشغّل نظام البناء الخاص بالحزمة. ويُبقي crossbind ذلك بعيدًا عن كل ما عداه:',
    "Every `conan install` gets a work directory and a Conan home of its own, both deleted when it ends. Plugins, hooks, remotes or settings a recipe writes there never reach the next install, and no remote login carries over: packages come from ConanCenter, Conan's default remote.":
        'يحصل كل `conan install` على مجلد عمل ومجلد Conan رئيسي خاصين به، يُحذفان كلاهما عند انتهائه. فالمكوّنات الإضافية أو الخطافات أو المستودعات البعيدة أو الإعدادات التي تكتبها الوصفة هناك لا تصل أبدًا إلى التثبيت التالي، ولا ينتقل أي تسجيل دخول إلى مستودع بعيد: إذ تأتي الحزم من ConanCenter، المستودع البعيد الافتراضي في Conan.',
    "With the default `RUNNER=docker`, the container sees the package store and that work directory, not your project. What it reports back is checked before anything is copied: names and library names must be plain names, and every path, links followed, must stay inside the package's own folder in the store.":
        'مع القيمة الافتراضية `RUNNER=docker`، ترى الحاوية مخزن الحزم ومجلد العمل ذاك، لا مشروعك. ويُتحقق مما تعيده قبل نسخ أي شيء: فيجب أن تكون الأسماء وأسماء المكتبات أسماء بسيطة، وأن يبقى كل مسار، بعد تتبّع الروابط، داخل مجلد الحزمة الخاص في المخزن.',
    'A define a recipe declares for the code that uses it reaches your compile as one argument, and only as a plain name with a plain value (letters, digits and `_`, and `. + - / , :` in the value); any other is left out, with a notice.':
        'والتعريف (define) الذي تعلنه الوصفة للكود الذي يستخدمها يصل إلى تحويلك البرمجي كوسيط واحد، ولا يصل إلا كاسم بسيط بقيمة بسيطة (أحرف وأرقام و `_`، و `. + - / , :` في القيمة)؛ وأي تعريف آخر يُستبعد، مع تنبيه.',
    "The store itself is shared and writable: a recipe built for one project can change what another project later takes from it, as a crate's build script can change cargo's registry cache. Delete `~/.crossbind/cache/conan/store` to build every package again.":
        'والمخزن نفسه مشترك وقابل للكتابة: إذ يمكن لوصفة بُنيت لمشروع ما أن تغيّر ما يأخذه منه مشروع آخر لاحقًا، كما يمكن لنص البناء البرمجي (build script) لحزمة crate أن يغيّر ذاكرة التخزين المؤقت لسجل cargo. ولإعادة بناء كل حزمة، يُحذف `~/.crossbind/cache/conan/store`.',
    'With `CROSSBIND_RUNNER=docker-exec`, conan runs in the long-lived container the runner starts for the workspace.':
        'مع `CROSSBIND_RUNNER=docker-exec`، تعمل أداة conan في الحاوية طويلة العمر التي يبدؤها المشغّل لمساحة العمل.',
    "With `RUNNER=remote`, conan runs on the runner of the package's image: the work directory travels, sources and build folders stay on the runner, and the built packages come back into the local store ([Remote builds](/guide/remote-builds/)).":
        'مع `RUNNER=remote`، يعمل conan على مشغّل صورة الحزمة: فينتقل مجلد العمل، وتبقى المصادر ومجلدات البناء على المشغّل، وتعود الحزم المبنية إلى المخزن المحلي ([عمليات البناء البعيدة](/guide/remote-builds/)).',
    'With `RUNNER=local`, and for iOS and macOS whatever the runner, recipes run on your machine with your permissions, like any other host build.':
        'مع `RUNNER=local`، ومن أجل iOS و macOS أيًّا كان المشغّل، تعمل الوصفات على جهازك بصلاحياتك، مثل أي بناء آخر على الجهاز المضيف.',
    'conan.lock': 'conan.lock',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it and add requirements it does not list yet; delete it to resolve every version again.':
        'يكتب التثبيت الأول `conan.lock` بجوار `crossbind.config.js`. ويثبّت الإصدار ومراجعة الوصفة لكل حزمة: ويُنصح بإيداعه (commit). وتتبعه عمليات التثبيت اللاحقة وتضيف المتطلبات التي لا يسردها بعد؛ ولحل كل إصدار من جديد، يُحذف.',
    Types: 'الأنواع',
    "Each `conan:` import is typed by an ambient module, `declare module 'conan:zlib/zlib.h'`, under `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes (see [TypeScript](/reference/js/typescript/)).":
        "يُعطى كل استيراد `conan:` أنواعه عبر وحدة محيطة (ambient module)، `declare module 'conan:zlib/zlib.h'`، تحت `.crossbind/conan/types/`، الذي يتضمنه `@crossbind/typescript-config` (والتفاصيل في [TypeScript](/reference/js/typescript/)).",
    "The declarations list every bindable function of the header, even before the app imports it; only the imported ones are compiled in. A package's `ignoredDeclarations` still apply.":
        'وتسرد التصريحات كل دالة قابلة للربط في ملف الرأس، حتى قبل أن يستوردها التطبيق؛ ولا تُضمَّن في التحويل البرمجي إلا الدوال المستوردة. ويظل `ignoredDeclarations` الخاص بالحزمة ساريًا.',
    Licenses: 'التراخيص',
    "`crossbind licenses` lists every Conan package of the build with the license its recipe declares (a recipe's list as all of them, joined with `AND`), the source URL and SHA-256 the recipe downloads, and the license texts the package ships. The SBOM names it `pkg:conan/<package>@<version>`. It reads what the last build installed, so on a fresh checkout build first; until then it stops with an error instead of leaving the packages out.":
        'يسرد `crossbind licenses` كل حزمة Conan في البناء مع الترخيص الذي تعلنه وصفتها (وقائمة الوصفة تُعدّ كلها معًا، مربوطة بالعامل `AND`)، وعنوان URL للمصدر الذي تنزّله الوصفة وقيمة SHA-256 الخاصة به، ونصوص التراخيص التي تحملها الحزمة. وتسمّيها قائمة SBOM بالصيغة `pkg:conan/<package>@<version>`. ويقرأ ما ثبّته آخر بناء، لذا يُبنى المشروع أولًا في نسخة جديدة من المستودع؛ وحتى ذلك الحين يتوقف بخطأ بدلًا من إسقاط الحزم من القائمة.',
    Limits: 'القيود',
    'No WASI builds: Conan has no WASI target at all, so `-p wasi` stops while conan is listed.':
        'لا أبنية لنظام WASI: إذ ليس لدى Conan أي هدف WASI على الإطلاق، لذا يتوقف `-p wasi` ما دام conan مسرودًا.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails the build with Conan's own error. The recipe's options can often switch the failing part off.":
        'الوصفة التي لا تُبنى لأداة Emscripten أو NDK أو iOS أو macOS أو sysroot لنظام Linux أو llvm-mingw تُفشل البناء بخطأ Conan نفسه. وكثيرًا ما تستطيع خيارات الوصفة تعطيل الجزء الفاشل.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added, so a package that needs one there stops the build at its symbols.":
        'لا تربط عمليات بناء الويب و React Native إلا أرشيفات الحزمة نفسها: فلا تُضاف مكتبات النظام وأطر عمل Apple التي تطلبها وصفتها، لذا فالحزمة التي تحتاج إلى أحدها هناك توقف البناء عند رموزها.',
    "A header binds as far as a prebuilt library's headers do ([C++ types](/reference/bindings/cpp/)): C APIs bind, and variadic functions such as `gzprintf` when imported by name; templates do not.":
        'يرتبط ملف الرأس بالقدر الذي ترتبط به ملفات رأس المكتبة المبنية مسبقًا ([أنواع C++\u200e](/reference/bindings/cpp/)): فترتبط واجهات C البرمجية، والدوال متغيّرة عدد الوسائط مثل `gzprintf` حين تُستورد بالاسم؛ أما القوالب فلا.',
    'Packages come from ConanCenter only; another remote or a login to one is not supported.':
        'تأتي الحزم من ConanCenter فقط؛ ولا يُدعم مستودع بعيد آخر، ولا تسجيل الدخول إلى مستودع.',
};
