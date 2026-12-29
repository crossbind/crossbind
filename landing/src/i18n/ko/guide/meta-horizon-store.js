// The guide's "Meta Horizon Store" page (src/guide/pages/meta-horizon-store.js) in Korean, keyed by its English.
export default {
    'Meta Horizon Store': 'Meta Horizon Store',
    "Release a Quest app in the Meta Horizon Store, from your organization's verification and a private testing channel to Meta's review.":
        'Quest 앱을 Meta Horizon Store에 출시합니다. 조직 인증과 비공개 테스트 채널부터 Meta의 심사까지 다룹니다.',
    "`crossbind upload meta-horizon-store -p android` builds the app's APK and puts it on a private testing channel of the Meta Horizon Store. `crossbind release meta-horizon-store -p android` copies the tested build to the store's own channel, with no build. Meta reviews a new app before it goes out to everyone.":
        '`crossbind upload meta-horizon-store -p android`는 앱의 APK를 빌드해 Meta Horizon Store의 비공개 테스트 채널에 올립니다. `crossbind release meta-horizon-store -p android`는 테스트한 빌드를 다시 빌드하지 않고 스토어 자체 채널로 복사합니다. 새 앱은 모두에게 출시되기 전에 Meta가 심사합니다.',
    'What it needs': '필요한 것',
    "The store's extension: `crossbind add @crossbind/extension-meta-horizon-store` installs and lists it. An app in a window also takes [`quest()`](/guide/virtual-reality/#quest).":
        '스토어의 확장: `crossbind add @crossbind/extension-meta-horizon-store`가 설치하고 목록에 추가합니다. 창에서 여는 앱에는 [`quest()`](/guide/virtual-reality/#quest)도 필요합니다.',
    "An app in [Meta's dashboard](https://developers.meta.com/vr/manage/). Its App ID is under **Development › API**.":
        '[Meta의 대시보드](https://developers.meta.com/vr/manage/)에 있는 앱. App ID는 **Development › API**에 있습니다.',
    "[Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), the program that sends the build.":
        '빌드를 보내는 프로그램인 [Meta의 `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/).',
    'A [release key](/guide/google-play/#upload-key). Keep a copy of it and its password: Meta takes each update [signed with the key of the first build](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) alone.':
        '[릴리스 키](/guide/google-play/#upload-key). 비밀번호와 함께 사본을 보관하세요. Meta는 [첫 빌드의 키로 서명한](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) 업데이트만 받습니다.',
    '`ageGroup` says who the app is for: `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`. Unless the program is on the `PATH`, say where it is:':
        '`ageGroup`은 앱의 대상을 나타냅니다: `TEENS_AND_ADULTS`, `MIXED_AGES` 또는 `CHILDREN`. 프로그램이 `PATH`에 없으면 위치를 지정합니다:',
    '`crossbind store meta-horizon-store` lists what is left to do at any time, with what each channel has now.':
        '`crossbind store meta-horizon-store`는 각 채널에 지금 있는 것과 함께 남은 일을 언제든지 나열합니다.',
    'Verifying your organization': '조직 인증',
    "Meta publishes no app of [an organization it has not verified](https://developers.meta.com/vr/resources/publish-organization-verification/), so start with this. If you have no registered business, answer **No / I'm not sure** when the dashboard asks. [Admin verification](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) then checks your own photo ID:":
        "Meta는 [인증하지 않은 조직](https://developers.meta.com/vr/resources/publish-organization-verification/)의 앱을 게시하지 않으므로 여기서 시작합니다. 등록된 사업체가 없으면 대시보드의 질문에 **No / I'm not sure**로 답합니다. 그러면 [관리자 인증](https://developers.meta.com/vr/resources/publish-organization-verification-admin/)에서 본인의 사진이 있는 신분증을 확인합니다:",
    'The name and the date of birth of your Meta account have to match the ID. Correct them first: the date can change four times in all, a week apart.':
        'Meta 계정의 이름과 생년월일이 신분증과 일치해야 합니다. 먼저 고쳐 두세요. 생년월일은 모두 네 번까지, 일주일 간격으로 바꿀 수 있습니다.',
    "Have the ID itself at hand, a passport, a driver's license or an identity card, and a phone with a camera.":
        '여권, 운전면허증 또는 신분증 원본과 카메라가 있는 휴대폰을 준비합니다.',
    'The token': '토큰',
    "Meta takes builds with your account's token. Make one in the dashboard under **Account › Account settings › Get Oculus platform utility token**. The first upload in a terminal asks for it, and the system keychain keeps it; `crossbind config delete META_HORIZON_STORE_TOKEN` removes it. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Meta는 계정의 토큰으로 빌드를 받습니다. 대시보드의 **Account › Account settings › Get Oculus platform utility token**에서 만듭니다. 터미널에서 첫 업로드를 할 때 토큰을 묻고 시스템 키체인이 보관합니다. `crossbind config delete META_HORIZON_STORE_TOKEN`으로 제거합니다. Meta의 프로그램은 토큰을 명령줄로 받으므로, 실행되는 동안 같은 컴퓨터의 다른 사용자가 볼 수 있습니다.',
    'Testing on a headset': '헤드셋에서 테스트하기',
    'The testing channel an upload puts the build on: `alpha`, `beta`, `rc` or one of your own.':
        '업로드가 빌드를 올리는 테스트 채널: `alpha`, `beta`, `rc` 또는 직접 만든 채널.',
    'The text of `store/meta-horizon-store/release_notes.txt` goes with the build as its release notes. Then:':
        '`store/meta-horizon-store/release_notes.txt`의 텍스트는 출시 노트로 빌드와 함께 보냅니다. 그다음 순서는 다음과 같습니다:',
    'Under **Release Channels** in the dashboard, invite your testers by email. Invite your own account too, and accept the invitation: Meta lists a channel to its members alone, even where you own the app, and a release needs to see its builds.':
        '대시보드의 **Release Channels**에서 테스터를 이메일로 초대합니다. 자신의 계정도 초대하고 초대를 수락하세요. 앱의 소유자라도 Meta는 채널을 멤버에게만 보여 주며, release는 채널의 빌드를 볼 수 있어야 합니다.',
    "Wait until Meta has checked the build. Its results are on the build's page in the dashboard.":
        'Meta가 빌드 확인을 마칠 때까지 기다립니다. 결과는 대시보드의 빌드 페이지에 있습니다.',
    'Remove the app from the headset if `crossbind app open` put it there. That build has another key, so the one from the store does not install over it. Its data goes with it.':
        '`crossbind app open`으로 헤드셋에 설치한 앱이 있으면 제거합니다. 그 빌드는 키가 달라서 스토어의 빌드를 그 위에 설치할 수 없습니다. 앱의 데이터도 함께 삭제됩니다.',
    'Install the app from the store with the invited account, and try all of it, with the controllers and with your hands.':
        '초대한 계정으로 스토어에서 앱을 설치하고, 컨트롤러와 손으로 모든 부분을 사용해 봅니다.',
    "The app's page": '앱의 페이지',
    "Meta takes the page in its dashboard alone, under the app's submission, so crossbind sends none of it. The name takes 40 characters, the short description 500 and the long one 1500. Prepare these pictures as PNG ([Meta's rules](https://developers.meta.com/vr/resources/asset-guidelines/)):":
        'Meta는 자사 대시보드의 앱 제출 항목에서만 페이지를 받으므로 crossbind는 페이지를 전혀 보내지 않습니다. 이름은 40자, 짧은 설명은 500자, 긴 설명은 1500자까지입니다. 다음 이미지를 PNG로 준비합니다([Meta의 규칙](https://developers.meta.com/vr/resources/asset-guidelines/)):',
    'Store image': '스토어 이미지',
    Pixels: '픽셀',
    'Hero cover': '히어로 커버',
    '3000 × 900': '3000 × 900',
    'Landscape cover': '가로 커버',
    '2560 × 1440': '2560 × 1440',
    'Square cover': '정사각형 커버',
    '1440 × 1440': '1440 × 1440',
    'Portrait cover': '세로 커버',
    '1008 × 1440': '1008 × 1440',
    Icon: '아이콘',
    '512 × 512': '512 × 512',
    'Logo, transparent': '로고(투명)',
    'at most 9000 × 1440': '최대 9000 × 1440',
    'Five screenshots': '스크린샷 5장',
    "The covers carry the app's title, away from the edges. The screenshots show five different scenes of the app as it is, with no text or frame added. Two more parts of the submission:":
        '커버에는 앱의 제목을 가장자리에서 떨어뜨려 넣습니다. 스크린샷은 글자나 테두리를 더하지 않고 앱의 서로 다른 다섯 장면을 있는 그대로 보여 줍니다. 제출에는 두 부분이 더 있습니다:',
    "**Age rating**: An app that another store has rated can [use the same IARC certificate](https://developers.meta.com/vr/policy/app-policies/), if its content and features are the same. Play Console shows its number under **App content › Content rating**. Without one, the dashboard opens IARC's questionnaire, which is free.":
        '**연령 등급**: 다른 스토어에서 등급을 받은 앱은 콘텐츠와 기능이 같으면 [같은 IARC 인증서를 사용할 수 있습니다](https://developers.meta.com/vr/policy/app-policies/). 인증서 번호는 Play Console의 **App content › Content rating**에 있습니다. 인증서가 없으면 대시보드가 IARC의 무료 설문을 엽니다.',
    "**Data use**: Only an app that takes user data through Meta's Platform SDK needs a [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).":
        '**데이터 사용**: Meta의 Platform SDK로 사용자 데이터를 받는 앱만 [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/)이 필요합니다.',
    "Meta's review": 'Meta의 심사',
    '**Submit for Review** stays off until the Production channel has a build. Copy the one your testers have there:':
        '**Submit for Review**는 Production 채널에 빌드가 있어야 활성화됩니다. 테스터가 쓰는 빌드를 그곳으로 복사합니다:',
    'For a new app, [nothing goes out yet](https://developers.meta.com/vr/resources/publish-release-channels/). Fill in the rest of the submission first:':
        '새 앱이라면 [아직 아무것도 출시되지 않습니다](https://developers.meta.com/vr/resources/publish-release-channels/). 먼저 제출의 나머지를 채웁니다:',
    'Why the app needs each permission the dashboard lists, such as the camera, the microphone or the location. Name the feature that uses it.':
        '카메라, 마이크, 위치처럼 대시보드가 나열하는 각 권한이 앱에 필요한 이유. 그 권한을 쓰는 기능의 이름을 적습니다.',
    'Whether the app shows ads.': '앱이 광고를 표시하는지 여부.',
    'For an app with a sign-in, a test account with something in it to look at. Make one for the review alone, as the reviewer may delete it.':
        '로그인이 있는 앱이라면 볼 내용이 들어 있는 테스트 계정. 심사 담당자가 삭제할 수 있으므로 심사 전용으로 만듭니다.',
    "A contact address you read: Meta's questions go there.": '실제로 확인하는 연락처 주소. Meta의 질문이 그곳으로 옵니다.',
    'Then press **Submit for Review**, [at least two weeks](https://developers.meta.com/vr/resources/publish-submit/) before the day the app is to be out. You set the release date once Meta has approved the app.':
        '그런 다음 앱을 출시하려는 날보다 [적어도 2주 전에](https://developers.meta.com/vr/resources/publish-submit/) **Submit for Review**를 누릅니다. 출시일은 Meta가 앱을 승인한 뒤에 정합니다.',
    Updates: '업데이트',
    'Once Meta has approved the app, `crossbind release meta-horizon-store` gives the newest tested build to everyone at once. To start with a share of the users, set up a [phased release](https://developers.meta.com/vr/resources/publish-phased-releases/) in the dashboard: the command takes no `--rollout`.':
        'Meta가 앱을 승인한 뒤에는 `crossbind release meta-horizon-store`가 테스트한 최신 빌드를 모두에게 한 번에 제공합니다. 일부 사용자부터 시작하려면 대시보드에서 [단계적 출시](https://developers.meta.com/vr/resources/publish-phased-releases/)를 설정합니다. 이 명령은 `--rollout`을 받지 않습니다.',
    'From CI': 'CI에서',
    "CI asks nothing, so it takes the token from `CROSSBIND_META_HORIZON_STORE_TOKEN`, a secret. Meta's program has to be on the `PATH` there. The release key goes in as it does for [Google Play](/guide/google-play/#ci). Meta calls its Linux program experimental.":
        'CI는 아무것도 묻지 않으므로 시크릿인 `CROSSBIND_META_HORIZON_STORE_TOKEN`에서 토큰을 가져옵니다. Meta의 프로그램이 CI의 `PATH`에 있어야 합니다. 릴리스 키는 [Google Play](/guide/google-play/#ci)와 같은 방법으로 전달합니다. Meta는 Linux용 프로그램을 실험적이라고 설명합니다.',
    'The [meta-horizon-store](/extensions/meta-horizon-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        '[meta-horizon-store](/extensions/meta-horizon-store/) 확장이 이 게시자이며, 같은 이름의 내 확장이 이를 대체합니다([확장](/guide/using-extensions/#replace)). 전체 레퍼런스: [스토어](/reference/app/stores/).',
};
