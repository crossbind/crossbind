export default {
    "On Android, `quest()` opens a window and `openxr()` starts in VR. To [combine them](/guide/virtual-reality/#hybrid), use `quest({ hybrid: true })` with `openxr()`. Only the Lab host uses `openxr({ preview: true })` to allow calls from the `project-xr` role.":
        "Na Androidzie `quest()` otwiera okno, a `openxr()` uruchamia aplikację w trybie VR. Aby [połączyć oba tryby](/guide/virtual-reality/#hybrid), użyj `quest({ hybrid: true })` razem z `openxr()`. Tylko host Lab używa `openxr({ preview: true })`, aby zezwolić na wywołania z roli `project-xr`.",
    "@crossbind/extension-xr": "@crossbind/extension-xr",
    "JavaScript and React scenes for WebXR and OpenXR.": "Sceny w JavaScripcie i React dla WebXR i OpenXR.",
    "XR.start()": "XR.start()",
    "The default mode is `immersive-vr`. The [examples](/guide/virtual-reality/) use WebXR in the browser and OpenXR in the app. Preview and frame callbacks are web only. Each subscription returns a function to unsubscribe.":
        "Domyślnym trybem jest `immersive-vr`. [Przykłady](/guide/virtual-reality/) korzystają z WebXR w przeglądarce i OpenXR w aplikacji. Podgląd i wywołania zwrotne dla każdej klatki działają tylko w przeglądarce. Każda subskrypcja zwraca funkcję do jej anulowania.",
    "OpenXR": "OpenXR",
    "In native apps, enable optional features at build time and request them again at startup. Both default to false. Support depends on the device and runtime. WebXR can request hand tracking only.":
        "W aplikacjach natywnych włącz opcjonalne funkcje podczas kompilacji i poproś o nie ponownie przy uruchamianiu. Domyślnie obie są wyłączone. Obsługa zależy od urządzenia i środowiska uruchomieniowego. W WebXR można poprosić tylko o śledzenie dłoni.",
    "Native `startSimulation()` follows the headset's frames, and a slow step never holds them up. `XR.start()` can fail after a successful probe. On Android, pausing ends the session. Start a new one on resume. A hybrid app keeps its session through a pause. Returning to the window ends it.":
        "W aplikacji natywnej `startSimulation()` podąża za klatkami gogli, a wolny krok ich nie wstrzymuje. `XR.start()` może się nie powieść mimo pomyślnego wyniku testu. W Androidzie wstrzymanie aplikacji kończy sesję. Po wznowieniu rozpocznij nową. Aplikacja hybrydowa zachowuje sesję podczas wstrzymania. Powrót do okna ją kończy.",
    "Scene": "Scene",
    "Use metres and XYZ rotations in radians. Replace a vector to update it. A scene takes one sky and up to 1,024 objects with unique IDs. Keep labels on one line, up to 256 characters each. Native text takes up to 4,096 printable ASCII characters per scene.":
        "Podawaj długości w metrach, a obroty XYZ w radianach. Aby zaktualizować wektor, zastąp go nowym. Scena mieści jedno niebo i do 1024 obiektów o unikalnych identyfikatorach. Każda etykieta może mieć jeden wiersz do 256 znaków. Tekst natywny może zawierać do 4096 drukowalnych znaków ASCII na scenę.",
    "React": "React",
    "The button starts and ends the session. Unmounting ends it too. Set `autoStart` for preview or an explicit native backend. WebXR requires a gesture.":
        "Przycisk rozpoczyna i kończy sesję. Odmontowanie komponentu również ją kończy. Ustaw `autoStart` dla podglądu lub przy jawnym wyborze natywnego backendu. WebXR wymaga gestu użytkownika.",
    "Godot / OpenXR": "Godot / OpenXR",
    "Enable the crossbind plugin, OpenXR and XR shaders. Android uses a Gradle preset and an ARM64 APK, or an app bundle for Google Play. XR on Android requires Godot 4.6 or later. Quest and Pico can share one APK. For vendor features, install OpenXR Vendors and choose one vendor per preset.":
        "Włącz wtyczkę crossbind, OpenXR i shadery XR. Android korzysta z ustawień eksportu Gradle i pakietu APK ARM64 lub App Bundle dla Google Play. XR na Androidzie wymaga Godot 4.6 lub nowszego. Quest i Pico mogą korzystać z jednego pakietu APK. Aby użyć funkcji producenta, zainstaluj OpenXR Vendors i wybierz jednego producenta dla każdego profilu eksportu.",
    "`devices` takes `quest`, `pico`, `androidxr` and `steamvr`, and has all of them by default. On Android XR, `passthrough: true` needs no setting in `project.godot`: the game turns passthrough on with `environment_blend_mode`.":
        "`devices` przyjmuje `quest`, `pico`, `androidxr` i `steamvr`, a domyślnie zawiera wszystkie. Na Android XR `passthrough: true` nie wymaga żadnego ustawienia w `project.godot`: gra włącza passthrough przez `environment_blend_mode`.",
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'Zobacz [opcje eksportu Godot](/reference/config/crossbind-config/#godot).',
    "The Android app targets SDK 34, the only level Meta's store takes for VR apps. With `handTracking: true`, it also declares support for Meta VR Glasses, whose controllers are sold separately.":
        "Aplikacja na Androida ma docelowy SDK 34, jedyny poziom, jaki sklep Meta przyjmuje dla aplikacji VR. Z `handTracking: true` deklaruje też obsługę Meta VR Glasses, których kontrolery są sprzedawane osobno.",
    "In a Quest preset, an empty Target SDK becomes 34, the only level Meta's store takes for VR apps. A level you set stays.":
        "W ustawieniu eksportu dla Questa puste pole Target SDK oznacza 34, jedyny poziom, jaki sklep Meta przyjmuje dla aplikacji VR. Ustawiony przez Ciebie poziom pozostaje bez zmian.",
};
