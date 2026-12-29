// The updater extension's page, its README (extensions/updater/README.md), in Arabic, keyed by its English.
export default {
    updater: 'updater',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'التحديثات الخاصة بالتطبيق، كاملًا أو لصفحته وحدها، ويُتحقق من كل منها بتوقيع Ed25519 الخاص به.',
    npm: 'npm',
    Source: 'المصدر',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        'يثبّته ذلك بمدير حزم التطبيق ويدرجه في `crossbind.config.js` الخاص بالتطبيق، مع عنوان البيان الذي يُدرج فيه التحديث والمفتاح العام Ed25519 الذي يتحقق منه:',
    Use: 'الاستخدام',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        'ينزّل `updater.install` الإصدار الذي وجده `updater.check`، ويثبّته بعد التحقق من صحة توقيعه، ثم يغلق التطبيق ويفتح الإصدار الجديد.',
    'With `pageUrl` beside `publicKey`, an app from a store takes a new page without a new version there. `npx crossbind updater build` makes that update, `npx crossbind updater upload` puts it into the Cloudflare R2 bucket `uploadTo` names, and the page keeps it with `updater.ready()`. [The guide](/guide/updates/#page-updates) has the steps.':
        'مع `pageUrl` بجانب `publicKey`، يتلقى التطبيق المثبَّت من متجر صفحة جديدة دون إصدار جديد هناك. وينشئ `npx crossbind updater build` ذلك التحديث، ويرفعه `npx crossbind updater upload` إلى حاوية (bucket) Cloudflare R2 التي يذكرها `uploadTo`، وتُبقي الصفحة عليه باستدعاء `updater.ready()`. وتجد الخطوات في [الدليل](/guide/updates/#page-updates).',
    "`npx crossbind key create updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        'ينشئ `npx crossbind key create updater` زوج المفاتيح؛ ويكتب البناء الذي يحمل المفتاح الخاص في `CROSSBIND_UPDATER_PRIVATE_KEY` تحديث كل منصة وبيانه الموقّع بجانب التطبيق.',
    Platforms: 'المنصات',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there, unless the app takes updates of its page.':
        'macOS و Linux و Windows. ويحدّث تطبيق Linux نفسه مما يصنعه `tar-gz`، وتطبيق Windows مما يصنعه `nsis`. أما تطبيق iOS أو Android فيُحدَّث عبر متجره، وتطبيق Windows المثبَّت من حزمة MSIX عبر Windows: ويفشل `updater.check()` هناك، ما لم يكن التطبيق يقبل تحديثات صفحته.',
    'The Mac App Store, the Microsoft Store and the Snap Store update their apps themselves: in the builds they get, updater takes updates of the page alone. GitHub Releases reads its url to warn where the app would not update from the newest release.':
        'يحدّث Mac App Store و Microsoft Store و Snap Store تطبيقاتها بنفسها: ففي عمليات البناء المرسلة إليها لا تقبل أداة التحديث إلا تحديثات الصفحة. ويقرأ GitHub Releases قيمة url الخاصة بها ليحذّر حيث لن يتحدّث التطبيق من أحدث إصدار.',
    '[The reference](/reference/app/updates/) has the manifest and where to put it.':
        'يضم [المرجع](/reference/app/updates/) البيان (manifest) ومكان وضعه.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'يحمل Monocypher 4.0.3 (بترخيص BSD-2-Clause أو CC0-1.0)، الذي تتحقق دالتاه Ed25519 و SHA-512 من التحديث، في `native/monocypher/`؛ والمصدر موضح في ملف README الخاص به.',
};
