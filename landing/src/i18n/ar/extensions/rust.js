// The rust extension's page, its README (extensions/rust/README.md), in Arabic, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates `@crossbind/extension-cargo` declares, `cargo:` imports and cargo packages.':
        'لغة Rust كما يتيحها crossbind في JavaScript: ملفات `.rs`، وحزم crate التي يعلنها `@crossbind/extension-cargo`، واستيرادات `cargo:`، وحزم cargo.',
    npm: 'npm',
    Source: 'المصدر',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'هو من تبعيات crossbind: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    '[The guide](/guide/rust/) has the three ways to import Rust, and the reference [what plain Rust maps to](/reference/bindings/rust/) and [the license rows](/reference/extension-options/rust/#licenses).':
        'يضم [الدليل](/guide/rust/) الطرق الثلاث لاستيراد Rust، ويضم المرجع [ما يقابله كود Rust العادي](/reference/bindings/rust/) و [صفوف التراخيص](/reference/extension-options/rust/#licenses).',
    Platforms: 'المنصات',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platforms: ['wasi']` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=local`, use the Rust on your machine. [The guide](/guide/rust/#setup) says what that takes.":
        "عمليات بناء الويب و Android و iOS، وإضافات Node.js لأنظمة Linux و macOS و Windows؛ ويتخطى `platforms: ['wasi']` لغة Rust. والبناء داخل صورة سلسلة أدوات يشغّل صورة أدوات Rust بجوارها، أما عمليات بناء iOS و macOS، مثل كل بناء مع `RUNNER=local`، فتستخدم Rust المثبَّت على جهازك. ويوضح [الدليل](/guide/rust/#setup) ما يتطلبه ذلك.",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        'لا تقدّم لغةً إلا ملحقات crossbind نفسها، لذا لا يحل محل هذا الملحق أي ملحق يدرجه `crossbind.config.js`.',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        'يُتاح ملف `.rs` ضمن `src/native` في JavaScript كما هو. وتأتي حزم crate من `cargo({ … })`:',
};
