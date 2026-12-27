// The guide's "Installers and signing" page (src/guide/pages/installers.js) in Arabic, keyed by its English.
export default {
    'Installers and signing': 'المثبِّتات والتوقيع',
    'The disk image, Debian package, setup program and archives a desktop app build writes, and the keys that sign a macOS or Windows app.':
        'صورة القرص، وحزمة Debian، وبرنامج الإعداد، والأرشيفات التي يكتبها بناء تطبيق سطح المكتب، والمفاتيح التي توقّع تطبيق macOS أو Windows.',
    "`crossbind build` writes a desktop app's installers beside it: a disk image on macOS, a Debian package, a tar.gz and, on request, a snap on Linux, and a setup program, a zip and, on request, an MSIX package on Windows. Keys in the environment sign macOS and Windows apps; without them the app still builds, and the build warns what its users will see.":
        'يكتب `crossbind build` مثبِّتات تطبيق سطح المكتب بجواره: صورة قرص على macOS، وحزمة Debian وملف tar.gz، وعند الطلب حزمة snap، على Linux، وبرنامج إعداد وملف zip، وعند الطلب حزمة MSIX، على Windows. وتوقّع المفاتيح الموجودة في البيئة تطبيقات macOS و Windows؛ ودونها يُبنى التطبيق مع ذلك، وينبّه البناء إلى ما سيراه مستخدموه.',
    'What each platform gets': 'ما تحصل عليه كل منصة',
    '`release/<name>.dmg`: a disk image with the app beside a link to Applications, for its user to drag it there.':
        '`release/<name>.dmg`: صورة قرص فيها التطبيق بجوار رابط إلى مجلد Applications، ليسحبه مستخدمه إليه.',
    '`release/<name>-linux-<arch>.deb`: a Debian package that puts the app in `/usr/lib/<package>`, its command in `/usr/bin`, and its entry and icon in the menu.':
        '`release/<name>-linux-<arch>.deb`: حزمة Debian تضع التطبيق في `/usr/lib/<package>`، وأمره في `/usr/bin`، وإدخاله وأيقونته في القائمة.',
    "`release/<name>-linux-<arch>.tar.gz`: the app's folder, which unpacks anywhere its user can write.":
        '`release/<name>-linux-<arch>.tar.gz`: مجلد التطبيق، الذي يُفك ضغطه في أي مكان يستطيع مستخدمه الكتابة فيه.',
    '`release/<name>-linux-<arch>.snap`: a snap for the Snap Store, made only where `extensions` lists [`snap()`](/extensions/snap/).':
        '`release/<name>-linux-<arch>.snap`: حزمة snap لمتجر Snap Store، لا تُنشأ إلا حيث يُدرج `extensions` [`snap()`](/extensions/snap/).',
    '`release/<name>-win32-<arch>-setup.exe`: a setup program that installs the app for the current user, without administrator rights, in `%LOCALAPPDATA%\\Programs\\<app name>`.':
        '`release/<name>-win32-<arch>-setup.exe`: برنامج إعداد يثبّت التطبيق للمستخدم الحالي، دون صلاحيات المسؤول، في `%LOCALAPPDATA%\\Programs\\<app name>`.',
    "`release/<name>-win32-<arch>.zip`: the app's folder, signed.":
        '`release/<name>-win32-<arch>.zip`: مجلد التطبيق، موقَّعًا.',
    "`release/<name>-win32-<arch>.msix`: an MSIX package, made only on request. With `msix({ name, publisher, publisherDisplayName })` it carries the identity the [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) gives the app and stays unsigned, as the Store signs it; with `msix()` in `extensions` it is for handing out, signed with the app's key.":
        '`release/<name>-win32-<arch>.msix`: حزمة MSIX، لا تُصنع إلا عند الطلب. ومع `msix({ name, publisher, publisherDisplayName })` تحمل الهوية التي يعطيها [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) للتطبيق وتبقى غير موقّعة، إذ يوقّعها المتجر؛ ومع `msix()` في `extensions` تكون للتوزيع، موقّعة بمفتاح التطبيق.',
    "**The Debian package** depends on WebKitGTK 4.1 (2.40 or later), GTK 3 and the packages its extensions name in `linux.depends`; `apt install ./<name>-linux-<arch>.deb` installs them with it. Its name is `name` in lower case, with hyphens for underscores, and its maintainer and description come from `package.json`'s `author` and `description`. It is not signed: apt checks repositories, not packages.":
        '**حزمة Debian** تعتمد على WebKitGTK 4.1 (الإصدار 2.40 أو أحدث)، و GTK 3، والحزم التي تسمّيها ملحقاتها في `linux.depends`؛ ويثبّتها `apt install ./<name>-linux-<arch>.deb` معها. واسمها هو `name` بأحرف صغيرة، مع شرطات بدل الشرطات السفلية، ويأتي المسؤول عن صيانتها ووصفها من `author` و `description` في `package.json`. وهي غير موقّعة: إذ يتحقق apt من المستودعات، لا من الحزم.',
    "**The setup program** adds the app to the Start menu and to the apps list in Settings, whose Uninstall removes the app and keeps its data. Where the WebView2 Runtime is missing, it downloads Microsoft's installer and runs it after checking Microsoft's signature. While the app runs, an update or an uninstall asks to close it first. `/S` installs without a window.":
        '**برنامج الإعداد** يضيف التطبيق إلى قائمة «ابدأ» وإلى قائمة التطبيقات في الإعدادات، حيث يزيل إلغاء التثبيت التطبيق ويُبقي بياناته. وحيث لا يوجد WebView2 Runtime، ينزّل مثبِّت Microsoft ويشغّله بعد التحقق من توقيع Microsoft. وما دام التطبيق يعمل، يطلب التحديث أو إلغاء التثبيت إغلاقه أولًا. ويثبّت `/S` دون نافذة.',
    "**The tar.gz and the zip** register neither the app's link schemes nor a menu entry.":
        '**ملفا tar.gz و zip** لا يسجّلان مخططات روابط التطبيق ولا إدخالًا في القائمة.',
    "The package, the shortcut and the folder take the app's name, so `crossbind build` stops before compiling on a `name` that makes no Debian name, or on an app name with any of `< > : / | ? *` or a space or dot at its end.":
        'تأخذ الحزمة والاختصار والمجلد اسم التطبيق، لذا يتوقف `crossbind build` قبل التحويل البرمجي إذا كان `name` لا يصلح اسمًا لحزمة Debian، أو إذا كان اسم التطبيق يحتوي على أي من `< > : / | ? *` أو ينتهي بمسافة أو نقطة.',
    'Choosing installers': 'اختيار المثبِّتات',
    'A build runs every installer of its platform, with `without` listing any to skip.':
        'يشغّل البناء كل مثبِّتات منصته، ويُدرج في `without` ما يُراد تخطيه.',
    "That ships only a disk image and a Debian package. With the updater listed, keep `tar-gz` for Linux and `nsis` for Windows: they carry the app's [updates](/guide/updates/). Each installer is an [extension](/guide/using-extensions/), so one of your own can add a format such as AppImage.":
        'لا يشحن ذلك إلا صورة قرص وحزمة Debian. ومع إدراج أداة التحديث، يُبقى `tar-gz` لنظام Linux و `nsis` لنظام Windows: فهما تحملان [تحديثات](/guide/updates/) التطبيق. وكل مثبِّت هو [ملحق](/guide/using-extensions/)، لذا يمكن لملحق من صنعك أن يضيف تنسيقًا مثل AppImage.',
    "The setup program and the MSIX package need the app's id, which `app({ id })` sets, as above; a new app from the template has one. Without it, the build leaves the setup program out and says so, and stops where `extensions` lists `msix()`.":
        'يحتاج برنامج الإعداد وحزمة MSIX إلى معرّف التطبيق، الذي يعيّنه `app({ id })` كما في المثال أعلاه؛ والتطبيق الجديد المُنشأ من القالب له معرّف. ومن دونه، يترك البناء برنامج الإعداد ويذكر ذلك، ويتوقف حيث تُدرج `extensions` الملحق `msix()`.',
    'Signing a macOS app': 'توقيع تطبيق macOS',
    'Without a key, the build signs a macOS app ad hoc, and it opens only on the Mac that built it. With a Developer ID identity, the build signs the app with it, in the hardened runtime. With an App Store Connect API key as well, Apple notarizes the app and the build staples the ticket before making the disk image, so the app opens on any Mac, offline too. The disk image itself stays unsigned.':
        'دون مفتاح، يوقّع البناء تطبيق macOS توقيعًا مخصصًا (ad hoc)، فلا يُفتح إلا على جهاز Mac الذي بناه. ومع هوية Developer ID، يوقّع البناء التطبيق بها، مع بيئة التشغيل المحصّنة (hardened runtime). ومع مفتاح API من App Store Connect أيضًا، تصدّق Apple على التطبيق (notarization) ويُلصق البناء التذكرة (staple) قبل صنع صورة القرص، فيُفتح التطبيق على أي جهاز Mac، حتى دون اتصال بالإنترنت. أما صورة القرص نفسها فتبقى غير موقّعة.',
    'A code signing identity in the keychain, by name or hash, such as `Developer ID Application: <name> (<team>)`.':
        'هوية توقيع كود في سلسلة المفاتيح، بالاسم أو بقيمة التجزئة، مثل `Developer ID Application: <name> (<team>)`.',
    "The API key's `.p8` file, which App Store Connect gives once, or its text, as a CI secret holds it.":
        'ملف `.p8` الخاص بمفتاح API، الذي يعطيه App Store Connect مرة واحدة، أو نصه، كما يحمله سر في CI.',
    "The key's ID. Not needed while the file keeps the name App Store Connect gives it, `AuthKey_<key id>.p8`.":
        'معرّف المفتاح. ولا حاجة إليه ما دام الملف يحمل الاسم الذي يعطيه App Store Connect له، `AuthKey_<key id>.p8`.',
    "The issuer ID of the key's team.": 'معرّف الجهة المُصدِرة (issuer ID) لفريق المفتاح.',
    "On your own Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` and `crossbind config set APPLE_API_ISSUER <its issuer ID>` keep the key in `~/.crossbind/config.json`, which takes the file's path and never the key's own text; a variable the environment sets wins over each.":
        'على جهاز Mac لديك، يحفظ `crossbind config set APPLE_API_KEY <its .p8 file>` و `crossbind config set APPLE_API_ISSUER <its issuer ID>` المفتاح في `~/.crossbind/config.json`، الذي يأخذ مسار الملف ولا يأخذ نص المفتاح نفسه أبدًا؛ والمتغير الذي تعيّنه البيئة يتقدم على كل منهما.',
    'The API key alone signs nothing, since it also serves [App Store](/guide/app-store/) uploads: without an identity the app is signed ad hoc. The build stops before compiling when the keychain lacks the identity, or when two of its identities share the name, as after a renewal.':
        'مفتاح API وحده لا يوقّع شيئًا، لأنه يخدم أيضًا عمليات الرفع إلى [App Store](/guide/app-store/): فدون هوية يُوقَّع التطبيق توقيعًا مخصصًا. ويتوقف البناء قبل التحويل البرمجي حين تفتقر سلسلة المفاتيح إلى الهوية، أو حين تتشارك هويتان فيها الاسم نفسه، كما بعد التجديد.',
    "Notarizing takes a few minutes; the build gives up after two hours, and a rejection stops it with Apple's log. A signed app that is not notarized opens on another Mac only after its user allows it in System Settings.":
        'يستغرق التصديق لدى Apple بضع دقائق؛ ويستسلم البناء بعد ساعتين، والرفض يوقفه مع سجل Apple. والتطبيق الموقَّع غير المصدَّق لا يُفتح على جهاز Mac آخر إلا بعد أن يسمح به مستخدمه في إعدادات النظام.',
    'Signing a Windows app': 'توقيع تطبيق Windows',
    'Without a key, a Windows app and its setup program stay unsigned, so SmartScreen warns about them after a download. With a key in the environment, the build signs the app, the setup program and its uninstaller with Authenticode and a timestamp, using jsign.':
        'دون مفتاح، يبقى تطبيق Windows وبرنامج إعداده غير موقّعين، لذا ينبّه SmartScreen بشأنهما بعد التنزيل. ومع مفتاح في البيئة، يوقّع البناء التطبيق وبرنامج الإعداد وبرنامج إلغاء التثبيت الخاص به باستخدام Authenticode مع طابع زمني، عبر jsign.',
    'The key can be any that jsign takes: a cloud key service (Azure Artifact Signing, formerly Trusted Signing; Azure Key Vault; AWS or Google Cloud KMS; SSL.com eSigner) or a PKCS#12 file. Key files reach the container read-only, and passwords never appear on a command line:':
        'يمكن أن يكون المفتاح أي مفتاح يقبله jsign: خدمة مفاتيح سحابية (Azure Artifact Signing، المعروفة سابقًا باسم Trusted Signing؛ و Azure Key Vault؛ و AWS أو Google Cloud KMS؛ و SSL.com eSigner) أو ملف PKCS#12. وتصل ملفات المفاتيح إلى الحاوية للقراءة فقط، ولا تظهر كلمات المرور في سطر أوامر أبدًا:',
    "jsign's store type, such as `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` or `PKCS12`.":
        'نوع المخزن في jsign، مثل `TRUSTEDSIGNING` أو `AZUREKEYVAULT` أو `AWS` أو `GOOGLECLOUD` أو `ESIGNER` أو `PKCS12`.',
    "The key store: the service's endpoint or name, or the PKCS#12 file.":
        'مخزن المفاتيح: نقطة نهاية الخدمة أو اسمها، أو ملف PKCS#12.',
    "The key's name in it.": 'اسم المفتاح فيه.',
    "Its password, or the service's access token.": 'كلمة مروره، أو رمز الوصول المميز للخدمة.',
    "The key's password, where it is not the store's.": 'كلمة مرور المفتاح، حين تختلف عن كلمة مرور المخزن.',
    'The certificate chain, as a `.p7b` file, for a cloud key that comes without one.':
        'سلسلة الشهادات، كملف `.p7b`، لمفتاح سحابي لا يأتي معها.',
    'The timestamp server.': 'خادم الطابع الزمني.',
    'With Azure Artifact Signing, for example:': 'مع Azure Artifact Signing، على سبيل المثال:',
    'A hardware token cannot sign: the container does not reach it. SmartScreen trusts a certificate as its downloads build a reputation, so the first downloads of a new certificate may still warn.':
        'لا يمكن لرمز مادي (hardware token) أن يوقّع: إذ لا تصل إليه الحاوية. ويثق SmartScreen بالشهادة كلما بنت تنزيلاتها سمعة، لذا قد تنبّه التنزيلات الأولى لشهادة جديدة رغم ذلك.',
    'Full reference: [Installers and signing](/reference/app/installers/).':
        'المرجع الكامل: [المثبِّتات والتوقيع](/reference/app/installers/).',
};
