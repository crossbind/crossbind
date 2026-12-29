export default {
    "On Android, `quest()` opens a window and `openxr()` starts in VR. To [combine them](/guide/virtual-reality/#hybrid), use `quest({ hybrid: true })` with `openxr()`. Only the Lab host uses `openxr({ preview: true })` to allow calls from the `project-xr` role.":
        "Android では `quest()` がウィンドウを開き、`openxr()` は VR で起動します。[両方を使う](/guide/virtual-reality/#hybrid)には `quest({ hybrid: true })` と `openxr()` を組み合わせます。`project-xr` ロールからの呼び出しを許可するために `openxr({ preview: true })` を使うのは Lab のホストだけです。",
    "@crossbind/extension-xr": "@crossbind/extension-xr",
    "JavaScript and React scenes for WebXR and OpenXR.": "WebXR と OpenXR 向けの JavaScript と React のシーン。",
    "XR.start()": "XR.start()",
    "The default mode is `immersive-vr`. The [examples](/guide/virtual-reality/) use WebXR in the browser and OpenXR in the app. Preview and frame callbacks are web only. Each subscription returns a function to unsubscribe.":
        "デフォルトのモードは `immersive-vr` です。[サンプル](/guide/virtual-reality/)はブラウザーで WebXR、アプリで OpenXR を使います。プレビューとフレームごとのコールバックはウェブ専用です。購読すると解除用の関数が返ります。",
    "OpenXR": "OpenXR",
    "In native apps, enable optional features at build time and request them again at startup. Both default to false. Support depends on the device and runtime. WebXR can request hand tracking only.":
        "ネイティブアプリではビルド時にオプションの機能を有効にし、起動時に改めて要求します。どちらもデフォルトでは無効です。対応状況はデバイスとランタイムによって異なります。WebXR が要求できるのはハンドトラッキングのみです。",
    "Native `startSimulation()` follows the headset's frames, and a slow step never holds them up. `XR.start()` can fail after a successful probe. On Android, pausing ends the session. Start a new one on resume. A hybrid app keeps its session through a pause. Returning to the window ends it.":
        "ネイティブアプリでは `startSimulation()` はヘッドセットのフレームに合わせて進み、処理に時間がかかっても描画は止まりません。対応の確認に成功しても `XR.start()` が失敗することがあります。Android では一時停止時にセッションが終了します。再開時に新しいセッションを開始してください。ハイブリッドアプリのセッションは一時停止しても継続し、ウィンドウに戻ると終了します。",
    "Scene": "Scene",
    "Use metres and XYZ rotations in radians. Replace a vector to update it. A scene takes one sky and up to 1,024 objects with unique IDs. Keep labels on one line, up to 256 characters each. Native text takes up to 4,096 printable ASCII characters per scene.":
        "長さはメートル、XYZ の回転角はラジアンで指定します。ベクトルを更新するには丸ごと置き換えてください。シーンには空を 1 つと、一意の ID を持つオブジェクトを最大 1,024 個配置できます。ラベルは各 1 行、256 文字以内にします。ネイティブではシーンごとに印字可能な ASCII 文字を最大 4,096 文字使えます。",
    "React": "React",
    "The button starts and ends the session. Unmounting ends it too. Set `autoStart` for preview or an explicit native backend. WebXR requires a gesture.":
        "ボタンでセッションを開始または終了します。コンポーネントをアンマウントしても終了します。プレビューまたはネイティブバックエンドを明示的に選んだ場合は `autoStart` を指定できます。WebXR ではユーザーの操作が必要です。",
    "Godot / OpenXR": "Godot / OpenXR",
    "Enable the crossbind plugin, OpenXR and XR shaders. Android uses a Gradle preset and an ARM64 APK, or an app bundle for Google Play. XR on Android requires Godot 4.6 or later. Quest and Pico can share one APK. For vendor features, install OpenXR Vendors and choose one vendor per preset.":
        "crossbind プラグイン、OpenXR、XR シェーダーを有効にします。Android では Gradle プリセットと ARM64 APK を使い、Google Play 向けには App Bundle を使います。Android の XR には Godot 4.6 以降が必要です。Quest と Pico で同じ APK を使えます。ベンダー固有の機能を使うには OpenXR Vendors をインストールし、プリセットごとに 1 社選択します。",
    "`devices` takes `quest`, `pico`, `androidxr` and `steamvr`, and has all of them by default. On Android XR, `passthrough: true` needs no setting in `project.godot`: the game turns passthrough on with `environment_blend_mode`.":
        "`devices` には `quest`、`pico`、`androidxr`、`steamvr` を指定でき、デフォルトではすべてを含みます。Android XR では、`passthrough: true` に `project.godot` の設定は不要です。ゲームが `environment_blend_mode` でパススルーを有効にします。",
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        '[Godot のエクスポートオプション](/reference/config/crossbind-config/#godot)を参照してください。',
    "The Android app targets SDK 34, the only level Meta's store takes for VR apps. With `handTracking: true`, it also declares support for Meta VR Glasses, whose controllers are sold separately.":
        "Android アプリのターゲット SDK は 34 です。Meta のストアが VR アプリで受け付けるのはこのレベルだけです。`handTracking: true` を指定すると、コントローラーが別売りの Meta VR Glasses への対応も宣言します。",
    "In a Quest preset, an empty Target SDK becomes 34, the only level Meta's store takes for VR apps. A level you set stays.":
        "Quest のプリセットで Target SDK が空の場合は 34 になります。Meta のストアが VR アプリで受け付けるのはこのレベルだけです。自分で設定したレベルはそのまま残ります。",
};
