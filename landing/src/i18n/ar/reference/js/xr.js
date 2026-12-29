export default {
    "On Android, `quest()` opens a window and `openxr()` starts in VR. To [combine them](/guide/virtual-reality/#hybrid), use `quest({ hybrid: true })` with `openxr()`. Only the Lab host uses `openxr({ preview: true })` to allow calls from the `project-xr` role.":
        "على Android، يفتح `quest()` نافذة ويبدأ `openxr()` في وضع الواقع الافتراضي. [للجمع بين الوضعين](/guide/virtual-reality/#hybrid)، يمكن استخدام `quest({ hybrid: true })` مع `openxr()`. وحده تطبيق Lab المضيف يستخدم `openxr({ preview: true })` للسماح بالاستدعاءات من الدور `project-xr`.",
    "@crossbind/extension-xr": "@crossbind/extension-xr",
    "JavaScript and React scenes for WebXR and OpenXR.": "مشاهد JavaScript وReact لمنصتَي WebXR وOpenXR.",
    "XR.start()": "XR.start()",
    "The default mode is `immersive-vr`. The [examples](/guide/virtual-reality/) use WebXR in the browser and OpenXR in the app. Preview and frame callbacks are web only. Each subscription returns a function to unsubscribe.":
        "الوضع الافتراضي هو `immersive-vr`. تستخدم [الأمثلة](/guide/virtual-reality/) واجهة WebXR في المتصفح وOpenXR في التطبيق. تتوفر المعاينة ودوال الاستدعاء لكل إطار على الويب فقط. يُرجع كل اشتراك دالة لإلغائه.",
    "OpenXR": "OpenXR",
    "In native apps, enable optional features at build time and request them again at startup. Both default to false. Support depends on the device and runtime. WebXR can request hand tracking only.":
        "في التطبيقات الأصلية، فعّل الميزات الاختيارية عند البناء واطلبها مجددًا عند بدء التشغيل. كلتاهما معطّلة افتراضيًا. يعتمد الدعم على الجهاز وبيئة التشغيل. يمكن لواجهة WebXR طلب تتبّع اليدين فقط.",
    "Native `startSimulation()` follows the page clock while the headset draws independently. `XR.start()` can fail after a successful probe. On Android, pausing ends the session. Start a new one on resume. A hybrid app keeps its session through a pause. Returning to the window ends it.":
        "في التطبيقات الأصلية، تتبع `startSimulation()` ساعة الصفحة، بينما تعرض النظارة الصورة بشكل مستقل. قد تفشل `XR.start()` حتى بعد نجاح الفحص. في Android، يؤدي إيقاف التطبيق مؤقتًا إلى إنهاء الجلسة. ابدأ جلسة جديدة عند الاستئناف. يحتفظ التطبيق الهجين بجلسته أثناء الإيقاف المؤقت، وتنتهي الجلسة عند العودة إلى النافذة.",
    "Scene": "Scene",
    "Use metres and XYZ rotations in radians. Replace a vector to update it. A scene takes one sky and up to 1,024 objects with unique IDs. Keep labels on one line, up to 256 characters each. Native text takes up to 4,096 printable ASCII characters per scene.":
        "استخدم الأمتار للأطوال والراديان للدوران حول محاور XYZ. لتحديث متجه، استبدله بالكامل. يتّسع المشهد لسماء واحدة وما يصل إلى 1,024 عنصرًا بمعرّفات فريدة. اجعل كل تسمية في سطر واحد لا يتجاوز 256 حرفًا. يمكن أن تحتوي نصوص كل مشهد في التطبيق الأصلي على 4,096 حرف ASCII قابلًا للطباعة على الأكثر.",
    "React": "React",
    "The button starts and ends the session. Unmounting ends it too. Set `autoStart` for preview or an explicit native backend. WebXR requires a gesture.":
        "يبدأ الزر الجلسة وينهيها. تنتهي الجلسة أيضًا عند إزالة المكوّن. اضبط `autoStart` للمعاينة أو عند اختيار المحرّك الأصلي صراحةً. يتطلّب WebXR تفاعلًا من المستخدم.",
    "Godot / OpenXR": "Godot / OpenXR",
    "Enable the crossbind plugin, OpenXR and XR shaders. Android uses a Gradle preset and an ARM64 APK, or an app bundle for Google Play. XR on Android requires Godot 4.6 or later. Quest and Pico can share one APK. For vendor features, install OpenXR Vendors and choose one vendor per preset.":
        "فعّل إضافة crossbind وOpenXR وبرامج تظليل XR. يستخدم Android إعداد Gradle مسبقًا وملف APK لمعمارية ARM64، أو حزمة تطبيق لمتجر Google Play. يتطلب تشغيل XR على Android إصدار Godot 4.6 أو أحدث. يمكن استخدام ملف APK واحد لنظارات Quest وPico. لميزات الشركات المصنّعة، ثبّت OpenXR Vendors واختر شركة واحدة لكل إعداد مسبق.",
    "`devices` takes `quest`, `pico`, `androidxr` and `steamvr`, and has all of them by default. On Android XR, `passthrough: true` needs no setting in `project.godot`: the game turns passthrough on with `environment_blend_mode`.":
        "يقبل `devices` القيم `quest` و`pico` و`androidxr` و`steamvr`، ويضمّها كلها افتراضيًا. على Android XR، لا يحتاج `passthrough: true` إلى أي إعداد في `project.godot`: تشغّل اللعبة الرؤية العابرة عبر `environment_blend_mode`.",
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'راجع [خيارات التصدير في Godot](/reference/config/crossbind-config/#godot).',
    "The Android app targets SDK 34, the only level Meta's store takes for VR apps. With `handTracking: true`, it also declares support for Meta VR Glasses, whose controllers are sold separately.":
        "يستهدف تطبيق Android الإصدار SDK 34، وهو المستوى الوحيد الذي يقبله متجر Meta لتطبيقات الواقع الافتراضي. ومع `handTracking: true` يعلن أيضًا دعم Meta VR Glasses، التي تُباع وحدات تحكمها منفصلة.",
    "In a Quest preset, an empty Target SDK becomes 34, the only level Meta's store takes for VR apps. A level you set stays.":
        "في الإعداد المسبق لـ Quest، تصبح قيمة Target SDK الفارغة 34، وهو المستوى الوحيد الذي يقبله متجر Meta لتطبيقات الواقع الافتراضي. ويبقى المستوى الذي تحدده كما هو.",
};
