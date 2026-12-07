// The guide's "Publishing packages" page (src/guide/pages/publishing.js) in Arabic, keyed by its English.
export default {
    'Publishing packages': 'نشر الحزم',
    'Ship your own C, C++ or Rust to npm as prebuilt packages for every platform, the way the ports are built.':
        'نشر كود C أو C++\u200e أو Rust الخاص بك على npm كحزم مبنية مسبقًا لكل منصة، بالطريقة التي تُبنى بها المكتبات المنقولة.',
    'A crossbind package is an npm package that apps list in their `extensions`, by the function its `crossbind.extension.js` exports. You build it once per platform and publish the libraries; apps link them without compiling your code. Every `@crossbind/port-*` package is made this way.':
        'حزمة crossbind هي حزمة npm تدرجها التطبيقات في `extensions` الخاصة بها، عبر الدالة التي يصدّرها `crossbind.extension.js` الخاص بها. تبنيها مرة لكل منصة وتنشر المكتبات؛ وتربطها التطبيقات دون ترجمة كودك. وكل حزمة `@crossbind/port-*` مصنوعة بهذه الطريقة.',
    'Package types': 'أنواع الحزم',
    'The default. Compiled libraries per platform under `dist/prebuilt/`, so the app compiles nothing of yours. The ports are prebuilt, and so is what the rest of this page builds.':
        'الافتراضي. مكتبات محوّلة برمجيًا لكل منصة تحت `dist/prebuilt/`، فلا يحوّل التطبيق شيئًا من كودك. والمكتبات المنقولة مبنية مسبقًا، وكذلك ما تبنيه بقية هذه الصفحة.',
    "Your headers and sources, compiled in the app's own build.":
        'ملفات الرأس والمصادر الخاصة بك، تُحوَّل برمجيًا في بناء التطبيق نفسه.',
    "Your own `CMakeLists.txt`, with `paths.output: '.'`: the app adds it with `add_subdirectory` and builds it. Name the library target after the `CROSSBIND_LIB_NAME` the app's build passes in, since only that target's `PUBLIC` include directories reach the app.":
        "ملف `CMakeLists.txt` الخاص بك، مع `paths.output: '.'`: يضيفه التطبيق باستخدام `add_subdirectory` ويبنيه. ويُسمّى هدف المكتبة باسم `CROSSBIND_LIB_NAME` الذي يمرره بناء التطبيق، إذ لا تصل إلى التطبيق إلا مجلدات التضمين `PUBLIC` لذلك الهدف.",
    'A Rust crate built per platform; see [Rust crates](#rust).':
        'حزمة crate بلغة Rust تُبنى لكل منصة؛ والتفاصيل في [حزم Rust](#rust).',
    'Each C++ type has a template: `{create} -- my-lib Library Prebuilt`, with `Source` or `CMake` in place of `Prebuilt`.':
        'لكل نوع من أنواع C++\u200e قالب: `{create} -- my-lib Library Prebuilt`، مع `Source` أو `CMake` مكان `Prebuilt`.',
    'The package config': 'إعدادات الحزمة',
    "`export.libName` lists the archives the package ships, one per library (`['ssl', 'crypto']` for OpenSSL); it defaults to `general.name`. `paths.output` is the folder you publish. `cpp()` installs the package's headers beside them, and `cpp({ types: true })` writes one declaration file for them and points `package.json`'s `types` at it, so imports of `mylib/<header>.h` get types. The other `export` fields are in [Configuration](/guide/configuration/#export).":
        "يسرد `export.libName` الأرشيفات التي تضمها الحزمة، واحدًا لكل مكتبة (`['ssl', 'crypto']` لمكتبة OpenSSL)؛ وقيمته الافتراضية `general.name`. و `paths.output` هو المجلد الذي يُنشر. ويثبّت `cpp()` ملفات رأس الحزمة بجانبها، ويكتب `cpp({ types: true })` ملف تصريحات واحدًا لها ويوجّه `types` في `package.json` إليه، فتحصل عمليات استيراد `mylib/<header>.h` على الأنواع. وحقول `export` الأخرى في [الإعدادات](/guide/configuration/#export).",
    "A package's `targetSpecs` reach every app that depends on it: the `data` and `env` it declares ([Data files](/guide/assets/#packages)), and flags such as `binary.addonFlags` for a system library a Node.js addon must link, or `cmake.compileOptions` for a define your headers expect.":
        'يصل `targetSpecs` الخاص بالحزمة إلى كل تطبيق يعتمد عليها: قيم `data` و `env` التي يعلنها ([ملفات البيانات](/guide/assets/#packages))، وعلامات مثل `binary.addonFlags` لمكتبة نظام يجب أن تربطها إضافة Node.js، أو `cmake.compileOptions` لتعريف (define) تتوقعه ملفات الرأس لديك.',
    'Beside it, `crossbind.extension.js` makes the package a library apps list: its name, the contract it is written for, the package each platform links, here the package itself, and cpp, which its headers need in the apps that list it.':
        'وبجانبه، يجعل `crossbind.extension.js` الحزمة مكتبةً تدرجها التطبيقات: اسمها، والعقد الذي كُتبت له، والحزمة التي تربطها كل منصة، وهي هنا الحزمة نفسها، و cpp الذي تحتاجه ملفات رأسها في التطبيقات التي تدرجها.',
    'Point `package.json`\'s `crossbind.extension` at it, as `"crossbind": { "extension": "./crossbind.extension.js" }`, so `crossbind add mylib` finds it, and give the package the npm keyword `crossbind-extension`.':
        'وجّه `crossbind.extension` في `package.json` إليه، مثل `"crossbind": { "extension": "./crossbind.extension.js" }`، ليجده `crossbind add mylib`، وأعطِ الحزمة الكلمة المفتاحية `crossbind-extension` في npm.',
    'Build once per platform': 'البناء مرة لكل منصة',
    'Without `-e`, `crossbind build` makes only the libraries, which is what a package publishes: static archives, and shared libraries on Android. Run it for each platform you support; iOS and macOS build on a Mac, the rest in the toolchain images:':
        'دون `-e`، لا يصنع `crossbind build` إلا المكتبات، وهي ما تنشره الحزمة: أرشيفات ثابتة، ومكتبات مشتركة على Android. ويُشغَّل لكل منصة مدعومة؛ وتُبنى iOS و macOS على جهاز Mac، والباقي في صور سلسلة الأدوات:',
    'Each target gets a folder named `<platform>-<arch>-<runtime>-<buildType>`:':
        'يحصل كل هدف على مجلد باسم `<platform>-<arch>-<runtime>-<buildType>`:',
    "`dist/prebuilt/CMakeLists.txt` is how an app's build finds your libraries, and an import path after your package name resolves in the target's `include/`. An iOS build also writes `<libName>.xcframework` at the package root, and a `.podspec` beside it when the package has none.":
        'يجد بناء التطبيق مكتباتك عبر `dist/prebuilt/CMakeLists.txt`، ويُحل مسار الاستيراد بعد اسم حزمتك في `include/` الخاص بالهدف. ويكتب بناء iOS أيضًا `<libName>.xcframework` في جذر الحزمة، وملف `.podspec` بجواره إذا لم يكن للحزمة واحد.',
    "Publish `dist/`, the xcframework and the podspec, and keep `.crossbind/` out, as the ports' `.npmignore` does. A `prepublishOnly` script that runs the build keeps `npm publish` from shipping stale libraries.":
        'يُنشر `dist/` و xcframework و podspec، ويُستبعد `.crossbind/`، كما يفعل `.npmignore` في المكتبات المنقولة. والنص البرمجي `prepublishOnly` الذي يشغّل البناء يمنع `npm publish` من نشر مكتبات قديمة.',
    'One package, or a family': 'حزمة واحدة أو عائلة',
    'One package can carry every platform, as [lib-prebuilt-matrix](https://github.com/crossbind/crossbind/tree/main/examples/lib-prebuilt-matrix) does, but then every app downloads all of them. The ports split each library into a family instead: a meta package, `@crossbind/port-zlib`, with the shared recipe and config and the `crossbind.extension.js` apps list, whose `library.platforms` names one package per platform (`-wasm`, `-android`, `-ios`, `-darwin`, `-linux`, `-linuxmusl`, `-win32`, `-wasi`), each depending on the meta package and built with its own `crossbind build -p <platform>`.':
        'يمكن لحزمة واحدة أن تحمل كل المنصات، كما يفعل [lib-prebuilt-matrix](https://github.com/crossbind/crossbind/tree/main/examples/lib-prebuilt-matrix)، لكن كل تطبيق ينزّلها كلها حينئذ. أما المكتبات المنقولة فتقسّم كل مكتبة إلى عائلة: حزمة وصفية، `@crossbind/port-zlib`، فيها الوصفة والإعداد المشتركان و `crossbind.extension.js` الذي تدرجه التطبيقات، ويسمّي `library.platforms` فيه حزمة لكل منصة (`-wasm` و `-android` و `-ios` و `-darwin` و `-linux` و `-linuxmusl` و `-win32` و `-wasi`)، تعتمد كل منها على الحزمة الوصفية وتُبنى بأمر `crossbind build -p <platform>` الخاص بها.',
    "`general.alias` makes the variants one library to an app: every variant names the meta package there, so `@crossbind/port-zlib/zlib.h` resolves to the variant the target links. The config of zlib's wasm variant comes down to:":
        'يجعل `general.alias` المتغيّرات مكتبة واحدة في نظر التطبيق: يسمّي كل متغيّر الحزمة الوصفية هناك، فيُحل `@crossbind/port-zlib/zlib.h` إلى المتغيّر الذي يربطه الهدف. ويتلخص إعداد متغيّر wasm لـ zlib في:',
    "zlib writes the shared part once, in the meta package's `mergeConfig.mjs`, and each variant's config calls it; each variant's `crossbind.build.js` is one line, `export { default } from '@crossbind/port-zlib/build.mjs';`, re-exporting the recipe.":
        "تكتب zlib الجزء المشترك مرة واحدة، في `mergeConfig.mjs` الخاص بالحزمة الجامعة، وتستدعيه إعدادات كل متغيّر؛ و `crossbind.build.js` لكل متغيّر سطر واحد، `export { default } from '@crossbind/port-zlib/build.mjs';`، يعيد تصدير الوصفة.",
    "The meta package's `crossbind.extension.js` brings cpp with what SWIG needs to read zlib's headers: the public ones an app binds whole, and for a library whose headers are not self-contained the headers each needs first. They reach zlib's own headers alone ([C and C++ headers](/guide/configuration/#cpp)).":
        'يجلب `crossbind.extension.js` في الحزمة الرئيسية cpp مع ما يحتاجه SWIG لقراءة ملفات رأس zlib: الملفات العامة التي يتيحها التطبيق كاملةً، وفي مكتبة لا تكتفي ملفات رأسها بذاتها، الملفات التي يحتاجها كل منها أولًا. ولا يسري ذلك إلا على ملفات رأس zlib نفسها ([ملفات رأس C و C++](/guide/configuration/#cpp)).',
    'Wrapping an upstream project': 'تغليف مشروع أصلي',
    "To package a library you do not maintain, put a `crossbind.build.js` next to the config. `crossbind build` then downloads the tarball of the `nativeVersion` in `package.json`, checks its SHA-256, applies your patches and builds it with the upstream's own build system for each target. zlib's recipe, shortened:":
        'لتحزيم مكتبة يصونها غيرك، يوضع `crossbind.build.js` بجوار الإعدادات. فينزّل `crossbind build` أرشيف tarball للإصدار `nativeVersion` المذكور في `package.json`، ويتحقق من قيمة SHA-256 الخاصة به، ويطبّق تصحيحاتك، ويبنيه بنظام البناء الخاص بالمشروع الأصلي لكل هدف. وصفة zlib، مختصرة:',
    'Name the upstream tarball and pin it; a different download refuses to build.':
        'تسمية أرشيف tarball للمشروع الأصلي وتثبيته؛ فالتنزيل المختلف يرفض البناء.',
    "`'cmake'` (the default) or `'configure'` for autotools; `configureProgram` and `makePhases` adjust the two steps.":
        "`'cmake'` (الافتراضي) أو `'configure'` لأدوات autotools؛ ويضبط `configureProgram` و `makePhases` الخطوتين.",
    '`-D` flags or configure arguments, per target.': 'علامات `-D` أو وسائط configure، لكل هدف.',
    '`CFLAGS`, `LDFLAGS` and the like for the upstream build, as a list or a function of the target.':
        '`CFLAGS` و `LDFLAGS` وما شابهها لبناء المشروع الأصلي، كقائمة أو كدالة تأخذ الهدف.',
    'Upstream fixes the pinned release lacks, as the diffs upstream published; one that no longer applies stops the build.':
        'إصلاحات المشروع الأصلي التي يفتقر إليها الإصدار المثبَّت، كالفروق (diffs) التي نشرها المشروع الأصلي؛ والإصلاح الذي لم يعد ينطبق يوقف البناء.',
    "Patch the extracted source once, or each target's copy.": 'تصحيح المصدر المستخرج مرة واحدة، أو نسخة كل هدف.',
    "Add a file to the source before the build, or ship one in each target's folder.":
        'إضافة ملف إلى المصدر قبل البناء، أو تضمين ملف في مجلد كل هدف.',
    'Commands to run first, such as `autoreconf -fi`.': 'أوامر تُشغَّل أولًا، مثل `autoreconf -fi`.',
    'Link libraries the dependencies do not bring.': 'ربط مكتبات لا تجلبها التبعيات.',
    'Third-party code the upstream compiles in, per platform, so its license is listed and shipped.':
        'كود الجهات الخارجية الذي يضمّنه المشروع الأصلي عند التحويل البرمجي، لكل منصة، ليُدرج ترخيصه ويُضمَّن.',
    "The build already puts your native dependencies' include and library folders on `CFLAGS` and `LDFLAGS`; `depPaths.<libName>.header` and `.lib` name them per target for flags like GDAL's `-DZLIB_INCLUDE_DIR`. When a recipe builds a static library on Android, say so in the config with `targetSpecs: [{ platform: 'android', specs: { libType: 'static' } }]`, as zlib does, so apps link the archive instead of looking for a `.so`. Every argument: [crossbind-build.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-build.md).":
        "يضع البناء بالفعل مجلدات التضمين والمكتبات الخاصة بتبعياتك الأصلية في `CFLAGS` و `LDFLAGS`؛ ويسمّيها `depPaths.<libName>.header` و `.lib` لكل هدف من أجل علامات مثل `-DZLIB_INCLUDE_DIR` في GDAL. وحين تبني الوصفة مكتبة ثابتة على Android، يُذكر ذلك في الإعدادات باستخدام `targetSpecs: [{ platform: 'android', specs: { libType: 'static' } }]`، كما تفعل zlib، لتربط التطبيقات الأرشيف بدلًا من البحث عن `.so`. وكل الوسائط: [crossbind-build.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-build.md).",
    'Native dependencies': 'التبعيات الأصلية',
    'A package that links another names it once, in the `dependencies` of its `package.json`, with the variant that matches its own (a `-wasm` package depends on `-wasm` packages). That installs it with your package, builds it before yours in a workspace, and is what crossbind links and puts on the include path: a dependency with a `crossbind.config.js` is a library it links. Its config names none.':
        'الحزمة التي تربط أخرى تسمّيها مرة واحدة، في `dependencies` ضمن `package.json` الخاص بها، بالمتغيّر الذي يطابق متغيّرها (حزمة `-wasm` تعتمد على حزم `-wasm`). وهذا يثبّتها مع حزمتك، ويبنيها قبل حزمتك في مساحة العمل، وهو ما يربطه crossbind ويضعه في مسار include: فالتبعية التي لها `crossbind.config.js` مكتبة يربطها. ولا يسمّي إعدادها أي مكتبة.',
    'Rust crates': 'حزم Rust',
    "A Rust crate ships as one package for every platform. List `rust({ crate: '.' })` in its config's `extensions`, with the folder holding `Cargo.toml`, and `rust()` in its `crossbind.extension.js`'s `extensions`, so the apps that link it bind Rust. The crate stays plain Rust: crossbind generates the bindings from the public items of its `src/lib.rs`.":
        "تُشحن حزمة crate بلغة Rust حزمةً واحدة لكل المنصات. أدرج `rust({ crate: '.' })` في `extensions` ضمن إعدادها، مع المجلد الذي يضم `Cargo.toml`، و `rust()` في `extensions` ضمن `crossbind.extension.js` الخاص بها، لتتيح التطبيقات التي تربطها Rust. وتبقى الحزمة Rust عاديًا: يولّد crossbind طبقات الربط من العناصر العامة في `src/lib.rs` الخاص بها.",
    "`crossbind build -p <platform>` builds the crate for each target and puts the static library in `dist/prebuilt/<target>/lib/`, like any prebuilt; `-p wasi` stops, as Rust has no WASI target yet. `crossbind add @crossbind/extension-rust` installs Rust's extension. `vectors` declares standalone `Vec<T>` classes of `i32`, `f64` or `bool`.":
        'يبني `crossbind build -p <platform>` الحزمة لكل هدف ويضع المكتبة الثابتة في `dist/prebuilt/<target>/lib/`، مثل أي مكتبة مبنية مسبقًا؛ ويتوقف `-p wasi` لأن Rust ليس له هدف WASI بعد. ويثبّت `crossbind add @crossbind/extension-rust` ملحق Rust. ويعلن `vectors` أصناف `Vec<T>` مستقلة من `i32` أو `f64` أو `bool`.',
    "Apps import the package by name, as in `import { initNative, RustyCounter } from '@crossbind/embind-rust-demo'`, with types mapped as on the [Rust](/guide/rust/#mapping) page. An app that finds no prebuilt for its target, or one built against another embind-rs, builds it first, with the toolchain any Rust build needs ([Rust](/guide/rust/#setup)).":
        "تستورد التطبيقات الحزمة باسمها، كما في `import { initNative, RustyCounter } from '@crossbind/embind-rust-demo'`، مع تقابل الأنواع كما في صفحة [Rust](/guide/rust/#mapping). والتطبيق الذي لا يجد نسخة مبنية مسبقًا لهدفه، أو يجد نسخة مبنية على إصدار آخر من embind-rs، يبنيها أولًا، بسلسلة الأدوات التي يحتاج إليها أي بناء Rust ([Rust](/guide/rust/#setup)).",
    Licenses: 'التراخيص',
    'An app that ships your package takes on its license and those of everything linked in, so make that checkable, as the ports do:':
        'التطبيق الذي يضمّن حزمتك يلتزم بترخيصها وبتراخيص كل ما رُبط فيها، لذا يُجعل ذلك قابلًا للتحقق، كما تفعل المكتبات المنقولة:',
    'Pin the upstream source with `sha256` in the recipe. A mismatch refuses the build; without a pin the download is not checked.':
        'يُثبَّت مصدر المشروع الأصلي باستخدام `sha256` في الوصفة. فعدم التطابق يرفض البناء؛ ودون تثبيت لا يُتحقق من التنزيل.',
    "Ship the upstream license text as `LICENSE` in every package that carries binaries, and set the npm `license` field to the wrapped library's license as an SPDX expression.":
        'يُضمَّن نص ترخيص المشروع الأصلي في `LICENSE` في كل حزمة تحمل ملفات ثنائية، ويُعيَّن حقل `license` في npm إلى ترخيص المكتبة المغلَّفة كتعبير SPDX.',
    "In a family, record the upstream license once, in the meta package's `package.json` under `crossbind.upstream.license`: `declared`, `selected` for your pick of an `OR` expression, `files` and `copyright`. `crossbind licenses` reads it there; a package outside a family it lists from its `license` field and `LICENSE` file.":
        'في العائلة، يُسجَّل ترخيص المشروع الأصلي مرة واحدة، في `package.json` الخاص بالحزمة الجامعة تحت `crossbind.upstream.license`: `declared`، و `selected` للخيار المختار من تعبير `OR`، و `files` و `copyright`. ويقرؤه `crossbind licenses` من هناك؛ أما الحزمة خارج العائلة فيسردها من حقل `license` وملف `LICENSE` الخاصين بها.',
    'Declare third-party code the upstream compiles in under `bundled` in the recipe. The build copies its license texts to `dist/licenses/<name>/`, and `crossbind licenses --platform <platform>` lists it.':
        'يُعلن كود الجهات الخارجية الذي يضمّنه المشروع الأصلي تحت `bundled` في الوصفة. وينسخ البناء نصوص تراخيصه إلى `dist/licenses/<name>/`، ويسرده `crossbind licenses --platform <platform>`.',
    'Run `crossbind licenses --check` in each platform package before you publish. Apps then write notices and an SBOM for everything they link with `--notices` and `--sbom` ([CLI](/guide/cli/#licenses)).':
        'يُشغَّل `crossbind licenses --check` في كل حزمة منصة قبل النشر. ثم تكتب التطبيقات الإشعارات و SBOM لكل ما تربطه باستخدام `--notices` و `--sbom` ([CLI](/guide/cli/#licenses)).',
};
