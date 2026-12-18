// The guide's "Extensions" page (src/guide/pages/using-extensions.js) in Arabic, keyed by its English.
export default {
    'What an extension of a crossbind app is, how to add, replace, leave out or write one, what it reaches and what the contract promises.':
        'ما هو ملحق تطبيق crossbind، وكيف يُضاف أو يُستبدل أو يُستبعد أو يُكتب، وما يصل إليه، وما يعد به العقد.',
    "Almost everything a crossbind app does beyond running your page and native code comes from npm packages: the dialogs, the menus, the updater, the installers, the store uploads. Yours use the same contract, so you can add to an app, replace a part or take one out. [The catalog](/extensions/) lists crossbind's own.":
        'كل ما يفعله تطبيق crossbind تقريبًا، بعد تشغيل صفحتك وكودك الأصلي، يأتي من حزم npm: مربعات الحوار، والقوائم، وأداة التحديث، والمثبِّتات، والرفع إلى المتاجر. وتستخدم ملحقاتك العقد نفسه، لذا يمكنك الإضافة إلى التطبيق، أو استبدال جزء منه، أو استبعاده. ويسرد [الفهرس](/extensions/) ملحقات crossbind نفسها.',
    'What an extension is': 'ما هو الملحق',
    "A package with three parts: a descriptor the build reads, native code the app's host compiles in, and functions your page imports. Below is a whole one, from `examples/app-extension`.":
        'حزمة من ثلاثة أجزاء: واصف (descriptor) يقرؤه البناء، وكود أصلي يضمّنه مضيف التطبيق عند التحويل البرمجي، ودوال تستوردها صفحتك. وفيما يلي ملحق كامل، من `examples/app-extension`.',
    'The build reads the descriptor with your config and compiles the sources into the app. A call from the page goes by name, `starter.greet`, to the function the extension registered, with JSON values and bytes either way.':
        'يقرأ البناء الواصف مع إعداداتك ويحوّل المصادر برمجيًا داخل التطبيق. ويذهب الاستدعاء من الصفحة بالاسم، `starter.greet`، إلى الدالة التي سجّلها الملحق، مع قيم JSON وبايتات في الاتجاهين.',
    'Code that is the same everywhere goes in `app:part.sources`. What one platform needs goes under `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` or `app:part.android`, in Objective-C, Swift, Java or Kotlin where that is what the platform speaks.':
        'الكود الذي يبقى نفسه في كل مكان يوضع في `app:part.sources`. وما تحتاج إليه منصة واحدة يوضع تحت `app:part.macos` أو `app:part.ios` أو `app:part.linux` أو `app:part.windows` أو `app:part.android`، بلغة Objective-C أو Swift أو Java أو Kotlin حيث تكون تلك لغة المنصة.',
    Descriptor: 'الواصف',
    'Native code': 'الكود الأصلي',
    'Page functions': 'دوال الصفحة',
    'Your config': 'إعداداتك',
    'Your page': 'صفحتك',
    'Add one': 'إضافة ملحق',
    '`crossbind add` installs the package with your package manager and lists it in your config. The next build compiles it in.':
        'يثبّت `crossbind add` الحزمة بمدير الحزم لديك ويدرجها في إعداداتك. ويضمّنها البناء التالي.',
    "Only the extensions `extensions` lists are built in, with those they bring and the host's own; nothing loads at run time. An extension's options are its call's, as `shell({ openPath: ['logs'] })` gives the host's `shell` one.":
        "لا يُبنى ضمن التطبيق إلا الملحقات التي يسردها `extensions`، مع ما تجلبه من ملحقات وملحقات المضيف نفسه؛ ولا يُحمَّل شيء وقت التشغيل. وخيارات الملحق هي وسائط استدعائه، كما يعطي `shell({ openPath: ['logs'] })` الملحق `shell` في المضيف خيارًا.",
    "A build checks each extension as the config loads, before anything compiles, and what they give together, as their Info.plist keys and Android manifests, as it writes each platform's project. In Docker it sees the project's workspace root, and a package linked in from outside it, as a sibling folder's, read-only.":
        'يتحقق البناء من كل ملحق عند تحميل الإعدادات، قبل تحويل أي شيء برمجيًا، ومما تقدّمه الملحقات معًا، مثل مفاتيح Info.plist وملفات البيان في Android، عند كتابة مشروع كل منصة. وفي Docker، يرى جذر مساحة العمل الخاصة بالمشروع، والحزمة المربوطة من خارجه، كحزمة في مجلد مجاور، للقراءة فقط.',
    'Replace one': 'استبدال ملحق',
    "Each default holds roles. Take a role with `roles` and the default gives up that role alone: here `menu` keeps the menus and notifications while this extension answers `tray.set` and `tray.remove`, and the page's code stays as it is. The `page-*` extensions are roles too: a browser-like app takes `page-navigation` to decide where its pages go.":
        'يحمل كل ملحق افتراضي أدوارًا. وحين يُؤخذ دور باستخدام `roles`، يتخلى الملحق الافتراضي عن ذلك الدور وحده: فهنا يحتفظ `menu` بالقوائم والإشعارات بينما يجيب هذا الملحق عن `tray.set` و `tray.remove`، ويبقى كود الصفحة كما هو. وملحقات `page-*` أدوار أيضًا: فالتطبيق الشبيه بالمتصفح يأخذ `page-navigation` ليحدد إلى أين تذهب صفحاته.',
    "Or give an extension the name of a default other than a `page-*` one: it takes that default's whole place, with a warning. This is how to replace a store or an installer, with an extension named `google-play`, `dmg` and so on.":
        'أو يُعطى الملحق اسم ملحق افتراضي غير ملحقات `page-*`: فيأخذ مكان ذلك الملحق الافتراضي كاملًا، مع تحذير. وهذه طريقة استبدال متجر أو مثبِّت، بملحق اسمه `google-play` أو `dmg` وهكذا.',
    'Leave one out': 'استبعاد ملحق',
    "Its native code, commands, stores and installers go with it. A setting that nothing would honor stops the build: `without: ['links']` beside `app({ urlSchemes })` is an error. Name unwanted packagers in `without` as well.":
        "يذهب معه كوده الأصلي وأوامره ومتاجره ومثبِّتاته. والإعداد الذي لن يلتزم به أي شيء يوقف البناء: فوجود `without: ['links']` بجوار `app({ urlSchemes })` خطأ. وتُدرج أدوات التحزيم (packagers) غير المرغوب فيها في `without` أيضًا.",
    'Write one': 'كتابة ملحق',
    'The template is the extension above, ready to rename; [Writing an extension](/guide/writing-an-extension/) takes it from a name to a publish. Publish it with the npm keyword `crossbind-extension` so others can [find it](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).':
        'القالب هو الملحق أعلاه، جاهزًا لإعادة التسمية؛ وتأخذه صفحة [كتابة ملحق](/guide/writing-an-extension/) من الاسم حتى النشر. ويُنشر بالكلمة المفتاحية `crossbind-extension` في npm ليتمكن الآخرون من [العثور عليه](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).',
    'On the Extensions page': 'في صفحة الملحقات',
    'The [Extensions page](/extensions/) lists every package npm finds by the keyword `crossbind-extension` whose latest version takes `crossbind` as a peer dependency, as npm serves it when the site is built: its name, its description and its repository, none of its README and none of its code. Deprecating it on npm takes it off the page.':
        'تسرد [صفحة الملحقات](/extensions/) كل حزمة يجدها npm بالكلمة المفتاحية `crossbind-extension` ويأخذ أحدث إصداراتها `crossbind` كتبعية نظيرة (peer)، كما يقدّمها npm وقت بناء الموقع: اسمها ووصفها ومستودعها، دون شيء من ملف README ودون شيء من شيفرتها. ووسمها على npm بأنها متروكة (deprecated) يزيلها من الصفحة.',
    'Name the heading it goes under in its `package.json`, as `crossbind.category`: `geo`, `image`, `database`, `crypto`, `network`, `text` or `compression` for a library, `system`, `links` or `webview` for what an app does, `publishing` or `installers` for how it ships, `integrations`, `languages` or `sources` for a tool. Any other goes under Other.':
        'اذكر في ملف `package.json` الخاص بها، في `crossbind.category`، العنوان الذي تندرج تحته: `geo` أو `image` أو `database` أو `crypto` أو `network` أو `text` أو `compression` للمكتبة، و `system` أو `links` أو `webview` لما يفعله التطبيق، و `publishing` أو `installers` لطريقة توزيعه، و `integrations` أو `languages` أو `sources` للأداة. وأي قيمة أخرى تندرج تحت «أخرى».',
    '**Community** marks every package crossbind did not publish, which crossbind does not review.':
        '**المجتمع** وسمٌ لكل حزمة لم ينشرها crossbind، ولا يراجعها crossbind.',
    '**Provenance** marks one npm holds a provenance attestation for: a CI workflow built it from its public repository. Publishing from CI with `npm publish --provenance`, or through a trusted publisher, gives it one.':
        '**إثبات المصدر** وسمٌ لحزمة يحتفظ npm لها بشهادة إثبات المصدر: بناها سير عمل CI من مستودعها العام. والنشر من CI باستخدام `npm publish --provenance`، أو عبر ناشر موثوق (trusted publisher)، يمنحها هذه الشهادة.',
    "**Outdated** marks one whose `crossbind` range takes neither the site's version nor the stable release it leads to.":
        '**غير محدَّث** وسمٌ لحزمة لا يقبل نطاق `crossbind` فيها إصدار الموقع ولا الإصدار المستقر الذي يؤدي إليه.',
    'What it reaches': 'ما يصل إليه',
    'An extension reaches what the defaults do, through the same calls. The [Extension API](/reference/extension-api/descriptor/) describes each in full.':
        'يصل الملحق إلى ما تصل إليه الملحقات الافتراضية، عبر الاستدعاءات نفسها. وتصف [واجهة الملحقات البرمجية](/reference/extension-api/descriptor/) كلًّا منها بالتفصيل.',
    '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, each with what it declares, as `app:part.urlSchemes`':
        '`onOpenUrl` و `onOpenFiles` و `onUserActivity` و `onShortcutItem`، كل منها مع ما يعلنه، مثل `app:part.urlSchemes`',
    '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, each with `roles` under `app:part`':
        '`onNavigation` و `onHttpAuthentication` و `onDownload` و `onDrop` و `onPageDialog` و `onPagePermission` و `onFileInput`، كل منها مع `roles` ضمن `app:part`',
    "`packager`, `publisher`, `commands`, each with an `api` in place of crossbind's own modules":
        '`packager` و `publisher` و `commands`، كل منها مع `api` بدلًا من وحدات crossbind نفسها',
    'The contract': 'العقد',
    "An extension names the contract version it is written for, `contract: 13`, and a build stops on one it does not take: [Versions](/reference/extension-api/descriptor/#versions) lists what each one added. The contract is the [Extension API](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` and Android's `dev.crossbind.app.Extension` and `ExtensionHost`; nothing else of crossbind's is part of it.":
        'يسمّي الملحق إصدار العقد الذي كُتب له، `contract: 13`، ويتوقف البناء عند إصدار لا يقبله: ويسرد قسم [الإصدارات](/reference/extension-api/descriptor/#versions) ما أضافه كل إصدار. والعقد هو [واجهة الملحقات البرمجية](/reference/extension-api/descriptor/)، و `<crossbind/extension.h>`، و `<crossbind/app.h>`، و `dev.crossbind.app.Extension` و `ExtensionHost` في Android؛ ولا شيء آخر من crossbind جزء منه.',
    'Additions raise the newest version, and extensions written for older ones keep building. A breaking change raises the oldest version too: until crossbind 2.0.0 it may come in any release, marked as breaking in the notes; from 2.0.0 only in a major version.':
        'ترفع الإضافات أحدث إصدار، وتظل الملحقات المكتوبة للإصدارات الأقدم تُبنى. أما التغيير الكاسر (breaking change) فيرفع أقدم إصدار أيضًا: وحتى crossbind 2.0.0 قد يأتي في أي إصدار، مع وسمه بأنه كاسر في الملاحظات؛ وبدءًا من 2.0.0 لا يأتي إلا في إصدار رئيسي.',
    'Good to know': 'من المفيد معرفته',
    '**Some enter only where asked.** Those that open the app, as `links` and `files`, stay out of a build unless the config asks for them, and the updater, the stores, quick actions and Handoff only once you add them.':
        '**بعضها لا يدخل إلا عند الطلب.** فالتي تفتح التطبيق، مثل `links` و `files`، تبقى خارج البناء ما لم يطلبها الإعداد، وأداة التحديث والمتاجر والإجراءات السريعة و Handoff لا تدخل إلا بعد أن تضيفها.',
    "**What stays in the host.** The windows, the app's folders, quitting, events, calls by name and handing links and files to their owners: a page imports these from `@crossbind/extension-app/page`. Extensions can use the underlying functions from `@crossbind/core-app-page`.":
        '**ما يبقى في المضيف.** النوافذ، ومجلدات التطبيق، والإنهاء، والأحداث، والاستدعاءات بالاسم، وتسليم الروابط والملفات إلى أصحابها: تستوردها الصفحة من `@crossbind/extension-app/page`. ويمكن للملحقات استخدام الدوال الأساسية من `@crossbind/core-app-page`.',
    '**Compiled in, not loaded.** Adding or removing one takes a rebuild, and nothing loads at run time, so what an app ships is what its config listed.':
        '**مضمّن عند التحويل البرمجي، لا يُحمَّل.** تتطلب إضافة ملحق أو إزالته إعادة البناء، ولا يُحمَّل شيء وقت التشغيل، لذا فما يحمله التطبيق هو ما أدرجته إعداداته.',
    "**Yours to vet.** An extension's native code runs in your app's process with your app's rights. crossbind has not reviewed the ones others publish under [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): read one as you would any native dependency.":
        '**التدقيق مسؤوليتك.** يعمل الكود الأصلي للملحق داخل عملية تطبيقك بصلاحيات تطبيقك. ولم يراجع crossbind الملحقات التي ينشرها آخرون تحت [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): لذا يُقرأ الملحق كما تُقرأ أي تبعية أصلية.',
    '**Leave one out for what an app exposes, not for size:** the defaults add little ([measured](/guide/performance/#size)).':
        '**يُستبعد الملحق بسبب ما يكشفه التطبيق، لا بسبب الحجم:** فالملحقات الافتراضية لا تضيف إلا القليل ([بالقياس](/guide/performance/#size)).',
    '**A TypeScript page** reads the defaults\' types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s, because a bundler plugin puts `@crossbind/extension-app/page` together.':
        '**صفحة TypeScript** تقرأ أنواع الملحقات الافتراضية باستخدام `/// <reference types="@crossbind/extension-app/app" />`، كما تقرأ أنواع `vite/client`، لأن المكوّن الإضافي لأداة التجميع هو الذي يجمع `@crossbind/extension-app/page`.',
    Extensions: 'الملحقات',
};
