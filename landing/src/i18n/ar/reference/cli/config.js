// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Arabic, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Inspect the machine settings declared by the extensions in this project.':
        'فحص إعدادات الجهاز التي تعلنها الملحقات في هذا المشروع.',
    'Inspect the machine settings declared by the extensions in this project. Outside a project only the built-in settings are available.':
        'فحص إعدادات الجهاز التي تعلنها الملحقات في هذا المشروع. وخارج المشروع، لا تتوفر إلا الإعدادات المدمجة.',
    'Use `crossbind config set NAME value` for ordinary values. For a secret, omit the value and enter it at the prompt. The command shows where a secret is stored and keeps its value out of the listing. File settings take paths.':
        'يُستخدم `crossbind config set NAME value` للقيم العادية. أما السر، فتُحذف قيمته من الأمر وتُكتب عند المطالبة. ويعرض الأمر مكان حفظ السر ويُبقي قيمته خارج القائمة. وتأخذ إعدادات الملفات مسارات.',
    'Set `CROSSBIND_` followed by the name to override a setting for this process. For example, `CROSSBIND_RUNNER=cloud crossbind build` uses the cloud runner. Ordinary settings live in `~/.crossbind/config.json`. Secrets use the system keychain.':
        'يُعيَّن متغير بيئة اسمه `CROSSBIND_` متبوعًا باسم الإعداد لتجاوز الإعداد في هذه العملية. فمثلًا، يستخدم `CROSSBIND_RUNNER=cloud crossbind build` المشغّل السحابي. وتوجد الإعدادات العادية في `~/.crossbind/config.json`، وتستخدم الأسرار سلسلة المفاتيح في النظام.',
    'Settings in an app with the store extensions': 'الإعدادات في تطبيق فيه ملحقات المتاجر',
    'Where commands run (crossbind).': 'مكان تشغيل الأوامر (crossbind).',
    'The origin of the cloud service (cloud).': 'أصل الخدمة السحابية (cloud).',
    'The cloud token for a CI build (cloud).': 'الرمز المميز السحابي لبناء CI (cloud)\u200e.',
    'The App Store Connect API key, a .p8 file (macos, app-store).':
        'مفتاح API في App Store Connect، وهو ملف \u200e.p8 (macos، app-store)\u200e.',
    'Its ID, where its file is not named AuthKey_<key id>.p8 (macos, app-store).':
        'معرّفه، حين لا يكون اسم ملفه AuthKey_<key id>.p8 (macos، app-store)\u200e.',
    "Its issuer's ID (macos, app-store).": 'معرّف الجهة المُصدِرة له (macos، app-store).',
    'The Apple team that signs an app whose config names none (macos).':
        'فريق Apple الذي يوقّع التطبيق الذي لا تسمّي إعداداته فريقًا (macos).',
    'The Developer ID a macOS app is signed with outside the App Store (macos).':
        'معرّف Developer ID الذي يوقَّع به تطبيق macOS خارج App Store (macos)\u200e.',
    'The addresses of your build servers, separated by commas (remote).':
        'عناوين خوادم البناء الخاصة بك، مفصولة بفواصل (remote).',
    'One token per address, in the same order (remote).': 'رمز مميز واحد لكل عنوان، بالترتيب نفسه (remote).',
    'The local WASI SDK folder (wasi).': 'مجلد WASI SDK المحلي (wasi).',
    'The kind of key that signs a Windows app, as jsign names it (windows, msix, nsis).':
        'نوع المفتاح الذي يوقّع تطبيق Windows، باسمه في jsign (windows، msix، nsis)\u200e.',
    "Its file, or its name at the cloud's key service (windows, msix, nsis).":
        'ملفه، أو اسمه في خدمة المفاتيح السحابية (windows، msix، nsis).',
    "The key's name in it (windows, msix, nsis).": 'اسم المفتاح فيه (windows، msix، nsis).',
    'Its password (windows, msix, nsis).': 'كلمة مروره (windows، msix، nsis).',
    "The key's own password (windows, msix, nsis).": 'كلمة مرور المفتاح نفسه (windows، msix، nsis).',
    'Its certificates, where the key comes without them (windows, msix, nsis).':
        'شهاداته، حين يأتي المفتاح دونها (windows، msix، nsis).',
    'The server that says when a program was signed (windows, msix, nsis).':
        'الخادم الذي يشهد على وقت توقيع البرنامج (windows، msix، nsis).',
    "The repository releases go to, as owner/name, where it is not package.json's (github).":
        'المستودع الذي تذهب إليه الإصدارات، بصيغة owner/name، حين لا يكون مستودع package.json (github)\u200e.',
    "What writes to the repository's contents (github).": 'ما يكتب في محتويات المستودع (github).',
    'The service account that uploads, by its e-mail, whose token your own gcloud sign-in gets (google-play).':
        'حساب الخدمة الذي يرفع، ببريده الإلكتروني، والذي يحصل تسجيل دخولك في gcloud على رمزه المميز (google-play).',
    'Its JSON key, where no gcloud is signed in (google-play).':
        'مفتاح JSON الخاص به، حين لا يكون تسجيل الدخول في gcloud قائمًا (google-play).',
    'An access token of it, as a CI makes one (google-play).': 'رمز وصول مميز له، كالذي يصنعه CI (google-play)\u200e.',
    "Your Google account's sign-in, which an upload on a terminal makes (google-play).":
        'تسجيل الدخول بحساب Google الخاص بك، الذي يُنشئه الرفع من الطرفية (google-play).',
    'The tenant of the Entra ID application Partner Center knows (microsoft-store).':
        'مستأجر تطبيق Entra ID الذي يعرفه Partner Center (microsoft-store)\u200e.',
    'Its client id (microsoft-store).': 'معرّف العميل الخاص به (microsoft-store).',
    'Its key (microsoft-store).': 'مفتاحه (microsoft-store).',
    'The sign-in to the Ubuntu One account a snap is registered with, which an upload on a terminal makes (snap-store).':
        'تسجيل الدخول إلى حساب Ubuntu One المسجَّلة له حزمة snap، وينشئه الرفع في الطرفية (snap-store).',
    "Your Meta account's token, which its dashboard makes and an upload on a terminal asks for (meta-horizon-store).":
        'الرمز المميز لحسابك على Meta، الذي تنشئه لوحة تحكمها ويطلبه الرفع في الطرفية (meta-horizon-store).',
    "Meta's ovr-platform-util program, by its path or its name on the PATH (meta-horizon-store).":
        'برنامج ovr-platform-util من Meta، بمساره أو باسمه في PATH (meta-horizon-store).',
    "The key that signs an app's updates (updater).": 'المفتاح الذي يوقّع تحديثات التطبيق (updater).',
    'The ID of the access key to the bucket that page updates go to (updater).':
        'معرّف مفتاح الوصول إلى الحاوية التي تُرفع إليها تحديثات الصفحة (updater).',
    'The secret of that access key (updater).':
        'سر مفتاح الوصول ذاك (updater).',
    'The keystore of the key that signs an Android app for a store (android-key).':
        'مخزن المفاتيح الذي فيه مفتاح توقيع تطبيق Android لمتجر (android-key).',
    "The key's name in it (android-key).": 'اسم المفتاح فيه (android-key).',
    'Its password (android-key).': 'كلمة مروره (android-key).',
    "The key's own password, where it has one (android-key).":
        'كلمة مرور المفتاح نفسه، إن كانت له واحدة (android-key).',
    "Godot's editor program, such as `/Applications/Godot.app/Contents/MacOS/Godot` (godot).":
        'برنامج محرر Godot، مثل `/Applications/Godot.app/Contents/MacOS/Godot` (godot).',
    'Meta XR Simulator, such as `/Applications/MetaXRSimulator.app` (openxr).':
        'برنامج Meta XR Simulator، مثل `/Applications/MetaXRSimulator.app` (openxr).',
};
