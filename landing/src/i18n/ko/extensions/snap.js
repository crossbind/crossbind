// The snap extension's page, its README (extensions/snap/README.md), in Korean, keyed by its English.
export default {
    snap: 'snap',
    "A Linux app's snap, strictly confined, for the Snap Store.": 'Snap Store를 위한, 엄격하게 격리된 Linux 앱의 snap.',
    npm: 'npm',
    Source: '소스',
    Use: '사용',
    "A Linux build then writes a `.snap` named after the app and its architecture beside the app's folder. It holds the app alone: WebKitGTK and GTK come from the GNOME runtime snap, which snapd installs with it.":
        '그러면 Linux 빌드가 앱과 아키텍처의 이름을 딴 `.snap`을 앱 폴더 옆에 작성합니다. 여기에는 앱만 들어 있습니다. WebKitGTK와 GTK는 snapd가 함께 설치하는 GNOME 런타임 snap에서 옵니다.',
    'Try it on a Linux machine with `sudo snap install --dangerous ./my-app-linux-x64.snap`, then send it to the Snap Store with [`snapStore()`](/guide/snap-store/).':
        'Linux 컴퓨터에서 `sudo snap install --dangerous ./my-app-linux-x64.snap`으로 시험한 다음, [`snapStore()`](/guide/snap-store/)로 Snap Store에 보내세요.',
    'The Store updates the app. It keeps a prerelease, such as `1.2.3-beta.1`, to its `edge` and `beta` channels.':
        '앱 업데이트는 Store가 합니다. `1.2.3-beta.1` 같은 사전 릴리스는 `edge`와 `beta` 채널에만 올라갑니다.',
    Permissions: '권한',
    "A snap reaches only what its plugs name. The app gets its windows, sound, network, sign-in and the user's files without asking. `plugs` adds others by [snapd's names](https://snapcraft.io/docs/supported-interfaces), as `camera` and `audio-record`. The user turns those two on, in the system's settings or with `sudo snap connect my-app:camera`, and opens the app again.":
        'snap은 plug가 지정한 것에만 접근합니다. 앱은 창, 소리, 네트워크, 로그인, 사용자의 파일을 묻지 않고 사용합니다. `plugs`는 `camera`와 `audio-record` 같은 다른 항목을 [snapd의 이름](https://snapcraft.io/docs/supported-interfaces)으로 추가합니다. 이 두 가지는 사용자가 시스템 설정이나 `sudo snap connect my-app:camera`로 켜고 앱을 다시 엽니다.',
    Platforms: '플랫폼',
    'Linux, x64 and arm64.': 'Linux, x64와 arm64.',
    'Replace or leave out': '대체하거나 빼기',
    "An extension named `snap` with an installer takes its place, and `without: ['snap']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "설치 프로그램을 가진, 이름이 `snap`인 확장이 이 자리를 차지하며, `crossbind.config.js`의 `without: ['snap']` 설정으로 이 확장을 뺄 수 있습니다. 설치 프로그램이 제공해야 하는 것은 [레퍼런스](/reference/extension-api/publishers/#installers)에 있습니다.",
};
