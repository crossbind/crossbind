// The /privacy/ page (src/pages/privacy.js) in Arabic, keyed by its English. The English text is the binding one.
export default {
    Privacy: 'الخصوصية',
    'What crossbind.dev, the playground and crossbind cloud keep about you, for how long, how to delete it, and where a Google sign-in for publishing stays.':
        'ما يحتفظ به crossbind.dev وحقل التجارب و crossbind cloud عنك، ولأي مدة، وطريقة حذفه، وأين يبقى تسجيل الدخول بحساب Google للنشر.',
    "crossbind.dev has no analytics and sets no tracking cookies. The playground and crossbind cloud keep what they need to run and to stop abuse: your GitHub id and name, or Apple's or Google's id for you, once you sign in, how much you used, and a project's web build that you upload as a snapshot. No email, no GitHub, Apple or Google token, nothing to pay with. A Google sign-in for publishing to Google Play stays on your machine. Last changed 8 December 2026.":
        'لا يستخدم crossbind.dev أي أدوات تحليلات ولا يضع ملفات تعريف ارتباط للتتبع. ويحتفظ حقل التجارب و crossbind cloud بما يحتاجان إليه للعمل ولمنع إساءة الاستخدام: معرّفك واسمك على GitHub، أو المعرّف الذي تمنحه لك Apple أو Google، بعد تسجيل الدخول، ومقدار استخدامك، وبناء الويب لمشروع يُرفع كلقطة. لا بريد إلكتروني، ولا رمز مميز من GitHub أو Apple أو Google، ولا أي وسيلة دفع. ويبقى تسجيل الدخول بحساب Google للنشر في Google Play على جهازك. آخر تغيير: 8 ديسمبر 2026.',
    'This site': 'هذا الموقع',
    'The pages are static files served by Cloudflare. Your browser keeps your theme and your edits to the samples in the playground and the tutorial in its local storage; none of it leaves your browser.':
        'الصفحات ملفات ثابتة يخدمها Cloudflare. ويحتفظ متصفحك باختيارك للوضع الفاتح أو الداكن وبتعديلاتك على الأمثلة في حقل التجارب والبرنامج التعليمي في تخزينه المحلي؛ ولا يغادر شيء منها متصفحك.',
    'The playground': 'حقل التجارب',
    'An unedited sample runs a module built along with this site and sends nothing. Once its native files, packages or imports change, Run sends the project to the playground compiler: `main.js`, the files under `native/` and the names of its packages. It builds them in a sandbox without network access, reads `main.js` only for its imports, and deletes them afterwards. The result, the module with its build log, is cached under a hash of the project for up to a week, or ten minutes when the build failed, so the same code compiles once.':
        'يشغّل المثال غير المعدَّل وحدة مبنية مع هذا الموقع ولا يرسل شيئًا. وحين تتغير ملفاته الأصلية أو حزمه أو عمليات الاستيراد فيه، يرسل «تشغيل» المشروع إلى المحوّل البرمجي لحقل التجارب: `main.js`، والملفات في `native/`، وأسماء حزمه. فيبنيها في بيئة معزولة بلا وصول إلى الشبكة، ولا يقرأ `main.js` إلا لمعرفة عمليات الاستيراد فيه، ثم يحذفها. وتُخزَّن النتيجة، أي الوحدة مع سجل بنائها، تخزينًا مؤقتًا تحت قيمة تجزئة المشروع لمدة تصل إلى أسبوع، أو عشر دقائق إذا فشل البناء، فيُحوَّل الكود نفسه برمجيًا مرة واحدة.',
    'Compiles count per network (your IP address, or the /64 an IPv6 address belongs to) or per account, for the day. Without an account, Cloudflare Turnstile checks your browser before a compile.':
        'تُحتسب عمليات التحويل البرمجي لكل شبكة (عنوان IP الخاص بك، أو نطاق \u200e/64 الذي ينتمي إليه عنوان IPv6) أو لكل حساب، على مدار اليوم. ودون حساب، يفحص Cloudflare Turnstile متصفحك قبل التحويل البرمجي.',
    "Signing in, with Apple, Google or GitHub, asks for no permission, no name and no email. It records your GitHub id and name, and when GitHub made a GitHub account younger than 30 days, or Apple's or Google's id for you, and sets a cookie that keeps you signed in for 30 days or until you sign out.":
        'لا يطلب تسجيل الدخول، عبر Apple أو Google أو GitHub، أي إذن ولا اسم ولا بريد إلكتروني. ويسجّل معرّفك واسمك على GitHub، وتاريخ إنشاء حساب GitHub إذا كان عمره أقل من 30 يومًا، أو المعرّف الذي تمنحه لك Apple أو Google، ويضع ملف تعريف ارتباط يُبقي جلستك مفتوحة لمدة 30 يومًا أو حتى تسجيل الخروج.',
    'An account with no GitHub account linked, one made by signing in with Apple or Google, compiles 20 a day of its own, with no browser check, and has no cloud build minutes for its first 30 days, or until it links a GitHub account at least 30 days old. An account that a GitHub account younger than 30 days made, or was linked to, has the same until that GitHub account is 30 days old.':
        'الحساب الذي لا يرتبط به حساب GitHub، أي الحساب الذي أُنشئ بتسجيل الدخول عبر Apple أو Google، له 20 عملية تحويل برمجي في اليوم خاصة به، دون فحص للمتصفح، وليس له دقائق بناء سحابي في أول 30 يومًا من عمره، أو حتى يرتبط به حساب GitHub عمره 30 يومًا على الأقل. والحساب الذي أنشأه حساب GitHub عمره أقل من 30 يومًا، أو ارتبط به، يخضع للأمر نفسه حتى يبلغ عمر حساب GitHub ذاك 30 يومًا.',
    '`main.js` runs only in your browser, in a sandboxed frame.': 'لا يعمل `main.js` إلا في متصفحك، داخل إطار معزول.',
    'crossbind cloud': 'crossbind cloud',
    "`crossbind login` signs in as a device does, below: with a code you approve on crossbind cloud's device page, signed in there with Apple, Google or GitHub. crossbind cloud gives your machine a token of its own, which it keeps only as a hash and your machine keeps in `~/.crossbind/credentials.json`.":
        'يسجّل `crossbind login` الدخول كما يفعل الجهاز، كما يرد أدناه: برمز تتم الموافقة عليه في صفحة الأجهزة في crossbind cloud، بعد تسجيل الدخول هناك عبر Apple أو Google أو GitHub. ويمنح crossbind cloud جهازك رمزًا مميزًا خاصًا به، لا يحتفظ به إلا كقيمة تجزئة، ويحتفظ به جهازك في `~/.crossbind/credentials.json`.',
    'A cloud build sends your native sources and build files to a runner of your own, a virtual machine that only your builds use. It reaches crates.io, ConanCenter and GitHub, and only to download. It is stopped and wiped a minute after your last step; the files a step produces come back to your machine.':
        'يرسل البناء السحابي مصادرك الأصلية وملفات البناء إلى مشغّل (runner) خاص بك، وهو جهاز افتراضي لا تستخدمه إلا عمليات البناء الخاصة بك. ولا يصل إلا إلى crates.io و ConanCenter و GitHub، وللتنزيل فقط. ويُوقَف ويُمسح بعد دقيقة من آخر خطوة لديك؛ وتعود الملفات التي تنتجها كل خطوة إلى جهازك.',
    'crossbind cloud records how long your runners were up, per month and toolchain image, against your monthly minutes; `crossbind usage` shows it.':
        'يسجّل crossbind cloud مدة تشغيل المشغّلات الخاصة بك، لكل شهر ولكل صورة سلسلة أدوات، وتُخصم من دقائقك الشهرية؛ ويعرضها `crossbind usage`.',
    "While `crossbind app preview` runs, crossbind cloud keeps its session on your account's list, for your own devices: the project's name, an id made from its name and folder, the dev server's address on your network, and the key that pairs a device with it. Only the crossbind app signed in to your account reads them. Stopping the preview deletes its session; one that ends without stopping, as when its machine sleeps, leaves your devices' list within ten minutes, and is deleted within a day.":
        'أثناء تشغيل `crossbind app preview`، يحتفظ crossbind cloud بجلسته في قائمة حسابك، لأجهزتك أنت: اسم المشروع، ومعرّف مكوَّن من اسمه ومجلده، وعنوان خادم التطوير على شبكتك، والمفتاح الذي يقرن جهازًا به. ولا يقرؤها إلا تطبيق crossbind الذي سُجّل الدخول فيه إلى حسابك. وإيقاف المعاينة يحذف جلستها؛ والجلسة التي تنتهي دون إيقاف، كأن يدخل جهازها في وضع السكون، تختفي من قائمة أجهزتك خلال عشر دقائق، وتُحذف خلال يوم.',
    "`crossbind app preview --cloud` uploads your project's web build to crossbind cloud as a snapshot, which the crossbind app signed in to your account opens from anywhere: its files, kept at Cloudflare (R2), with the project's name, an id made from its name and folder, and the key that pairs a device with it. Only the crossbind app signed in to your account reads them. A snapshot is kept for 30 days after its last upload; a new upload replaces it, and removing it, in the crossbind app or with `crossbind app preview --cloud --remove`, or deleting your account, deletes it at once. Its files are looked at only to answer a report of abuse.":
        'يرفع `crossbind app preview --cloud` بناء الويب لمشروعك إلى crossbind cloud كلقطة، يفتحها تطبيق crossbind الذي سُجّل الدخول فيه إلى حسابك من أي مكان: ملفاتها، المحفوظة لدى Cloudflare (R2)\u200e، مع اسم المشروع، ومعرّف مكوَّن من اسمه ومجلده، والمفتاح الذي يقرن جهازًا به. ولا يقرؤها إلا تطبيق crossbind الذي سُجّل الدخول فيه إلى حسابك. وتُحفظ اللقطة 30 يومًا بعد آخر رفع لها؛ ويستبدلها أي رفع جديد، وتُحذف فورًا عند إزالتها، في تطبيق crossbind أو باستخدام `crossbind app preview --cloud --remove`، أو عند حذف حسابك. ولا يُطّلع على ملفاتها إلا للرد على بلاغ عن إساءة استخدام.',
    "Your account's sign-ins": 'طرق تسجيل الدخول إلى حسابك',
    "Your account is crossbind's own. You sign in to it, on its page at [api.crossbind.dev/login](https://api.crossbind.dev/login), with an Apple ID, a Google account, a GitHub account or more than one of them: one of each can be linked to it, and one unlinked as long as another is left.":
        'حسابك حساب لدى crossbind نفسه. ويُسجَّل الدخول إليه، في صفحته على [api.crossbind.dev/login](https://api.crossbind.dev/login)، بمعرّف Apple ID أو بحساب Google أو بحساب GitHub أو بأكثر من واحد منها: يمكن ربط واحد من كل منهما به، وإلغاء ربط أحدهما ما دام الآخر باقيًا.',
    'A first sign-in with an Apple ID, a Google account or a GitHub account that crossbind does not know makes no account until you say so on that page. What the sign-in confirmed waits in your browser alone, for ten minutes.':
        'أول تسجيل دخول بمعرّف Apple ID أو بحساب Google أو بحساب GitHub لا يعرفه crossbind لا يُنشئ حسابًا ما لم يُطلب ذلك في تلك الصفحة. وما أكّده تسجيل الدخول ينتظر في متصفحك وحده، لمدة عشر دقائق.',
    "Sign in with Apple asks Apple for no name and no email. crossbind keeps Apple's id for you, which Apple makes for crossbind alone, and no Apple token: the one a sign-in gives is revoked at once. To end it, unlink the Apple ID on your account's page or delete the account.":
        'لا يطلب Sign in with Apple من Apple أي اسم ولا بريد إلكتروني. ويحتفظ crossbind بالمعرّف الذي تمنحه Apple لك، والذي تُنشئه Apple من أجل crossbind وحده، ولا يحتفظ بأي رمز مميز من Apple: فالرمز الذي يمنحه تسجيل الدخول يُلغى فورًا. ولإنهائه، يمكنك إلغاء ربط Apple ID في صفحة حسابك أو حذف الحساب.',
    "Sign in with Google asks Google for no name and no email. crossbind keeps Google's id for you and no Google token: the one a sign-in gives goes unused and expires within the hour. To end it, unlink the Google account on your account's page or delete the account; to also remove crossbind from your Google Account, remove it under Your connections to third-party apps & services, on its Security page.":
        'لا يطلب Sign in with Google من Google أي اسم ولا بريد إلكتروني. ويحتفظ crossbind بالمعرّف الذي تمنحه Google لك، ولا يحتفظ بأي رمز مميز من Google: فالرمز الذي يمنحه تسجيل الدخول لا يُستخدم وتنتهي صلاحيته خلال ساعة. ولإنهائه، يمكنك إلغاء ربط حساب Google في صفحة حسابك أو حذف الحساب؛ ولإزالة crossbind من حساب Google أيضًا، يمكنك إزالته من «Your connections to third-party apps & services» في صفحة «Security» في ذلك الحساب.',
    'A sign-in unlinked from an account that has used cloud build minutes this month stays with that account until the month ends, so that it cannot start a fresh month of minutes elsewhere: until then it signs in to nothing, and can be linked back. Unlinked from an account without them, it is deleted at once.':
        'طريقة تسجيل الدخول التي أُلغي ربطها بحساب استهلك دقائق بناء سحابي هذا الشهر تبقى مع ذلك الحساب حتى نهاية الشهر، كي لا تبدأ شهرًا جديدًا من الدقائق في مكان آخر: وحتى ذلك الحين لا تُستخدم للدخول إلى أي حساب، ويمكن ربطها به مجددًا. أما إذا أُلغي ربطها بحساب لم يستخدم تلك الدقائق، فتُحذف فورًا.',
    "A device that runs `crossbind login` signs in with a code. You enter the code on [api.crossbind.dev/device](https://api.crossbind.dev/device), signed in there, and approve it. The page shows what asked (the CLI and its version) and the country it asked from, as Cloudflare reads it from the device's address, and once you approve, a number that you type on the device. The code works for ten minutes, and what it recorded, what asked and its country among it, is deleted within a day.":
        'يسجّل الجهاز الذي يشغّل `crossbind login` الدخول برمز. ويُدخَل الرمز في [api.crossbind.dev/device](https://api.crossbind.dev/device)، بعد تسجيل الدخول هناك، ثم تتم الموافقة عليه. وتعرض الصفحة الجهة التي طلبته (CLI وإصداره) والبلد الذي طُلب منه، كما يقرؤه Cloudflare من عنوان الجهاز، وبعد الموافقة، رقمًا يُكتب على الجهاز. ويعمل الرمز لمدة عشر دقائق، وما سجّله، ومنه الجهة التي طلبته وبلدها، يُحذف خلال يوم.',
    "The crossbind app signs in through your system's browser: you sign in on crossbind cloud's page there, or continue as the account that browser is signed in to, and the browser hands the app a code that the app trades for a token of its own. What the app asked waits in your browser alone, for half an hour; the code works once and for two minutes, is kept only as a hash, and is deleted within a day.":
        'ويسجّل تطبيق crossbind الدخول عبر متصفح نظامك: إذ تسجّل الدخول في صفحة crossbind cloud هناك، أو تتابع بالحساب الذي سجّل ذلك المتصفح الدخول إليه، ثم يسلّم المتصفح التطبيق رمزًا يستبدله التطبيق برمز مميز خاص به. ويبقى ما طلبه التطبيق في متصفحك وحده، لمدة نصف ساعة؛ ويعمل الرمز مرة واحدة ولمدة دقيقتين، ولا يُحفظ إلا كقيمة تجزئة، ويُحذف خلال يوم.',
    "Your account's page lists the devices signed in to it, each machine of `crossbind login` and each crossbind app, by what asked and when each signed in and was last used: Sign out ends one, and Sign out everywhere ends them all, every browser included.":
        'تعرض صفحة حسابك الأجهزة المسجَّل دخولها إليه، كل جهاز سجّل الدخول عبر `crossbind login` وكل تطبيق crossbind، بحسب الجهة التي طلبت ووقت تسجيل دخول كل منها وآخر استخدام له: «Sign out» ينهي واحدًا، و«Sign out everywhere» ينهيها كلها، ومنها كل المتصفحات.',
    'Publishing to the app stores': 'النشر في متاجر التطبيقات',
    '`crossbind app upload` and `crossbind app release` send your app from your machine, or from your CI, straight to Google Play, App Store Connect or GitHub Releases, with your own accounts. None of it passes through crossbind.dev or crossbind cloud, and crossbind runs no server for it.':
        'يرسل `crossbind app upload` و `crossbind app release` تطبيقك من جهازك، أو من نظام CI لديك، مباشرةً إلى Google Play أو App Store Connect أو GitHub Releases، بحساباتك الخاصة. ولا يمر أي شيء من ذلك عبر crossbind.dev أو crossbind cloud، ولا يشغّل crossbind أي خادم لذلك.',
    "To publish to Google Play, the CLI can sign in with your Google account, in your browser, on Google's own page. It asks for one permission alone, to view and manage your Google Play Developer account (`androidpublisher`): not your email, your profile or anything else. Google sends your browser back to your own machine, and the CLI takes its tokens from Google directly.":
        'للنشر في Google Play، تستطيع CLI تسجيل الدخول بحساب Google الخاص بك، في متصفحك، على صفحة Google نفسها. وتطلب إذنًا واحدًا فقط، هو عرض حساب Google Play Developer الخاص بك وإدارته (`androidpublisher`): لا بريدك الإلكتروني، ولا ملفك الشخصي، ولا أي شيء آخر. وتعيد Google متصفحك إلى جهازك، وتأخذ CLI رموزها المميزة من Google مباشرةً.',
    'Your machine keeps that sign-in in its own keychain: the macOS Keychain, a file only your Windows account can decrypt, or the Secret Service on Linux. An upload keeps the short-lived token it makes from it in memory alone.':
        'يحتفظ جهازك بتسجيل الدخول هذا في سلسلة المفاتيح الخاصة به: Keychain في macOS، أو ملف لا يستطيع فك تشفيره إلا حسابك في Windows، أو Secret Service في Linux. ويحتفظ الرفع بالرمز المميز قصير العمر الذي يُنشئه منه في الذاكرة وحدها.',
    "The CLI uses the sign-in only for an upload you run: to read the version codes your app's tracks hold, upload the bundle and its native debug symbols, put the release on the track you name, and update your app's store listing from the files your project holds for it. It shares it with no one and uses it for nothing else.":
        'لا تستخدم CLI تسجيل الدخول إلا لعملية رفع شغّلتها: لقراءة رموز الإصدارات في مسارات تطبيقك، ورفع الحزمة المجمّعة (bundle) ورموز تصحيح الأخطاء الأصلية الخاصة بها، ووضع الإصدار على المسار الذي حددته، وتحديث صفحة تطبيقك في المتجر من الملفات التي يحملها مشروعك لها. ولا تشاركه مع أحد ولا تستخدمه لأي شيء آخر.',
    'To end it, remove crossbind under Your connections to third-party apps & services, on the Security page of your Google Account, or delete the `crossbind google-play` entry from your keychain, and the `crossbind google play` entry an earlier crossbind kept.':
        'ولإنهائه، يمكنك إزالة crossbind من «Your connections to third-party apps & services» في صفحة «Security» في حساب Google، أو حذف الإدخال `crossbind google-play` من سلسلة المفاتيح، والإدخال `crossbind google play` الذي احتفظ به إصدار سابق من crossbind.',
    'To publish to App Store Connect, the CLI uses the account Xcode is signed in to, or an App Store Connect API key you give it, which stays on your machine.':
        'للنشر في App Store Connect، تستخدم CLI الحساب المسجَّل الدخول به في Xcode، أو مفتاح App Store Connect API يُعطى لها، ويبقى على جهازك.',
    "To publish to GitHub Releases, the CLI uses the token you give it in `GH_TOKEN` or `GITHUB_TOKEN`, or the sign-in of the GitHub CLI, only for a release you publish: to find or make the release of your app's version, upload its files and put it out. It keeps no token of its own and passes none to your app's build.":
        'للنشر في GitHub Releases، تستخدم CLI الرمز المميز المُعطى لها في `GH_TOKEN` أو `GITHUB_TOKEN`، أو تسجيل الدخول في GitHub CLI، وذلك فقط لإصدار يُنشر بطلب منك: للعثور على إصدار نسخة تطبيقك أو إنشائه، ورفع ملفاته وطرحه. ولا تحتفظ برمز مميز خاص بها ولا تمرر أي رمز إلى بناء تطبيقك.',
    'How long it stays': 'مدة الاحتفاظ بالبيانات',
    What: 'البيانات',
    Kept: 'مدة الاحتفاظ',
    'Playground sources': 'مصادر حقل التجارب',
    'Until the compile ends': 'حتى انتهاء التحويل البرمجي',
    'Compile results and build logs': 'نتائج التحويل البرمجي وسجلات البناء',
    'Up to a week, under a hash of the sources': 'حتى أسبوع، تحت قيمة تجزئة المصادر',
    'Compile counts per network and per account': 'أعداد عمليات التحويل البرمجي لكل شبكة ولكل حساب',
    'A day or two': 'يوم أو يومان',
    'Your GitHub id, name and sign-in times, and when GitHub made a GitHub account younger than 30 days':
        'معرّفك واسمك على GitHub وأوقات تسجيل دخولك، وتاريخ إنشاء GitHub لحساب GitHub إذا كان عمره أقل من 30 يومًا',
    'Until you delete your account': 'حتى حذف حسابك',
    "Apple's id for you": 'المعرّف الذي تمنحه Apple لك',
    'Until you unlink it or delete your account': 'حتى إلغاء ربطه أو حذف حسابك',
    "Google's id for you": 'المعرّف الذي تمنحه Google لك',
    'A sign-in unlinked from an account with build minutes this month':
        'طريقة تسجيل دخول أُلغي ربطها بحساب له دقائق بناء هذا الشهر',
    'Until the month ends': 'حتى نهاية الشهر',
    'A first sign-in waiting for your answer': 'أول تسجيل دخول ينتظر ردك',
    'Ten minutes, in your browser alone': 'عشر دقائق، في متصفحك وحده',
    "Apple's tokens": 'رموز Apple المميزة',
    'None: each is revoked at once': 'لا شيء: يُلغى كل منها فورًا',
    "Google's tokens": 'رموز Google المميزة',
    'None: each goes unused and expires within the hour': 'لا شيء: لا يُستخدم أي منها وتنتهي صلاحيته خلال ساعة',
    "A device's sign-in code, with what asked and its country": 'رمز تسجيل دخول الجهاز، مع الجهة التي طلبته وبلدها',
    'It works ten minutes, and is deleted within a day': 'يعمل عشر دقائق، ويُحذف خلال يوم',
    'What the crossbind app asked, while you sign it in': 'ما طلبه تطبيق crossbind، أثناء تسجيل دخوله',
    'Half an hour, in your browser alone': 'نصف ساعة، في متصفحك وحده',
    "The crossbind app's sign-in code, as a hash": 'رمز تسجيل الدخول لتطبيق crossbind، كقيمة تجزئة',
    'It works two minutes and once, and is deleted within a day': 'يعمل مرة واحدة ولمدة دقيقتين، ويُحذف خلال يوم',
    'Tokens of the CLI and the crossbind app, as hashes': 'الرموز المميزة لواجهة CLI ولتطبيق crossbind، كقيم تجزئة',
    'Until you sign out, or 90 days unused': 'حتى تسجيل الخروج، أو 90 يومًا دون استخدام',
    "A preview's session: the project's name and id, the dev server's address, the key that pairs a device":
        'جلسة المعاينة: اسم المشروع ومعرّفه، وعنوان خادم التطوير، والمفتاح الذي يقرن جهازًا',
    'Until the preview stops; within ten minutes if it ends without stopping, and deleted within a day':
        'حتى إيقاف المعاينة؛ وخلال عشر دقائق إذا انتهت دون إيقاف، ثم تُحذف خلال يوم',
    "A snapshot: your project's web build, its name and id, the key that pairs a device":
        'اللقطة: بناء الويب لمشروعك، واسمه ومعرّفه، والمفتاح الذي يقرن جهازًا',
    '30 days after its last upload, or until a new upload replaces it or you remove it':
        '30 يومًا بعد آخر رفع لها، أو حتى يستبدلها رفع جديد أو تُزال',
    'Your Google sign-in for Google Play': 'تسجيل دخولك بحساب Google إلى Google Play',
    "In your machine's keychain alone, until you end it": 'في سلسلة المفاتيح على جهازك وحدها، حتى إنهائه',
    'Cloud build minutes per month and image': 'دقائق البناء السحابي لكل شهر ولكل صورة',
    'The current month and the three before it': 'الشهر الحالي والأشهر الثلاثة التي قبله',
    'Files on your cloud runner': 'الملفات على مشغّلك السحابي',
    'Until it stops, a minute after your last step': 'حتى يتوقف، بعد دقيقة من آخر خطوة لديك',
    'Service logs: what happened, with your account id or network': 'سجلات الخدمة: ما حدث، مع معرّف حسابك أو شبكتك',
    'Seven days, at Cloudflare': 'سبعة أيام، لدى Cloudflare',
    'Totals for everyone together, which name no one, are kept to cap what a day and a month may cost.':
        'ويُحتفظ بإجماليات للجميع معًا، لا تسمّي أحدًا، لوضع حد أقصى لما قد يكلّفه يوم وشهر.',
    'Delete your account': 'حذف حسابك',
    'From any machine signed in with `crossbind login`:': 'من أي جهاز سُجّل الدخول فيه باستخدام `crossbind login`:',
    "Or sign in on [your account's page](https://api.crossbind.dev/login) and press Delete account. Either deletes your account, with the sessions of its previews and its snapshots, and signs out every machine at once. Two things stay after it, under your account's id with the Apple ID, Google account or GitHub account it signed in with: this month's build minutes, until the month ends, so that signing in again does not bring a fresh month; and, for an account blocked for abuse, the block. To also remove crossbind from your GitHub account, revoke it under Settings, Applications, Authorized OAuth Apps.":
        'أو يمكنك تسجيل الدخول في [صفحة حسابك](https://api.crossbind.dev/login) والضغط على «Delete account». وكلا الطريقين يحذف حسابك، مع جلسات معايناته ولقطاته، ويسجّل خروج كل الأجهزة فورًا. ويبقى بعد ذلك أمران، تحت معرّف حسابك مع Apple ID أو حساب Google أو حساب GitHub الذي سُجّل الدخول به: دقائق البناء لهذا الشهر، حتى نهايته، كي لا يجلب تسجيل الدخول من جديد شهرًا جديدًا؛ والحظر، للحساب المحظور بسبب إساءة الاستخدام. ولإزالة crossbind من حساب GitHub أيضًا، يمكنك إلغاء صلاحيته من «Settings» › «Applications» › «Authorized OAuth Apps».',
    'Who runs it': 'من يشغّله',
    'crossbind and crossbind cloud are run by the crossbind open-source project, on Cloudflare (hosting, the compiler and the runners, Turnstile, logs) with Apple, Google and GitHub for signing in; each handles what passes through it under its own privacy policy. For anything about your data, write to [privacy@crossbind.dev](mailto:privacy@crossbind.dev). General questions go to [GitHub Discussions](https://github.com/crossbind/crossbind/discussions), without personal details there.':
        'يتولى مشروع crossbind مفتوح المصدر تشغيل crossbind و crossbind cloud، على Cloudflare (الاستضافة، والمحوّل البرمجي والمشغّلات، و Turnstile، والسجلات) مع Apple و Google و GitHub لتسجيل الدخول؛ ويتعامل كل منها مع ما يمر عبره وفق سياسة الخصوصية الخاصة به. ولأي أمر يتعلق ببياناتك، يمكنك الكتابة إلى [privacy@crossbind.dev](mailto:privacy@crossbind.dev). أما الأسئلة العامة فمكانها [GitHub Discussions](https://github.com/crossbind/crossbind/discussions)، دون أي بيانات شخصية هناك.',
};
