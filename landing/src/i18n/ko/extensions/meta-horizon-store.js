// The meta-horizon-store extension's page, its README (extensions/meta-horizon-store/README.md), in Korean, keyed by its English.
export default {
    'meta-horizon-store': 'meta-horizon-store',
    'Sends an Android app to a testing channel of the Meta Horizon Store, and puts what the testers have out to everyone.':
        'Android 앱을 Meta Horizon Store의 테스트 채널로 보내고, 테스터가 가진 것을 모두에게 출시합니다.',
    npm: 'npm',
    Source: '소스',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        '이 명령은 앱의 패키지 관리자로 확장을 설치하고 앱의 `crossbind.config.js`에 나열합니다.',
    "`appId` is the App ID that Meta's dashboard shows under Development › API. `ageGroup` is `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`.":
        '`appId`는 Meta 대시보드의 Development › API에 표시되는 App ID입니다. `ageGroup`은 `TEENS_AND_ADULTS`, `MIXED_AGES`, `CHILDREN` 중 하나입니다.',
    Use: '사용',
    "An upload builds the APK, signs it with the app's release key and puts it on a testing channel: `alpha` unless `--channel` names another. The text in `store/meta-horizon-store/release_notes.txt` goes with it as its release notes. A release copies the newest build of the testing channels to the store, with no build. Invite your own account to the testing channel in the dashboard: Meta shows its builds to members alone, and a release needs to see them.":
        '업로드는 APK를 빌드하고 앱의 릴리스 키로 서명해 테스트 채널에 올립니다. `--channel`이 다른 채널을 지정하지 않으면 `alpha`입니다. `store/meta-horizon-store/release_notes.txt`의 텍스트는 출시 노트로 함께 보냅니다. release는 테스트 채널에 있는 최신 빌드를 빌드 없이 스토어로 복사합니다. 대시보드에서 자신의 계정도 테스트 채널에 초대하세요. Meta는 채널의 빌드를 멤버에게만 보여 주며, release는 그 빌드를 볼 수 있어야 합니다.',
    "A new app goes to Meta's review once you press Submit for Review in the dashboard. After Meta has approved it, a release goes out to everyone at once. The app's page, its pictures and a phased release are set in the dashboard alone. [The guide](/guide/meta-horizon-store/) goes through all of it, from your organization's verification to the review.":
        '새 앱은 대시보드에서 Submit for Review를 누르면 Meta의 심사로 넘어갑니다. Meta가 승인한 뒤에는 release가 모두에게 한 번에 출시됩니다. 앱의 페이지, 이미지, 단계적 출시는 대시보드에서만 설정합니다. 조직 인증부터 심사까지의 전체 과정은 [가이드](/guide/meta-horizon-store/)에서 설명합니다.',
    "An upload runs [Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), from the PATH or from where `crossbind config set OVR_PLATFORM_UTIL` says. On a terminal it asks for your account's token, which the dashboard makes under Account › Account settings, and keeps it in the system keychain. CI sets `CROSSBIND_META_HORIZON_STORE_TOKEN`. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        '업로드는 [Meta의 `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/)을 PATH에서 또는 `crossbind config set OVR_PLATFORM_UTIL`로 지정한 위치에서 실행합니다. 터미널에서는 대시보드의 Account › Account settings에서 만드는 계정 토큰을 묻고 시스템 키체인에 보관합니다. CI는 `CROSSBIND_META_HORIZON_STORE_TOKEN`을 설정합니다. Meta의 프로그램은 토큰을 명령줄로 받으므로, 실행되는 동안 같은 컴퓨터의 다른 사용자가 볼 수 있습니다.',
    Platforms: '플랫폼',
    'An Android app, in a window with [`quest()`](/extensions/quest/) or with a VR scene.':
        '[`quest()`](/extensions/quest/)로 창에 표시되거나 VR 장면이 있는 Android 앱.',
};
