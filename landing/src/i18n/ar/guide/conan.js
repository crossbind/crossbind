// The guide's "ConanCenter" page (src/guide/pages/conan.js) in Arabic, keyed by its English.
export default {
    ConanCenter: 'ConanCenter',
    'Import a C or C++ library from ConanCenter with the conan: scheme, built from source by crossbind.':
        'استيراد مكتبة C أو C++\u200e من ConanCenter باستخدام مخطط conan:\u200e فيبنيها crossbind من المصدر.',
    "Declare a ConanCenter package in `conan({ … })` in `crossbind.config.js` and import its headers with the `conan:` prefix. crossbind builds the package from source, links it statically and binds the header like a prebuilt library's.":
        'تُعلَن حزمة من ConanCenter في `conan({ … })` في `crossbind.config.js`، وتُستورد ملفات الرأس الخاصة بها بالبادئة `conan:`. يبني crossbind الحزمة من المصدر، ويربطها ربطًا ثابتًا، ويتيح ملف الرأس كما يتيح ملف مكتبة مبنية مسبقًا.',
    'What you need': 'ما يلزم',
    'With the default Docker runner, web, Android, Linux and Windows builds need nothing installed: the images carry Conan. iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH`. The first build of a package needs the network.':
        'مع مشغّل Docker الافتراضي، لا تحتاج عمليات البناء للويب و Android و Linux و Windows إلى تثبيت أي شيء: فالصور تحمل Conan. أما حزم iOS و macOS فتُبنى على جهاز Mac لديك باستخدام Xcode مع أي مشغّل، لذا تحتاج إلى Conan 2.19 أو أحدث و CMake في `PATH`. ويحتاج البناء الأول للحزمة إلى الشبكة.',
    'Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`; Android, Linux and Windows packages cannot build there.':
        'مع `RUNNER=local`، تحتاج عمليات بناء الويب إلى Conan 2.19 أو أحدث، و Emscripten، و CMake في `PATH`؛ ولا يمكن بناء حزم Android و Linux و Windows هناك.',
    'Declare the package': 'إعلان الحزمة',
    "`crossbind add @crossbind/extension-conan` installs conan and lists it; its call holds what `conan:` imports. The key is the Conan package name; the value is a version, a Conan version range, or `{ version, options }` with the recipe's options as strings, numbers or booleans.":
        'يثبّت `crossbind add @crossbind/extension-conan` الملحق conan ويدرجه؛ ويحمل استدعاؤه ما يستورده `conan:`. والمفتاح هو اسم حزمة Conan؛ والقيمة إصدار، أو نطاق إصدارات Conan، أو `{ version, options }` مع خيارات الوصفة كنصوص أو أرقام أو قيم منطقية.',
    '`shared` cannot be set: every package links statically.': 'لا يمكن تعيين `shared`: فكل حزمة تُربط ربطًا ثابتًا.',
    'Import a header': 'استيراد ملف رأس',
    "`conan:<package>/<header>` names a header in the package's include folder, subfolders included: `conan:libxml2/libxml/parser.h`. Importing a package that `conan({ … })` does not declare fails the build. A package another one requires (zlib under libpng) is built and linked either way; declare it to import it too. A library your project lists may declare packages to conan as well: each builds once, as your project declares it, or else at the highest version where the options agree.":
        'يسمّي `conan:<package>/<header>` ملف رأس في مجلد include الخاص بالحزمة، بما في ذلك المجلدات الفرعية: `conan:libxml2/libxml/parser.h`. واستيراد حزمة لا يعلنها `conan({ … })` يُفشل البناء. والحزمة التي تتطلبها حزمة أخرى (zlib تحت libpng) تُبنى وتُربط في كل الأحوال؛ أعلنها لتستوردها أيضًا. ويمكن أيضًا لمكتبة يدرجها مشروعك أن تعلن حزمًا للملحق conan: تُبنى كل منها مرة واحدة، كما يعلنها مشروعك، وإلا فبأعلى إصدار تتوافق فيه الخيارات.',
    'The header binds like any [library header](/guide/cpp/#imports). Without a bundler, Node.js resolves `conan:` imports through the hooks `crossbind build -o node` writes ([Node.js](/guide/node/)).':
        'يُتاح ملف الرأس كأي [ملف رأس مكتبة](/guide/cpp/#imports). ودون أداة تجميع، يحل Node.js عمليات استيراد `conan:` عبر الخطافات التي يكتبها `crossbind build -o node` ([Node.js](/guide/node/)).',
    'Through your own header': 'عبر ملف رأس خاص بك',
    "Every package's headers are on your native include path, so your own header can use them. That is also how to reach what cannot bind directly, such as templates and header-only libraries:":
        'ملفات الرأس لكل حزمة موجودة في مسار التضمين الأصلي لديك، لذا يمكن لملف الرأس الخاص بك استخدامها. وهذه أيضًا طريقة الوصول إلى ما لا يمكن إتاحته مباشرةً، كالقوالب والمكتبات المكوّنة من ملفات رأس فقط:',
    "An exception thrown inside a package, such as libfmt's `fmt::format_error`, reaches your `catch`. Your sources compile with the defines a recipe declares for its users, such as libcurl's `CURL_STATICLIB` on Windows.":
        'الاستثناء الذي يُرمى داخل حزمة، مثل `fmt::format_error` في libfmt، يصل إلى `catch` لديك. وتُحوَّل مصادرك برمجيًا مع التعريفات (defines) التي تعلنها الوصفة لمستخدميها، مثل `CURL_STATICLIB` في libcurl على Windows.',
    'React Native and Node.js': 'React Native و Node.js',
    "The same imports work in a React Native app on Android and iOS. Android packages build for API level 33: in an app with a lower `minSdkVersion`, a package that calls a newer libc function fails to link. iOS packages build for iOS 15.1, device and simulator, and the `react-native-crossbind` pod links their archives; Metro reads Android's headers for arm64-v8a, so those packages build even for an app that builds x86_64 alone. The native build installs the packages before Metro bundles the bridges, and a Metro server started before that first build picks them up once they are staged.":
        'تعمل عمليات الاستيراد نفسها في تطبيق React Native على Android و iOS. وتُبنى حزم Android لمستوى API 33: ففي تطبيق قيمة `minSdkVersion` فيه أقل، تفشل في الربط الحزمة التي تستدعي دالة libc أحدث. وتُبنى حزم iOS لنظام iOS 15.1، للجهاز والمحاكي، وتربط حزمة CocoaPods المسماة `react-native-crossbind` أرشيفاتها؛ ويقرأ Metro ملفات الرأس الخاصة بنظام Android لمعمارية arm64-v8a، لذا تُبنى تلك الحزم حتى لتطبيق لا يُبنى إلا لمعمارية x86_64. ويثبّت البناء الأصلي الحزم قبل أن يجمّع Metro الجسور، وخادم Metro الذي بدأ قبل ذلك البناء الأول يلتقطها حين تُجهَّز.',
    'A [Node.js addon](/guide/node/#addon) for macOS, Linux or Windows links the packages for its target, with the system libraries their recipes ask for. Their symbols stay inside the addon, so they never clash with the zlib and OpenSSL that Node.js exports.':
        'تربط [إضافة Node.js](/guide/node/#addon) لنظام macOS أو Linux أو Windows الحزم الخاصة بهدفها، مع مكتبات النظام التي تطلبها وصفاتها. وتبقى رموزها (symbols) داخل الإضافة، فلا تتعارض أبدًا مع zlib و OpenSSL اللتين يصدّرهما Node.js.',
    'What a build does': 'ما يفعله البناء',
    "Packages install as a build starts: Vite's and Rollup's `buildStart`, Webpack's and Rspack's `beforeRun` and `watchRun`, `crossbind build`, and a React Native app's Gradle or Xcode build each run `conan install` for every release target they need, with a profile crossbind writes from its own toolchain:":
        'تُثبَّت الحزم عند بدء البناء: إذ يشغّل كلٌّ من `buildStart` في Vite و Rollup، و `beforeRun` و `watchRun` في Webpack و Rspack، و `crossbind build`، وبناء Gradle أو Xcode لتطبيق React Native، الأمرَ `conan install` لكل هدف إصدار يحتاجه، بملف تعريف يكتبه crossbind من سلسلة أدواته الخاصة:',
    Target: 'الهدف',
    Built: 'مكان البناء',
    With: 'الأدوات',
    wasm: 'wasm',
    'in the web image': 'في صورة web',
    "the image's `emcc`, `-fwasm-exceptions -msimd128`, `-pthread` on `mt`, `-sMEMORY64=1` on wasm64":
        '`emcc` الخاص بالصورة، و `-fwasm-exceptions -msimd128`، و `-pthread` مع `mt`، و `-sMEMORY64=1` مع wasm64',
    Android: 'Android',
    'in the android image': 'في صورة android',
    "its NDK through the NDK's own CMake toolchain, API level 33 and `c++_static`":
        'حزمة NDK الخاصة بها عبر سلسلة أدوات CMake الخاصة بحزمة NDK، ومستوى API 33، و `c++_static`',
    iOS: 'iOS',
    'on your Mac': 'على جهاز Mac الخاص بك',
    'the clang and archive tools of `/Applications/Xcode.app`, arm64, iOS 15.1 and `libc++`':
        'أداة clang وأدوات الأرشفة من `/Applications/Xcode.app`، و arm64، و iOS 15.1، و `libc++`',
    'Linux addons': 'إضافات Linux',
    'in the linux image': 'في صورة linux',
    'clang against the glibc 2.28 or musl sysroot, with `libc++`, `-fPIC` and `-pthread`':
        'أداة clang مع sysroot الخاص بمكتبة glibc 2.28 أو musl، مع `libc++` و `-fPIC` و `-pthread`',
    'macOS addons': 'إضافات macOS',
    'the clang `xcode-select` picks, for macOS 11.0, with `libc++` and `-pthread`':
        'أداة clang التي يختارها `xcode-select`، لنظام macOS 11.0، مع `libc++` و `-pthread`',
    'Windows addons': 'إضافات Windows',
    'in the windows image': 'في صورة windows',
    'llvm-mingw clang, with `libc++` and `-pthread`': 'أداة clang من llvm-mingw، مع `libc++` و `-pthread`',
    "Each matches the archives of crossbind's own libraries, and every package links in statically. On a Mac, Conan finds Xcode's `ar`, `nm`, `ranlib` and `strip` ahead of any on your `PATH`, such as Homebrew's binutils, whose archives Apple's linker cannot read, and CMake and pkg-config leave out what Homebrew and MacPorts installed.":
        'يطابق كلٌّ منها أرشيفات مكتبات crossbind نفسها، وتُربط كل حزمة ربطًا ثابتًا. وعلى جهاز Mac، يجد Conan الأدوات `ar` و `nm` و `ranlib` و `strip` من Xcode قبل أي أدوات في `PATH` لديك، مثل binutils من Homebrew، التي لا يستطيع برنامج الربط لدى Apple قراءة أرشيفاتها، ويستبعد CMake و pkg-config ما ثبّته Homebrew و MacPorts.',
    'ConanCenter publishes no binaries for these toolchains, so the first build of a package compiles it from source, slower in the android image, which runs emulated on Apple silicon. crossbind copies each package to `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, the layout of a prebuilt library, and links it like one. Built packages stay in `~/.crossbind/cache/conan/store`, shared by every project (`~/.crossbind/cache/conan-local/store` for iOS, macOS and `RUNNER=local`). A target installs again only when the packages declared to conan, the toolchain or `conan.lock` change. A debug build links the release archives. Where the headers of a package change with `NDEBUG`, as those of joltphysics do, that build compiles your code with `NDEBUG` too and says so. `assert()` is off then: a file that needs it puts `#undef NDEBUG` and `#include <cassert>` after the headers of the package.':
        'لا ينشر ConanCenter ملفات ثنائية لسلاسل الأدوات هذه، لذا يحوّل البناء الأول للحزمة كودها برمجيًا من المصدر، وهو أبطأ في صورة android التي تعمل بالمحاكاة على Apple silicon. وينسخ crossbind كل حزمة إلى `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`، وهو تخطيط المكتبة المبنية مسبقًا، ويربطها مثلها. وتبقى الحزم المبنية في `~/.crossbind/cache/conan/store`، مشتركة بين كل المشاريع (`~/.crossbind/cache/conan-local/store` لنظامي iOS و macOS ولوضع `RUNNER=local`). ولا يعيد الهدف التثبيت إلا عند تغيّر الحزم المعلنة لأداة conan أو سلسلة الأدوات أو `conan.lock`. ويربط بناء التصحيح أرشيفات الإصدار (release). وحين تتغيّر ترويسات حزمة بحسب `NDEBUG`، كما في joltphysics، يحوّل هذا البناء كودك برمجيًا مع `NDEBUG` أيضًا ويذكر ذلك. عندها يتعطّل `assert()`: والملف الذي يحتاج إليه يضع `#undef NDEBUG` و `#include <cassert>` بعد ترويسات الحزمة.',
    "Each install writes Conan's whole log to `.crossbind/conan/logs/<target>.log`; a failed one also prints its end.":
        'يكتب كل تثبيت سجل Conan كاملًا في `.crossbind/conan/logs/<target>.log`؛ ويطبع التثبيت الفاشل نهايته أيضًا.',
    'What a recipe can reach': 'ما يمكن أن تصل إليه الوصفة',
    "A recipe is Python that runs the package's own build system, so crossbind fences it in as far as the runner allows:":
        'الوصفة كود Python يشغّل نظام البناء الخاص بالحزمة، لذا يحصرها crossbind بقدر ما يسمح المشغّل:',
    'Each `conan install` gets a work directory and a Conan home of its own, deleted when it ends: plugins, hooks, remotes or settings a recipe writes never reach the next install.':
        'يحصل كل `conan install` على مجلد عمل ومجلد Conan رئيسي خاصين به، يُحذفان عند انتهائه: فالمكوّنات الإضافية أو الخطافات أو المستودعات البعيدة أو الإعدادات التي تكتبها الوصفة لا تصل أبدًا إلى التثبيت التالي.',
    'In the default Docker runner the container sees the package store and that work directory, not your project, and every path it reports back is checked before anything is copied. A [remote runner](/guide/remote-builds/) sends back only the built packages.':
        'في مشغّل Docker الافتراضي، ترى الحاوية مخزن الحزم ومجلد العمل ذاك، لا مشروعك، ويُتحقق من كل مسار تعيده قبل نسخ أي شيء. ولا يعيد [المشغّل البعيد](/guide/remote-builds/) إلا الحزم المبنية.',
    'The store is shared and writable, so a recipe built for one project can change what another later takes from it. Delete `~/.crossbind/cache/conan/store` to build every package again.':
        'المخزن مشترك وقابل للكتابة، لذا يمكن لوصفة بُنيت لمشروع ما أن تغيّر ما يأخذه منه مشروع آخر لاحقًا. ولإعادة بناء كل حزمة، يُحذف `~/.crossbind/cache/conan/store`.',
    'Under `RUNNER=local`, and for iOS and macOS on any runner, recipes run on your machine with your permissions.':
        'مع `RUNNER=local`، ومن أجل iOS و macOS مع أي مشغّل، تعمل الوصفات على جهازك بصلاحياتك.',
    'The lockfile': 'ملف القفل (lockfile)',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it; delete it to resolve every version again.':
        'يكتب التثبيت الأول `conan.lock` بجوار `crossbind.config.js`. ويثبّت الإصدار ومراجعة الوصفة لكل حزمة: ويُنصح بإيداعه (commit). وتتبعه عمليات التثبيت اللاحقة؛ ولحل كل إصدار من جديد، يُحذف.',
    TypeScript: 'TypeScript',
    'Each `conan:` import is typed by a declaration in `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes; a tsconfig with its own `include` needs `.crossbind/conan/types/**/*.d.ts` in it. The types list every function of the header, but only the ones you import are compiled in.':
        'يحصل كل استيراد `conan:` على أنواعه من تصريح في `.crossbind/conan/types/`، الذي يضمّه `@crossbind/typescript-config`؛ أما ملف tsconfig الذي له `include` خاص به فيحتاج إلى `.crossbind/conan/types/**/*.d.ts` فيه. وتسرد الأنواع كل دالة في ملف الرأس، لكن لا يُضمَّن عند التحويل البرمجي إلا ما يُستورد.',
    Licenses: 'التراخيص',
    '`crossbind licenses` lists every Conan package of the build with its license, source and license texts. It reads what the last build installed, so on a fresh checkout build first ([CLI](/reference/cli/licenses/)).':
        'يسرد `crossbind licenses` كل حزمة Conan في البناء مع ترخيصها ومصدرها ونصوص تراخيصها. ويقرأ ما ثبّته آخر بناء، لذا يُبنى المشروع أولًا في نسخة جديدة من المستودع ([CLI](/reference/cli/licenses/)).',
    Limits: 'القيود',
    'No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'لا دعم لنظام WASI: ليس لدى Conan هدف WASI، لذا يتوقف `crossbind build -p wasi` ما دام conan مدرجًا.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails with Conan's own error; its options can often switch the failing part off.":
        'الوصفة التي لا تُبنى لأداة Emscripten أو NDK أو iOS أو macOS أو sysroot لنظام Linux أو llvm-mingw تفشل بخطأ Conan نفسه؛ وكثيرًا ما تستطيع خياراتها تعطيل الجزء الفاشل.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added.":
        'لا تربط عمليات بناء الويب و React Native إلا أرشيفات الحزمة نفسها: فلا تُضاف مكتبات النظام وأطر Apple التي تطلبها وصفتها.',
    "A header binds as far as a prebuilt library's does: C APIs bind, variadic functions when imported by name, templates do not.":
        'يُتاح ملف الرأس بالقدر الذي يُتاح به ملف رأس مكتبة مبنية مسبقًا: تُتاح واجهات C، والدوال متغيّرة عدد الوسائط حين تُستورد بالاسم، أما القوالب فلا.',
    'Packages come from ConanCenter only; another remote, or a login to one, is not supported.':
        'تأتي الحزم من ConanCenter فقط؛ ولا يُدعم مستودع بعيد آخر، ولا تسجيل الدخول إلى مستودع.',
};
