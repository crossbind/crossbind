export default {
    "On Android, `quest()` opens a window and `openxr()` starts in VR. To [combine them](/guide/virtual-reality/#hybrid), use `quest({ hybrid: true })` with `openxr()`. Only the Lab host uses `openxr({ preview: true })` to allow calls from the `project-xr` role.":
        "在 Android 上，`quest()` 会打开窗口，`openxr()` 会直接进入 VR。要[同时支持这两种模式](/guide/virtual-reality/#hybrid)，请将 `quest({ hybrid: true })` 与 `openxr()` 搭配使用。只有 Lab 宿主使用 `openxr({ preview: true })` 来允许来自 `project-xr` 角色的调用。",
    "@crossbind/extension-xr": "@crossbind/extension-xr",
    "JavaScript and React scenes for WebXR and OpenXR.": "适用于 WebXR 和 OpenXR 的 JavaScript 和 React 场景。",
    "XR.start()": "XR.start()",
    "The default mode is `immersive-vr`. The [examples](/guide/virtual-reality/) use WebXR in the browser and OpenXR in the app. Preview and frame callbacks are web only. Each subscription returns a function to unsubscribe.":
        "默认模式为 `immersive-vr`。[示例](/guide/virtual-reality/)在浏览器中使用 WebXR，在应用中使用 OpenXR。只有 Web 端支持预览和逐帧回调。每次订阅都会返回用于取消订阅的函数。",
    "OpenXR": "OpenXR",
    "In native apps, enable optional features at build time and request them again at startup. Both default to false. Support depends on the device and runtime. WebXR can request hand tracking only.":
        "在原生应用中，构建时启用可选功能，启动时再次请求。两项功能默认均关闭。支持情况取决于设备和运行时。WebXR 只能请求手部跟踪。",
    "Native `startSimulation()` follows the headset's frames, and a slow step never holds them up. `XR.start()` can fail after a successful probe. On Android, pausing ends the session. Start a new one on resume. A hybrid app keeps its session through a pause. Returning to the window ends it.":
        "在原生应用中，`startSimulation()` 跟随头显的帧运行，较慢的步骤不会拖慢头显。即使检测通过，`XR.start()` 也可能失败。在 Android 上，暂停应用会结束会话。恢复时请启动新会话。混合应用在暂停期间会保留会话，返回窗口时会话结束。",
    "Scene": "Scene",
    "Use metres and XYZ rotations in radians. Replace a vector to update it. A scene takes one sky and up to 1,024 objects with unique IDs. Keep labels on one line, up to 256 characters each. Native text takes up to 4,096 printable ASCII characters per scene.":
        "长度以米为单位，XYZ 旋转角以弧度为单位。要更新向量，请替换整个向量。场景可容纳一片天空和最多 1,024 个具有唯一 ID 的对象。每个标签限一行，最多 256 个字符。原生场景的文本总计不得超过 4,096 个可打印的 ASCII 字符。",
    "React": "React",
    "The button starts and ends the session. Unmounting ends it too. Set `autoStart` for preview or an explicit native backend. WebXR requires a gesture.":
        "按钮用于启动和结束会话。卸载组件也会结束会话。预览模式或显式指定原生后端时可设置 `autoStart`。WebXR 需要用户手势。",
    "Godot / OpenXR": "Godot / OpenXR",
    "Enable the crossbind plugin, OpenXR and XR shaders. Android uses a Gradle preset and an ARM64 APK, or an app bundle for Google Play. XR on Android requires Godot 4.6 or later. Quest and Pico can share one APK. For vendor features, install OpenXR Vendors and choose one vendor per preset.":
        "启用 crossbind 插件、OpenXR 和 XR 着色器。Android 使用 Gradle 预设和 ARM64 APK，面向 Google Play 时使用 app bundle。Android 上的 XR 需要 Godot 4.6 或更高版本。Quest 和 Pico 可共用一个 APK。若要使用厂商特有功能，请安装 OpenXR Vendors，并为每个预设选择一个厂商。",
    "`devices` takes `quest`, `pico`, `androidxr` and `steamvr`, and has all of them by default. On Android XR, `passthrough: true` needs no setting in `project.godot`: the game turns passthrough on with `environment_blend_mode`.":
        "`devices` 可取 `quest`、`pico`、`androidxr` 和 `steamvr`，默认包含全部。在 Android XR 上，`passthrough: true` 不需要在 `project.godot` 中进行任何设置：游戏通过 `environment_blend_mode` 开启透视。",
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        '请参阅 [Godot 导出选项](/reference/config/crossbind-config/#godot)。',
    "The Android app targets SDK 34, the only level Meta's store takes for VR apps. With `handTracking: true`, it also declares support for Meta VR Glasses, whose controllers are sold separately.":
        "Android 应用的目标 SDK 为 34，这是 Meta 商店对 VR 应用唯一接受的级别。使用 `handTracking: true` 时，应用还会声明支持 Meta VR Glasses，其控制器单独出售。",
    "In a Quest preset, an empty Target SDK becomes 34, the only level Meta's store takes for VR apps. A level you set stays.":
        "在 Quest 预设中，留空的 Target SDK 会变为 34，这是 Meta 商店对 VR 应用唯一接受的级别。你自己设置的级别保持不变。",
};
