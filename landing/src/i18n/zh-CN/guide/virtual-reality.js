export default {
    "Virtual reality": "虚拟现实",
    "Run a VR scene in a browser, a native app or Godot.": "在浏览器、原生应用或 Godot 中运行 VR 场景。",
    "Run the [Three.js example](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) from the repository root. Select a bar to start a wave. Try `?view=react` for the JSX version.":
        "从仓库根目录运行 [Three.js 示例](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr)。选中一根柱子即可触发波动。添加 `?view=react` 可试用 JSX 版本。",
    "Check the [GitHub release]({release}) for `Crossbind-Quest-Pico-Test.zip` (two Android APKs) or `Crossbind-VR.zip` (all examples). The APKs use test keys.":
        "在 [GitHub 发布页]({release})查找 `Crossbind-Quest-Pico-Test.zip`（两个 Android APK）或 `Crossbind-VR.zip`（全部示例）。APK 使用测试密钥签名。",
    "WebXR": "WebXR",
    "Serve the page over HTTPS. In a headset browser, start VR directly from a click. On a desktop without a headset, use the preview. Select the orange cube to turn it green.":
        "通过 HTTPS 提供页面。在头显浏览器中，直接在点击事件中启动 VR。在未连接头显的电脑上，使用预览模式。选中橙色立方体，它会变成绿色。",
    "Android / Windows": "Android / Windows",
    "In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pull the trigger to light each cube. Set `VITE_XR_FEATURES=1` to try hand tracking and passthrough.":
        "在 [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr) 中，扣动扳机点亮每个立方体。设置 `VITE_XR_FEATURES=1` 即可试用手部追踪和透视功能。",
    "In a [crossbind app](/guide/apps/), add the native OpenXR extension. Wait for `initNative()` before starting the [scene](/reference/js/xr/). Check head tracking, selection and exit on a headset with an active OpenXR runtime.":
        "向 [crossbind 应用](/guide/apps/)添加原生 OpenXR 扩展。等 `initNative()` 完成后再启动[场景](/reference/js/xr/)。在已启用 OpenXR 运行时的头显上验证头部跟踪、选择和退出功能。",
    "An app in a window on Quest":
        "在 Quest 的窗口中运行应用",
    "Quest shows an Android app in a window that its user moves and resizes. Add the extension to a [crossbind app](/guide/apps/). The same APK still runs on phones:":
        "Quest 在窗口中显示 Android 应用，用户可以移动窗口并调整大小。将该扩展添加到 [crossbind 应用](/guide/apps/)。同一个 APK 仍可在手机上运行：",
    "The window opens at 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` sets another size and the least it shrinks to. A window is 320 to 1600 dp wide and 500 to 960 dp high. Check the page at 800 × 500 dp too, the size Meta VR Glasses open the default window at.":
        "窗口以 1024 × 640 dp 打开。`quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` 可设置其他尺寸以及窗口能缩到的最小尺寸。窗口宽 320 到 1600 dp，高 500 到 960 dp。也请在 800 × 500 dp 下检查页面，Meta VR Glasses 会以该尺寸打开默认窗口。",
    "On Quest 3, Quest 3S and Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` gives the page a camera that shows the room. A request that names no direction gets the front camera, which shows the user's avatar.":
        "在 Quest 3、Quest 3S 和 Meta VR Glasses 上，`navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` 会为页面提供显示房间的摄像头。未指定方向的请求会得到前置摄像头，它显示的是用户的虚拟形象。",
    "On Quest, extensions that depend on Google services, including `admob`, `firebase-messaging` and `in-app-review`, do not work. The build warns about permissions that Meta’s store prohibits.":
        "Quest 不支持依赖 Google 服务的扩展，例如 `admob`、`firebase-messaging` 和 `in-app-review`。构建时，如果应用申请了 Meta 商店禁止的权限，系统会发出警告。",
    "Enter VR from a Quest window":
        "从 Quest 窗口进入 VR",
    "This Android APK opens in a 2D window. If `XR.isSupported()` succeeds, let the user click a button to call `XR.start()`. Selecting the cube calls `session.end()`. Both that action and the system Back button return to the same window.":
        "这个 Android APK 启动时会打开一个 2D 窗口。用 `XR.isSupported()` 确认设备支持 VR 后，启用按钮，让用户点击按钮调用 `XR.start()`。选择立方体会调用 `session.end()`。选择立方体或按系统返回键都能回到原来的窗口。",
    "On a supported headset with a hybrid build of crossbind Lab, try **Playground → Light grid → Enter VR** even with Projects off. To test your own page, run `npx crossbind app preview` and choose **Open with VR** in [Projects](/reference/cli/app/#lab-xr). Your page still needs to call `XR.start()`.":
        "在支持 VR 且安装了 crossbind Lab 混合版本的头显上，即使关闭了“项目”，也能体验**演练场 → 灯光网格 → 进入 VR**。要测试自己的页面，请运行 `npx crossbind app preview`，然后在[项目](/reference/cli/app/#lab-xr)中选择**启用 VR 打开**。页面仍需自行调用 `XR.start()`。",
    'To publish the app, follow [Meta Horizon Store](/guide/meta-horizon-store/).':
        '要发布应用，请按照 [Meta Horizon Store](/guide/meta-horizon-store/) 页面操作。',
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "要运行 [Godot 示例](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr)，请安装 Docker、Godot 4.8 和对应的导出模板。对于 Quest 或 Pico，请在 Godot 中配置 Android SDK 和 JDK 17。对于 SteamVR，请为 Windows 或 Linux 构建。",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "先使用 `addonOnly` 构建编辑器所需的 GDExtension，再导出游戏。交替按下左右扳机即可加分。",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "有关手部跟踪和透视功能，请参阅 [OpenXR 设置](/reference/js/xr/#godot)。",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "通过 USB 连接头显后，`godot open` 会安装并打开最近一次的 Android 构建，并显示其日志，在 Quest 上还会显示帧率。没有头显时，搭载 Apple 芯片的 Mac 可在你自行安装的 [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/) 中运行项目。模拟器能呈现场景和操作，但不能反映头显上的帧率。",
    "While you work on the game, `godot dev` keeps it open on the headset and shows each edit as you save it. The [Godot extension](/extensions/godot/) says which edits restart the scene or the game:":
        "开发游戏时，`godot dev` 会让它在头显上保持打开，并在你保存时显示每处改动。哪些改动会重新启动场景或游戏，请参阅 [Godot 扩展](/extensions/godot/)：",
    "**Record session** in the simulator's header saves what your head, hands and buttons did. With `--replay`, the same moves test the game after each change. The command fails if the game logs an error, as `push_error()` does, if it crashes, or if it no longer has an action of the recording:":
        "模拟器顶部的 **Record session** 会保存头部、双手和按键的动作。使用 `--replay`，每次修改后都能用同样的动作测试游戏。如果游戏像 `push_error()` 那样在日志中记录了错误、发生崩溃，或者不再有录制中的某个动作，命令就会失败：",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "要为特定设备构建 Pulse，请在项目中安装 [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable)，然后设置 `PULSE_DEVICE=quest`、`PULSE_DEVICE=pico` 或 `PULSE_DEVICE=androidxr` 并运行 `pnpm run build:android`。",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "对于 Android XR 头显，请在 `devices` 中写上 `androidxr`。Google 要求 Godot 4.6.2 和 OpenXR Vendors 5.1 或更高版本，并推荐使用 Godot 的 Mobile 渲染器。crossbind 会按 Google 的要求把导出的最低 SDK 提高到 34。在 Play Console 的 Test and release > Advanced settings > Form factors 中添加 Android XR。之后 [Google Play](/guide/google-play/) 会在单独的测试轨道上接收游戏，发布时也只面向 Android XR：",
    "For Steam Frame, add a Linux export preset with the architecture `arm64` in Godot. A Linux build without `-a arm64` stays x64:":
        "对于 Steam Frame，请在 Godot 中添加一个架构为 `arm64` 的 Linux 导出预设。不带 `-a arm64` 的 Linux 构建仍为 x64：",
    'Share a Godot game': '分享 Godot 游戏',
    '`godot preview` writes the game as a preview that opens in VR in crossbind Lab. The players install no APK of the game. They need a build of Lab [with Godot in it](https://github.com/crossbind/crossbind/tree/main/app#with-godot), which the stores do not have yet. See [what a preview takes](/reference/cli/godot/#preview) first.':
        '`godot preview` 把游戏写成预览，可在 crossbind Lab 中以 VR 打开。玩家无需安装游戏的 APK，但需要[内含 Godot](https://github.com/crossbind/crossbind/tree/main/app#with-godot) 的 Lab 构建，各应用商店目前还没有提供。请先查看[预览需要什么](/reference/cli/godot/#preview)。',
    'Create an organization in [crossbind cloud](https://cloud.crossbind.dev/) and invite the players. `cloud workspaces` lists its ID, and `cloud create` prints the ID of the project:':
        '在 [crossbind cloud](https://cloud.crossbind.dev/) 中创建组织并邀请玩家。`cloud workspaces` 会列出组织的 ID，`cloud create` 会输出项目的 ID：',
    'In Lab, each player signs in, chooses the organization in **Projects** and opens the game with **Open with VR**. To send a new version, run the last two commands again.':
        '每位玩家在 Lab 中登录，在**项目**中选择该组织，然后用**启用 VR 打开**来打开游戏。要发送新版本，请再次运行最后两条命令。',
    "A game's scripts run with Lab's own permissions, so open only the games of people you trust. See the [limits of an upload](/reference/cli/account/#uploads).":
        '游戏的脚本以 Lab 自身的权限运行，因此只打开你信任的人制作的游戏。另请参阅[上传限制](/reference/cli/account/#uploads)。',
};
