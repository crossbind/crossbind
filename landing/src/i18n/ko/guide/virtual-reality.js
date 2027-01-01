export default {
    "Virtual reality": "가상 현실",
    "Run a VR scene in a browser, a native app or Godot.": "브라우저, 네이티브 앱 또는 Godot에서 VR 장면을 실행합니다.",
    "Run the [Three.js example](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) from the repository root. Select a bar to start a wave. Try `?view=react` for the JSX version.":
        "저장소 루트에서 [Three.js 예제](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr)를 실행합니다. 막대를 선택하면 파동이 시작됩니다. JSX 버전은 `?view=react`를 붙여서 사용해 보세요.",
    "Check the [GitHub release]({release}) for `Crossbind-Quest-Pico-Test.zip` (two Android APKs) or `Crossbind-VR.zip` (all examples). The APKs use test keys.":
        "[GitHub 릴리스]({release})에서 `Crossbind-Quest-Pico-Test.zip`(Android APK 2개) 또는 `Crossbind-VR.zip`(모든 예제)을 찾으세요. APK는 테스트 키로 서명되어 있습니다.",
    "WebXR": "WebXR",
    "Serve the page over HTTPS. In a headset browser, start VR directly from a click. On a desktop without a headset, use the preview. Select the orange cube to turn it green.":
        "페이지를 HTTPS로 제공하세요. 헤드셋 브라우저에서는 클릭 이벤트에서 바로 VR을 시작합니다. 헤드셋이 없는 컴퓨터에서는 미리 보기를 사용하세요. 주황색 정육면체를 선택하면 녹색으로 바뀝니다.",
    "Android / Windows": "Android / Windows",
    "In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pull the trigger to light each cube. Set `VITE_XR_FEATURES=1` to try hand tracking and passthrough.":
        "[Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr)에서 트리거를 당겨 각 큐브에 불을 켜세요. 손 추적과 패스스루를 사용해 보려면 `VITE_XR_FEATURES=1`로 설정하세요.",
    "In a [crossbind app](/guide/apps/), add the native OpenXR extension. Wait for `initNative()` before starting the [scene](/reference/js/xr/). Check head tracking, selection and exit on a headset with an active OpenXR runtime.":
        "[crossbind 앱](/guide/apps/)에 네이티브 OpenXR 확장 프로그램을 추가하세요. `initNative()`가 완료된 후 [장면](/reference/js/xr/)을 시작합니다. OpenXR 런타임이 활성화된 헤드셋에서 머리 추적, 선택, 종료를 확인하세요.",
    "An app in a window on Quest":
        "Quest의 창에서 여는 앱",
    "Quest shows an Android app in a window that its user moves and resizes. Add the extension to a [crossbind app](/guide/apps/). The same APK still runs on phones:":
        "Quest는 사용자가 옮기고 크기를 바꿀 수 있는 창에 Android 앱을 표시합니다. [crossbind 앱](/guide/apps/)에 확장 프로그램을 추가하세요. 같은 APK가 휴대전화에서도 그대로 실행됩니다.",
    "The window opens at 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` sets another size and the least it shrinks to. A window is 320 to 1600 dp wide and 500 to 960 dp high. Check the page at 800 × 500 dp too, the size Meta VR Glasses open the default window at.":
        "창은 1024 × 640 dp로 열립니다. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })`로 다른 크기와 줄일 수 있는 최소 크기를 지정합니다. 창의 너비는 320~1600 dp, 높이는 500~960 dp입니다. Meta VR Glasses는 기본 창을 800 × 500 dp로 열므로 이 크기에서도 페이지를 확인하세요.",
    "On Quest 3, Quest 3S and Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` gives the page a camera that shows the room. A request that names no direction gets the front camera, which shows the user's avatar.":
        "Quest 3, Quest 3S, Meta VR Glasses에서는 `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })`가 방을 보여 주는 카메라를 페이지에 제공합니다. 방향을 지정하지 않은 요청은 사용자의 아바타를 보여 주는 전면 카메라를 받습니다.",
    "On Quest, extensions that depend on Google services, including `admob`, `firebase-messaging` and `in-app-review`, do not work. The build warns about permissions that Meta’s store prohibits.":
        "Quest에서는 `admob`, `firebase-messaging`, `in-app-review` 등 Google 서비스에 의존하는 확장 프로그램이 작동하지 않습니다. Meta 스토어에서 금지하는 권한을 요청하면 빌드 시 경고가 표시됩니다.",
    "Enter VR from a Quest window":
        "Quest 창에서 VR 시작하기",
    "This Android APK opens in a 2D window. If `XR.isSupported()` succeeds, let the user click a button to call `XR.start()`. Selecting the cube calls `session.end()`. Both that action and the system Back button return to the same window.":
        "이 Android APK는 2D 창에서 시작합니다. `XR.isSupported()`으로 지원 여부를 확인한 뒤 사용자가 클릭하면 `XR.start()`을 호출하는 버튼을 활성화하세요. 큐브를 선택하면 `session.end()`가 호출됩니다. 이 동작과 시스템 뒤로 가기 버튼 모두 원래 창으로 돌아갑니다.",
    "On a supported headset with a hybrid build of crossbind Lab, try **Playground → Light grid → Enter VR** even with Projects off. To test your own page, run `npx crossbind app preview` and choose **Open with VR** in [Projects](/reference/cli/app/#lab-xr). Your page still needs to call `XR.start()`.":
        "지원되는 헤드셋에서 crossbind Lab 하이브리드 빌드를 사용하면 ‘프로젝트’가 꺼져 있어도 **플레이그라운드 → 빛의 격자 → VR 시작**를 체험할 수 있습니다. 내 페이지를 테스트하려면 `npx crossbind app preview`을 실행한 뒤 [프로젝트](/reference/cli/app/#lab-xr)에서 **VR을 켜고 열기**를 선택하세요. 세션을 시작하려면 페이지에서 직접 `XR.start()`을 호출해야 합니다.",
    'To publish the app, follow [Meta Horizon Store](/guide/meta-horizon-store/).':
        '앱을 게시하려면 [Meta Horizon Store](/guide/meta-horizon-store/) 페이지를 따릅니다.',
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "[Godot 예제](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr)를 실행하려면 Docker, Godot 4.8 및 해당 버전의 내보내기 템플릿을 설치하세요. Quest 또는 Pico의 경우 Godot에서 Android SDK와 JDK 17을 설정합니다. SteamVR의 경우 Windows 또는 Linux용으로 빌드하세요.",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "먼저 `addonOnly`로 에디터용 GDExtension을 빌드한 다음 게임을 내보냅니다. 왼쪽과 오른쪽 트리거를 번갈아 누르면 점수가 올라갑니다.",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "손 추적과 패스스루는 [OpenXR 설정](/reference/js/xr/#godot)을 참고하세요.",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "헤드셋을 USB로 연결하면 `godot open`이 마지막 Android 빌드를 설치해 열고 로그를 보여 주며, Quest에서는 프레임 속도도 함께 보여 줍니다. 헤드셋이 없으면 Apple silicon Mac에서 직접 설치한 [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/)로 프로젝트를 실행합니다. 시뮬레이터는 장면과 조작을 보여 주지만 헤드셋의 프레임 속도는 보여 주지 않습니다.",
    "While you work on the game, `godot dev` keeps it open on the headset and shows each edit as you save it. The [Godot extension](/extensions/godot/) says which edits restart the scene or the game:":
        "게임을 만드는 동안 `godot dev`는 헤드셋에서 게임을 계속 열어 두고 저장할 때마다 변경 사항을 보여 줍니다. 씬이나 게임을 다시 시작하는 변경은 [Godot 확장](/extensions/godot/)에서 확인하세요.",
    "**Record session** in the simulator's header saves what your head, hands and buttons did. With `--replay`, the same moves test the game after each change. The command fails if the game logs an error, as `push_error()` does, if it crashes, or if it no longer has an action of the recording:":
        "시뮬레이터 상단의 **Record session**은 머리, 손, 버튼의 움직임을 저장합니다. `--replay`를 쓰면 변경할 때마다 같은 움직임으로 게임을 테스트합니다. `push_error()`처럼 게임이 로그에 오류를 남기거나, 비정상 종료되거나, 녹화에 있는 액션이 게임에 더 이상 없으면 명령이 실패합니다.",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "특정 기기용 Pulse를 빌드하려면 프로젝트에 [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) 을 설치하고 `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` 또는 `PULSE_DEVICE=androidxr`을 지정하여 `pnpm run build:android`를 실행하세요.",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Android XR 헤드셋용으로는 `devices`에 `androidxr`을 지정하세요. Google은 Godot 4.6.2 이상과 OpenXR Vendors 5.1 이상을 요구하고 Godot의 Mobile 렌더러를 권장합니다. crossbind는 Google의 요구에 맞춰 내보내기의 최소 SDK를 34로 올립니다. Play Console의 Test and release > Advanced settings > Form factors에서 Android XR을 추가하세요. 그러면 [Google Play](/guide/google-play/)가 전용 테스트 트랙에서 게임을 받고, 릴리스는 Android XR에만 출시합니다.",
    "For Steam Frame, add a Linux export preset with the architecture `arm64` in Godot. A Linux build without `-a arm64` stays x64:":
        "Steam Frame용으로는 Godot에서 아키텍처가 `arm64`인 Linux 내보내기 프리셋을 추가하세요. `-a arm64` 없는 Linux 빌드는 그대로 x64입니다.",
    'Share a Godot game': 'Godot 게임 공유하기',
    '`godot preview` writes the game as a preview that opens in VR in crossbind Lab. The players install no APK of the game. They need a build of Lab [with Godot in it](https://github.com/crossbind/crossbind/tree/main/app#with-godot), which the stores do not have yet. See [what a preview takes](/reference/cli/godot/#preview) first.':
        '`godot preview`는 crossbind Lab에서 VR로 열리는 미리 보기로 게임을 작성합니다. 플레이어는 게임의 APK를 설치하지 않습니다. 대신 [Godot이 들어 있는](https://github.com/crossbind/crossbind/tree/main/app#with-godot) Lab 빌드가 필요하며, 아직 스토어에는 없습니다. 먼저 [미리 보기에 필요한 것](/reference/cli/godot/#preview)을 확인하세요.',
    'Create an organization in [crossbind cloud](https://cloud.crossbind.dev/) and invite the players. `cloud workspaces` lists its ID, and `cloud create` prints the ID of the project:':
        '[crossbind cloud](https://cloud.crossbind.dev/)에서 조직을 만들고 플레이어를 초대하세요. 조직 ID는 `cloud workspaces`가 보여 주고, 프로젝트 ID는 `cloud create`가 출력합니다.',
    'In Lab, each player signs in, chooses the organization in **Projects** and opens the game with **Open with VR**. To send a new version, run the last two commands again.':
        '플레이어는 Lab에서 로그인하고 **프로젝트**에서 조직을 선택한 뒤 **VR을 켜고 열기**로 게임을 엽니다. 새 버전을 보내려면 마지막 두 명령을 다시 실행하세요.',
    "A game's scripts run with Lab's own permissions, so open only the games of people you trust. See the [limits of an upload](/reference/cli/account/#uploads).":
        '게임의 스크립트는 Lab 자체의 권한으로 실행되므로 신뢰하는 사람의 게임만 여세요. [업로드 제한](/reference/cli/account/#uploads)도 참고하세요.',
};
