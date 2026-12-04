// The tutorial's "A crate" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    Libraries: 'المكتبات',
    'A crate': 'حزمة crate',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    'Import a crate from crates.io by name and use its types from JavaScript.':
        'استيراد حزمة crate من crates.io باسمها واستخدام أنواعها من JavaScript.',
    'A crate from crates.io is imported by its name: `cargo:semver` is the `semver` crate.':
        'تُستورد حزمة crate من crates.io باسمها: و `cargo:semver` هي حزمة `semver`.',
    "`crossbind.config.js` lists the crate with its version, and `main.js` imports the crate's own types. `VersionReq::parse` is `VersionReq.parse`; it returns a `Result`, so a requirement it cannot read throws.":
        'يسرد `crossbind.config.js` حزمة crate مع إصدارها، ويستورد `main.js` أنواع الحزمة نفسها. وتصبح `VersionReq::parse` هي `VersionReq.parse`؛ وهي تعيد `Result`، لذا يُرمى خطأ عند متطلب لا تستطيع قراءته.',
    "crossbind reads the crate's public API as it reads a Rust file of yours: no wrapper crate and no attributes. Not every crate fits; [crates.io](/guide/crates-io/) says what binds.":
        'يقرأ crossbind الواجهة البرمجية العامة للحزمة كما يقرأ ملف Rust خاصًا بك: دون حزمة غلاف (wrapper)، ودون سمات (attributes). ولا تناسب كل حزمة crate؛ ويبيّن [crates.io](/guide/crates-io/) ما يُربط منها.',
    'Try it': 'تمرين',
    'Change the requirement to `>=1.0, <1.4`. Then give `VersionReq.parse` a text that is no requirement and catch the error.':
        'تغيير المتطلب إلى `>=1.0, <1.4`. ثم إعطاء `VersionReq.parse` نصًا ليس متطلبًا والتقاط الخطأ.',
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
