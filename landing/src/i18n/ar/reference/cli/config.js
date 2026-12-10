// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Arabic, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Reads and writes the machine settings in ~/.crossbind/config.json, and lists every key.':
        'يقرأ إعدادات الجهاز في \u200e~/.crossbind/config.json ويكتبها، ويسرد كل مفتاح.',
    "`crossbind config` reads and writes this machine's settings, in `~/.crossbind/config.json`.":
        'يقرأ `crossbind config` إعدادات هذا الجهاز ويكتبها، في `~/.crossbind/config.json`.',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'يطبع قيمة `<key>` وقيمته الافتراضية، وقيمة كل مفتاح يحتوي اسمه عليه.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'يعيّن مفتاحًا في `~/.crossbind/config.json`. ويُرفض المفتاح غير المعروف.',
    'Removes a key, so its default applies again.': 'يزيل مفتاحًا، فتُطبَّق قيمته الافتراضية من جديد.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'يطبع إعدادات الجهاز (`system`، الافتراضي). ويضيف `all` إعدادات المشروع المحلولة، ولا يطبع `project` إلا هي، لذا يحتاج الاثنان إلى مشروع.',
    'Lists every key with its description and default.': 'يسرد كل مفتاح مع وصفه وقيمته الافتراضية.',
    'The keys:': 'المفاتيح:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'مكان تشغيل خطوات سلسلة الأدوات: `DOCKER_RUN` أو `DOCKER_EXEC` أو `LOCAL` أو `REMOTE`. متغير البيئة: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'عناوين المشغّلات من أجل `RUNNER=REMOTE`. متغيرات البيئة: الأسماء نفسها مع البادئة `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'خدمة crossbind cloud التي تستخدمها أوامر الحساب وعمليات البناء السحابية. متغير البيئة: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.': 'فريق التطوير في Xcode الذي توقّع به عمليات بناء iOS.',
    "This machine's upload key, which signs an Android app's release and its bundle for Google Play, and its alias in the keystore; `crossbind app key upload` sets both. Environment: `CROSSBIND_ANDROID_KEYSTORE` and `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'مفتاح الرفع لهذا الجهاز، الذي يوقّع إصدار تطبيق Android وحزمته من أجل Google Play، واسمه المستعار في مخزن المفاتيح (keystore)؛ ويعيّن `crossbind app key upload` كليهما. البيئة: `CROSSBIND_ANDROID_KEYSTORE` و `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The e-mail of the service account `crossbind app upload` uploads to Google Play as, through this machine's `gcloud` login, so no key of it exists. Environment: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.":
        'البريد الإلكتروني لحساب الخدمة الذي يرفع `crossbind app upload` باسمه إلى Google Play، عبر تسجيل الدخول إلى `gcloud` على هذا الجهاز، لذا لا يوجد أي مفتاح له. البيئة: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.',
    'The JSON key of that service account, where `gcloud` is not, as in CI. Environment: `CROSSBIND_GOOGLE_PLAY_KEY`.':
        'مفتاح JSON لحساب الخدمة ذاك، حيث لا يتوفر `gcloud`، كما في CI. البيئة: `CROSSBIND_GOOGLE_PLAY_KEY`.',
    "The path of the `.p8` file of the App Store Connect API key with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go to it in place of Xcode's account, and Apple notarizes a macOS app. `crossbind config set` keeps the path whole, and never the key's own text. Environment: `CROSSBIND_APPLE_API_KEY`.":
        'مسار ملف `.p8` الخاص بمفتاح API في App Store Connect، الذي يصل به `crossbind app store --send` و `crossbind app release` إلى App Store Connect، وتذهب به عمليات الرفع إليه بدلًا من حساب Xcode، ويُستخدم في التصديق لدى Apple (notarization) على تطبيق macOS. ويحفظ `crossbind config set` المسار كاملًا، ولا يحفظ نص المفتاح نفسه أبدًا. البيئة: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is App Store Connect's `AuthKey_<key id>.p8`, and the issuer ID App Store Connect shows above its keys. Environment: `CROSSBIND_APPLE_API_KEY_ID` and `CROSSBIND_APPLE_API_ISSUER`.":
        'معرّف المفتاح، الذي يكشفه اسم الملف حين يكون الاسم الذي يعطيه App Store Connect، `AuthKey_<key id>.p8`، ومعرّف الجهة المُصدِرة (issuer ID) الذي يعرضه App Store Connect فوق مفاتيحه. البيئة: `CROSSBIND_APPLE_API_KEY_ID` و `CROSSBIND_APPLE_API_ISSUER`.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'wasi-sdk محلي، بالإصدار 34 أو أحدث، لعمليات بناء WASI مع `RUNNER=LOCAL`. متغير البيئة: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'بادئة سجل تُسحب منها الصور المثبَّتة الإصدار؛ وتبقى قيمة التجزئة (digest) للإصدار كما هي. متغير البيئة: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'صورة تُستخدم بدلًا من الصورة المثبَّتة الإصدار. ودون قيمة التجزئة للإصدار، لا تعود عمليات البناء قابلة لإعادة الإنتاج. متغيرات البيئة: `CROSSBIND_IMAGE_WEB` وما شابهه.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'الرموز المميزة للمشغّلات ليست مفاتيح: إذ لا يأتي `CROSSBIND_TOKEN` و `CROSSBIND_TOKEN_<IMAGE>` إلا من البيئة.',
};
