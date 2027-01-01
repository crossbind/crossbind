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
    "An app in a window on Quest":
        "在 Quest 的視窗中執行應用程式",
    "Quest shows an Android app in a window that its user moves and resizes. Add the extension to a [crossbind app](/guide/apps/). The same APK still runs on phones:":
        "Quest 會在視窗中顯示 Android 應用程式，使用者可以移動視窗並調整大小。將此擴充套件加入 [crossbind 應用程式](/guide/apps/)。同一個 APK 仍可在手機上執行：",
    "The window opens at 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` sets another size and the least it shrinks to. A window is 320 to 1600 dp wide and 500 to 960 dp high. Check the page at 800 × 500 dp too, the size Meta VR Glasses open the default window at.":
        "視窗會以 1024 × 640 dp 開啟。`quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` 可設定其他尺寸，以及視窗能縮到的最小尺寸。視窗寬度為 320 到 1600 dp，高度為 500 到 960 dp。也請在 800 × 500 dp 下檢查頁面，Meta VR Glasses 會以此尺寸開啟預設視窗。",
    "On Quest 3, Quest 3S and Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` gives the page a camera that shows the room. A request that names no direction gets the front camera, which shows the user's avatar.":
        "在 Quest 3、Quest 3S 和 Meta VR Glasses 上，`navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` 會為頁面提供顯示房間的攝影機。未指定方向的要求會得到前置攝影機，它顯示的是使用者的虛擬形象。",
    "On Quest, extensions that depend on Google services, including `admob`, `firebase-messaging` and `in-app-review`, do not work. The build warns about permissions that Meta’s store prohibits.":
        "Quest 不支援依賴 Google 服務的擴充套件，例如 `admob`、`firebase-messaging` 和 `in-app-review`。若應用程式要求 Meta 商店禁止的權限，建置時會顯示警告。",
    "Enter VR from a Quest window":
        "從 Quest 視窗進入 VR",
    "This Android APK opens in a 2D window. If `XR.isSupported()` succeeds, let the user click a button to call `XR.start()`. Selecting the cube calls `session.end()`. Both that action and the system Back button return to the same window.":
        "這個 Android APK 啟動時會開啟 2D 視窗。使用 `XR.isSupported()` 確認裝置支援 VR 後，啟用按鈕，讓使用者按一下按鈕呼叫 `XR.start()`。選取立方體會呼叫 `session.end()`。選取立方體或按下系統返回鍵都能回到原本的視窗。",
    "On a supported headset with a hybrid build of crossbind Lab, try **Playground → Light grid → Enter VR** even with Projects off. To test your own page, run `npx crossbind app preview` and choose **Open with VR** in [Projects](/reference/cli/app/#lab-xr). Your page still needs to call `XR.start()`.":
        "在支援 VR 且安裝了 crossbind Lab 混合版本的頭戴裝置上，即使停用「專案」，也能體驗**Playground → 燈光網格 → 進入 VR**。若要測試自己的頁面，請執行 `npx crossbind app preview`，然後在[專案](/reference/cli/app/#lab-xr)中選取**啟用 VR 開啟**。頁面仍須自行呼叫 `XR.start()`。",
    'To publish the app, follow [Meta Horizon Store](/guide/meta-horizon-store/).':
        '要發布應用程式，請依照 [Meta Horizon Store](/guide/meta-horizon-store/) 頁面操作。',
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "若要執行 [Godot 範例](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr)，請安裝 Docker、Godot 4.8 和對應的匯出範本。若使用 Quest 或 Pico，請在 Godot 中設定 Android SDK 和 JDK 17。若使用 SteamVR，請為 Windows 或 Linux 建置。",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "先用 `addonOnly` 建置編輯器需要的 GDExtension，再匯出遊戲。交替按下左右扳機即可得分。",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "手部追蹤和透視功能請參閱 [OpenXR 設定](/reference/js/xr/#godot)。",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "透過 USB 連接頭戴裝置後，`godot open` 會安裝並開啟最近一次的 Android 建置，並顯示其記錄，在 Quest 上還會顯示影格率。沒有頭戴裝置時，搭載 Apple 晶片的 Mac 可在你自行安裝的 [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/) 中執行專案。模擬器能呈現場景和操作，但無法反映頭戴裝置上的影格率。",
    "While you work on the game, `godot dev` keeps it open on the headset and shows each edit as you save it. The [Godot extension](/extensions/godot/) says which edits restart the scene or the game:":
        "開發遊戲時，`godot dev` 會讓它在頭戴裝置上保持開啟，並在你儲存時顯示每項變更。哪些變更會重新啟動場景或遊戲，請參閱 [Godot 擴充功能](/extensions/godot/)：",
    "**Record session** in the simulator's header saves what your head, hands and buttons did. With `--replay`, the same moves test the game after each change. The command fails if the game logs an error, as `push_error()` does, if it crashes, or if it no longer has an action of the recording:":
        "模擬器頂端的 **Record session** 會儲存頭部、雙手和按鍵的動作。使用 `--replay`，每次修改後都能以相同的動作測試遊戲。如果遊戲像 `push_error()` 那樣在記錄中寫入錯誤、當機，或不再有錄製內容中的某個動作，命令就會失敗：",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "若要為特定裝置建置 Pulse，請在專案中安裝 [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable)，接著設定 `PULSE_DEVICE=quest`、`PULSE_DEVICE=pico` 或 `PULSE_DEVICE=androidxr` 並執行 `pnpm run build:android`。",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "對於 Android XR 頭戴裝置，請在 `devices` 中寫上 `androidxr`。Google 要求 Godot 4.6.2 和 OpenXR Vendors 5.1 或更新版本，並建議使用 Godot 的 Mobile 算繪器。crossbind 會依 Google 的要求把匯出的最低 SDK 提高到 34。在 Play Console 的 Test and release > Advanced settings > Form factors 中新增 Android XR。之後 [Google Play](/guide/google-play/) 會在單獨的測試群組接收遊戲，發布時也只推出到 Android XR：",
    "For Steam Frame, add a Linux export preset with the architecture `arm64` in Godot. A Linux build without `-a arm64` stays x64:":
        "若要用於 Steam Frame，請在 Godot 中新增一個架構為 `arm64` 的 Linux 匯出預設。不加 `-a arm64` 的 Linux 建置仍為 x64：",
    'Share a Godot game': '分享 Godot 遊戲',
    '`godot preview` writes the game as a preview that opens in VR in crossbind Lab. The players install no APK of the game. They need a build of Lab [with Godot in it](https://github.com/crossbind/crossbind/tree/main/app#with-godot), which the stores do not have yet. See [what a preview takes](/reference/cli/godot/#preview) first.':
        '`godot preview` 把遊戲寫成預覽，可在 crossbind Lab 中以 VR 開啟。玩家不必安裝遊戲的 APK，但需要[內含 Godot](https://github.com/crossbind/crossbind/tree/main/app#with-godot) 的 Lab 建置，各應用程式商店目前還沒有提供。請先查看[預覽需要什麼](/reference/cli/godot/#preview)。',
    'Create an organization in [crossbind cloud](https://cloud.crossbind.dev/) and invite the players. `cloud workspaces` lists its ID, and `cloud create` prints the ID of the project:':
        '在 [crossbind cloud](https://cloud.crossbind.dev/) 中建立組織並邀請玩家。`cloud workspaces` 會列出組織的 ID，`cloud create` 會輸出專案的 ID：',
    'In Lab, each player signs in, chooses the organization in **Projects** and opens the game with **Open with VR**. To send a new version, run the last two commands again.':
        '每位玩家在 Lab 中登入，在**專案**中選擇該組織，然後用**啟用 VR 開啟**來開啟遊戲。若要傳送新版本，請再次執行最後兩個指令。',
    "A game's scripts run with Lab's own permissions, so open only the games of people you trust. See the [limits of an upload](/reference/cli/account/#uploads).":
        '遊戲的指令碼以 Lab 本身的權限執行，因此只開啟你信任的人製作的遊戲。另請參閱[上傳限制](/reference/cli/account/#uploads)。',
};
