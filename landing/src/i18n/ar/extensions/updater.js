// The updater extension's page, its README (extensions/updater/README.md), in Arabic, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'التحديثات الخاصة بتطبيق سطح المكتب، ويُتحقق من كل منها بتوقيع Ed25519 الخاص به.',
    npm: 'npm',
    Source: 'المصدر',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        'يثبّته ذلك بمدير حزم التطبيق ويدرجه في `crossbind.config.js` الخاص بالتطبيق، مع عنوان البيان الذي يُدرج فيه التحديث والمفتاح العام Ed25519 الذي يتحقق منه:',
    Use: 'الاستخدام',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        'ينزّل `updater.install` الإصدار الذي وجده `updater.check`، ويثبّته بعد التحقق من صحة توقيعه، ثم يغلق التطبيق ويفتح الإصدار الجديد.',
    "`npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        'ينشئ `npx crossbind app key updater` زوج المفاتيح؛ ويكتب البناء الذي يحمل المفتاح الخاص في `CROSSBIND_UPDATER_PRIVATE_KEY` تحديث كل منصة وبيانه الموقّع بجانب التطبيق.',
    Platforms: 'المنصات',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS و Linux و Windows. ويحدّث تطبيق Linux نفسه مما يصنعه `tar-gz`، وتطبيق Windows مما يصنعه `nsis`. أما تطبيق iOS أو Android فيُحدَّث عبر متجره، وتطبيق Windows المثبَّت من حزمة MSIX عبر Windows: ويفشل `updater.check()` هناك.',
    "A store whose build takes no update of the app's own, as the Microsoft Store and the Mac App Store, leaves updater out of the build it publishes. GitHub Releases reads its url to warn where the app would not update from the newest release.":
        'المتجر الذي لا يقبل بناؤه تحديثًا خاصًا بالتطبيق، مثل Microsoft Store و Mac App Store، يستبعد أداة التحديث من البناء الذي ينشره. ويقرأ GitHub Releases قيمة url الخاصة بها ليحذّر حيث لن يتحدّث التطبيق من أحدث إصدار.',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        'يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) البيان (manifest) ومكان وضعه.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'يحمل Monocypher 4.0.3 (بترخيص BSD-2-Clause أو CC0-1.0)، الذي تتحقق دالتاه Ed25519 و SHA-512 من التحديث، في `native/monocypher/`؛ والمصدر موضح في ملف README الخاص به.',
};
