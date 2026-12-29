// The guide's "Meta Horizon Store" page (src/guide/pages/meta-horizon-store.js) in Arabic, keyed by its English.
export default {
    'Meta Horizon Store': 'Meta Horizon Store',
    "Release a Quest app in the Meta Horizon Store, from your organization's verification and a private testing channel to Meta's review.":
        'إصدار تطبيق Quest في Meta Horizon Store، من التحقق من مؤسستك وقناة اختبار خاصة إلى مراجعة Meta.',
    "`crossbind upload meta-horizon-store -p android` builds the app's APK and puts it on a private testing channel of the Meta Horizon Store. `crossbind release meta-horizon-store -p android` copies the tested build to the store's own channel, with no build. Meta reviews a new app before it goes out to everyone.":
        'يبني `crossbind upload meta-horizon-store -p android` ملف APK للتطبيق ويضعه على قناة اختبار خاصة في Meta Horizon Store. وينسخ `crossbind release meta-horizon-store -p android` البناء الذي جرى اختباره إلى قناة المتجر نفسه، دون بناء جديد. وتراجع Meta التطبيق الجديد قبل أن يصل إلى الجميع.',
    'What it needs': 'ما يحتاج إليه',
    "The store's extension: `crossbind add @crossbind/extension-meta-horizon-store` installs and lists it. An app in a window also takes [`quest()`](/guide/virtual-reality/#quest).":
        'ملحق المتجر: يثبّته `crossbind add @crossbind/extension-meta-horizon-store` ويدرجه. ويحتاج التطبيق الذي يعمل في نافذة إلى [`quest()`](/guide/virtual-reality/#quest) أيضًا.',
    "An app in [Meta's dashboard](https://developers.meta.com/vr/manage/). Its App ID is under **Development › API**.":
        'تطبيق في [لوحة تحكم Meta](https://developers.meta.com/vr/manage/). ويوجد App ID الخاص به ضمن **Development › API**.',
    "[Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), the program that sends the build.":
        '[`ovr-platform-util` من Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/)، وهو البرنامج الذي يرسل البناء.',
    'A [release key](/guide/google-play/#upload-key). Keep a copy of it and its password: Meta takes each update [signed with the key of the first build](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) alone.':
        '[مفتاح إصدار](/guide/google-play/#upload-key). ويجب الاحتفاظ بنسخة منه ومن كلمة مروره: لا تقبل Meta أي تحديث إلا [موقّعًا بمفتاح البناء الأول](https://developers.meta.com/vr/resources/publish-mobile-app-signing/).',
    '`ageGroup` says who the app is for: `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`. Unless the program is on the `PATH`, say where it is:':
        'يبيّن `ageGroup` لمن التطبيق: `TEENS_AND_ADULTS` أو `MIXED_AGES` أو `CHILDREN`. وإذا لم يكن البرنامج في `PATH`، فيجب تحديد مكانه:',
    '`crossbind store meta-horizon-store` lists what is left to do at any time, with what each channel has now.':
        'يسرد `crossbind store meta-horizon-store` في أي وقت ما بقي من خطوات، مع ما تحتويه كل قناة الآن.',
    'Verifying your organization': 'التحقق من مؤسستك',
    "Meta publishes no app of [an organization it has not verified](https://developers.meta.com/vr/resources/publish-organization-verification/), so start with this. If you have no registered business, answer **No / I'm not sure** when the dashboard asks. [Admin verification](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) then checks your own photo ID:":
        "لا تنشر Meta تطبيقات [مؤسسة لم تتحقق منها](https://developers.meta.com/vr/resources/publish-organization-verification/)، لذا يُستحسن البدء من هنا. وإذا لم تكن لديك شركة مسجّلة، فالإجابة عن سؤال لوحة التحكم هي **No / I'm not sure**. وعندئذ يفحص [التحقق من المشرف](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) هويتك الشخصية التي تحمل صورتك:",
    'The name and the date of birth of your Meta account have to match the ID. Correct them first: the date can change four times in all, a week apart.':
        'يجب أن يطابق الاسم وتاريخ الميلاد في حسابك على Meta ما في الهوية. ويجب تصحيحهما أولًا: يمكن تغيير التاريخ أربع مرات إجمالًا، يفصل بين كل منها أسبوع.',
    "Have the ID itself at hand, a passport, a driver's license or an identity card, and a phone with a camera.":
        'يجب تجهيز وثيقة الهوية الأصلية، سواء أكانت جواز سفر أم رخصة قيادة أم بطاقة هوية، وهاتف مزوّد بكاميرا.',
    'The token': 'الرمز المميز',
    "Meta takes builds with your account's token. Make one in the dashboard under **Account › Account settings › Get Oculus platform utility token**. The first upload in a terminal asks for it, and the system keychain keeps it; `crossbind config delete META_HORIZON_STORE_TOKEN` removes it. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'تقبل Meta عمليات البناء بالرمز المميز لحسابك. ويمكن إنشاؤه في لوحة التحكم ضمن **Account › Account settings › Get Oculus platform utility token**. ويطلبه الرفع الأول في الطرفية، وتحفظه سلسلة المفاتيح في النظام؛ ويزيله `crossbind config delete META_HORIZON_STORE_TOKEN`. ويتلقى برنامج Meta الرمز المميز في سطر الأوامر، حيث يمكن لمستخدمي الجهاز الآخرين رؤيته أثناء تشغيله.',
    'Testing on a headset': 'الاختبار على نظارة',
    'The testing channel an upload puts the build on: `alpha`, `beta`, `rc` or one of your own.':
        'قناة الاختبار التي يضع الرفع البناء عليها: `alpha` أو `beta` أو `rc` أو قناة خاصة بك.',
    'The text of `store/meta-horizon-store/release_notes.txt` goes with the build as its release notes. Then:':
        'يذهب النص الموجود في `store/meta-horizon-store/release_notes.txt` مع البناء كملاحظات الإصدار. وبعد ذلك:',
    'Under **Release Channels** in the dashboard, invite your testers by email. Invite your own account too, and accept the invitation: Meta lists a channel to its members alone, even where you own the app, and a release needs to see its builds.':
        'ضمن **Release Channels** في لوحة التحكم، تجب دعوة المختبِرين بالبريد الإلكتروني، ودعوة حسابك أيضًا وقبول الدعوة: لا تعرض Meta القناة إلا لأعضائها، حتى إن كان التطبيق ملكك، ويحتاج طرح الإصدار إلى رؤية عمليات البناء فيها.',
    "Wait until Meta has checked the build. Its results are on the build's page in the dashboard.":
        'يجب الانتظار حتى تنتهي Meta من فحص البناء. وتظهر النتائج في صفحة البناء في لوحة التحكم.',
    'Remove the app from the headset if `crossbind app open` put it there. That build has another key, so the one from the store does not install over it. Its data goes with it.':
        'تجب إزالة التطبيق من النظارة إذا كان `crossbind app open` هو الذي وضعه عليها. فلذلك البناء مفتاح آخر، ولا يمكن تثبيت بناء المتجر فوقه. وتُحذف معه بيانات التطبيق.',
    'Install the app from the store with the invited account, and try all of it, with the controllers and with your hands.':
        'يمكن الآن تثبيت التطبيق من المتجر بالحساب المدعو وتجربته كله، بوحدتَي التحكم وباليدين.',
    "The app's page": 'صفحة التطبيق',
    "Meta takes the page in its dashboard alone, under the app's submission, so crossbind sends none of it. The name takes 40 characters, the short description 500 and the long one 1500. Prepare these pictures as PNG ([Meta's rules](https://developers.meta.com/vr/resources/asset-guidelines/)):":
        'لا تقبل Meta الصفحة إلا في لوحة تحكمها، ضمن طلب مراجعة التطبيق، لذا لا يرسل crossbind شيئًا منها. ويتسع الاسم لعدد 40 حرفًا، والوصف القصير لعدد 500، والوصف الطويل لعدد 1500. ويجب تجهيز هذه الصور بصيغة PNG ([قواعد Meta](https://developers.meta.com/vr/resources/asset-guidelines/)):',
    'Store image': 'صورة المتجر',
    Pixels: 'البكسلات',
    'Hero cover': 'الغلاف الرئيسي (hero)',
    '3000 × 900': '3000 × 900',
    'Landscape cover': 'الغلاف الأفقي',
    '2560 × 1440': '2560 × 1440',
    'Square cover': 'الغلاف المربع',
    '1440 × 1440': '1440 × 1440',
    'Portrait cover': 'الغلاف العمودي',
    '1008 × 1440': '1008 × 1440',
    Icon: 'أيقونة',
    '512 × 512': '512 × 512',
    'Logo, transparent': 'الشعار، بخلفية شفافة',
    'at most 9000 × 1440': '9000 × 1440 على الأكثر',
    'Five screenshots': 'خمس لقطات شاشة',
    "The covers carry the app's title, away from the edges. The screenshots show five different scenes of the app as it is, with no text or frame added. Two more parts of the submission:":
        'تحمل الأغلفة اسم التطبيق بعيدًا عن الحواف. وتعرض لقطات الشاشة خمسة مشاهد مختلفة من التطبيق كما هو، دون إضافة نص أو إطار. وفي طلب المراجعة جزءان آخران:',
    "**Age rating**: An app that another store has rated can [use the same IARC certificate](https://developers.meta.com/vr/policy/app-policies/), if its content and features are the same. Play Console shows its number under **App content › Content rating**. Without one, the dashboard opens IARC's questionnaire, which is free.":
        '**التصنيف العمري**: يمكن للتطبيق الذي صنّفه متجر آخر [استخدام شهادة IARC نفسها](https://developers.meta.com/vr/policy/app-policies/) إذا كان المحتوى والميزات متطابقين. وتعرض Play Console رقمها ضمن **App content › Content rating**. وإذا لم توجد شهادة، تفتح لوحة التحكم استبيان IARC المجاني.',
    "**Data use**: Only an app that takes user data through Meta's Platform SDK needs a [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).":
        '**استخدام البيانات**: لا يحتاج إلى [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/) إلا التطبيق الذي يحصل على بيانات المستخدمين عبر Platform SDK من Meta.',
    "Meta's review": 'مراجعة Meta',
    '**Submit for Review** stays off until the Production channel has a build. Copy the one your testers have there:':
        'يبقى **Submit for Review** معطّلًا إلى أن يوجد بناء على قناة Production. ويمكن نسخ البناء الموجود لدى المختبِرين إليها:',
    'For a new app, [nothing goes out yet](https://developers.meta.com/vr/resources/publish-release-channels/). Fill in the rest of the submission first:':
        'في حالة التطبيق الجديد، [لا يُنشر شيء بعد](https://developers.meta.com/vr/resources/publish-release-channels/). ويجب أولًا ملء بقية طلب المراجعة:',
    'Why the app needs each permission the dashboard lists, such as the camera, the microphone or the location. Name the feature that uses it.':
        'سبب حاجة التطبيق إلى كل إذن تسرده لوحة التحكم، مثل الكاميرا أو الميكروفون أو الموقع، مع ذكر الميزة التي تستخدمه.',
    'Whether the app shows ads.': 'هل يعرض التطبيق إعلانات.',
    'For an app with a sign-in, a test account with something in it to look at. Make one for the review alone, as the reviewer may delete it.':
        'للتطبيق الذي يتطلب تسجيل الدخول، حساب اختبار فيه ما يمكن الاطلاع عليه. ويُستحسن إنشاؤه للمراجعة وحدها، فقد يحذفه المراجع.',
    "A contact address you read: Meta's questions go there.": 'عنوان تواصل تقرؤه: تصل أسئلة Meta إليه.',
    'Then press **Submit for Review**, [at least two weeks](https://developers.meta.com/vr/resources/publish-submit/) before the day the app is to be out. You set the release date once Meta has approved the app.':
        'بعد ذلك يمكن الضغط على **Submit for Review**، [قبل أسبوعين على الأقل](https://developers.meta.com/vr/resources/publish-submit/) من اليوم المراد صدور التطبيق فيه. ويُحدَّد تاريخ الإصدار بعد أن توافق Meta على التطبيق.',
    Updates: 'التحديثات',
    'Once Meta has approved the app, `crossbind release meta-horizon-store` gives the newest tested build to everyone at once. To start with a share of the users, set up a [phased release](https://developers.meta.com/vr/resources/publish-phased-releases/) in the dashboard: the command takes no `--rollout`.':
        'بعد أن توافق Meta على التطبيق، يتيح `crossbind release meta-horizon-store` أحدث بناء جرى اختباره للجميع دفعة واحدة. وللبدء بجزء من المستخدمين، يمكن إعداد [طرح مرحلي](https://developers.meta.com/vr/resources/publish-phased-releases/) في لوحة التحكم: لا يقبل الأمر `--rollout`.',
    'From CI': 'من CI',
    "CI asks nothing, so it takes the token from `CROSSBIND_META_HORIZON_STORE_TOKEN`, a secret. Meta's program has to be on the `PATH` there. The release key goes in as it does for [Google Play](/guide/google-play/#ci). Meta calls its Linux program experimental.":
        'لا يسأل CI عن شيء، لذا يأخذ الرمز المميز من `CROSSBIND_META_HORIZON_STORE_TOKEN`، وهو سر. ويجب أن يكون برنامج Meta هناك في `PATH`. ويُقدَّم مفتاح الإصدار كما في [Google Play](/guide/google-play/#ci). وتصف Meta برنامجها لنظام Linux بأنه تجريبي.',
    'The [meta-horizon-store](/extensions/meta-horizon-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'الملحق [meta-horizon-store](/extensions/meta-horizon-store/) هو هذا الناشر؛ والملحق الخاص بك الذي يحمل الاسم نفسه يحل محله ([الملحقات](/guide/using-extensions/#replace)). المرجع الكامل: [المتاجر](/reference/app/stores/).',
};
