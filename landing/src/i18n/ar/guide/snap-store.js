// The guide's "Snap Store" page (src/guide/pages/snap-store.js) in Arabic, keyed by its English.
export default {
    'Snap Store': 'Snap Store',
    'Release a Linux app in the Snap Store with one command, to its testers first and then to everyone, with its page kept in files.':
        'اطرح تطبيق Linux في Snap Store بأمر واحد، لمن يختبرونه أولًا ثم للجميع، مع حفظ صفحته في ملفات.',
    "`crossbind upload snap-store -p linux` builds the Linux app's snaps, x64 and arm64, and puts them out to the testers of a Snap Store channel, `edge` unless you name another; `crossbind release snap-store -p linux` then puts them out to everyone.":
        'يبني `crossbind upload snap-store -p linux` حزم snap لتطبيق Linux، لمعماريتَي x64 و arm64، ويطرحها لمن يختبرون التطبيق على إحدى قنوات Snap Store، وهي `edge` ما لم تُذكر غيرها؛ ثم يطرحها `crossbind release snap-store -p linux` للجميع.',
    'What it needs': 'ما يحتاج إليه',
    'Both extensions: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` installs and lists them.':
        'الملحقان معًا: يثبّتهما `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` ويدرجهما.',
    "The snap's name, registered to your account on [the Store's page](https://dashboard.snapcraft.io/register-snap/). It is the `name` in `crossbind.config.js`, in lower case with a hyphen for each underscore and dot.":
        'اسم snap، مسجّلًا لحسابك في [صفحة المتجر](https://dashboard.snapcraft.io/register-snap/). وهو قيمة `name` في `crossbind.config.js` بأحرف صغيرة، مع واصلة بدل كل شرطة سفلية ونقطة.',
    'A [sign-in](#sign-in) to that account.': '[تسجيل الدخول](#sign-in) إلى ذلك الحساب.',
    'The upload checks all of it before the build, and `crossbind store snap-store` lists it at any time, with what each channel has now.':
        'يتحقق الرفع من ذلك كله قبل البناء، ويسرده `crossbind store snap-store` في أي وقت، مع ما تحتويه كل قناة الآن.',
    'Signing in': 'تسجيل الدخول',
    "The Snap Store takes uploads from an Ubuntu One account. The first upload in a terminal signs you in to it in your browser, on Ubuntu One's own page, so crossbind never sees your password. The browser has to run on the same machine. The system keychain keeps the sign-in, which lasts a year; `crossbind config delete SNAP_STORE_CREDENTIALS` removes it.":
        'يقبل Snap Store الرفع من حساب Ubuntu One. ويسجّل الرفع الأول في الطرفية دخولك إليه في متصفحك، على صفحة Ubuntu One نفسها، فلا يرى crossbind كلمة مرورك أبدًا. ويجب أن يعمل المتصفح على الجهاز نفسه. وتحفظ سلسلة المفاتيح في النظام تسجيل الدخول، الذي يدوم سنة؛ ويزيله `crossbind config delete SNAP_STORE_CREDENTIALS`.',
    'Channels and rollouts': 'القنوات والطرح المرحلي',
    'The testing channel an upload puts the snaps on: `edge`, `beta` or `candidate`. A prerelease version, such as `1.2.3-beta.1`, goes to `edge` and `beta` alone.':
        'قناة الاختبار التي يضع الرفع حزم snap عليها: `edge` أو `beta` أو `candidate`. ولا يذهب الإصدار التجريبي، مثل `1.2.3-beta.1`، إلا إلى `edge` و `beta`.',
    'Testers get the app with `sudo snap install <name> --edge`. The Store checks each snap, and a person may look at the first one and at one with a new permission: the upload says so, and the snap goes out to its channel once it is let through.':
        'يحصل المختبِرون على التطبيق بالأمر `sudo snap install <name> --edge`. ويفحص المتجر كل حزمة snap، وقد يراجع شخص الحزمة الأولى وأي حزمة تطلب إذنًا جديدًا: يذكر الرفع ذلك، وتظهر الحزمة على قناتها بعد إجازتها.',
    '`crossbind release snap-store` puts the newest snaps the testing channels have on `stable`, with no build, after the [page](#page). `--rollout 10` gives them to that percent of the devices first, and a release with a higher `--rollout`, or none, raises it.':
        'يرسل `crossbind release snap-store` [الصفحة](#page) أولًا، ثم يضع على `stable`، دون بناء، أحدث حزم snap لدى قنوات الاختبار. ويعطيها `--rollout 10` لهذه النسبة المئوية من الأجهزة أولًا، ويرفع النسبةَ طرحٌ بقيمة `--rollout` أعلى أو دونه.',
    "The app's page": 'صفحة التطبيق',
    "The first snap brings its title, summary and description to the page. A release or `crossbind store snap-store --send` adds the app's icon where the page has none. `store/snap-store` holds the rest, in one language, as the Snap Store shows a page in one:":
        'تجلب أول حزمة snap إلى الصفحة عنوانها وملخصها ووصفها. ويضيف الإصدار أو `crossbind store snap-store --send` أيقونة التطبيق حين لا تكون للصفحة أيقونة. ويضم `store/snap-store` الباقي، بلغة واحدة، لأن Snap Store يعرض الصفحة بلغة واحدة:',
    '`crossbind store snap-store --send` sends what differs from the page the Store has, and a release sends it too. What the folder leaves out stays as the Store has it. Images are PNG or JPEG, and one the Store would refuse stops the command before anything goes.':
        'يرسل `crossbind store snap-store --send` ما يختلف عن الصفحة الموجودة في المتجر، ويرسله طرح الإصدار أيضًا. وما لا يتضمنه المجلد يبقى كما هو في المتجر. والصور بصيغة PNG أو JPEG، وأي صورة سيرفضها المتجر توقف الأمر قبل إرسال أي شيء.',
    Permissions: 'الأذونات',
    "The user turns on the camera and the microphone of a snap, as [`snap()`](/extensions/snap/#permissions) says. The Store's reviewers can turn one on from the start for an app that needs it: ask in [the Store's forum](https://forum.snapcraft.io/c/store-requests/19).":
        'يشغّل المستخدم كاميرا snap وميكروفونه، كما يوضح [`snap()`](/extensions/snap/#permissions). ويمكن لمراجعي المتجر تشغيل أحدهما من البداية لتطبيق يحتاج إليه: يُطلب ذلك في [منتدى المتجر](https://forum.snapcraft.io/c/store-requests/19).',
    'From CI': 'من CI',
    "CI asks nothing, so it takes the sign-in from `CROSSBIND_SNAP_STORE_CREDENTIALS`, a secret that holds what this command of Canonical's snapcraft prints:":
        'لا يسأل CI عن شيء، لذا يأخذ تسجيل الدخول من `CROSSBIND_SNAP_STORE_CREDENTIALS`، وهو سر يحوي ما يطبعه هذا الأمر من snapcraft، أداة Canonical:',
    "The snaps build in crossbind's linux image, so any Linux runner with Docker uploads them. A release builds nothing and runs anywhere.":
        'تُبنى حزم snap في صورة linux التي يوفرها crossbind، لذا يرفعها أي مشغّل Linux فيه Docker. ولا يبني طرح الإصدار شيئًا، ويعمل في أي مكان.',
    'The [snap-store](/extensions/snap-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'الملحق [snap-store](/extensions/snap-store/) هو هذا الناشر؛ والملحق الخاص بك الذي يحمل الاسم نفسه يحل محله ([الملحقات](/guide/using-extensions/#replace)). المرجع الكامل: [المتاجر](/reference/app/stores/).',
};
