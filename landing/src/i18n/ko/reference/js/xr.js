export default {
    "On Android, `quest()` opens a window and `openxr()` starts in VR. To [combine them](/guide/virtual-reality/#hybrid), use `quest({ hybrid: true })` with `openxr()`. Only the Lab host uses `openxr({ preview: true })` to allow calls from the `project-xr` role.":
        "Android에서 `quest()`은 창을 열고 `openxr()`은 VR로 시작합니다. [두 모드를 함께 사용](/guide/virtual-reality/#hybrid)하려면 `quest({ hybrid: true })`와 `openxr()`을 함께 지정하세요. Lab 호스트만 `openxr({ preview: true })`를 사용해 `project-xr` 역할의 호출을 허용합니다.",
    "@crossbind/extension-xr": "@crossbind/extension-xr",
    "JavaScript and React scenes for WebXR and OpenXR.": "WebXR 및 OpenXR용 JavaScript와 React 장면입니다.",
    "XR.start()": "XR.start()",
    "The default mode is `immersive-vr`. The [examples](/guide/virtual-reality/) use WebXR in the browser and OpenXR in the app. Preview and frame callbacks are web only. Each subscription returns a function to unsubscribe.":
        "기본 모드는 `immersive-vr`입니다. [예제](/guide/virtual-reality/)는 브라우저에서 WebXR을, 앱에서 OpenXR을 사용합니다. 미리 보기와 프레임별 콜백은 웹에서만 사용할 수 있습니다. 구독할 때마다 구독 취소 함수가 반환됩니다.",
    "OpenXR": "OpenXR",
    "In native apps, enable optional features at build time and request them again at startup. Both default to false. Support depends on the device and runtime. WebXR can request hand tracking only.":
        "네이티브 앱에서는 빌드 시 선택 기능을 활성화하고 시작 시 다시 요청하세요. 기본적으로 두 기능 모두 꺼져 있습니다. 지원 여부는 기기와 런타임에 따라 다릅니다. WebXR에서는 손 추적만 요청할 수 있습니다.",
    "Native `startSimulation()` follows the headset's frames, and a slow step never holds them up. `XR.start()` can fail after a successful probe. On Android, pausing ends the session. Start a new one on resume. A hybrid app keeps its session through a pause. Returning to the window ends it.":
        "네이티브 앱에서 `startSimulation()`는 헤드셋의 프레임을 따르며, 느린 단계가 있어도 프레임은 지연되지 않습니다. 지원 여부 확인에 성공해도 `XR.start()`는 실패할 수 있습니다. Android에서는 앱을 일시 중지하면 세션이 종료됩니다. 앱을 재개할 때 새 세션을 시작하세요. 하이브리드 앱은 일시 중지되어도 세션을 유지하며, 창으로 돌아가면 세션이 종료됩니다.",
    "Scene": "Scene",
    "Use metres and XYZ rotations in radians. Replace a vector to update it. A scene takes one sky and up to 1,024 objects with unique IDs. Keep labels on one line, up to 256 characters each. Native text takes up to 4,096 printable ASCII characters per scene.":
        "길이는 미터, XYZ 회전은 라디안 단위입니다. 벡터를 업데이트하려면 새 벡터로 교체하세요. 한 장면에 하늘 하나와 고유 ID를 가진 객체를 최대 1,024개까지 추가할 수 있습니다. 레이블은 각각 한 줄에 최대 256자로 작성하세요. 네이티브 텍스트는 장면당 인쇄 가능한 ASCII 문자 4,096자까지 지원합니다.",
    "React": "React",
    "The button starts and ends the session. Unmounting ends it too. Set `autoStart` for preview or an explicit native backend. WebXR requires a gesture.":
        "버튼으로 세션을 시작하고 종료합니다. 컴포넌트를 마운트 해제해도 세션이 종료됩니다. 미리 보기 또는 네이티브 백엔드를 명시적으로 선택한 경우 `autoStart`를 설정하세요. WebXR에는 사용자 동작이 필요합니다.",
    "Godot / OpenXR": "Godot / OpenXR",
    "Enable the crossbind plugin, OpenXR and XR shaders. Android uses a Gradle preset and an ARM64 APK, or an app bundle for Google Play. XR on Android requires Godot 4.6 or later. Quest and Pico can share one APK. For vendor features, install OpenXR Vendors and choose one vendor per preset.":
        "crossbind 플러그인, OpenXR 및 XR 셰이더를 활성화하세요. Android에서는 Gradle 프리셋과 ARM64 APK를 사용하고, Google Play용으로는 앱 번들을 사용합니다. Android에서 XR을 사용하려면 Godot 4.6 이상이 필요합니다. Quest와 Pico는 같은 APK를 사용할 수 있습니다. 제조사별 기능을 사용하려면 OpenXR Vendors를 설치하고 프리셋마다 제조사를 하나씩 선택하세요.",
    "`devices` takes `quest`, `pico`, `androidxr` and `steamvr`, and has all of them by default. On Android XR, `passthrough: true` needs no setting in `project.godot`: the game turns passthrough on with `environment_blend_mode`.":
        "`devices`에는 `quest`, `pico`, `androidxr`, `steamvr`을 지정할 수 있으며 기본값은 전부입니다. Android XR에서 `passthrough: true`는 `project.godot` 설정이 필요 없습니다. 게임이 `environment_blend_mode`로 패스스루를 켭니다.",
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        '[Godot 내보내기 옵션](/reference/config/crossbind-config/#godot)을 참고하세요.',
    "The Android app targets SDK 34, the only level Meta's store takes for VR apps. With `handTracking: true`, it also declares support for Meta VR Glasses, whose controllers are sold separately.":
        "Android 앱의 대상 SDK는 34이며, Meta 스토어가 VR 앱에 허용하는 유일한 레벨입니다. `handTracking: true`를 지정하면 컨트롤러가 별도로 판매되는 Meta VR Glasses 지원도 선언합니다.",
    "In a Quest preset, an empty Target SDK becomes 34, the only level Meta's store takes for VR apps. A level you set stays.":
        "Quest 프리셋에서 Target SDK가 비어 있으면 34가 되며, 이는 Meta 스토어가 VR 앱에 허용하는 유일한 레벨입니다. 직접 설정한 레벨은 그대로 유지됩니다.",
};
