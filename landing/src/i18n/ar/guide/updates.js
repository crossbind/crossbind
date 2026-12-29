// The guide's "Updates" page (src/guide/pages/updates.js) in Arabic, keyed by its English.
export default {
    Updates: 'التحديثات',
    'Update a desktop app as a whole, or the page of an app from a store, with updates that only your key signs.':
        'حدّث تطبيق سطح المكتب كاملًا، أو صفحة تطبيق مثبَّت من متجر، بتحديثات لا يوقّعها إلا مفتاحك.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. An app from a store updates through its store, but it can [take a new page](/guide/updates/#page-updates) from your server in between.':
        'يمكن لتطبيق سطح المكتب أن يحدّث نفسه من العنوان الموجود في `updater({ url })`، بتحديثات يوقّعها مفتاح لا يملكه سواك. ويكتب البناء كل تحديث بجوار التطبيق، وتقرر صفحتك متى يُثبَّت. أما التطبيق المثبَّت من متجر فيُحدَّث عبر متجره، لكنه يستطيع بين إصدار وآخر أن [يتلقى صفحة جديدة](/guide/updates/#page-updates) من خادمك.',
    'The key': 'المفتاح',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind key create updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        'يثبّت `crossbind add @crossbind/extension-updater` أداة التحديث ويدرجها، وينشئ `crossbind key create updater` زوج المفاتيح. ويوضع المفتاح العام في استدعائها، بجانب عنوان بيان التحديث:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'يوضع المفتاح الخاص في `CROSSBIND_UPDATER_PRIVATE_KEY` حيث يُبنى التطبيق، ولا يوضع في أي مكان آخر: فمن يملكه يستطيع توقيع تحديث يثبّته التطبيق.',
    'What the build writes': 'ما يكتبه البناء',
    "With the private key, `crossbind build` writes each desktop app's update beside the app, signed with Ed25519:":
        'مع المفتاح الخاص، يكتب `crossbind build` تحديث كل تطبيق سطح مكتب بجوار التطبيق، موقّعًا بخوارزمية Ed25519:',
    "`release/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`release/<name>-<platform>-<arch>.update.json`، البيان: إصدار `package.json`، وملف التحديث، وتوقيعه.',
    'The update file: on macOS `release/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. Keep those packagers out of `without`.':
        'ملف التحديث: على macOS `release/<name>-darwin-<arch>.app.zip`، أي التطبيق موقّعًا ومصدَّقًا عليه لدى Apple؛ وعلى Linux ملف `.tar.gz` من المثبِّت `tar-gz`؛ وعلى Windows برنامج الإعداد من المثبِّت `nsis`. لذا لا تُدرج أدوات التحزيم هذه في `without`.',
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
    'Updating the page of a store app': 'تحديث صفحة تطبيق من متجر',
    'An app from the App Store, Google Play or another store can take a new page from your server without a new version in the store: its HTML, CSS, JavaScript and the files beside them. Its C++, its extensions and their options stay as the store installed them. Add `pageUrl` to the call before you send the app to the store, as an app without it never asks:':
        'يستطيع التطبيق المثبَّت من App Store أو Google Play أو متجر آخر أن يتلقى صفحة جديدة من خادمك دون إصدار جديد في المتجر: HTML و CSS و JavaScript والملفات المرافقة لها. ويبقى كود C++\u200e والملحقات وخياراتها كما ثبّتها المتجر. أضف `pageUrl` إلى الاستدعاء قبل إرسال التطبيق إلى المتجر، فالتطبيق الذي لا يملكه لا يسأل عن تحديث أبدًا:',
    'An app that has no desktop version outside the stores needs no `url`. In the page, call `updater.ready()` once the page has drawn and its calls to the C++ answer, then look for an update:':
        'التطبيق الذي ليس له إصدار لسطح المكتب خارج المتاجر لا يحتاج إلى `url`. في الصفحة، استدعِ `updater.ready()` بعد أن تُرسم الصفحة وتستجيب استدعاءاتها لكود C++\u200e، ثم ابحث عن تحديث:',
    '`updater.ready()` keeps an update. If its page does not call it within 10 seconds in front of the user, or in three starts, the app goes back to the page before and does not install that version again.':
        'يُبقي `updater.ready()` على التحديث. فإن لم تستدعِه صفحة التحديث خلال 10 ثوانٍ أمام المستخدم، أو خلال ثلاث مرات تشغيل، يعود التطبيق إلى الصفحة السابقة ولا يثبّت ذلك الإصدار مرة أخرى.',
    '`restart: false` shows the new page from the next start of the app. Without it every window shows the new page at once, so save what you need first.':
        'يعرض `restart: false` الصفحة الجديدة بدءًا من التشغيل التالي للتطبيق. ومن دونه تعرض كل نافذة الصفحة الجديدة فورًا، فاحفظ أولًا ما تحتاج إليه.',
    'To send an update, raise the version in `package.json`, build the page for each platform with the private key set, and upload what is in `release/updates/` to where `pageUrl` points, the `.page-update` file last:':
        'لإرسال تحديث، ارفع الإصدار في `package.json`، وابنِ الصفحة لكل منصة مع ضبط المفتاح الخاص، ثم ارفع محتوى `release/updates/` إلى حيث يشير `pageUrl`، على أن يكون ملف `.page-update` آخرها:',
    "Where `pageUrl` shows a bucket of Cloudflare R2, `crossbind updater upload` does the upload. Name the bucket in `updater()` as `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`, and keep its access key with `crossbind config set UPDATER_ACCESS_KEY_ID` and `crossbind config set UPDATER_SECRET_ACCESS_KEY`.":
        "إذا كان `pageUrl` يعرض محتوى حاوية (bucket) في Cloudflare R2، فإن `crossbind updater upload` يتولى الرفع. اذكر الحاوية في `updater()` هكذا: `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`، واحفظ مفتاح الوصول إليها بالأمرين `crossbind config set UPDATER_ACCESS_KEY_ID` و`crossbind config set UPDATER_SECRET_ACCESS_KEY`.",
    'Do the same for each version you send to a store, so that its address answers from the first day. After a change of the C++, an extension or crossbind, the apps that are out do not take the update, and the command says so: send that change through the store.':
        'افعل الشيء نفسه لكل إصدار ترسله إلى متجر، حتى يستجيب عنوانه من اليوم الأول. وبعد تغيير في كود C++\u200e أو في ملحق أو في crossbind، لا تقبل التطبيقات المنشورة التحديث، ويخبرك الأمر بذلك: أرسل هذا التغيير عبر المتجر.',
    "Use this for fixes, texts and small changes. Apple's App Review Guideline 2.5.2 does not allow an app to download code that adds or changes its features, so a new feature goes through the store. [Page updates](/reference/app/updates/#page-updates) has the files, the limits and which apps an update fits.":
        'استخدم هذا للإصلاحات والنصوص والتغييرات الصغيرة. لا تسمح App Review Guideline 2.5.2 من Apple للتطبيق بتنزيل كود يضيف إلى ميزاته أو يغيّرها، لذلك تمر الميزة الجديدة عبر المتجر. ويوضح قسم [تحديثات الصفحة](/reference/app/updates/#page-updates) الملفات والحدود والتطبيقات التي يلائمها التحديث.',
    'What the build checks': 'ما يتحقق منه البناء',
    "`crossbind build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        'يتوقف `crossbind build` قبل التحويل البرمجي ما لم يكن `url` بروتوكول https (أو http على localhost) ويسمّي بيانًا، وما لم يكن المفتاح العام صالحًا، وإصدار `package.json` وفق semver، والمفتاح الخاص قرين المفتاح العام.',
    'The [updater](/extensions/updater/) extension does all of this; an app has it only where its config lists it. Full reference: [Updates](/reference/app/updates/).':
        'يقوم الملحق [updater](/extensions/updater/) بكل هذا؛ ولا يملكه التطبيق إلا حيث تدرجه إعداداته. المرجع الكامل: [التحديثات](/reference/app/updates/).',
};
