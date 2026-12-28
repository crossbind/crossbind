export default {
    "Virtual reality": "Виртуальная реальность",
    "Run a VR scene in a browser, a native app or Godot.":
        "Запустите сцену VR в браузере, нативном приложении или Godot.",
    "Run the [Three.js example](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) from the repository root. Select a bar to start a wave. Try `?view=react` for the JSX version.":
        "Запустите [пример Three.js](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) из корня репозитория. Выберите столбик, чтобы вызвать волну. Чтобы попробовать версию на JSX, добавьте `?view=react`.",
    "Check the [GitHub release]({release}) for `Crossbind-Quest-Pico-Test.zip` (two Android APKs) or `Crossbind-VR.zip` (all examples). The APKs use test keys.":
        "Найдите в [релизе на GitHub]({release}) файл `Crossbind-Quest-Pico-Test.zip` (два APK для Android) или `Crossbind-VR.zip` (все примеры). APK подписаны тестовыми ключами.",
    "WebXR": "WebXR",
    "Serve the page over HTTPS. In a headset browser, start VR directly from a click. On a desktop without a headset, use the preview. Select the orange cube to turn it green.":
        "Отдавайте страницу по HTTPS. В браузере гарнитуры запускайте VR прямо в обработчике нажатия. На компьютере без гарнитуры используйте предпросмотр. Выберите оранжевый куб, чтобы он стал зелёным.",
    "Android / Windows": "Android / Windows",
    "In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pull the trigger to light each cube. Set `VITE_XR_FEATURES=1` to try hand tracking and passthrough.":
        "В [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr) нажимайте на курок, чтобы зажечь каждый куб. Задайте `VITE_XR_FEATURES=1`, чтобы проверить отслеживание рук и сквозной обзор.",
    "In a [crossbind app](/guide/apps/), add the native OpenXR extension. Wait for `initNative()` before starting the [scene](/reference/js/xr/). Check head tracking, selection and exit on a headset with an active OpenXR runtime.":
        "Добавьте нативное расширение OpenXR в [приложение crossbind](/guide/apps/). Перед запуском [сцены](/reference/js/xr/) дождитесь завершения `initNative()`. На гарнитуре с активной средой выполнения OpenXR проверьте отслеживание движений головы, выбор объектов и выход.",
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "Для [примера Godot](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr) установите Docker, Godot 4.8 и шаблоны экспорта той же версии. Для Quest или Pico настройте в Godot Android SDK и JDK 17. Для SteamVR соберите версию под Windows или Linux.",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "Сначала соберите GDExtension для редактора с помощью `addonOnly`, затем экспортируйте игру. Поочерёдно нажимайте левый и правый курки, чтобы увеличить счёт.",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "Об отслеживании рук и показе окружающего пространства см. [настройки OpenXR](/reference/js/xr/#godot).",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "Если гарнитура подключена по USB, `godot open` устанавливает и открывает последнюю сборку для Android и показывает её журнал, а на Quest и частоту кадров. Без гарнитуры Mac с Apple silicon запускает проект в [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), который вы устанавливаете сами. Симулятор показывает сцену и управление, но не частоту кадров на гарнитуре.",
    "**Record session** in the simulator's header saves what your head, hands and buttons did. With `--replay`, the same moves test the game after each change. The command fails if the game logs an error, as `push_error()` does, if it crashes, or if it no longer has an action of the recording:":
        "**Record session** в верхней панели симулятора записывает движения головы и рук и нажатия кнопок. С `--replay` те же движения проверяют игру после каждого изменения. Команда завершается с ошибкой, если игра записала в журнал ошибку, как это делает `push_error()`, если она аварийно завершилась или если в ней больше нет действия из записи:",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "Чтобы собрать Pulse для конкретной гарнитуры, установите [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) в проект и выполните `pnpm run build:android` с `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` или `PULSE_DEVICE=androidxr`.",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Для гарнитур Android XR укажите `androidxr` в `devices`. Google требует Godot 4.6.2 и OpenXR Vendors 5.1 или новее и рекомендует рендерер Mobile в Godot. crossbind поднимает минимальный SDK экспорта до 34, как требует Google. В Play Console добавьте Android XR в разделе Test and release > Advanced settings > Form factors. После этого [Google Play](/guide/google-play/) принимает игру на отдельный трек тестирования, а выпуск публикует её только на Android XR:",
    "For Steam Frame, add a Linux export preset with the architecture `arm64` in Godot. A Linux build without `-a arm64` stays x64:":
        "Для Steam Frame добавьте в Godot пресет экспорта для Linux с архитектурой `arm64`. Сборка для Linux без `-a arm64` остаётся x64:",
};
