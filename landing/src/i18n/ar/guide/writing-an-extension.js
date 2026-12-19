// The guide's "Writing an extension" page (src/guide/pages/writing-an-extension.js) in Arabic, keyed by its English.
export default {
    'Process bytes on a worker':
        'معالجة البايتات في خيط عمل',
    'Set the shared limits in the app config, then rebuild. The extension checks for cancellation between blocks.':
        'اضبط الحدود المشتركة في إعدادات التطبيق ثم أعد بناءه. تتحقق الإضافة من طلبات الإلغاء بين الكتل.',
    '[Native jobs](/reference/extension-api/host/#native-jobs)':
        '[المهام الأصلية](/reference/extension-api/host/#native-jobs)',
    'Writing an extension': 'كتابة ملحق',
    'Give an app a native function its host lacks, as a package any crossbind app lists: its shape, its steps and its checks.':
        'منح التطبيق دالة أصلية يفتقدها مضيفه، كحزمة يمكن لأي تطبيق crossbind إدراجها: شكلها وخطواتها وفحوصها.',
    "An extension adds functions to an app's host, which its page calls by name on every platform the extension takes. Write one when an app needs something of the device, as the clipboard, a sensor or a system dialog, that the web's own API cannot do in the system webview, or does worse.":
        'يضيف الملحق دوال إلى مضيف التطبيق، تستدعيها صفحته بأسمائها على كل منصة يدعمها الملحق. ويُكتب ملحق حين يحتاج التطبيق إلى شيء من الجهاز، مثل الحافظة أو مستشعر أو مربع حوار النظام، لا تستطيع الواجهة البرمجية للويب نفسها أداءه في عارض الويب الخاص بالنظام، أو تؤديه بشكل أسوأ.',
    'What it is, and when': 'ما هو، ومتى يُكتب',
    'An extension is a package that:': 'الملحق حزمة:',
    "adds functions to an app's host, which its page calls by name, on every platform it takes;":
        'تضيف دوال إلى مضيف التطبيق، تستدعيها صفحته بأسمائها، على كل منصة تدعمها؛',
    'builds from sources it carries, with no download;': 'تُبنى من مصادر تحملها، دون أي تنزيل؛',
    'checks every option the page gives, and rejects what it refuses with what mends it;':
        'تتحقق من كل خيار تعطيه الصفحة، وترفض ما لا تقبله مع ذكر ما يصلحه؛',
    'has page-side checks that pass in an app on each of its platforms.':
        'لها فحوص من جهة الصفحة تنجح في تطبيق على كل منصة من منصاتها.',
    "For C or C++ the page calls as a library, with no host of its own, publish the library instead ([Publishing a library](/guide/publishing-a-library/)). For code of one app alone, keep the extension in the app's repository and list it in its `crossbind.config.js` with `root` its folder, as a package would give. For the packages of another package manager, which a project declares and imports as it does Conan's, write a package source, which needs no app ([Package sources](/reference/extension-api/libraries/#package-sources)).":
        'أما كود C أو C++\u200e الذي تستدعيه الصفحة كمكتبة، دون مضيف خاص به، فتُنشر المكتبة بدلًا من ذلك ([نشر الحزم](/guide/publishing-a-library/)). وللكود الخاص بتطبيق واحد فقط، يُبقى الملحق في مستودع التطبيق ويُدرج في `crossbind.config.js` الخاص به مع `root` يشير إلى مجلده، كما كانت الحزمة ستعطيه. ولحزم مدير حزم آخر، يعلنها المشروع ويستوردها كما يفعل مع حزم Conan، يُكتب مصدر حزم، لا يحتاج إلى أي تطبيق ([مصادر الحزم](/reference/extension-api/libraries/#package-sources)).',
    'The package': 'الحزمة',
    "`{create} -- <name> Extension` makes a start: `crossbind-extension-<name>`, with one function every platform compiles from `native/<name>.cpp`, the page's module and types, and a README, named after the project.":
        'يصنع `{create} -- <name> Extension` نقطة البداية: `crossbind-extension-<name>`، مع دالة واحدة تحوّلها كل منصة برمجيًا من `native/<name>.cpp`، ووحدة الصفحة وأنواعها، وملف README، مسمّاة كلها باسم المشروع.',
    "Compare it with crossbind's [clipboard extension](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard):":
        'يمكن مقارنتها مع [ملحق clipboard](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard) في crossbind:',
    "Put shared sources in `gives['app:part'].sources` and platform code under the platform name, for example `macos: { sources: ['native/darwin.mm'] }`. On platforms where the part has no sources, the host omits it and calls from the page reject. List the supported platforms in the README.":
        "توضع المصادر المشتركة في `gives['app:part'].sources`، وكود المنصة تحت اسم المنصة، مثل `macos: { sources: ['native/darwin.mm'] }`. وعلى المنصات التي لا مصادر فيها للجزء، يحذفه المضيف وتُرفض الاستدعاءات من الصفحة. وتُذكر المنصات المدعومة في ملف README.",
    Steps: 'الخطوات',
    'The [Extension API](/reference/extension-api/descriptor/) is the contract in full; the steps are the order of the work:':
        '[واجهة الملحقات البرمجية](/reference/extension-api/descriptor/) هي العقد كاملًا؛ والخطوات هي ترتيب العمل:',
    "**Name it.** Lowercase letters and digits, from a letter, dashes between. Look on npm for the keyword `crossbind-extension` first, so two extensions do not take one name, which stops an app that lists both: crossbind keeps `app`, `events`, `windows`, `crossbind` and those that start with `page-`, one named as a role of the host's stops the build, and one named as an extension of the host's takes its place. Give it `contract: 13`, the version of the contract it is written for, and `roles` for each role of the host's it takes.":
        '**التسمية.** أحرف صغيرة وأرقام، تبدأ بحرف، وشرطات بينها. يُبحث أولًا في npm عن الكلمة المفتاحية `crossbind-extension`، كي لا يأخذ ملحقان اسمًا واحدًا، وهو ما يوقف التطبيق الذي يدرجهما معًا: إذ يحجز crossbind الأسماء `app` و `events` و `windows` و `crossbind` والأسماء التي تبدأ بالبادئة `page-`، والملحق المسمّى باسم أحد أدوار المضيف يوقف البناء، والمسمّى باسم أحد ملحقات المضيف يحل محله. ويُعطى `contract: 13`، أي إصدار العقد الذي كُتب له، و `roles` لكل دور من أدوار المضيف يتولاه.',
    "**Write the shared C++.** The entry registers each function as `<name>.<function>`, which the app checks as it starts, checks the options, and hands the call to the platform's code. A function that waits, as one that reads a file, goes `inBackground()`; one that calls the platform's UI goes `onMainThread()`, which runs it after what waits there, or through the Java on Android. What the extension starts as the app runs it starts in `onStart`, and what it keeps for a page it lets go of in `onPage`.":
        '**كتابة كود C++\u200e المشترك.** تسجّل نقطة الدخول كل دالة باسم `<name>.<function>`، الذي يتحقق منه التطبيق عند بدئه، وتتحقق من الخيارات، وتسلّم الاستدعاء إلى كود المنصة. والدالة التي تنتظر، مثل التي تقرأ ملفًا، تمر عبر `inBackground()`؛ والتي تستدعي واجهة المستخدم في المنصة تمر عبر `onMainThread()`، الذي يشغّلها بعد ما ينتظر هناك، أو عبر Java على Android. وما يبدؤه الملحق أثناء تشغيل التطبيق يبدؤه في `onStart`، وما يحتفظ به لصفحة ما يتخلى عنه في `onPage`.',
    '**Write each platform.** Each answers the call once, from any thread. A failure rejects with `crossbind: ` and what happened; a function never does nothing.':
        '**كتابة كل منصة.** تُجيب كلٌّ منها على الاستدعاء مرة واحدة، من أي سلسلة تنفيذ. والفشل يرفض الوعد مع `crossbind: ` وما حدث؛ ولا يجوز أن تمر الدالة دون أن تفعل شيئًا.',
    "**Declare platform requirements.** In `crossbind.extension.js`, put include folders, defines and platform settings in `gives['app:part']`. Under `ios`, declare frameworks, entitlements, usage descriptions, privacy reasons and any separate targets such as widgets. Under `android`, list permissions, manifest entries and resources. The build generates the native projects from these settings.":
        "**الإعلان عن متطلبات المنصة.** في `crossbind.extension.js`، توضع مجلدات التضمين (include) والتعريفات (defines) وإعدادات المنصة في `gives['app:part']`. وتحت `ios`، يُعلن عن الأطر والاستحقاقات (entitlements) وأوصاف الاستخدام وأسباب الخصوصية وأي أهداف منفصلة مثل الأدوات المصغّرة. وتحت `android`، تُدرج الأذونات وإدخالات ملف البيان والموارد. ويولّد البناء المشاريع الأصلية من هذه الإعدادات.",
    "**Write the page's module and types.** Each function checks its arguments before it calls `invoke`, so a wrong type fails at once, with the extension's name.":
        '**كتابة وحدة الصفحة وأنواعها.** تتحقق كل دالة من وسائطها قبل أن تستدعي `invoke`، لذا يفشل النوع الخاطئ فورًا، مع ذكر اسم الملحق.',
    '**Try it in an app.** Run `npm pack` in the extension folder. From the app, run `crossbind add ./crossbind-extension-greeter-0.1.0.tgz -p macos` with the path to your tarball, then `crossbind build -o app -p macos`. Repeat for each platform you support. If you link the extension during development, keep both packages in the same workspace.':
        '**التجربة في تطبيق.** يُشغَّل `npm pack` في مجلد الملحق. ومن التطبيق، يُشغَّل `crossbind add ./crossbind-extension-greeter-0.1.0.tgz -p macos` مع مسار أرشيف tarball الخاص بك، ثم `crossbind build -o app -p macos`. وتُكرَّر الخطوة لكل منصة مدعومة. وإذا رُبط الملحق أثناء التطوير، تُبقى الحزمتان في مساحة العمل نفسها.',
    "**Check it.** The app's page calls each function and checks its answer, on each platform: on the desktop with `crossbind app dev`, on iOS in the Simulator and on Android in the emulator. crossbind's own extensions have their checks in `e2e/desktop-app/src/main.js`, as `checkClipboard`. How crossbind checks its own: [Testing](/reference/extension-api/packaging/#testing).":
        '**التحقق.** تستدعي صفحة التطبيق كل دالة وتتحقق من إجابتها، على كل منصة: على سطح المكتب عبر `crossbind app dev`، وعلى iOS في محاكي iOS، وعلى Android في المحاكي. ولملحقات crossbind نفسها فحوصها في `e2e/desktop-app/src/main.js`، مثل `checkClipboard`. وكيف يتحقق crossbind من ملحقاته: [الاختبار](/reference/extension-api/packaging/#testing).',
    "**Publish.** `npm publish` with the package's license as its SPDX expression, the keyword `crossbind-extension`, `crossbind` as a peer dependency of the versions it was checked with, and `crossbind.category` naming the heading crossbind.dev's Extensions page lists it under: `geo`, `image`, `database`, `crypto`, `network`, `text`, `compression`, `system`, `links`, `webview`, `publishing`, `installers`, `integrations`, `languages` or `sources`. Publish from CI with `npm publish --provenance`, or through a trusted publisher, for the page's Provenance mark.":
        '**النشر.** يُنشر عبر `npm publish` مع ترخيص الحزمة كتعبير SPDX، والكلمة المفتاحية `crossbind-extension`، و `crossbind` كتبعية نظيرة (peer dependency) للإصدارات التي جرى التحقق معها، و `crossbind.category` الذي يسمّي العنوان الذي تدرجه تحته صفحة الملحقات في crossbind.dev: `geo` أو `image` أو `database` أو `crypto` أو `network` أو `text` أو `compression` أو `system` أو `links` أو `webview` أو `publishing` أو `installers` أو `integrations` أو `languages` أو `sources`. ويُنشر من CI عبر `npm publish --provenance`، أو عبر ناشر موثوق (trusted publisher)، للحصول على علامة «إثبات المصدر» في الصفحة.',
    'Beyond functions': 'ما بعد الدوال',
    'An extension takes more than calls, through the same registry, each with its section in the Extension API:':
        'يأخذ الملحق أكثر من الاستدعاءات، عبر السجل نفسه، ولكلٍّ منها قسمه في واجهة الملحقات البرمجية:',
    'URLs the page loads, as `<img>` and `<video>` do: `registry.route()`, [Routes](/reference/extension-api/routes/#routes).':
        'عناوين URL التي تحمّلها الصفحة، كما يفعل `<img>` و `<video>`: `registry.route()`، [المسارات](/reference/extension-api/routes/#routes).',
    "Progress before an answer, and the page's cancel: `call.send()`, `call.onCancel()`, [Messages, cancels and bytes](/reference/extension-api/messages/).":
        'التقدم قبل الإجابة، وإلغاء الصفحة: `call.send()` و `call.onCancel()`، [الرسائل والإلغاء والبايتات](/reference/extension-api/messages/).',
    "What it starts as the app runs, the app's windows, pages, state before its user, quit and reopening: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [The native side](/reference/extension-api/native/).":
        'ما يبدؤه أثناء تشغيل التطبيق، ونوافذ التطبيق، وصفحاته، وحالته في الواجهة أمام المستخدم، والإنهاء، وإعادة الفتح: `onStart` و `onWindow` و `onWindowClosed` و `onPage` و `onActive` و `onClose` و `onQuitRequest` و `onQuit` و `onReopen`، [الجانب الأصلي](/reference/extension-api/native/).',
    'Events the page listens for: `registry.events()`, [The native side](/reference/extension-api/native/).':
        'الأحداث التي تستمع إليها الصفحة: `registry.events()`، [الجانب الأصلي](/reference/extension-api/native/).',
    'Launches, and the links, files, user activities and quick actions the system opens the app with: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, with what the descriptor declares, [Launches and links](/reference/extension-api/links/#launches-and-links).':
        'عمليات الإطلاق، والروابط والملفات وأنشطة المستخدم (user activities) والإجراءات السريعة التي يفتح النظام بها التطبيق: `onLaunch` و `onOpenUrl` و `onOpenFiles` و `onUserActivity` و `onShortcutItem`، مع ما يعلنه الواصف، [عمليات الإطلاق والروابط](/reference/extension-api/links/#launches-and-links).',
    'Notifications and push on iOS and macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Notifications and push](/reference/extension-api/links/#notifications-and-push).':
        'الإشعارات والإشعارات الفورية (push) على iOS و macOS: `onNotification` و `addNotificationCategories()` و `registerForPush()` و `onPushToken` و `onPushTokenFailure` و `onPushMessage`، [الإشعارات والإشعارات الفورية](/reference/extension-api/links/#notifications-and-push).',
    "The page's navigations, downloads, drops, dialogs, permissions and file inputs: the hooks of the role of each, which an extension takes from the host's with `roles`, [The page's requests](/reference/extension-api/page/#the-page-s-requests).":
        'عمليات التنقل في الصفحة، والتنزيلات، والإفلات، ومربعات الحوار، والأذونات، وحقول إدخال الملفات: خطافات الدور الخاص بكلٍّ منها، التي يتولاها الملحق بدلًا من ملحق المضيف عبر `roles`، [طلبات الصفحة](/reference/extension-api/page/#the-page-s-requests).',
    "What one of the host's own does, as its tray: `roles`, [The host's own extensions](/reference/extension-api/host/#the-host-s-own-extensions).":
        'ما يفعله أحد ملحقات المضيف نفسه، مثل علبة النظام: `roles`، [ملحقات المضيف نفسه](/reference/extension-api/host/#the-host-s-own-extensions).',
    'Files the app carries for it, as models: `app:part.files`, `registry.files()`, [What an extension is](/reference/extension-api/descriptor/#what-an-extension-is).':
        'الملفات التي يحملها التطبيق من أجله، مثل النماذج: `app:part.files` و `registry.files()`، [ما هو الملحق](/reference/extension-api/descriptor/#what-an-extension-is).',
    'A store the app is published to, or what installs a desktop app: `publisher`, `installer`, [Publishers](/reference/extension-api/publishers/#publishers), [Installers](/reference/extension-api/publishers/#installers).':
        'متجر يُنشر فيه التطبيق، أو ما يثبّت تطبيق سطح المكتب: `publisher` و `installer`، [الناشرون](/reference/extension-api/publishers/#publishers)، [المثبِّتات](/reference/extension-api/publishers/#installers).',
    'A command of `crossbind app`: `commands`, [Commands](/reference/extension-api/publishers/#commands).':
        'أمر من أوامر `crossbind app`: `commands`، [الأوامر](/reference/extension-api/publishers/#commands).',
    'A widget, a share extension or a notification service of an iOS app, and the App Group it shares with the app: `ios.targets`, [iOS app extensions](/reference/extension-api/mobile/#ios-app-extensions).':
        'أداة مصغّرة (widget) أو ملحق مشاركة (share extension) أو خدمة إشعارات لتطبيق iOS، و App Group الذي تتشاركه مع التطبيق: `ios.targets`، [ملحقات تطبيقات iOS](/reference/extension-api/mobile/#ios-app-extensions).',
    "What the system hands an app at launch reaches the owner the descriptor names: a scheme, a file type, a site, a user activity's type or a quick action has one owner, the app or one extension, and an extension that declares one calls its hook. What the host keeps for itself, [What the host keeps](/reference/extension-api/limits/#what-the-host-keeps) lists.":
        'ما يسلّمه النظام إلى التطبيق عند الإطلاق يصل إلى المالك الذي يسمّيه الواصف: فلكل مخطط (scheme)، أو نوع ملف، أو موقع، أو نوع نشاط مستخدم، أو إجراء سريع مالك واحد، هو التطبيق أو ملحق واحد، والملحق الذي يعلن واحدًا منها يتلقاه عبر خطافه. أما ما يحتفظ به المضيف لنفسه، فيسرده قسم [ما يحتفظ به المضيف](/reference/extension-api/limits/#what-the-host-keeps).',
    'Before you publish': 'قبل النشر',
    "Every option the page gives is checked in C++, and in the page's module.":
        'يُتحقق من كل خيار تعطيه الصفحة في C++\u200e، وفي وحدة الصفحة.',
    'Each call is answered once on every path, a failure as well.':
        'يُجاب على كل استدعاء مرة واحدة في كل مسار، بما في ذلك الفشل.',
    "Nothing holds up the module's thread.": 'لا شيء يعطّل سلسلة تنفيذ الوحدة.',
    "Nothing reaches beyond what the page could do itself without the app's opt-in in the extension's options.":
        'لا شيء يتجاوز ما كانت الصفحة تستطيع فعله بنفسها دون موافقة صريحة من التطبيق في خيارات الملحق.',
    'Each platform the README names has passed its page-side checks.':
        'اجتازت كل منصة يسمّيها ملف README فحوصها من جهة الصفحة.',
    'The package carries its sources. The `bundled` field of `app:part` lists third-party code shipped with the part.':
        'تحمل الحزمة مصادرها. ويُدرج الحقل `bundled` في `app:part` الكود من أطراف ثالثة الذي يُشحن مع الجزء.',
    "The extension gives the `contract` it is written for, and `roles` for each role of the host's it takes.":
        'يذكر الملحق `contract` الذي كُتب له، و `roles` لكل دور من أدوار المضيف يتولاه.',
    "Each hook does its work on the thread its section names, and hands what the page should hear of on through `registry.events()`, with `hold()` where it may come before the page listens, as a launch's does.":
        'يؤدي كل خطاف عمله على سلسلة التنفيذ التي يسمّيها قسمه، ويمرر ما يجب أن تعلم به الصفحة عبر `registry.events()`، مع `hold()` حيث قد يصل قبل أن تستمع الصفحة، كما في أحداث الإطلاق.',
    'Each scheme, file type, site, user activity type and quick action the extension owns is in its descriptor, and the hook that gets them is called on each platform the system hands them over on.':
        'كل مخطط ونوع ملف وموقع ونوع نشاط مستخدم وإجراء سريع يملكه الملحق موجود في واصفه، والخطاف الذي يتلقاها يُستدعى على كل منصة يسلّمها النظام عليها.',
    'The files it carries are its own, inside its folder, with no link.':
        'الملفات التي يحملها ملفاته هو، داخل مجلده، دون أي رابط.',
};
