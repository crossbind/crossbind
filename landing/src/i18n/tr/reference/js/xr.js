export default {
    "On Android, `quest()` opens a window and `openxr()` starts in VR. To [combine them](/guide/virtual-reality/#hybrid), use `quest({ hybrid: true })` with `openxr()`. Only the Lab host uses `openxr({ preview: true })` to allow calls from the `project-xr` role.":
        "Android’de `quest()` bir pencere açar, `openxr()` ise VR’da başlar. [İkisini birleştirmek](/guide/virtual-reality/#hybrid) için `quest({ hybrid: true })` ile `openxr()` kullanın. `project-xr` rolünden gelen çağrılara izin veren `openxr({ preview: true })` seçeneği yalnızca Lab uygulaması içindir.",
    "@crossbind/extension-xr": "@crossbind/extension-xr",
    "JavaScript and React scenes for WebXR and OpenXR.": "WebXR ve OpenXR için JavaScript ve React sahneleri.",
    "XR.start()": "XR.start()",
    "The default mode is `immersive-vr`. The [examples](/guide/virtual-reality/) use WebXR in the browser and OpenXR in the app. Preview and frame callbacks are web only. Each subscription returns a function to unsubscribe.":
        "Varsayılan mod `immersive-vr`. [Örnekler](/guide/virtual-reality/) tarayıcıda WebXR, uygulamada OpenXR kullanır. Önizleme ve her karede çağrılan fonksiyonlar yalnızca web'de çalışır. Her abonelik, aboneliği sonlandıran bir fonksiyon döndürür.",
    "OpenXR": "OpenXR",
    "In native apps, enable optional features at build time and request them again at startup. Both default to false. Support depends on the device and runtime. WebXR can request hand tracking only.":
        "Native uygulamalarda isteğe bağlı özellikleri derleme sırasında etkinleştirin ve başlangıçta tekrar isteyin. İkisi de varsayılan olarak kapalıdır. Destek cihaza ve çalışma ortamına bağlıdır. WebXR yalnızca el takibi isteyebilir.",
    "Native `startSimulation()` follows the headset's frames, and a slow step never holds them up. `XR.start()` can fail after a successful probe. On Android, pausing ends the session. Start a new one on resume. A hybrid app keeps its session through a pause. Returning to the window ends it.":
        "Native uygulamada `startSimulation()` gözlüğün karelerini izler, yavaş bir adım kareleri bekletmez. Destek denetimi başarılı olsa bile `XR.start()` başarısız olabilir. Android'de uygulama duraklatılınca oturum biter. Uygulama devam ettiğinde yeni bir oturum başlatın. Hibrit uygulamada oturum duraklatma boyunca korunur, pencereye dönünce biter.",
    "Scene": "Scene",
    "Use metres and XYZ rotations in radians. Replace a vector to update it. A scene takes one sky and up to 1,024 objects with unique IDs. Keep labels on one line, up to 256 characters each. Native text takes up to 4,096 printable ASCII characters per scene.":
        "Uzunlukları metre, XYZ dönüşlerini radyan cinsinden verin. Bir vektörü güncellemek için yerine yenisini atayın. Bir sahnede bir gökyüzü ve benzersiz kimlikli en fazla 1.024 nesne olabilir. Her etiket tek satır ve en fazla 256 karakter olmalıdır. Native sahnelerde toplam en fazla 4.096 yazdırılabilir ASCII karakteri kullanın.",
    "React": "React",
    "The button starts and ends the session. Unmounting ends it too. Set `autoStart` for preview or an explicit native backend. WebXR requires a gesture.":
        "Düğme oturumu başlatır ve sonlandırır. Bileşeni kaldırdığınızda da oturum biter. Önizleme için veya native ortamı açıkça seçtiğinizde `autoStart` kullanabilirsiniz. WebXR kullanıcı etkileşimi gerektirir.",
    "Godot / OpenXR": "Godot / OpenXR",
    "Enable the crossbind plugin, OpenXR and XR shaders. Android uses a Gradle preset and an ARM64 APK, or an app bundle for Google Play. XR on Android requires Godot 4.6 or later. Quest and Pico can share one APK. For vendor features, install OpenXR Vendors and choose one vendor per preset.":
        "crossbind eklentisini, OpenXR'ı ve XR shader'larını etkinleştirin. Android, Gradle ön ayarı ve ARM64 APK, Google Play için de uygulama paketi kullanır. Android'de XR için Godot 4.6 veya sonrası gerekir. Quest ve Pico aynı APK'yı kullanabilir. Üreticiye özgü özellikler için OpenXR Vendors'ı kurun ve her ön ayarda tek bir üretici seçin.",
    "`devices` takes `quest`, `pico`, `androidxr` and `steamvr`, and has all of them by default. On Android XR, `passthrough: true` needs no setting in `project.godot`: the game turns passthrough on with `environment_blend_mode`.":
        "`devices`; `quest`, `pico`, `androidxr` ve `steamvr` değerlerini alır, varsayılan olarak hepsini içerir. Android XR'da `passthrough: true`, `project.godot` içinde bir ayar istemez: oyun passthrough'u `environment_blend_mode` ile açar.",
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        '[Godot dışa aktarma seçeneklerine](/reference/config/crossbind-config/#godot) bakın.',
    "The Android app targets SDK 34, the only level Meta's store takes for VR apps. With `handTracking: true`, it also declares support for Meta VR Glasses, whose controllers are sold separately.":
        "Android uygulamasının hedef SDK'sı 34'tür; Meta mağazası VR uygulamalarında yalnızca bu düzeyi kabul eder. `handTracking: true` ile uygulama, kolları ayrı satılan Meta VR Glasses'ı da desteklediğini bildirir.",
    "In a Quest preset, an empty Target SDK becomes 34, the only level Meta's store takes for VR apps. A level you set stays.":
        "Quest ön ayarında boş bırakılan Target SDK 34 olur; Meta mağazası VR uygulamalarında yalnızca bu düzeyi kabul eder. Sizin belirlediğiniz düzey değişmez.",
};
