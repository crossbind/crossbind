// The guide's "Snap Store" page (src/guide/pages/snap-store.js) in Korean, keyed by its English.
export default {
    'Snap Store': 'Snap Store',
    'Release a Linux app in the Snap Store with one command, to its testers first and then to everyone, with its page kept in files.':
        '명령 하나로 Linux 앱을 Snap Store에 먼저 테스터에게, 그다음 모두에게 출시하고, 페이지는 파일로 관리하세요.',
    "`crossbind upload snap-store -p linux` builds the Linux app's snaps, x64 and arm64, and puts them out to the testers of a Snap Store channel, `edge` unless you name another; `crossbind release snap-store -p linux` then puts them out to everyone.":
        '`crossbind upload snap-store -p linux`는 Linux 앱의 snap을 x64와 arm64로 빌드하고 Snap Store 채널의 테스터에게 출시합니다. 다른 채널을 지정하지 않으면 `edge`입니다. 그런 다음 `crossbind release snap-store -p linux`가 모두에게 출시합니다.',
    'What it needs': '필요한 것',
    'Both extensions: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` installs and lists them.':
        '두 확장 모두. `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store`가 설치하고 나열합니다.',
    "The snap's name, registered to your account on [the Store's page](https://dashboard.snapcraft.io/register-snap/). It is the `name` in `crossbind.config.js`, in lower case with a hyphen for each underscore and dot.":
        '[Store의 페이지](https://dashboard.snapcraft.io/register-snap/)에서 내 계정에 등록한 snap 이름. `crossbind.config.js`의 `name`을 소문자로 쓰고 밑줄과 점을 각각 하이픈으로 바꾼 것입니다.',
    'A [sign-in](#sign-in) to that account.': '그 계정으로의 [로그인](#sign-in).',
    'The upload checks all of it before the build, and `crossbind store snap-store` lists it at any time, with what each channel has now.':
        '업로드는 빌드 전에 이 모두를 확인하며, `crossbind store snap-store`는 각 채널에 지금 있는 것과 함께 언제든지 이를 나열합니다.',
    'Signing in': '로그인',
    "The Snap Store takes uploads from an Ubuntu One account. The first upload in a terminal signs you in to it in your browser, on Ubuntu One's own page, so crossbind never sees your password. The browser has to run on the same machine. The system keychain keeps the sign-in, which lasts a year; `crossbind config delete SNAP_STORE_CREDENTIALS` removes it.":
        'Snap Store는 Ubuntu One 계정에서 업로드를 받습니다. 터미널에서 첫 업로드를 하면 브라우저의 Ubuntu One 자체 페이지에서 로그인하므로 crossbind는 비밀번호를 볼 수 없습니다. 브라우저는 같은 컴퓨터에서 실행되어야 합니다. 로그인은 1년 동안 유효하며 시스템 키체인이 보관합니다. `crossbind config delete SNAP_STORE_CREDENTIALS`로 제거합니다.',
    'Channels and rollouts': '채널과 단계적 출시',
    'The testing channel an upload puts the snaps on: `edge`, `beta` or `candidate`. A prerelease version, such as `1.2.3-beta.1`, goes to `edge` and `beta` alone.':
        '업로드가 snap을 올리는 테스트 채널: `edge`, `beta` 또는 `candidate`. `1.2.3-beta.1` 같은 사전 릴리스는 `edge`와 `beta`에만 올라갑니다.',
    'Testers get the app with `sudo snap install <name> --edge`. The Store checks each snap, and a person may look at the first one and at one with a new permission: the upload says so, and the snap goes out to its channel once it is let through.':
        '테스터는 `sudo snap install <name> --edge`로 앱을 받습니다. Store는 모든 snap을 검사하며, 첫 snap과 새 권한을 쓰는 snap은 사람이 살펴볼 수도 있습니다. 그럴 때는 업로드가 알려 주고, 통과되면 snap이 해당 채널에 나옵니다.',
    '`crossbind release snap-store` puts the newest snaps the testing channels have on `stable`, with no build, after the [page](#page). `--rollout 10` gives them to that percent of the devices first, and a release with a higher `--rollout`, or none, raises it.':
        '`crossbind release snap-store`는 먼저 [페이지](#page)를 보낸 다음, 테스트 채널에 있는 최신 snap을 빌드 없이 `stable`에 올립니다. `--rollout 10`은 먼저 그 비율(%)의 기기에 제공하며, 더 높은 `--rollout`으로 또는 없이 release를 실행하면 비율이 올라갑니다.',
    "The app's page": '앱의 페이지',
    "The first snap brings its title, summary and description to the page. A release or `crossbind store snap-store --send` adds the app's icon where the page has none. `store/snap-store` holds the rest, in one language, as the Snap Store shows a page in one:":
        '첫 snap은 제목, 요약, 설명을 페이지로 가져옵니다. 페이지에 아이콘이 없으면 릴리스나 `crossbind store snap-store --send`가 앱의 아이콘을 추가합니다. 나머지는 `store/snap-store`에 한 언어로 둡니다. Snap Store가 페이지를 한 언어로만 보여 주기 때문입니다.',
    '`crossbind store snap-store --send` sends what differs from the page the Store has, and a release sends it too. What the folder leaves out stays as the Store has it. Images are PNG or JPEG, and one the Store would refuse stops the command before anything goes.':
        '`crossbind store snap-store --send`는 Store에 있는 페이지와 다른 것을 보내며, release도 이를 보냅니다. 폴더에 없는 것은 Store에 있는 그대로 남습니다. 이미지는 PNG 또는 JPEG이며, Store가 거부할 이미지가 있으면 아무것도 보내기 전에 명령이 멈춥니다.',
    Permissions: '권한',
    "The user turns on the camera and the microphone of a snap, as [`snap()`](/extensions/snap/#permissions) says. The Store's reviewers can turn one on from the start for an app that needs it: ask in [the Store's forum](https://forum.snapcraft.io/c/store-requests/19).":
        '[`snap()`](/extensions/snap/#permissions)에 설명된 대로 snap의 카메라와 마이크는 사용자가 켭니다. 필요한 앱이라면 Store의 심사 담당자가 처음부터 켜 줄 수 있습니다. [Store의 포럼](https://forum.snapcraft.io/c/store-requests/19)에서 요청하세요.',
    'From CI': 'CI에서',
    "CI asks nothing, so it takes the sign-in from `CROSSBIND_SNAP_STORE_CREDENTIALS`, a secret that holds what this command of Canonical's snapcraft prints:":
        'CI는 아무것도 묻지 않으므로 `CROSSBIND_SNAP_STORE_CREDENTIALS`에서 로그인을 가져옵니다. 이 시크릿에는 Canonical의 snapcraft가 다음 명령으로 출력하는 내용이 들어 있습니다.',
    "The snaps build in crossbind's linux image, so any Linux runner with Docker uploads them. A release builds nothing and runs anywhere.":
        'snap은 crossbind의 linux 이미지에서 빌드되므로 Docker가 있는 Linux 러너라면 어디서든 업로드할 수 있습니다. release는 아무것도 빌드하지 않으며 어디서나 실행됩니다.',
    'The [snap-store](/extensions/snap-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        '[snap-store](/extensions/snap-store/) 확장이 이 게시자이며, 같은 이름의 내 확장이 이를 대체합니다([확장](/guide/using-extensions/#replace)). 전체 레퍼런스: [스토어](/reference/app/stores/).',
};
