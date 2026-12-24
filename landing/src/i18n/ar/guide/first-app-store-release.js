// The guide's "Your first App Store release" page (src/guide/pages/first-app-store-release.js) in Arabic, keyed by its
// English.
export default {
    'Your first App Store release': 'الإصدار الأول في App Store',
    'Take a new iOS or macOS app from its first upload to App Review: what to decide first, what crossbind sends, what you answer yourself and what a reviewer needs.':
        'الانتقال بتطبيق iOS أو macOS جديد من أول رفع إلى App Review: ما الذي يُحسم أولًا، وما الذي يرسله crossbind، وما الذي عليك الإجابة عنه بنفسك، وما الذي يحتاج إليه من يراجع التطبيق.',
    'A first release has steps no later one has, and some of them only you can do, in App Store Connect. This page puts them in order. The [App Store](/guide/app-store/) page has each command, file and limit.':
        'للإصدار الأول خطوات لا تتكرر في ما بعده، وبعضها لا يمكن لأحد سواك إنجازه، في App Store Connect. ترتّب هذه الصفحة تلك الخطوات. وتضم صفحة [App Store](/guide/app-store/) كل أمر وملف وحد.',
    Step: 'الخطوة',
    'Who does it': 'من ينفّذها',
    '[Decide what stays](#decide): the app ID and the name': '[حسم ما لا يتغيّر](#decide): معرّف التطبيق والاسم',
    You: 'أنت',
    '[Upload a build](#upload) and create the app in App Store Connect':
        '[رفع بناء](#upload) وإنشاء التطبيق في App Store Connect',
    'crossbind uploads, you fill in one form': 'يرفع crossbind البناء، وعليك ملء نموذج واحد',
    '[Write the store page](#store-page)': '[كتابة صفحة المتجر](#store-page)',
    'You write files, crossbind sends them': 'عليك كتابة الملفات، و crossbind يرسلها',
    "[Answer App Store Connect's questions](#questions): price, privacy, rights":
        '[الإجابة عن أسئلة App Store Connect](#questions): السعر والخصوصية والحقوق',
    'You, on its site': 'أنت، على موقع Apple',
    '[Prepare App Review](#review): a demo account, notes, a recording':
        '[التحضير لمراجعة App Review](#review): حساب تجريبي، وملاحظات، وتسجيل للشاشة',
    '[Try the TestFlight build](#try) as the reviewer will':
        '[تجربة بناء TestFlight](#try) كما سيجرّبه من يراجع التطبيق',
    'You, on a real device': 'أنت، على جهاز حقيقي',
    '[Submit](#submit)': '[الإرسال إلى المراجعة](#submit)',
    'crossbind, when you run the command': 'crossbind، عند تشغيل الأمر',
    'Decide what stays': 'حسم ما لا يتغيّر',
    '**The app ID**, `app({ id })`. App Store Connect keeps it for good. Sign in with Apple and the links that open your app are tied to it too, so settle it before you set those up. Use a domain you own, reversed: `com.example.myapp`.':
        '**معرّف التطبيق**، `app({ id })`. يحتفظ به App Store Connect نهائيًا. ويرتبط به أيضًا Sign in with Apple والروابط التي تفتح التطبيق، لذا يجب حسمه قبل إعدادهما. ويُكتب بنطاق تملكه، معكوسًا: `com.example.myapp`.',
    '**The name in the store**, at most 30 characters. No other app may have it in the same language.':
        '**الاسم في المتجر**، بحد أقصى 30 حرفًا. ولا يمكن أن يحمله تطبيق آخر في اللغة نفسها.',
    '**The name under the icon**, `app({ name })`. iOS shortens one that does not fit, and may drop its space. Look at it on a phone.':
        '**الاسم تحت الأيقونة**، `app({ name })`. يختصر iOS الاسم الذي لا يتسع له المكان، وقد يحذف المسافة منه. يُستحسن التحقق من شكله على هاتف.',
    'Then check the app against the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Start with these four:':
        'بعد ذلك يُراجَع التطبيق وفق [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)، بدءًا من هذه النقاط الأربع:',
    'The app is finished: no demo, no beta, no placeholder text, no dead link (2.1, 2.2).':
        'التطبيق مكتمل: ليس عرضًا تجريبيًا ولا نسخة بيتا، وليس فيه نص مؤقت ولا رابط معطّل (2.1 و 2.2).',
    'An app that lets people create an account lets them delete it too, inside the app (5.1.1).':
        'التطبيق الذي يتيح إنشاء حساب يتيح حذفه أيضًا، من داخل التطبيق (5.1.1).',
    "An app that signs people in with Google or another company's account also offers a login that lets them hide their email address, such as Sign in with Apple (4.8).":
        'التطبيق الذي يتيح تسجيل الدخول بحساب Google أو شركة أخرى يوفّر أيضًا طريقة تسجيل دخول تسمح بإخفاء عنوان البريد الإلكتروني، مثل Sign in with Apple (4.8).',
    'The privacy policy is linked in the app as well as on its store page (5.1.1).':
        'رابط سياسة الخصوصية موجود داخل التطبيق، لا في صفحة المتجر وحدها (5.1.1).',
    'Upload a build and create the app': 'رفع بناء وإنشاء التطبيق',
    'Upload first, as the upload registers the app ID with Apple, and the form for a new app lists only registered ones:':
        'يأتي الرفع أولًا، لأنه يسجّل معرّف التطبيق لدى Apple، ونموذج التطبيق الجديد لا يعرض إلا المعرّفات المسجّلة:',
    'Run it in a terminal. It stops at the missing app and opens App Store Connect. Choose **Apps › + › New App**, tick iOS, and macOS if the app goes there too, and pick your app ID as the bundle ID. The SKU is a name for your own records, which nobody else sees: the app ID will do. Then press Enter in the terminal, and the upload goes on without building again.':
        'يُشغَّل الأمر في الطرفية. ويتوقف لأن التطبيق غير موجود بعد، ثم يفتح App Store Connect. والمسار هناك هو **Apps › + › New App**، مع تحديد iOS، وكذلك macOS إذا كان التطبيق سيصدر عليه، واختيار معرّف التطبيق ليكون Bundle ID. أما SKU فهو اسم لسجلاتك الخاصة لا يراه أحد غيرك، ويكفي فيه معرّف التطبيق. وبعد الضغط على Enter في الطرفية يتابع الرفع من دون إعادة البناء.',
    'Write the store page': 'كتابة صفحة المتجر',
    'The page is a folder of files in your project, `store/app-store` ([its files](/guide/app-store/#listing)). A first release needs a description, keywords, a support address, a privacy policy address, a category, the age rating, a copyright line and screenshots.':
        'صفحة المتجر مجلد ملفات في المشروع، `store/app-store` ([ملفاته](/guide/app-store/#listing)). ويحتاج الإصدار الأول إلى وصف، وكلمات مفتاحية، وعنوان للدعم، وعنوان لسياسة الخصوصية، وفئة، وفئة عمرية، وسطر لحقوق النشر، ولقطات شاشة.',
    "**Screenshots**: one set for the large iPhone (`APP_IPHONE_67`), one for the 13-inch iPad (`APP_IPAD_PRO_3GEN_129`) and one for the Mac (`APP_DESKTOP`). App Store Connect scales the iPhone's down for smaller ones: their tabs show the pictures faded, with 0 of 10, and that is fine. Show the app in use.":
        '**لقطات الشاشة**: مجموعة لجهاز iPhone الكبير (`APP_IPHONE_67`)، ومجموعة لجهاز iPad مقاس 13 بوصة (`APP_IPAD_PRO_3GEN_129`)، ومجموعة لأجهزة Mac (`APP_DESKTOP`). ويصغّر App Store Connect مجموعة iPhone للأجهزة الأصغر: فتظهر الصور باهتة في علامات تبويبها مع 0 of 10، وهذا طبيعي. ويُستحسن إظهار التطبيق أثناء استخدامه.',
    '**Copyright**: the year and the person or company that owns the app, as `2026 Example Ltd.` Apple adds the © sign.':
        '**حقوق النشر**: السنة، والشخص أو الشركة المالكة للتطبيق، مثل `2026 Example Ltd.` وتضيف Apple علامة ©.',
    'Then look at the page in App Store Connect. Change what you do not like in the files and send again: the next send replaces what you type there. The icon shows once a build is attached, which the release does.':
        'بعد ذلك تُراجَع الصفحة في App Store Connect. وما يحتاج إلى تغيير يُعدَّل في الملفات ثم يُعاد إرسالها: فالإرسال التالي يحل محل ما يُكتب هناك. وتظهر الأيقونة عند إرفاق بناء بالصفحة، وهو ما يفعله طرح الإصدار.',
    "Answer App Store Connect's questions": 'الإجابة عن أسئلة App Store Connect',
    'Apple takes these on its site alone. crossbind cannot see all of them, so go through the list yourself:':
        'لا تقبل Apple هذه الإجابات إلا على موقعها. ولا يستطيع crossbind رؤيتها كلها، لذا تلزم مراجعة القائمة يدويًا:',
    '**Pricing and Availability**: the price, 0 for a free app, and the countries.':
        '**Pricing and Availability**: السعر، وهو 0 للتطبيق المجاني، والبلدان.',
    '**App Privacy**: each kind of data that the app, your server and the code you use collect. Then press **Publish**: answers that are only saved do not count.':
        '**App Privacy**: كل نوع من البيانات التي يجمعها التطبيق وخادمك والشيفرة المستخدمة فيه. ثم يلزم النقر على **Publish**: فالإجابات المحفوظة فقط لا تُحتسب.',
    "**App Information › Content Rights**: whether the app has or shows other people's content, and that you may use it.":
        '**App Information › Content Rights**: هل يحتوي التطبيق على محتوى يملكه آخرون أو يعرضه، وهل لديك الحق في استخدامه.',
    "**Business**: the agreements Apple asks you to accept, and whether you are a trader under European Union law. A trader's address, phone and email show on the store page there.":
        '**Business**: الاتفاقيات التي تطلب Apple قبولها، وهل تنطبق عليك صفة التاجر (trader) وفق قانون الاتحاد الأوروبي. ويظهر عنوان التاجر وهاتفه وبريده الإلكتروني في صفحة المتجر هناك.',
    "**App Compliance**: for China mainland, whether the app makes content with AI or needs a security assessment. An open answer holds the app back there alone ([Apple's page](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).":
        '**App Compliance**: بالنسبة إلى البر الرئيسي للصين، هل ينشئ التطبيق محتوى بالذكاء الاصطناعي أو يحتاج إلى تقييم أمني. والإجابة الناقصة تؤخر التطبيق هناك فقط ([صفحة Apple](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).',
    "**App Store Version Release**, on the version's own page: whether an approved version goes out by itself or waits for you. By itself means that nobody asks you again.":
        '**App Store Version Release**، في صفحة الإصدار نفسه: هل يصدر الإصدار الموافَق عليه تلقائيًا أم ينتظر إجراءً منك. والصدور التلقائي يعني أنه لن يُطلب تأكيد آخر.',
    'Prepare App Review': 'التحضير لمراجعة App Review',
    'A person at Apple opens the app with nothing but what you send. Apple rejects a submission that leaves something out ([its list](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Everything goes in `store/app-store/review_information/`:':
        'يفتح شخص في Apple التطبيق وليس لديه إلا ما أُرسل إليه. وترفض Apple الإرسال الذي ينقصه شيء ([قائمة Apple](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). ويوضع كل شيء في `store/app-store/review_information/`:',
    '**Your contact details**, in `private.json`: name, phone and email. Keep this file out of Git.':
        '**بيانات التواصل**، في `private.json`: الاسم والهاتف والبريد الإلكتروني. ويجب إبقاء هذا الملف خارج Git.',
    '**A demo account**, in `private.json` too, if the app has a login. It has to work every time, on several devices, until the review ends. A code sent by email or text message never reaches the reviewer, so give this one account a fixed code, and keep nothing of value in it.':
        '**حساب تجريبي**، في `private.json` أيضًا، إذا كان في التطبيق تسجيل دخول. ويجب أن يعمل في كل مرة، وعلى عدة أجهزة، حتى انتهاء المراجعة. والرمز المرسل بالبريد الإلكتروني أو برسالة نصية لا يصل إلى من يراجع التطبيق، لذا يُخصَّص رمز ثابت لهذا الحساب وحده، من دون الاحتفاظ فيه بأي شيء ذي قيمة.',
    '**Something to look at**: put sample content in that account, enough to reach every feature and every permission the app asks for.':
        '**محتوى للاطلاع**: توضع في ذلك الحساب أمثلة تكفي للوصول إلى كل ميزة وكل إذن يطلبه التطبيق.',
    '**Notes**, in `notes.txt`: what the app is, how to sign in, where each permission is asked for, which services it uses and what you tested it on.':
        '**ملاحظات**، في `notes.txt`: ما هو التطبيق، وكيف يُسجَّل الدخول، وأين يُطلب كل إذن، وما الخدمات التي يستخدمها، وعلى أي أجهزة جرى اختباره.',
    '**A screen recording**, in `attachments/`: a minute that shows the main use and the permissions, one for iOS and one for macOS. Apple requires a video only of an app that needs other hardware, filmed with a camera. For any other app a recording helps where the main use takes more than opening it. Check it for your own location, messages and notifications.':
        '**تسجيل للشاشة**، في `attachments/`: دقيقة تُظهر الاستخدام الأساسي والأذونات، تسجيل لنظام iOS وآخر لنظام macOS. ولا تشترط Apple الفيديو إلا للتطبيق الذي يحتاج إلى جهاز آخر، على أن يُصوَّر بكاميرا. أما في غيره فيفيد التسجيل عندما يتطلب الاستخدام الأساسي أكثر من فتح التطبيق. ويلزم التحقق من عدم ظهور موقعك ورسائلك وإشعاراتك فيه.',
    '`crossbind store app-store --send` sends these too. Where the iOS and macOS apps differ, give each [its own notes and files](/reference/app/stores/#store-metadata-files).':
        'يرسل `crossbind store app-store --send` هذه الملفات أيضًا. وإذا اختلف تطبيقا iOS و macOS، فلكل منهما [ملاحظاته وملفاته الخاصة](/reference/app/stores/#store-metadata-files).',
    'Try the TestFlight build': 'تجربة بناء TestFlight',
    'The build TestFlight has is the one the reviewer gets. Install it on a real device, not a simulator, and follow your own notes line by line:':
        'البناء الموجود في TestFlight هو نفسه الذي سيُراجَع. ويُثبَّت على جهاز حقيقي، لا في محاكٍ، مع اتباع ملاحظاتك سطرًا بسطر:',
    'Sign out, then sign in with the demo account.': 'تسجيل الخروج، ثم تسجيل الدخول بالحساب التجريبي.',
    'Create a new account, and delete it.': 'إنشاء حساب جديد، ثم حذفه.',
    'Allow each permission, then refuse it: the app says what is missing and goes on.':
        'السماح بكل إذن، ثم رفضه: يوضّح التطبيق ما ينقصه ويواصل العمل.',
    'Open every link of the store page and of the app.': 'فتح كل رابط في صفحة المتجر وفي التطبيق.',
    'A fault you find here costs you an upload. The same fault costs a rejection once the reviewer finds it.':
        'العيب الذي يُكتشف هنا يكلّف عملية رفع واحدة. والعيب نفسه يكلّف رفض التطبيق إذا اكتُشف أثناء المراجعة.',
    Submit: 'الإرسال إلى المراجعة',
    'This attaches the newest TestFlight build, sends the page and hands each version to App Review. Apple reviews iOS and macOS apart, so one may go out before the other. It asks nothing first: when an agent works for you, have it wait for your word before this command.':
        'يرفق الأمر أحدث بناء في TestFlight، ويرسل صفحة المتجر، ويسلّم كل إصدار إلى App Review. وتراجع Apple إصداري iOS و macOS كلًا على حدة، فقد يصدر أحدهما قبل الآخر. ولا يطلب الأمر تأكيدًا قبل التنفيذ: فإذا كان وكيل ذكي يعمل نيابة عنك، يجب أن ينتظر موافقتك الصريحة قبل هذا الأمر.',
    'While a version waits or is in review, its build and its screenshots stay as they are, and so do the name, the subtitle, the privacy policy address, the categories and the age rating, which both platforms share. Keep your server up, and leave the demo account and its content alone.':
        'ما دام الإصدار في الانتظار أو قيد المراجعة، يبقى بناؤه ولقطات شاشته كما هي، وكذلك الاسم، والعنوان الفرعي، وعنوان سياسة الخصوصية، والفئات، والفئة العمرية، وهي مشتركة بين المنصتين. ويجب أن يبقى الخادم عاملًا، وأن يبقى الحساب التجريبي ومحتواه من دون تغيير.',
    "To take it back, choose **App Review** in App Store Connect's sidebar, then the submission, then **Cancel Submission**. A later release starts the review over.":
        'لسحب الإصدار، يمكن اختيار **App Review** في الشريط الجانبي في App Store Connect، ثم الإرسال المطلوب، ثم **Cancel Submission**. وأي طرح لاحق يبدأ المراجعة من جديد.',
    "After Apple's answer": 'بعد رد Apple',
    '**Approved**: the version goes out by itself, or once you press **Release This Version**. Allow a day for it to show in every country. Then turn off the fixed code of the demo account, and put the store link on your site.':
        '**الموافقة**: يصدر الإصدار تلقائيًا، أو عند النقر على **Release This Version**. وقد يستغرق ظهوره في كل البلدان يومًا. وبعدها يُعطَّل الرمز الثابت للحساب التجريبي، ويوضع رابط المتجر على موقعك.',
    '**Rejected, and the reviewer missed something**: answer with **Reply to App Review**, on the App Review page. Say where to tap, or attach a recording. This needs no new build.':
        '**الرفض بسبب أمر فات من راجع التطبيق**: يكون الرد عبر **Reply to App Review** في صفحة App Review، مع توضيح موضع النقر أو إرفاق تسجيل للشاشة. ولا يلزم بناء جديد.',
    '**Rejected, and the text or a picture is at fault**: cancel the submission, correct the files and run `crossbind release app-store` again.':
        '**الرفض بسبب نص أو صورة**: يُلغى الإرسال، وتُصحَّح الملفات، ثم يُشغَّل `crossbind release app-store` من جديد.',
    '**Rejected, and the app is at fault**: correct it, cancel the submission, upload a new build, try it, and release again. The version number may stay: each upload takes the next build number.':
        '**الرفض بسبب عيب في التطبيق**: يُصحَّح العيب، ويُلغى الإرسال، ويُرفع بناء جديد ويُجرَّب، ثم يُطرح من جديد. ويمكن أن يبقى رقم الإصدار نفسه: فكل رفع يأخذ رقم البناء التالي.',
};
