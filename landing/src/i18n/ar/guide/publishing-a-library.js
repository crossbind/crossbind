// The guide's "Publishing packages" page (src/guide/pages/publishing-a-library.js) in Arabic, keyed by its English.
export default {
    'Publishing packages': 'نشر الحزم',
    'A library package exports its descriptor from the package root.': 'تصدّر حزمة المكتبة واصفها من جذر الحزمة.',
    'A library package exports its descriptor from the package root. A project installs it for the build and lists the extension in its config.':
        'تصدّر حزمة المكتبة واصفها من جذر الحزمة. ويثبّتها المشروع للبناء ويُدرج الملحق في إعداداته.',
    'Choose the package layout': 'اختيار بنية الحزمة',
    'Start with `npm create crossbind@beta -- my-lib Library Prebuilt` for a prebuilt library. Use one package if the source and supported architectures fit together. For large archives, put the descriptor in a base package and list [platform packages](/reference/extension-api/libraries/#libraries) in `library.packages`.':
        'للمكتبة المبنية مسبقًا، يُبدأ بالأمر `npm create crossbind@beta -- my-lib Library Prebuilt`. وتُستخدم حزمة واحدة إذا كان المصدر والمعماريات المدعومة يتسعان معًا. وللأرشيفات الكبيرة، يوضع الواصف في حزمة أساسية وتُدرج [حزم المنصات](/reference/extension-api/libraries/#libraries) في `library.packages`.',
    'Write the descriptor': 'كتابة الواصف',
    'Declare the packages the descriptor imports as dependencies. Set `type` to `module`, export `./index.js` and include the `crossbind-extension` keyword. Include the headers and archives in the published files. Install build tools as development dependencies.':
        'يُعلن عن الحزم التي يستوردها الواصف كتبعيات. ويُعيَّن `type` إلى `module`، ويُصدَّر `./index.js`، وتُضاف الكلمة المفتاحية `crossbind-extension`. وتُضمَّن ملفات الرأس والأرشيفات في الملفات المنشورة. وتُثبَّت أدوات البناء كتبعيات تطوير.',
    'Build and try it': 'البناء والتجربة',
    'Use `npm pack` to make a tarball. In a clean consumer, run `crossbind add ./paper-1.0.0.tgz` and call one of its functions. Check every architecture you intend to publish.':
        'يُستخدم `npm pack` لصنع أرشيف tarball. وفي مشروع نظيف يستخدم المكتبة، يُشغَّل `crossbind add ./paper-1.0.0.tgz` وتُستدعى إحدى دوالها. ويُتحقق من كل معمارية يُراد نشرها.',
    'Platform packages': 'حزم المنصات',
    'The base package tells crossbind where each platform’s archives are available. Build each platform package before packing it. The iOS build links the archives for the requested SDK through the React Native module.':
        'تخبر الحزمة الأساسية crossbind بمكان أرشيفات كل منصة. وتُبنى كل حزمة منصة قبل تحزيمها. ويربط بناء iOS أرشيفات حزمة SDK المطلوبة عبر وحدة React Native.',
    'Building upstream sources': 'بناء مصادر المشروع الأصلي',
    'A [recipe](/reference/config/crossbind-build/) can download, verify and patch a source archive. Pin the upstream version with `nativeVersion` and the download with `sha256`.':
        'تستطيع [الوصفة](/reference/config/crossbind-build/) تنزيل أرشيف مصدر والتحقق منه وتصحيحه. ويُثبَّت إصدار المشروع الأصلي عبر `nativeVersion`، والتنزيل عبر `sha256`.',
    'Native dependencies': 'التبعيات الأصلية',
    'Declare the extension dependencies and their npm packages together. The resolved dependency graph determines build order and which archives a consumer links.':
        'يُعلن عن تبعيات الملحقات وحزم npm الخاصة بها معًا. ويحدد مخطط التبعيات المحلول ترتيب البناء والأرشيفات التي يربطها المشروع الذي يستخدم المكتبة.',
    Licenses: 'التراخيص',
    'Ship the upstream license, identify the source revision and include notices for bundled code. [Check the licenses](/reference/cli/licenses/) in a consumer build before publishing.':
        'يُشحن ترخيص المشروع الأصلي، وتُحدَّد مراجعة المصدر، وتُضمَّن إشعارات الكود المضمَّن. وقبل النشر، [تُفحص التراخيص](/reference/cli/licenses/) في بناء مشروع يستخدم المكتبة.',
    'Rust crates': 'حزم Rust',
    "A package that ships a Rust crate lists `rust({ crate: '.' })` in the descriptor. Include its sources and Cargo.toml so consumers can generate bindings.":
        "الحزمة التي تشحن حزمة crate من Rust تُدرج `rust({ crate: '.' })` في الواصف. وتُضمَّن مصادرها و Cargo.toml كي تستطيع المشاريع التي تستخدمها توليد طبقات الربط.",
};
