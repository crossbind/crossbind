// The guide's "crates.io" page (src/guide/pages/crates-io.js) in Arabic, keyed by its English.
export default {
    'crates.io': 'crates.io',
    'Import a Rust crate from crates.io into JavaScript with the cargo: scheme, without writing Rust.':
        'استيراد حزمة crate بلغة Rust من crates.io إلى JavaScript باستخدام مخطط cargo:\u200e، دون كتابة Rust.',
    "Declare a crate in `cargo({ … })` in `crossbind.config.js` and import it with the `cargo:` prefix. crossbind reads the crate's sources and generates the bridge: you write no Rust and no glue.":
        'تُعلَن حزمة crate في `cargo({ … })` في `crossbind.config.js`، وتُستورد بالبادئة `cargo:`. يقرأ crossbind مصادر الحزمة ويولّد الجسر: فلا يُكتب كود Rust ولا كود ربط.',
    'What you need': 'ما يلزم',
    'The same as for [Rust](/guide/rust/#setup): with the default Docker runner, you need Rust on your machine only for iOS and macOS builds. The first build of a crate needs the network to reach crates.io.':
        'كما في [Rust](/guide/rust/#setup): مع مشغّل Docker الافتراضي، لا يلزم Rust على جهازك إلا لعمليات بناء iOS و macOS. ويحتاج البناء الأول لحزمة crate إلى الشبكة للوصول إلى crates.io.',
    'Declare the crate': 'إعلان حزمة crate',
    '`crossbind add @crossbind/extension-cargo` installs cargo, which brings Rust, and lists it. Declare crates in its call: the key is the crate name; the value is a version requirement, as a `Cargo.toml` writes one, or `{ version, features, defaultFeatures }`.':
        'يثبّت `crossbind add @crossbind/extension-cargo` الملحق cargo، الذي يجلب Rust، ويدرجه. وتُعلَن حزم crate في استدعائه: المفتاح اسم الحزمة؛ والقيمة متطلب إصدار، كما يكتبه `Cargo.toml`، أو `{ version, features, defaultFeatures }`.',
    'Import it': 'الاستيراد',
    'The prefix keeps a crate apart from an npm package of the same name, as `node:` does. One `initNative()` binds every module. Importing a crate that `cargo({ … })` does not declare fails the build.':
        'تفصل البادئة حزمة crate عن حزمة npm بالاسم نفسه، كما يفعل `node:`. ويتيح `initNative()` واحد كل وحدة. واستيراد حزمة crate لا يعلنها `cargo({ … })` يُفشل البناء.',
    'In a browser the module runs in a worker by default, so each call returns a promise ([Browser](/guide/browser/#runtime)). Node.js without a bundler resolves `cargo:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        'في المتصفح تعمل الوحدة في عامل افتراضيًا، لذا يعيد كل استدعاء وعدًا ([المتصفح](/guide/browser/#runtime)). ويحل Node.js دون أداة تجميع عمليات استيراد `cargo:` عبر الخطافات التي يكتبها `crossbind build -e node` ([Node.js](/guide/node/)).',
    'Two crates may export the same name, as `semver::Version` and `uuid::Version` do. Import each from its `cargo:` module and rename with `as`; on the module object `initNative()` resolves to, they have prefixed names.':
        'قد تصدّر حزمتا crate الاسم نفسه، كما يفعل `semver::Version` و `uuid::Version`. ويُستورد كل منهما من وحدة `cargo:` الخاصة به ويُعاد تسميته باستخدام `as`؛ أما في كائن الوحدة الذي يعيده `initNative()` فلهما أسماء ببادئات.',
    'One module at a time': 'وحدة واحدة في كل مرة',
    'A crate that keeps its API in modules is imported one public module at a time, with `/` between the crate and each module level. xxhash-rust exports nothing from its root:':
        'حزمة crate التي تحتفظ بواجهة API الخاصة بها في وحدات تُستورد وحدة عامة واحدة في كل مرة، مع `/` بين الحزمة وكل مستوى من الوحدات. ولا تصدّر xxhash-rust شيئًا من جذرها:',
    'The module must be public all the way from the crate root and enabled by the features you declare; an inline `mod x { ... }` block cannot be imported. All imports of one crate share one bridge, so a type is the same JavaScript class whichever module you reach it through.':
        'يجب أن تكون الوحدة عامة على طول الطريق من جذر الحزمة، ومفعّلة بالميزات (features) المعلنة؛ ولا يمكن استيراد كتلة `mod x { ... }` مضمّنة. وتتشارك كل عمليات الاستيراد من حزمة واحدة جسرًا واحدًا، لذا يكون النوع فئة JavaScript نفسها أيًا كانت الوحدة التي يُوصل إليه عبرها.',
    'Through your own .rs file': 'عبر ملف \u200e.rs خاص بك',
    'A declared crate is also a dependency of your `.rs` files in `src/native`. Write a small Rust surface over it to reach an API that does not bind as it is, such as a generic one. See [Rust](/guide/rust/#local-rs).':
        'حزمة crate المعلنة تبعية أيضًا لملفات `.rs` لديك في `src/native`. ويمكن كتابة واجهة Rust صغيرة فوقها للوصول إلى واجهة API لا تُتاح كما هي، مثل الواجهة العامة النوع (generic). والتفاصيل في [Rust](/guide/rust/#local-rs).',
    'What binds': 'ما يُتاح',
    "crossbind reads the crate's own sources, following its `mod` trees, `pub use` re-exports and modules declared inside macros, with the features you enabled. An item behind a disabled feature does not bind, and one that only some targets compile (`target_arch`, `target_os`) is left out everywhere, so one bridge builds on every platform.":
        'يقرأ crossbind مصادر حزمة crate نفسها، متتبعًا أشجار `mod` فيها، وعمليات إعادة التصدير `pub use`، والوحدات المعلنة داخل الماكرو، مع الميزات المفعّلة. والعنصر المشروط بميزة معطّلة لا يُتاح، والعنصر الذي لا تحوّله برمجيًا إلا بعض الأهداف (`target_arch` و `target_os`) يُستبعد في كل مكان، ليُبنى جسر واحد على كل منصة.',
    'Types map as on the [Rust](/guide/rust/#mapping) page. A crate whose API is generic, or that only re-exports other crates, may have nothing to bind; the build then warns.':
        'تتقابل الأنواع كما في صفحة [Rust](/guide/rust/#mapping). وحزمة crate التي تكون واجهتها عامة النوع (generic)، أو التي لا تفعل سوى إعادة تصدير حزم أخرى، قد لا يكون فيها ما يُتاح؛ وعندها ينبّه البناء.',
    'Where it builds': 'أين تُبنى',
    'Crates download into `~/.crossbind/cache/cargo`, which every project shares, and build for:':
        'تُنزَّل حزم crate إلى `~/.crossbind/cache/cargo`، المشترك بين كل المشروعات، وتُبنى من أجل:',
    'WebAssembly, wasm32, `st` and `mt`.': 'WebAssembly، بمعمارية wasm32، بنوعي `st` و `mt`.',
    'React Native on Android and iOS.': 'React Native على Android و iOS.',
    'Node.js addons for macOS, Linux (glibc and musl) and Windows.':
        'إضافات Node.js لأنظمة macOS و Linux (بنسختيه glibc و musl) و Windows.',
    'Versions and the lockfile': 'الإصدارات وملف القفل',
    "The value becomes the crate's line in a generated `Cargo.toml`, so Cargo's rules apply: `'1'` accepts any 1.x release, and `features` and `default-features` work in the inline table.":
        "تصبح القيمة سطر الحزمة في ملف `Cargo.toml` مولَّد، لذا تُطبَّق قواعد Cargo: يقبل `'1'` أي إصدار \u200e1.x، ويعمل `features` و `default-features` في الجدول المضمّن.",
    'The first build writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it; delete it to resolve every version again.':
        'يكتب البناء الأول `crossbind.cargo.lock` بجوار `crossbind.config.js`. ويثبّت كل حزمة crate يربطها البناء، بما فيها التبعيات: ويُنصح بإيداعه (commit). وتتبعه عمليات البناء اللاحقة؛ ولحل كل إصدار من جديد، يُحذف.',
    TypeScript: 'TypeScript',
    "Each `cargo:` import is typed by an ambient module, `declare module 'cargo:uuid'`, under `.crossbind/rust-crates/types/`, which `@crossbind/typescript-config` includes. A tsconfig that defines its own `include` replaces that list rather than adding to it, so keep the folder in yours:":
        "يحصل كل استيراد `cargo:` على أنواعه من وحدة محيطة (ambient module)، `declare module 'cargo:uuid'`، في `.crossbind/rust-crates/types/`، الذي يضمّه `@crossbind/typescript-config`. أما ملف tsconfig الذي يعرّف `include` خاصًا به فيستبدل تلك القائمة بدلًا من الإضافة إليها، لذا يُبقى المجلد فيه:",
    "For worker mode, set `dts: 'promise'`; see [Runtime API](/reference/js/init-native/#types).":
        "ولوضع العامل، يُعيَّن `dts: 'promise'`؛ والتفاصيل في [Runtime API](/reference/js/init-native/#types).",
    Limits: 'القيود',
    'No WASI builds: there is no `wasm32-wasip3` Rust target yet.':
        'لا عمليات بناء WASI: إذ لا يوجد هدف Rust باسم `wasm32-wasip3` بعد.',
    'In React Native, Metro learns `cargo:<crate>/<module>` imports by scanning your sources when it starts, so a specifier assembled at run time, or written in a package outside the app, fails at first and is found from the next Metro start.':
        'في React Native، يتعرف Metro على عمليات استيراد `cargo:<crate>/<module>` بفحص مصادرك عند بدئه، لذا يفشل في البداية مسار الاستيراد الذي يُركَّب وقت التشغيل، أو المكتوب في حزمة خارج التطبيق، ثم يُعثر عليه بدءًا من تشغيل Metro التالي.',
};
