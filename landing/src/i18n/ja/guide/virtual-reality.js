export default {
    "Virtual reality": "仮想現実",
    "Run a VR scene in a browser, a native app or Godot.": "ブラウザー、ネイティブアプリ、Godot で VR シーンを実行します。",
    "Run the [Three.js example](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) from the repository root. Select a bar to start a wave. Try `?view=react` for the JSX version.":
        "リポジトリのルートで [Three.js のサンプル](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr)を実行します。バーを選択すると波が起こります。JSX 版を試すには `?view=react` を付けてください。",
    "Check the [GitHub release]({release}) for `Crossbind-Quest-Pico-Test.zip` (two Android APKs) or `Crossbind-VR.zip` (all examples). The APKs use test keys.":
        "[GitHub のリリース]({release})で `Crossbind-Quest-Pico-Test.zip`（Android APK 2 本）または `Crossbind-VR.zip`（すべてのサンプル）を探してください。APK はテスト用の鍵で署名されています。",
    "WebXR": "WebXR",
    "Serve the page over HTTPS. In a headset browser, start VR directly from a click. On a desktop without a headset, use the preview. Select the orange cube to turn it green.":
        "ページは HTTPS で配信します。ヘッドセットのブラウザーでは、クリックイベントから直接 VR を開始します。ヘッドセットのない PC ではプレビューを使います。オレンジ色の立方体を選ぶと緑色に変わります。",
    "Android / Windows": "Android / Windows",
    "In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pull the trigger to light each cube. Set `VITE_XR_FEATURES=1` to try hand tracking and passthrough.":
        "[Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr) では、トリガーを引いて各キューブを光らせます。ハンドトラッキングとパススルーを試すには `VITE_XR_FEATURES=1` を設定します。",
    "In a [crossbind app](/guide/apps/), add the native OpenXR extension. Wait for `initNative()` before starting the [scene](/reference/js/xr/). Check head tracking, selection and exit on a headset with an active OpenXR runtime.":
        "[crossbind アプリ](/guide/apps/)にネイティブ OpenXR 拡張機能を追加します。`initNative()` の完了を待ってから[シーン](/reference/js/xr/)を開始します。OpenXR ランタイムが有効なヘッドセットで、頭の動きの追跡、選択、終了を確認します。",
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.6.1 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "[Godot のサンプル](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr)には Docker、Godot 4.6.1、対応するエクスポートテンプレートをインストールします。Quest または Pico 向けには Godot で Android SDK と JDK 17 を設定します。SteamVR の場合は Windows または Linux 向けにビルドします。",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "まず `addonOnly` でエディター用の GDExtension をビルドしてからゲームをエクスポートします。左右のトリガーを交互に押すとスコアが上がります。",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "ハンドトラッキングとパススルーについては [OpenXR の設定](/reference/js/xr/#godot)をご覧ください。",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "ヘッドセットを USB で接続すると、`godot open` が最新の Android ビルドをインストールして開き、ログを表示します。Quest ではフレームレートも表示します。ヘッドセットがない場合は、Apple シリコン搭載の Mac が、自分でインストールした [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/) でプロジェクトを実行します。シミュレーターで確認できるのはシーンと操作で、ヘッドセットでのフレームレートは確認できません。",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 4.3.0](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/4.3.0-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest` or `PULSE_DEVICE=pico`.":
        "特定の機種向けに Pulse をビルドするには、プロジェクトに [Godot OpenXR Vendors 4.3.0](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/4.3.0-stable) をインストールし、`PULSE_DEVICE=quest` または `PULSE_DEVICE=pico` を指定して `pnpm run build:android` を実行します。",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2, OpenXR Vendors 5.1 and a minimum SDK of 34 in the export preset, or later ones. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Android XR ヘッドセット向けには、`devices` に `androidxr` を指定します。Google は、Godot 4.6.2、OpenXR Vendors 5.1、書き出しプリセットの最小 SDK 34、またはそれ以降を求めています。Play Console では、Test and release > Advanced settings > Form factors で Android XR を追加します。すると [Google Play](/guide/google-play/) が専用のテストトラックでゲームを受け付け、リリースは Android XR だけに公開します。",
};
