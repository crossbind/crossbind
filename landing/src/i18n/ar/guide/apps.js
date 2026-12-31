// The guide's "Apps" page (src/guide/pages/apps.js) in Arabic, keyed by its English.
export default {
    Overview: 'نظرة عامة',
    'Build a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code, and with no Node.js and no browser engine inside.':
        'بناء صفحة في تطبيق لأنظمة macOS و Linux و Windows و iOS و Android، بكود أصلي أو من دونه، ودون Node.js ودون محرك متصفح بداخله.',
    "crossbind builds a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code. The page runs in the system webview; any C++ or Rust it imports runs natively in the app's own process, with no Node.js and no browser engine of its own.":
        'يبني crossbind صفحة في تطبيق لأنظمة macOS و Linux و Windows و iOS و Android، بكود أصلي أو من دونه. تعمل الصفحة في عارض الويب (webview) الخاص بالنظام؛ ويعمل ما تستورده من كود C++\u200e أو Rust تشغيلًا أصليًا في عملية (process) التطبيق نفسه، دون Node.js ودون محرك متصفح خاص به.',
    Setup: 'الإعداد',
    'Start from the template:': 'البدء من القالب:',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        'أو، في مشروع قائم، تثبيت مضيف التطبيق وإدراجه باسم `app()` في `extensions` وتعيين بيئة التشغيل إلى `app`:',
    "Keep `crossbind()` in the tool’s config. A direct `vite build` builds the website. `crossbind build` first asks the tool for the page, then builds the app. Put a custom command in `page`, for example `page: ['node', 'build.mjs']`. Use separate page and app folders. Your script controls any cleanup before it starts the bundler.":
        "يُبقى `crossbind()` في إعدادات الأداة. ويبني `vite build` المباشر الموقع. أما `crossbind build` فيطلب الصفحة من الأداة أولًا، ثم يبني التطبيق. ويوضع الأمر المخصص في `page`، مثل `page: ['node', 'build.mjs']`. ويُستخدم مجلدان منفصلان للصفحة والتطبيق. ويتحكم البرنامج النصي في أي تنظيف قبل أن يبدأ أداة التجميع.",
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threads/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        'يعيد كل استدعاء، وكل `new`، وكل قراءة لخاصية، وعدًا، كما في [عامل المتصفح](/guide/threads/). ويبقى الكائن في عملية التطبيق ما دامت الصفحة تحتفظ بمقبضه (handle)، ويحتفظ الخطأ بحقوله الخاصة، مثل `code`.',
    'Develop and build': 'التطوير والبناء',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and a custom `page` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        'يفتح تطبيق هذا الجهاز على خادم التطوير الخاص بالأداة، أو على خادم crossbind نفسه مع Rollup و Rolldown وأمر `page` المخصص، إذ لا خادم لها. وتعديل الصفحة يعيد تحميلها؛ وتعديل الكود الأصلي يعيد بناء التطبيق ويفتحه من جديد. وتظهر وحدة التحكم الخاصة بالصفحة في الطرفية.',
    'Writes the app and what installs it: `release/<name>.app` for both Apple silicon and Intel by default, signed ad hoc or with a [Developer ID](/reference/app/installers/#signing-a-macos-app), and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        'يكتب التطبيق وما يثبّته: `release/<name>.app` لمعالجات Apple silicon و Intel معًا افتراضيًا، موقّعًا توقيعًا مخصصًا (ad hoc) أو بمعرّف [Developer ID](/reference/app/installers/#signing-a-macos-app)، وملف `.dmg` الخاص به على macOS؛ ومجلدًا وملفي `.tar.gz` و `.deb` الخاصين به على Linux.',
    'The Linux app for x64 and arm64, from a Mac too.': 'تطبيق Linux لمعماريتي x64 و arm64، من جهاز Mac أيضًا.',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        'تطبيق Windows لمعماريتي x64 و arm64، ولكل منهما ملفا `.zip` و `-setup.exe` الخاصان به، من جهاز Mac أو Linux أيضًا.',
    'Opens the app in the iOS Simulator on the dev server: the one booted, else an iPhone of the newest iOS.':
        'يفتح التطبيق في محاكي iOS على خادم التطوير: المحاكي الذي يعمل، وإلا فجهاز iPhone بأحدث إصدار من iOS.',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). With several connected, `--device <name>` picks one by its name or UDID. The phone reaches the dev server through its cable, or over the local network when it is paired that way.":
        'يفتح التطبيق على جهاز iPhone أو iPad المتصل، موقَّعًا من Xcode لفريق التطبيق (ويكفي فريق Personal Team مجاني). وحين تتصل عدة أجهزة، يختار `--device <name>` أحدها باسمه أو بمعرّف UDID. ويصل الهاتف إلى خادم التطوير عبر كبله، أو عبر الشبكة المحلية حين يكون مقترنًا بهذه الطريقة.',
    "Writes the app's Xcode project, `release/<name>-ios/`.": 'يكتب مشروع Xcode الخاص بالتطبيق، `release/<name>-ios/`.',
    'Installs the app on the attached Android device or emulator and opens it on the dev server. crossbind starts no emulator: start one, or connect a phone with USB debugging on; with several attached, set `ANDROID_SERIAL`. On an Apple silicon Mac its amd64 build image runs emulated, so the app takes a while to reopen after an edit to native code.':
        'يثبّت التطبيق على جهاز Android أو المحاكي المتصل ويفتحه على خادم التطوير. لا يشغّل crossbind أي محاكٍ: يمكنك تشغيل محاكٍ، أو توصيل هاتف مع تفعيل تصحيح أخطاء USB؛ وحين تتصل عدة أجهزة، يُعيَّن `ANDROID_SERIAL`. وعلى جهاز Mac بمعالج Apple silicon، تعمل صورة البناء amd64 الخاصة به بالمحاكاة، لذا يستغرق التطبيق بعض الوقت ليُعاد فتحه بعد تعديل الكود الأصلي.',
    "Writes the app's Gradle project and its release `.apk`, for arm64-v8a and x86_64, and an `.aab` with an upload key.":
        'يكتب مشروع Gradle الخاص بالتطبيق وملف `.apk` الخاص بالإصدار (release)، لمعماريتي arm64-v8a و x86_64، وملف `.aab` حين يتوفر مفتاح الرفع.',
    "Writes the app's package for Android TV, once `androidTV({ banner })` of [the Android TV extension](/reference/config/crossbind-config/#android-tv) is among the extensions.":
        'يكتب حزمة التطبيق الخاصة بأجهزة Android TV، ما دام استدعاء `androidTV({ banner })` من [إضافة Android TV](/reference/config/crossbind-config/#android-tv) بين الإضافات.',
    "Builds the project that `crossbind build -p ios` or `-p android` wrote and opens the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page's console shows in the terminal.":
        'يبني المشروع الذي كتبه `crossbind build -p ios` أو `-p android` ويفتح التطبيق في محاكي iOS، أو على جهاز iPhone أو iPad باستخدام `-a device`، أو على جهاز Android المتصل، بصفحته الخاصة ومن دون خادم تطوير. وتظهر وحدة التحكم الخاصة بالصفحة في الطرفية.',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=docker-exec`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        'يتضمن القالب نصًا برمجيًا في npm لكل منها: `npm run dev` و `npm run build:windows` و `npm run dev:android` وغيرها. وتُبنى تطبيقات macOS باستخدام أدوات سطر الأوامر في Xcode، وتطبيقات iOS باستخدام Xcode. أما تطبيقات Linux و Windows و Android فتُبنى في صور Docker التي يوفرها crossbind على هذا الجهاز، مع المشغّل الافتراضي أو `RUNNER=docker-exec`؛ ولا يمكن بناؤها على [مشغّل بعيد](/guide/remote-builds/) أو محلي.',
    "An Android app reaches the device through this machine's `adb`, which crossbind does not install: `brew install --cask android-platform-tools` on macOS, `sudo apt install adb` on Debian and Ubuntu, or Android Studio's. An app the device already has under another key, such as the one Google Play installed, cannot be updated: crossbind names the `adb uninstall` that removes it, with its data, and leaves running it to you.":
        'يصل تطبيق Android إلى الجهاز عبر الأداة `adb` على هذا الحاسوب، ولا يثبّتها crossbind: عبر `brew install --cask android-platform-tools` على macOS، أو `sudo apt install adb` على Debian و Ubuntu، أو الأداة المضمّنة في Android Studio. ولا يمكن تحديث تطبيق موجود على الجهاز بمفتاح آخر، مثل الذي ثبّته Google Play: يذكر crossbind أمر `adb uninstall` الذي يزيله مع بياناته، ويترك تشغيله لك.',
    'To ship a website too, use the same entry point with the bundler. Use `vite` to serve the website, `vite build` to build it, and `crossbind app dev` for the native app. Pass tool arguments after `--`, as in `crossbind build -- --mode staging`.':
        'ولشحن موقع ويب أيضًا، تُستخدم نقطة الدخول نفسها مع أداة التجميع. ويُستخدم `vite` لخدمة الموقع، و `vite build` لبنائه، و `crossbind app dev` للتطبيق الأصلي. وتُمرَّر وسيطات الأداة بعد `--`، كما في `crossbind build -- --mode staging`.',
    'What the app does for the page': 'ما يقدّمه التطبيق للصفحة',
    "The page imports the app's own functions from `@crossbind/extension-app/page`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        'تستورد الصفحة دوال التطبيق نفسه من `@crossbind/extension-app/page`، ويصل إليها كود C++\u200e في التطبيق بأسمائها باستخدام `invoke()` من `<crossbind/extension.h>`:',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, the paths of the files dropped on a desktop window, as the event `drop`, and the app's own data, cache and log folders.":
        '**الملفات:** مربعات حوار الفتح والرسائل في كل مكان، ومربعات حوار الحفظ على سطح المكتب، ومسارات الملفات التي تُفلت على نافذة على سطح المكتب، عبر الحدث `drop`، ومجلدات البيانات وذاكرة التخزين المؤقت والسجلات الخاصة بالتطبيق.',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet, a TV or a desktop (`device.formFactor`), and the system's version, as the page starts.":
        '**مكان التشغيل:** يخبر `device` الصفحة عند بدئها بمنصتها، ومعماريتها، وما إذا كان الجهاز هاتفًا أو جهازًا لوحيًا أو تلفازًا أو جهاز سطح مكتب (`device.formFactor`)، وإصدار النظام.',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**واجهة النظام (shell):** فتح رابط في المتصفح الافتراضي، وفتح ملف في تطبيقه الافتراضي حيث يسمح `shell({ openPath })` بذلك، وإظهار ملف في مجلده، ونقل ملف إلى سلة المحذوفات.',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '**القوائم وأيقونة علبة النظام والإشعارات** على سطح المكتب. وتصل النقرات عليها إلى الصفحة كأحداث، وكذلك الأحداث التي يطلقها كود C++\u200e في التطبيق.',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**الروابط والمثيل الواحد:** يفتح `app({ urlSchemes })` التطبيق من روابطه الخاصة، ويسلّم `instance({ single: true })` التشغيل الثاني إلى التطبيق الذي يعمل.',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**الأجهزة:** تصل الكاميرا والميكروفون والموقع إلى الصفحة عبر واجهات الويب البرمجية نفسها، بعد أن يذكر `app({ permissions })` سبب كل منها.',
    'The [reference](/reference/js/app/#the-app-s-functions) lists which platform has which.':
        'يسرد [المرجع](/reference/js/app/#the-app-s-functions) ما يتوفر منها على كل منصة.',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        'الملحق حزمة تمنح الصفحة مزيدًا من دوال التطبيق. ويثبّت `crossbind add <package>` الملحق ويدرجه في `crossbind.config.js`؛ ويبني مضيف التطبيق الكود الأصلي للملحق ضمنه.',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/using-extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        'يحمل كل ملحق الكلمة المفتاحية [crossbind-extension]({search}) في npm، بما فيها ملحقات crossbind نفسه، ولم يراجع crossbind الملحقات التي ينشرها غيره. ويبدأ `{create} -- my-extension Extension` ملحقًا خاصًا بك. وتشرح صفحة [الملحقات](/guide/using-extensions/) كيفية استخدام الملحق وكتابته، ويسرد [الفهرس]({catalog}) ملحقات crossbind نفسه.',
    Configuration: 'الإعدادات',
    'The options of `app()` in `crossbind.config.js` describe the app. Every one is optional:':
        'تصف خيارات `app()` في `crossbind.config.js` التطبيق. وكل خيار منها اختياري:',
    "The name the app shows: its window's title, its menus, the label under its icon.":
        'الاسم الذي يعرضه التطبيق: عنوان نافذته، وقوائمه، والتسمية أسفل أيقونته.',
    'The bundle id on Apple platforms, the application id on Android.':
        'معرّف الحزمة (bundle id) على منصات Apple، ومعرّف التطبيق (application id) على Android.',
    "A square PNG, best at 1024 × 1024, made into each platform's icon.":
        'صورة PNG مربعة، ويُفضَّل أن تكون \u200e1024 × 1024، تُصنع منها أيقونة كل منصة.',
    "The first desktop window's size and limits, `resizable`, `fullscreen` and `titleBar` (which lays a macOS page under the title bar's buttons), and every window's `backgroundColor`.":
        'حجم أول نافذة على سطح المكتب وحدوده، و `resizable` و `fullscreen` و `titleBar` (الذي يضع صفحة macOS تحت أزرار شريط العنوان)، و `backgroundColor` لكل نافذة.',
    'The category macOS and Linux menus list the app under, and the line its About panel shows.':
        'الفئة التي تسرد قوائم macOS و Linux التطبيق تحتها، والسطر الذي تعرضه لوحة «حول» الخاصة به.',
    'The schemes whose links open the app.': 'مخططات URL التي تفتح روابطها التطبيق.',
    'The reason the app gives for the camera, the microphone and the location.':
        'السبب الذي يذكره التطبيق لاستخدام الكاميرا والميكروفون والموقع.',
    'The Apple team that signs an iOS app.': 'فريق Apple الذي يوقّع تطبيق iOS.',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "توضع خيارات الملحق في استدعائه داخل `extensions`: يُبقي `instance({ single: true })` تطبيق سطح المكتب على نسخة واحدة، ويحدد `shell({ openPath: ['data', 'picked'] })` أين يمكن للدالة `shell.openPath` في الصفحة فتح الملفات، ويحدد `updater({ url, publicKey })` أين يجد تطبيق سطح المكتب تحديثاته.",
    Distribute: 'التوزيع',
    "`crossbind build` writes what installs a desktop app beside it, and `crossbind upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        'يكتب `crossbind build` بجانب تطبيق سطح المكتب ما يثبّته، ويبني `crossbind upload <store>` التطبيق ويرسله إلى مختبري المتجر: `app-store` إلى App Store Connect و TestFlight، و `google-play` إلى مسار اختبار في Google Play، و `github` مثبِّتات تطبيق سطح المكتب وتحديثه إلى مسودة إصدار GitHub؛ ثم يطرحه `crossbind release <store>` للجميع. ويضيف `crossbind add @crossbind/extension-<store>` متجرًا إلى التطبيق. ولكل منها صفحته:',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[المثبِّتات والتوقيع](/guide/installers/): صورة القرص، وحزمة Debian، وبرنامج الإعداد، والمفاتيح التي توقّع تطبيق macOS أو Windows.',
    '[Updates](/guide/updates/): a desktop app that updates itself and a store app that updates its page, with updates only your key signs.':
        '[التحديثات](/guide/updates/): تطبيق سطح مكتب يحدّث نفسه، وتطبيق من متجر يحدّث صفحته، بتحديثات لا يوقّعها إلا مفتاحك.',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/) و [Google Play](/guide/google-play/) و [GitHub Releases](/guide/github-releases/): أمر واحد لكل منها، من جهازك أو من CI.',
    '[Snap Store](/guide/snap-store/): a Linux app, to its testers and then to everyone.':
        '[Snap Store](/guide/snap-store/): تطبيق Linux، لمن يختبرونه ثم للجميع.',
    "[Meta Horizon Store](/guide/meta-horizon-store/): a Quest app, to a private testing channel and then to Meta's review.":
        '[Meta Horizon Store](/guide/meta-horizon-store/): تطبيق Quest، إلى قناة اختبار خاصة ثم إلى مراجعة Meta.',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget و Microsoft Store](/guide/winget-microsoft-store/): يأخذ كلاهما برنامج إعداد Windows من إصدار GitHub.',
    "Each store is a publisher that an [extension](/guide/using-extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        'كل متجر ناشر يضيفه [ملحق](/guide/using-extensions/)؛ والملحق الخاص بك الذي يحمل الاسم نفسه يحل محل ملحق crossbind.',
    Size: 'الحجم',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        'لا يُضمَّن بداخله أي محرك متصفح، لذا يبقى التطبيق صغيرًا؛ والتفاصيل في [أحجام التطبيق النموذجي](/guide/performance/#size).',
    Limits: 'القيود',
    "**A page from a build tool:** Vite, Rsbuild, Rspack, webpack, Next.js's static export, Rollup, Rolldown, esbuild or Bun. The app carries its page and runs no server, so a page rendered at each request, as Next.js's dynamic routes, cannot be it: make it client-rendered, with its data from an API. To show a deployed site as it is, add `@crossbind/extension-page-navigation`, list the site's origin in `pageNavigation({ load })` and open it with `location.href`; it reaches none of the app's functions, and a store may turn down an app that only shows a website ([Security](/reference/app/security/)).":
        '**صفحة من أداة بناء:** Vite أو Rsbuild أو Rspack أو webpack أو التصدير الثابت في Next.js أو Rollup أو Rolldown أو esbuild أو Bun. يحمل التطبيق صفحته ولا يشغّل أي خادم، لذا لا يمكن أن تكون صفحته صفحةً تُصيَّر عند كل طلب، مثل المسارات الديناميكية في Next.js: يُرجى جعلها تُصيَّر لدى العميل، مع جلب بياناتها من واجهة برمجية. ولعرض موقع منشور كما هو، يُضاف `@crossbind/extension-page-navigation`، ويُدرج أصل الموقع في `pageNavigation({ load })`، ويُفتح باستخدام `location.href`؛ ولا يصل الموقع إلى أي من دوال التطبيق، وقد يرفض المتجر تطبيقًا لا يعرض إلا موقعًا إلكترونيًا ([الأمان](/reference/app/security/)).',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later. An Android TV app runs from Android 12 on, on 32-bit armeabi-v7a too.':
        '**macOS 11 و iOS 15.1 و Android 13** أو أحدث: iOS على معمارية arm64 وحدها، و Android على arm64-v8a و x86_64 مع Android System WebView 116 أو أحدث. ويعمل تطبيق Android TV بدءًا من Android 12، وعلى armeabi-v7a بنظام 32 بت أيضًا.',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        'يحتاج **Linux** إلى نظام glibc مع WebKitGTK 4.1 بإصدار 2.40 أو أحدث. ويحتاج **Windows** إلى WebView2 Runtime، الذي يتضمنه Windows 11.',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](/reference/app/limits/) lists what is still unchecked on each platform.':
        '**لم يُتحقق بعد من كل شيء في كل مكان:** التوقيع بمعرّف Developer ID حقيقي والتصديق لدى Apple (notarization)\u200e، وتوقيع Windows بخدمة مفاتيح سحابية، والبناء على جهاز Windows، وعدة دوال لسطح المكتب على Linux و Windows. ويسرد [المرجع](/reference/app/limits/) ما لم يُتحقق منه بعد على كل منصة.',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [Identity and window](/reference/app/window/) and the pages after it.':
        'القالب هو [examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app): صفحة، وكود C++\u200e، ومكتبة مبنية مسبقًا، مع نص برمجي لكل منصة. المرجع الكامل: [الهوية والنافذة](/reference/app/window/) والصفحات التي تليها.',
    Apps: 'التطبيقات',
    Extensions: 'الملحقات',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name}): {summary}',
};
