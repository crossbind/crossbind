export default {
    "On Android, `quest()` opens a window and `openxr()` starts in VR. To [combine them](/guide/virtual-reality/#hybrid), use `quest({ hybrid: true })` with `openxr()`. Only the Lab host uses `openxr({ preview: true })` to allow calls from the `project-xr` role.":
        "在 Android 上，`quest()` 會開啟視窗，`openxr()` 則會直接進入 VR。若要[同時支援兩種模式](/guide/virtual-reality/#hybrid)，請搭配使用 `quest({ hybrid: true })` 和 `openxr()`。只有 Lab 主程式會使用 `openxr({ preview: true })` 來允許來自 `project-xr` 角色的呼叫。",
    "@crossbind/extension-xr": "@crossbind/extension-xr",
    "JavaScript and React scenes for WebXR and OpenXR.": "適用於 WebXR 和 OpenXR 的 JavaScript 與 React 場景。",
    "XR.start()": "XR.start()",
    "The default mode is `immersive-vr`. The [examples](/guide/virtual-reality/) use WebXR in the browser and OpenXR in the app. Preview and frame callbacks are web only. Each subscription returns a function to unsubscribe.":
        "預設模式為 `immersive-vr`。[範例](/guide/virtual-reality/)在瀏覽器中使用 WebXR，在應用程式中使用 OpenXR。只有網頁版支援預覽與逐幀回呼。每次訂閱都會傳回取消訂閱用的函式。",
    "OpenXR": "OpenXR",
    "In native apps, enable optional features at build time and request them again at startup. Both default to false. Support depends on the device and runtime. WebXR can request hand tracking only.":
        "在原生應用程式中，請於建置時啟用選用功能，並於啟動時再次提出要求。這兩項功能預設均為關閉。支援情況取決於裝置和執行階段。WebXR 只能要求手部追蹤。",
    "Native `startSimulation()` follows the headset's frames, and a slow step never holds them up. `XR.start()` can fail after a successful probe. On Android, pausing ends the session. Start a new one on resume. A hybrid app keeps its session through a pause. Returning to the window ends it.":
        "在原生應用程式中，`startSimulation()` 跟隨頭戴裝置的影格執行，較慢的步驟不會拖慢頭戴裝置。即使通過檢測，`XR.start()` 仍可能失敗。在 Android 上，暫停應用程式時會結束工作階段。恢復時請啟動新的工作階段。混合應用程式在暫停期間會保留工作階段，返回視窗時工作階段便會結束。",
    "Scene": "Scene",
    "Use metres and XYZ rotations in radians. Replace a vector to update it. A scene takes one sky and up to 1,024 objects with unique IDs. Keep labels on one line, up to 256 characters each. Native text takes up to 4,096 printable ASCII characters per scene.":
        "長度以公尺為單位，XYZ 旋轉角度以弧度為單位。要更新向量，請替換整個向量。每個場景可包含一片天空和最多 1,024 個 ID 不重複的物件。每個標籤限一行，最多 256 個字元。原生場景的文字總計不得超過 4,096 個可列印的 ASCII 字元。",
    "React": "React",
    "The button starts and ends the session. Unmounting ends it too. Set `autoStart` for preview or an explicit native backend. WebXR requires a gesture.":
        "按鈕可啟動及結束工作階段。卸載元件時也會結束工作階段。在預覽模式或明確指定原生後端時可設定 `autoStart`。WebXR 需要使用者手勢。",
    "Godot / OpenXR": "Godot / OpenXR",
    "Enable the crossbind plugin, OpenXR and XR shaders. Android uses a Gradle preset and an ARM64 APK, or an app bundle for Google Play. XR on Android requires Godot 4.6 or later. Quest and Pico can share one APK. For vendor features, install OpenXR Vendors and choose one vendor per preset.":
        "啟用 crossbind 外掛程式、OpenXR 和 XR 著色器。Android 使用 Gradle 預設組和 ARM64 APK，用於 Google Play 時則使用 app bundle。Android 上的 XR 需要 Godot 4.6 或更新版本。Quest 和 Pico 可共用一個 APK。若要使用廠商專屬功能，請安裝 OpenXR Vendors，並為每個預設組選取一家廠商。",
    "`devices` takes `quest`, `pico`, `androidxr` and `steamvr`, and has all of them by default. On Android XR, `passthrough: true` needs no setting in `project.godot`: the game turns passthrough on with `environment_blend_mode`.":
        "`devices` 可使用 `quest`、`pico`、`androidxr` 和 `steamvr`，預設包含全部。在 Android XR 上，`passthrough: true` 不需要在 `project.godot` 中進行任何設定：遊戲會透過 `environment_blend_mode` 開啟透視。",
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        '請參閱 [Godot 匯出選項](/reference/config/crossbind-config/#godot)。',
    "The Android app targets SDK 34, the only level Meta's store takes for VR apps. With `handTracking: true`, it also declares support for Meta VR Glasses, whose controllers are sold separately.":
        "Android 應用程式的目標 SDK 為 34，這是 Meta 商店對 VR 應用程式唯一接受的等級。使用 `handTracking: true` 時，應用程式也會宣告支援 Meta VR Glasses，其控制器另外販售。",
    "In a Quest preset, an empty Target SDK becomes 34, the only level Meta's store takes for VR apps. A level you set stays.":
        "在 Quest 預設組中，留空的 Target SDK 會變成 34，這是 Meta 商店對 VR 應用程式唯一接受的等級。你自行設定的等級維持不變。",
};
