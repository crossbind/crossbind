// The updater extension's page, its README (extensions/updater/README.md), in Arabic, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'التحديثات الخاصة بتطبيق سطح المكتب، ويُتحقق من كل منها بتوقيع Ed25519 الخاص به.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        'ينزّل `updater.install` الإصدار الذي وجده `updater.check`، ويثبّته بعد التحقق من صحة توقيعه، ثم يغلق التطبيق ويفتح الإصدار الجديد.',
    Options: 'الخيارات',
    "`app.updater` turns it on: `{ url, publicKey }`, the address of the manifest an update is listed in and the Ed25519 public key that checks it. `npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        'يفعّله `app.updater`: `{ url, publicKey }`، أي عنوان البيان (manifest) الذي يُدرج فيه التحديث والمفتاح العام Ed25519 الذي يتحقق منه. ويُنشئ `npx crossbind app key updater` زوج المفاتيح؛ والبناء الذي يجد المفتاح الخاص في `CROSSBIND_UPDATER_PRIVATE_KEY` يكتب تحديث كل منصة وبيانه الموقّع بجوار التطبيق.',
    Platforms: 'المنصات',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS و Linux و Windows. ويحدّث تطبيق Linux نفسه مما يصنعه `tar-gz`، وتطبيق Windows مما يصنعه `nsis`. أما تطبيق iOS أو Android فيُحدَّث عبر متجره، وتطبيق Windows المثبَّت من حزمة MSIX عبر Windows: ويفشل `updater.check()` هناك.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the role `updater`. An extension with `replaces: 'updater'` takes it; `app: { without: ['updater'] }` in `crossbind.config.js` leaves it out. Its update goes with it. Leaving it out while `app.updater` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "يشغل الدور `updater`. ويأخذه ملحق فيه `replaces: 'updater'`؛ ويستبعده `app: { without: ['updater'] }` في `crossbind.config.js`. ويذهب تحديثه معه. واستبعاده مع تعيين `app.updater` يوقف البناء. ويوضح [الدليل](/guide/extensions/#replace) الطريقة، و [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ما يجيب عنه البديل.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        'يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) البيان (manifest) ومكان وضعه.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'يحمل Monocypher 4.0.3 (بترخيص BSD-2-Clause أو CC0-1.0)، الذي تتحقق دالتاه Ed25519 و SHA-512 من التحديث، في `native/monocypher/`؛ والمصدر موضح في ملف README الخاص به.',
};
