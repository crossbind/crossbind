// The reference's "crossbind licenses" page (src/reference/pages/cli/licenses.js) in Arabic, keyed by its English.
export default {
    'crossbind licenses': 'crossbind licenses',
    licenses: 'licenses',
    'Lists the licenses of the native dependencies, and writes notices and an SBOM.':
        'يسرد تراخيص التبعيات الأصلية، ويكتب الإشعارات وقائمة SBOM.',
    '`crossbind licenses` lists the native code a build bundles, with its license, and writes the notices and SBOM files a release ships.':
        'يسرد `crossbind licenses` الكود الأصلي الذي يضمّه البناء، مع ترخيصه، ويكتب ملفات الإشعارات وقوائم SBOM التي يحملها الإصدار.',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'يطبع كل تبعية أصلية مضمّنة مع ترخيص SPDX الخاص بها وإصدارها الأصلي وعنوان URL لمصدرها، ويعلّم تراخيص الحقوق المتروكة (copyleft) بالعلامة `!`. ولا يكتب ملفًا إلا إذا طلبه خيار.',
    'Writes a third-party notices file in Markdown.': 'يكتب ملف إشعارات الجهات الخارجية بصيغة Markdown.',
    'Writes a CycloneDX SBOM.': 'يكتب SBOM بصيغة CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`، أو المسار في `crossbind.provenance.sbom` الخاص بالحزمة',
    'Writes the list with each license text.': 'يكتب القائمة مع نص كل ترخيص.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'ينتهي برمز غير الصفر حين يكون حقل الترخيص مفقودًا أو غير صالح وفق SPDX. ومع `-e`، أيضًا حين يفتقر الملف الثنائي إلى إشعار يطلبه ترخيص وقت تشغيل مضمّن.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'يضيف ما يربطه الملف الثنائي لتلك المنصة ربطًا ثابتًا خارج مخطط الحزم: النسخ المضمّنة (vendored) ووقت تشغيل سلسلة الأدوات.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'يضيف وقت تشغيل crossbind الذي تضمّنه إضافة `--platform` عند تحويلها برمجيًا؛ ودون `--platform`، الذي تضمّنه أداة تحميلها.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'يضيف ما يحمله التطبيق إلى جانب حزمه: وقت تشغيل crossbind، و Hermes، و `jsi.cpp` من JSI، و webview/webview، للتطبيق الذي يحدده `--platform`.',
    "Adds musl's libc, which a static musl executable links.":
        'يضيف libc الخاصة بمكتبة musl، التي يربطها الملف التنفيذي الثابت المبني على musl.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'مع `-e node`: يكتب `LICENSE` و `sbom.cdx.json` لحزمة Node-API، وحقل الترخيص في `package.json` الخاص بها.',
};
