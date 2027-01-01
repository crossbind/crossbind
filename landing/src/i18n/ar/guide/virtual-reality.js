export default {
    "Virtual reality": "الواقع الافتراضي",
    "Run a VR scene in a browser, a native app or Godot.":
        "شغّل مشهد واقع افتراضي في المتصفح أو في تطبيق أصلي أو في Godot.",
    "Run the [Three.js example](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) from the repository root. Select a bar to start a wave. Try `?view=react` for the JSX version.":
        "شغّل [مثال Three.js](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) من جذر المستودع. اختر شريطًا لتوليد موجة. جرّب `?view=react` لعرض نسخة JSX.",
    "Check the [GitHub release]({release}) for `Crossbind-Quest-Pico-Test.zip` (two Android APKs) or `Crossbind-VR.zip` (all examples). The APKs use test keys.":
        "ابحث في [إصدار GitHub]({release}) عن `Crossbind-Quest-Pico-Test.zip` (ملفا APK لنظام Android) أو `Crossbind-VR.zip` (جميع الأمثلة). ملفات APK موقّعة بمفاتيح اختبار.",
    "WebXR": "WebXR",
    "Serve the page over HTTPS. In a headset browser, start VR directly from a click. On a desktop without a headset, use the preview. Select the orange cube to turn it green.":
        "قدّم الصفحة عبر HTTPS. في متصفح النظارة، ابدأ الواقع الافتراضي مباشرةً عند النقر. استخدم المعاينة على حاسوب بلا نظارة. اختر المكعب البرتقالي ليتحوّل لونه إلى الأخضر.",
    "Android / Windows": "Android / Windows",
    "In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pull the trigger to light each cube. Set `VITE_XR_FEATURES=1` to try hand tracking and passthrough.":
        "في [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr)، اضغط على الزناد لإضاءة كل مكعّب. اضبط `VITE_XR_FEATURES=1` لتجربة تتبّع اليدين ورؤية المحيط الخارجي.",
    "In a [crossbind app](/guide/apps/), add the native OpenXR extension. Wait for `initNative()` before starting the [scene](/reference/js/xr/). Check head tracking, selection and exit on a headset with an active OpenXR runtime.":
        "أضف امتداد OpenXR الأصلي إلى [تطبيق crossbind](/guide/apps/). انتظر اكتمال `initNative()` قبل بدء [المشهد](/reference/js/xr/). اختبر تتبّع حركة الرأس والاختيار والخروج على نظارة تعمل فيها بيئة تشغيل OpenXR.",
    "An app in a window on Quest":
        "تطبيق في نافذة على Quest",
    "Quest shows an Android app in a window that its user moves and resizes. Add the extension to a [crossbind app](/guide/apps/). The same APK still runs on phones:":
        "يعرض Quest تطبيق Android في نافذة يحرّكها المستخدم ويغيّر حجمها. أضِف الامتداد إلى [تطبيق crossbind](/guide/apps/). ويظل ملف APK نفسه يعمل على الهواتف:",
    "The window opens at 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` sets another size and the least it shrinks to. A window is 320 to 1600 dp wide and 500 to 960 dp high. Check the page at 800 × 500 dp too, the size Meta VR Glasses open the default window at.":
        "تُفتح النافذة بحجم 1024 × 640 dp. ويحدّد `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` حجمًا آخر وأصغر حجم تتقلص إليه. يتراوح عرض النافذة بين 320 و1600 dp وارتفاعها بين 500 و960 dp. اختبر الصفحة أيضًا بحجم 800 × 500 dp، وهو الحجم الذي تفتح به Meta VR Glasses النافذة الافتراضية.",
    "On Quest 3, Quest 3S and Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` gives the page a camera that shows the room. A request that names no direction gets the front camera, which shows the user's avatar.":
        "على Quest 3 وQuest 3S وMeta VR Glasses، يمنح `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` الصفحةَ كاميرا تُظهر الغرفة. أما الطلب الذي لا يحدّد اتجاهًا فيحصل على الكاميرا الأمامية، وهي تُظهر الصورة الرمزية للمستخدم.",
    "On Quest, extensions that depend on Google services, including `admob`, `firebase-messaging` and `in-app-review`, do not work. The build warns about permissions that Meta’s store prohibits.":
        "لا تعمل على Quest الإضافات التي تعتمد على خدمات Google، مثل `admob` و`firebase-messaging` و`in-app-review`. عند البناء يظهر تحذير بشأن الأذونات التي يحظرها متجر Meta.",
    "Enter VR from a Quest window":
        "الدخول إلى الواقع الافتراضي من نافذة Quest",
    "This Android APK opens in a 2D window. If `XR.isSupported()` succeeds, let the user click a button to call `XR.start()`. Selecting the cube calls `session.end()`. Both that action and the system Back button return to the same window.":
        "يفتح تطبيق Android من ملف APK هذا في نافذة ثنائية الأبعاد. إذا أكّد `XR.isSupported()` توفر الدعم، يمكن تفعيل زر يستدعي `XR.start()` عند الضغط عليه. يؤدي اختيار المكعب إلى استدعاء `session.end()`. ويعيد كل من هذا الإجراء وزر الرجوع في النظام المستخدم إلى النافذة نفسها.",
    "On a supported headset with a hybrid build of crossbind Lab, try **Playground → Light grid → Enter VR** even with Projects off. To test your own page, run `npx crossbind app preview` and choose **Open with VR** in [Projects](/reference/cli/app/#lab-xr). Your page still needs to call `XR.start()`.":
        "على نظارة مدعومة مزوّدة بنسخة هجينة من crossbind Lab، يمكنك تجربة **حقل التجارب ← شبكة الأضواء ← الدخول إلى الواقع الافتراضي** حتى مع تعطيل قسم «المشاريع». لاختبار صفحتك، يمكنك تشغيل `npx crossbind app preview` واختيار **فتح مع تفعيل الواقع الافتراضي** في قسم [المشاريع](/reference/cli/app/#lab-xr). ويجب أن تستدعي الصفحة نفسها `XR.start()`.",
    'To publish the app, follow [Meta Horizon Store](/guide/meta-horizon-store/).':
        'لنشر التطبيق، يمكن اتباع صفحة [Meta Horizon Store](/guide/meta-horizon-store/).',
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "لتشغيل [مثال Godot](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr)، ثبّت Docker وGodot 4.8 وقوالب التصدير المطابقة. لنظارات Quest أو Pico، اضبط Android SDK وJDK 17 في Godot. لاستخدام SteamVR، أنشئ نسخة لنظام Windows أو Linux.",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "ابنِ GDExtension للمحرّر باستخدام `addonOnly` أولًا، ثم صدّر اللعبة. اضغط الزنادين الأيسر والأيمن بالتناوب لزيادة النقاط.",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "راجع [إعدادات OpenXR](/reference/js/xr/#godot) لتتبّع اليدين وعرض المحيط الحقيقي.",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "مع نظارة موصولة عبر USB، يثبّت `godot open` آخر بناء لنظام Android ويفتحه ويعرض سجلّه، ومعه معدّل الإطارات على Quest. ومن دون نظارة، يشغّل جهاز Mac بمعالج Apple silicon المشروع في [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/) الذي تثبّته بنفسك. يعرض المحاكي المشهد وعناصر التحكم، لا معدّل الإطارات على النظارة.",
    "While you work on the game, `godot dev` keeps it open on the headset and shows each edit as you save it. The [Godot extension](/extensions/godot/) says which edits restart the scene or the game:":
        "أثناء عملك على اللعبة، يُبقيها `godot dev` مفتوحة على النظارة ويعرض كل تعديل فور حفظه. توضّح [إضافة Godot](/extensions/godot/) أي التعديلات تعيد تشغيل المشهد أو اللعبة:",
    "**Record session** in the simulator's header saves what your head, hands and buttons did. With `--replay`, the same moves test the game after each change. The command fails if the game logs an error, as `push_error()` does, if it crashes, or if it no longer has an action of the recording:":
        "يحفظ **Record session** في الشريط العلوي للمحاكي ما فعله رأسك ويداك والأزرار. ومع `--replay` تختبر الحركات نفسها اللعبة بعد كل تغيير. يفشل الأمر إذا سجّلت اللعبة خطأً، كما يفعل `push_error()`، أو إذا انهارت، أو إذا لم يعد فيها إجراء موجود في التسجيل:",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "لبناء Pulse لجهاز محدّد، ثبّت [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) في المشروع وشغّل `pnpm run build:android` مع `PULSE_DEVICE=quest` أو `PULSE_DEVICE=pico` أو `PULSE_DEVICE=androidxr`.",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "لنظارات Android XR، اذكر `androidxr` في `devices`. تطلب Google إصدار Godot 4.6.2 وOpenXR Vendors 5.1 أو أحدث، وتوصي بمحرّك العرض Mobile في Godot. ويرفع crossbind الحد الأدنى لـ SDK في التصدير إلى 34 كما تطلب Google. وفي Play Console، أضف Android XR ضمن Test and release > Advanced settings > Form factors. بعدها يستقبل [Google Play](/guide/google-play/) اللعبة على مسار اختبار خاص بها، ويطرحها الإصدار على Android XR وحده:",
    "For Steam Frame, add a Linux export preset with the architecture `arm64` in Godot. A Linux build without `-a arm64` stays x64:":
        "من أجل Steam Frame، أضِف في Godot إعداد تصدير مسبقًا لنظام Linux بمعمارية `arm64`. ويبقى بناء Linux من دون `-a arm64` بمعمارية x64:",
    'Share a Godot game': 'مشاركة لعبة Godot',
    '`godot preview` writes the game as a preview that opens in VR in crossbind Lab. The players install no APK of the game. They need a build of Lab [with Godot in it](https://github.com/crossbind/crossbind/tree/main/app#with-godot), which the stores do not have yet. See [what a preview takes](/reference/cli/godot/#preview) first.':
        'يكتب `godot preview` اللعبة على هيئة معاينة تُفتح في الواقع الافتراضي داخل crossbind Lab. ولا يثبّت اللاعبون ملف APK للعبة. لكنهم يحتاجون إلى بناء من Lab [يتضمن Godot](https://github.com/crossbind/crossbind/tree/main/app#with-godot)، وهو غير متوفر في المتاجر بعد. ويُرجى الاطلاع أولًا على [ما تتطلبه المعاينة](/reference/cli/godot/#preview).',
    'Create an organization in [crossbind cloud](https://cloud.crossbind.dev/) and invite the players. `cloud workspaces` lists its ID, and `cloud create` prints the ID of the project:':
        'يمكنك إنشاء مؤسسة في [crossbind cloud](https://cloud.crossbind.dev/) ودعوة اللاعبين إليها. يعرض `cloud workspaces` معرّفها، ويطبع `cloud create` معرّف المشروع:',
    'In Lab, each player signs in, chooses the organization in **Projects** and opens the game with **Open with VR**. To send a new version, run the last two commands again.':
        'في Lab يسجّل اللاعبون الدخول، ويختارون المؤسسة في قسم **المشاريع**، ويفتحون اللعبة عبر **فتح مع تفعيل الواقع الافتراضي**. ولإرسال إصدار جديد، يُشغَّل الأمران الأخيران من جديد.',
    "A game's scripts run with Lab's own permissions, so open only the games of people you trust. See the [limits of an upload](/reference/cli/account/#uploads).":
        'تعمل سكربتات اللعبة بأذونات Lab نفسه، لذا يُرجى الاقتصار على فتح ألعاب أشخاص موثوق بهم. وللتفاصيل يمكن الاطلاع على [حدود الرفع](/reference/cli/account/#uploads).',
};
