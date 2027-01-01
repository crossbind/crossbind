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
    "An app in a window on Quest":
        "Quest のウィンドウで開くアプリ",
    "Quest shows an Android app in a window that its user moves and resizes. Add the extension to a [crossbind app](/guide/apps/). The same APK still runs on phones:":
        "Quest は Android アプリを、ユーザーが移動やサイズ変更をできるウィンドウに表示します。[crossbind アプリ](/guide/apps/)に拡張機能を追加します。同じ APK はスマートフォンでもそのまま動きます。",
    "The window opens at 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` sets another size and the least it shrinks to. A window is 320 to 1600 dp wide and 500 to 960 dp high. Check the page at 800 × 500 dp too, the size Meta VR Glasses open the default window at.":
        "ウィンドウは 1024 × 640 dp で開きます。`quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` で、別のサイズと縮小できる最小サイズを設定します。ウィンドウの幅は 320～1600 dp、高さは 500～960 dp です。Meta VR Glasses は既定のウィンドウを 800 × 500 dp で開くため、このサイズでもページを確認してください。",
    "On Quest 3, Quest 3S and Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` gives the page a camera that shows the room. A request that names no direction gets the front camera, which shows the user's avatar.":
        "Quest 3、Quest 3S、Meta VR Glasses では、`navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` でページは部屋を映すカメラを使えます。向きを指定しない要求では前面カメラになり、ユーザーのアバターが映ります。",
    "On Quest, extensions that depend on Google services, including `admob`, `firebase-messaging` and `in-app-review`, do not work. The build warns about permissions that Meta’s store prohibits.":
        "Quest では、`admob`、`firebase-messaging`、`in-app-review` など Google のサービスに依存する拡張機能は動作しません。Meta ストアで禁止されている権限を要求すると、ビルド時に警告が表示されます。",
    "Enter VR from a Quest window":
        "Quest のウィンドウから VR に入る",
    "This Android APK opens in a 2D window. If `XR.isSupported()` succeeds, let the user click a button to call `XR.start()`. Selecting the cube calls `session.end()`. Both that action and the system Back button return to the same window.":
        "この Android APK は 2D ウィンドウで起動します。`XR.isSupported()` でサポートを確認できたら、クリックすると `XR.start()` を呼び出すボタンを有効にします。立方体を選ぶと `session.end()` が呼び出されます。この操作でもシステムの「戻る」ボタンでも、元のウィンドウに戻ります。",
    "On a supported headset with a hybrid build of crossbind Lab, try **Playground → Light grid → Enter VR** even with Projects off. To test your own page, run `npx crossbind app preview` and choose **Open with VR** in [Projects](/reference/cli/app/#lab-xr). Your page still needs to call `XR.start()`.":
        "対応ヘッドセットで crossbind Lab のハイブリッドビルドを使うと、「プロジェクト」が無効でも **プレイグラウンド → 光のグリッド → VR に入る** を試せます。自分のページをテストするには `npx crossbind app preview` を実行し、[プロジェクト](/reference/cli/app/#lab-xr)で **VR を有効にして開く** を選びます。セッションを開始するにはページ側で `XR.start()` を呼び出してください。",
    'To publish the app, follow [Meta Horizon Store](/guide/meta-horizon-store/).':
        'アプリを公開するには、[Meta Horizon Store](/guide/meta-horizon-store/) のページの手順に従います。',
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "[Godot のサンプル](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr)には Docker、Godot 4.8、対応するエクスポートテンプレートをインストールします。Quest または Pico 向けには Godot で Android SDK と JDK 17 を設定します。SteamVR の場合は Windows または Linux 向けにビルドします。",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "まず `addonOnly` でエディター用の GDExtension をビルドしてからゲームをエクスポートします。左右のトリガーを交互に押すとスコアが上がります。",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "ハンドトラッキングとパススルーについては [OpenXR の設定](/reference/js/xr/#godot)をご覧ください。",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "ヘッドセットを USB で接続すると、`godot open` が最新の Android ビルドをインストールして開き、ログを表示します。Quest ではフレームレートも表示します。ヘッドセットがない場合は、Apple シリコン搭載の Mac が、自分でインストールした [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/) でプロジェクトを実行します。シミュレーターで確認できるのはシーンと操作で、ヘッドセットでのフレームレートは確認できません。",
    "While you work on the game, `godot dev` keeps it open on the headset and shows each edit as you save it. The [Godot extension](/extensions/godot/) says which edits restart the scene or the game:":
        "ゲームの開発中、`godot dev` はゲームをヘッドセットで開いたままにし、保存するたびに変更を表示します。シーンやゲームが最初から始まる変更については、[Godot 拡張機能](/extensions/godot/)をご覧ください。",
    "**Record session** in the simulator's header saves what your head, hands and buttons did. With `--replay`, the same moves test the game after each change. The command fails if the game logs an error, as `push_error()` does, if it crashes, or if it no longer has an action of the recording:":
        "シミュレーター上部の **Record session** は、頭、手、ボタンの動きを保存します。`--replay` を使うと、変更のたびに同じ動きでゲームをテストできます。`push_error()` のようにゲームがエラーをログに出したとき、クラッシュしたとき、または記録にあるアクションがゲームからなくなっているとき、コマンドは失敗します。",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "特定の機種向けに Pulse をビルドするには、プロジェクトに [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) をインストールし、`PULSE_DEVICE=quest`、`PULSE_DEVICE=pico`、`PULSE_DEVICE=androidxr` のいずれか を指定して `pnpm run build:android` を実行します。",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Android XR ヘッドセット向けには、`devices` に `androidxr` を指定します。Google は Godot 4.6.2 以降と OpenXR Vendors 5.1 以降を求め、Godot の Mobile レンダラーを推奨しています。crossbind は、Google の求めに合わせて書き出しの最小 SDK を 34 に引き上げます。Play Console では、Test and release > Advanced settings > Form factors で Android XR を追加します。すると [Google Play](/guide/google-play/) が専用のテストトラックでゲームを受け付け、リリースは Android XR だけに公開します。",
    "For Steam Frame, add a Linux export preset with the architecture `arm64` in Godot. A Linux build without `-a arm64` stays x64:":
        "Steam Frame 向けには、Godot でアーキテクチャが `arm64` の Linux エクスポートプリセットを追加します。`-a arm64` を付けない Linux ビルドは x64 のままです。",
    'Share a Godot game': 'Godot のゲームを共有する',
    '`godot preview` writes the game as a preview that opens in VR in crossbind Lab. The players install no APK of the game. They need a build of Lab [with Godot in it](https://github.com/crossbind/crossbind/tree/main/app#with-godot), which the stores do not have yet. See [what a preview takes](/reference/cli/godot/#preview) first.':
        '`godot preview` は、crossbind Lab の中で VR で開くプレビューとしてゲームを書き出します。プレイヤーがゲームの APK をインストールする必要はありません。必要なのは [Godot を内蔵した](https://github.com/crossbind/crossbind/tree/main/app#with-godot) Lab のビルドで、ストアではまだ配布していません。先に[プレビューに必要なもの](/reference/cli/godot/#preview)を確認してください。',
    'Create an organization in [crossbind cloud](https://cloud.crossbind.dev/) and invite the players. `cloud workspaces` lists its ID, and `cloud create` prints the ID of the project:':
        '[crossbind cloud](https://cloud.crossbind.dev/) で組織を作成し、プレイヤーを招待します。組織の ID は `cloud workspaces` で確認でき、プロジェクトの ID は `cloud create` が出力します。',
    'In Lab, each player signs in, chooses the organization in **Projects** and opens the game with **Open with VR**. To send a new version, run the last two commands again.':
        'プレイヤーは Lab でサインインし、**プロジェクト**で組織を選び、**VR を有効にして開く**でゲームを開きます。新しいバージョンを送るには、最後の 2 つのコマンドをもう一度実行します。',
    "A game's scripts run with Lab's own permissions, so open only the games of people you trust. See the [limits of an upload](/reference/cli/account/#uploads).":
        'ゲームのスクリプトは Lab 自身の権限で動作するため、信頼できる人のゲームだけを開いてください。[アップロードの制限](/reference/cli/account/#uploads)も参照してください。',
};
