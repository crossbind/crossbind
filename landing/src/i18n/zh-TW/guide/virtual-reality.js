export default {
    "Virtual reality": "虛擬實境",
    "Run a VR scene in a browser, a native app or Godot.": "在瀏覽器、原生應用程式或 Godot 中執行 VR 場景。",
    "Run the [Three.js example](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) from the repository root. Select a bar to start a wave. Try `?view=react` for the JSX version.":
        "從存放庫根目錄執行 [Three.js 範例](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr)。選取一根柱子即可觸發波動。加上 `?view=react` 可試用 JSX 版本。",
    "Check the [GitHub release]({release}) for `Crossbind-Quest-Pico-Test.zip` (two Android APKs) or `Crossbind-VR.zip` (all examples). The APKs use test keys.":
        "在 [GitHub 發行頁面]({release})尋找 `Crossbind-Quest-Pico-Test.zip`（兩個 Android APK）或 `Crossbind-VR.zip`（所有範例）。APK 使用測試金鑰簽署。",
    "WebXR": "WebXR",
    "Serve the page over HTTPS. In a headset browser, start VR directly from a click. On a desktop without a headset, use the preview. Select the orange cube to turn it green.":
        "透過 HTTPS 提供網頁。在頭戴裝置的瀏覽器中，直接在點擊事件中啟動 VR。電腦未連接頭戴裝置時，請使用預覽模式。選取橘色立方體，它會變成綠色。",
    "Android / Windows": "Android / Windows",
    "In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pull the trigger to light each cube. Set `VITE_XR_FEATURES=1` to try hand tracking and passthrough.":
        "在 [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr) 中，扣下扳機點亮每個立方體。設定 `VITE_XR_FEATURES=1` 即可試用手部追蹤和透視功能。",
    "In a [crossbind app](/guide/apps/), add the native OpenXR extension. Wait for `initNative()` before starting the [scene](/reference/js/xr/). Check head tracking, selection and exit on a headset with an active OpenXR runtime.":
        "在 [crossbind 應用程式](/guide/apps/)中加入原生 OpenXR 擴充套件。等 `initNative()` 完成後再啟動[場景](/reference/js/xr/)。在已啟用 OpenXR 執行階段的頭戴裝置上，測試頭部追蹤、選取和結束功能。",
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.6.1 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "若要執行 [Godot 範例](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr)，請安裝 Docker、Godot 4.6.1 和對應的匯出範本。若使用 Quest 或 Pico，請在 Godot 中設定 Android SDK 和 JDK 17。若使用 SteamVR，請為 Windows 或 Linux 建置。",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "先用 `addonOnly` 建置編輯器需要的 GDExtension，再匯出遊戲。交替按下左右扳機即可得分。",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "手部追蹤和透視功能請參閱 [OpenXR 設定](/reference/js/xr/#godot)。",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 4.3.0](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/4.3.0-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest` or `PULSE_DEVICE=pico`.":
        "若要為特定裝置建置 Pulse，請在專案中安裝 [Godot OpenXR Vendors 4.3.0](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/4.3.0-stable)，接著設定 `PULSE_DEVICE=quest` 或 `PULSE_DEVICE=pico` 並執行 `pnpm run build:android`。",
};
