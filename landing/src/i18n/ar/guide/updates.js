// The guide's "Updates" page (src/guide/pages/updates.js) in Arabic, keyed by its English.
export default {
    Updates: 'التحديثات',
    'A desktop app that updates itself: the key pair, the signed update the build writes, and the page code that checks for one and installs it.':
        'تطبيق سطح مكتب يحدّث نفسه: زوج المفاتيح، والتحديث الموقَّع الذي يكتبه البناء، وكود الصفحة الذي يبحث عن تحديث ويثبّته.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. iOS and Android apps update through their stores, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'يمكن لتطبيق سطح المكتب أن يحدّث نفسه من العنوان الموجود في `updater({ url })`، بتحديثات يوقّعها مفتاح لا يملكه سواك. ويكتب البناء كل تحديث بجوار التطبيق، وتقرر صفحتك متى يُثبَّت. أما تطبيقات iOS و Android فتُحدَّث عبر متاجرها، وتطبيق Windows المثبَّت من حزمة MSIX الخاصة به يُحدَّث عبر Windows: فهناك يُرفض الوعد الذي يعيده `updater.check()`.',
    'The key': 'المفتاح',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind app key updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        'يثبّت `crossbind add @crossbind/extension-updater` أداة التحديث ويدرجها، وينشئ `crossbind app key updater` زوج المفاتيح. ويوضع المفتاح العام في استدعائها، بجانب عنوان بيان التحديث:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'يوضع المفتاح الخاص في `CROSSBIND_UPDATER_PRIVATE_KEY` حيث يُبنى التطبيق، ولا يوضع في أي مكان آخر: فمن يملكه يستطيع توقيع تحديث يثبّته التطبيق.',
    'What the build writes': 'ما يكتبه البناء',
    "With the private key, `crossbind app build` writes each desktop app's update beside the app, signed with Ed25519:":
        'مع المفتاح الخاص، يكتب `crossbind app build` تحديث كل تطبيق سطح مكتب بجوار التطبيق، موقّعًا بخوارزمية Ed25519:',
    "`dist/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`dist/<name>-<platform>-<arch>.update.json`، البيان: إصدار `package.json`، وملف التحديث، وتوقيعه.',
    'The update file: on macOS `dist/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. So `app({ installers })` has to keep those two.':
        'ملف التحديث: على macOS `dist/<name>-darwin-<arch>.app.zip`، التطبيق الموقَّع والمصدَّق لدى Apple؛ وعلى Linux ملف `.tar.gz` الخاص بالمثبِّت `tar-gz`؛ وعلى Windows برنامج الإعداد الخاص بالمثبِّت `nsis`. لذا يجب أن يُبقي `app({ installers })` هذين المثبِّتين.',
    'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.':
        'يُرفع كلاهما حيث يشير `url`، والملف بجوار البيان؛ و `{platform}` هو `darwin` أو `linux` أو `win32`، و `{arch}` هو `x64` أو `arm64`. ويصلح إصدار GitHub كما هو: إذ يرفعهما [GitHub Releases](/guide/github-releases/#updates) ويعطي العنوان.',
    'Checking from the page': 'البحث عن تحديث من الصفحة',
    'The page checks for an update and installs it when it decides to, such as after its user agrees; the app never asks on its own:':
        'تبحث الصفحة عن تحديث وتثبّته حين تقرر ذلك، كأن يكون بعد موافقة مستخدمها؛ ولا يسأل التطبيق من تلقاء نفسه أبدًا:',
    "`updater.check()` resolves to `{ version }` when the manifest's version is newer than the app's (by semver), else `null`.":
        'يُحل `updater.check()` إلى `{ version }` حين يكون إصدار البيان أحدث من إصدار التطبيق (وفق semver)، وإلا فإلى `null`.',
    "`updater.install()` downloads the file and installs it only if the signature covers the app's id, platform, architecture, version and the file's SHA-512. The app then quits and opens the new version, so save what you need first; the promise rejects if installing fails.":
        'ينزّل `updater.install()` الملف ولا يثبّته إلا إذا كان التوقيع يشمل معرّف التطبيق، ومنصته، ومعماريته، وإصداره، وقيمة SHA-512 للملف. ثم يُغلق التطبيق ويفتح الإصدار الجديد، لذا يُحفظ ما يلزم أولًا؛ ويُرفض الوعد إذا فشل التثبيت.',
    'One check or install runs at a time; another rejects meanwhile. A manifest over 64 KiB or a file over 2 GiB fails.':
        'لا يعمل إلا بحث أو تثبيت واحد في كل مرة؛ ويُرفض أي طلب آخر في الأثناء. ويفشل البيان الذي يتجاوز 64\u00a0KiB أو الملف الذي يتجاوز 2\u00a0GiB.',
    'In development, `check()` works but `install()` replaces nothing.':
        'في التطوير، يعمل `check()` لكن `install()` لا يستبدل شيئًا.',
    'The app\'s C++ calls the same by name, with `invoke("updater.check", …)` from `<crossbind/extension.h>`.':
        'يستدعي كود C++\u200e في التطبيق الدوال نفسها بأسمائها، باستخدام `invoke("updater.check", …)` من `<crossbind/extension.h>`.',
    'How it installs': 'كيف يُثبَّت',
    "**macOS:** the bundle in the zip takes the app's place, and opens.":
        '**macOS:** تحل الحزمة (bundle) الموجودة في ملف zip محل التطبيق، وتُفتح.',
    "**Linux:** the folder in the archive takes the app's place, and its executable opens.":
        '**Linux:** يحل المجلد الموجود في الأرشيف محل التطبيق، ويُفتح ملفه التنفيذي.',
    '**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.':
        '**Windows:** ينتظر برنامج الإعداد حتى 30 ثانية لكي يُغلق التطبيق، ثم يثبّت التحديث ويفتحه؛ وإذا لم يُغلق التطبيق، يفتح النسخة القديمة من جديد.',
    'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.':
        'على macOS و Linux يجري الاستبدال في خطوة واحدة، تدعمها أنظمة الملفات المحلية مثل APFS و ext4؛ أما على مجلد مشترك عبر الشبكة فيفشل التحديث ويبقى التطبيق كما هو. ولا يُحدَّث التطبيق إلا حيث يستطيع مستخدمه تغييره: فتطبيق macOS الذي يُشغَّل من صورة القرص أو من مجلد التنزيلات يُحدَّث بعد نقله إلى Applications، وتطبيق Linux المثبَّت من حزمة Debian الخاصة به يُحدَّث عبر مدير الحزم.',
    'Who an update comes from': 'مصدر التحديث',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        'التطبيق الموقَّع لمنصته لا يقبل التحديثات إلا من الجهة نفسها التي وقّعته، لذا لا يستطيع مفتاح أداة التحديث وحده تثبيت أي شيء آخر:',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS:** يجب أن تستوفي الحزمة الموجودة في ملف zip المتطلب (requirement) الذي يذكره توقيع التطبيق نفسه؛ وفي حالة Developer ID، يسمّي ذلك المتطلب معرّفه وفريقه.',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        '**Windows:** يجب أن يحمل برنامج الإعداد توقيع Authenticode يثق به Windows، ولشهادته الاسم الشائع (common name) نفسه الذي لشهادة التطبيق. والاسم الشائع مجرد اسم: إذ يمكن لأي جهة شهادات يثق بها Windows أن تصدر شهادة بهذا الاسم لمن تتحقق من أنه يملكه، ولا يتحقق Windows من إبطالها.',
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        'الشهادة المجدَّدة تحتفظ بالفريق والاسم الشائع، لذا تُثبَّت تحديثاتها. أما التطبيق الموقَّع توقيعًا مخصصًا أو غير الموقَّع، وتطبيق Linux، فيقبلان أي تحديث وقّعه المفتاح. وتطبيق Windows الموقَّع بشهادة لا يثق بها Windows، كالشهادة الموقّعة ذاتيًا، لا يثبّت أي تحديث ويذكر السبب.',
    'What the build checks': 'ما يتحقق منه البناء',
    "`crossbind app build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        'يتوقف `crossbind app build` قبل التحويل البرمجي ما لم يكن `url` بروتوكول https (أو http على localhost) ويسمّي بيانًا، وما لم يكن المفتاح العام صالحًا، وإصدار `package.json` وفق semver، والمفتاح الخاص قرين المفتاح العام.',
    'The [updater](/extensions/updater/) extension does all of this; a desktop app has it only where its config lists it. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).':
        'يقوم ملحق [updater](/extensions/updater/) بكل هذا؛ ولا يملكه تطبيق سطح المكتب إلا حيث يدرجه إعداده. المرجع الكامل: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).',
};
