export default {
    "On Android, `quest()` opens a window and `openxr()` starts in VR. To [combine them](/guide/virtual-reality/#hybrid), use `quest({ hybrid: true })` with `openxr()`. Only the Lab host uses `openxr({ preview: true })` to allow calls from the `project-xr` role.":
        "На Android `quest()` открывает окно, а `openxr()` запускает приложение в VR. Чтобы [совместить оба режима](/guide/virtual-reality/#hybrid), используйте `quest({ hybrid: true })` вместе с `openxr()`. Только хост Lab использует `openxr({ preview: true })`, чтобы разрешить вызовы от роли `project-xr`.",
    "@crossbind/extension-xr": "@crossbind/extension-xr",
    "JavaScript and React scenes for WebXR and OpenXR.": "Сцены на JavaScript и React для WebXR и OpenXR.",
    "XR.start()": "XR.start()",
    "The default mode is `immersive-vr`. The [examples](/guide/virtual-reality/) use WebXR in the browser and OpenXR in the app. Preview and frame callbacks are web only. Each subscription returns a function to unsubscribe.":
        "Режим по умолчанию — `immersive-vr`. В [примерах](/guide/virtual-reality/) для браузера используется WebXR, для приложения — OpenXR. Предпросмотр и покадровые обратные вызовы доступны только в браузере. Каждая подписка возвращает функцию для её отмены.",
    "OpenXR": "OpenXR",
    "In native apps, enable optional features at build time and request them again at startup. Both default to false. Support depends on the device and runtime. WebXR can request hand tracking only.":
        "В нативных приложениях включите дополнительные функции при сборке и снова запросите их при запуске. По умолчанию обе отключены. Поддержка зависит от устройства и среды выполнения. В WebXR можно запросить только отслеживание рук.",
    "Native `startSimulation()` follows the page clock while the headset draws independently. `XR.start()` can fail after a successful probe. On Android, pausing ends the session. Start a new one on resume. A hybrid app keeps its session through a pause. Returning to the window ends it.":
        "В нативном приложении `startSimulation()` работает по часам страницы, а гарнитура отрисовывает кадры независимо. Даже после успешной проверки `XR.start()` может завершиться ошибкой. На Android приостановка приложения завершает сеанс. При возобновлении работы начните новый сеанс. Гибридное приложение сохраняет сеанс при приостановке. Возврат к окну завершает его.",
    "Scene": "Scene",
    "Use metres and XYZ rotations in radians. Replace a vector to update it. A scene takes one sky and up to 1,024 objects with unique IDs. Keep labels on one line, up to 256 characters each. Native text takes up to 4,096 printable ASCII characters per scene.":
        "Задавайте длины в метрах, а повороты по осям XYZ в радианах. Для обновления вектора замените его целиком. В сцену можно добавить одно небо и до 1 024 объектов с уникальными идентификаторами. Каждая подпись занимает одну строку длиной до 256 символов. В нативном приложении на сцену отводится до 4 096 печатных символов ASCII.",
    "React": "React",
    "The button starts and ends the session. Unmounting ends it too. Set `autoStart` for preview or an explicit native backend. WebXR requires a gesture.":
        "Кнопка запускает и завершает сеанс. При размонтировании компонента он тоже завершается. Задайте `autoStart` для предпросмотра или при явном выборе нативного бэкенда. Для WebXR нужно действие пользователя.",
    "Godot / OpenXR": "Godot / OpenXR",
    "Enable the crossbind plugin, OpenXR and XR shaders. Android uses a Gradle preset and an ARM64 APK, or an app bundle for Google Play. XR on Android requires Godot 4.6 or later. Quest and Pico can share one APK. For vendor features, install OpenXR Vendors and choose one vendor per preset.":
        "Включите плагин crossbind, OpenXR и шейдеры XR. Android использует профиль Gradle и APK для ARM64 или app bundle для Google Play. Для XR на Android нужен Godot 4.6 или новее. Для Quest и Pico можно использовать один APK. Для функций производителя установите OpenXR Vendors и укажите по одному производителю в каждом профиле экспорта.",
    "`devices` takes `quest`, `pico`, `androidxr` and `steamvr`, and has all of them by default. On Android XR, `passthrough: true` needs no setting in `project.godot`: the game turns passthrough on with `environment_blend_mode`.":
        "`devices` принимает `quest`, `pico`, `androidxr` и `steamvr` и по умолчанию содержит все. На Android XR для `passthrough: true` настройка в `project.godot` не нужна: игра включает passthrough через `environment_blend_mode`.",
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'См. [параметры экспорта Godot](/reference/config/crossbind-config/#godot).',
    "The Android app targets SDK 34, the only level Meta's store takes for VR apps. With `handTracking: true`, it also declares support for Meta VR Glasses, whose controllers are sold separately.":
        "Целевой SDK приложения для Android — 34, единственный уровень, который магазин Meta принимает для VR-приложений. С `handTracking: true` оно также заявляет поддержку Meta VR Glasses, контроллеры для которых продаются отдельно.",
    "In a Quest preset, an empty Target SDK becomes 34, the only level Meta's store takes for VR apps. A level you set stays.":
        "В пресете для Quest пустое поле Target SDK означает 34, единственный уровень, который магазин Meta принимает для VR-приложений. Заданный вами уровень сохраняется.",
};
