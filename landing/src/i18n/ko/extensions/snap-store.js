// The snap-store extension's page, its README (extensions/snap-store/README.md), in Korean, keyed by its English.
export default {
    'snap-store': 'snap-store',
    "Sends a Linux app's snaps to a testing channel of the Snap Store, puts what the testers have out to everyone, and sends the app's page.":
        'Linux 앱의 snap을 Snap Store의 테스트 채널로 보내고, 테스터가 가진 것을 모두에게 출시하며, 앱의 페이지를 보냅니다.',
    npm: 'npm',
    Source: '소스',
    Install: '설치',
    "That installs both with the app's package manager and lists them in the app's `crossbind.config.js`:":
        '이 명령은 앱의 패키지 관리자로 두 확장을 모두 설치하고 앱의 `crossbind.config.js`에 나열합니다.',
    Use: '사용',
    'An upload builds a snap for each architecture and puts it on a testing channel: `edge` unless `--channel` names `beta` or `candidate`. A release puts the newest snaps the testing channels have on `stable`, with no build, and `--rollout` gives them to a percent of the devices first. The page in `store/snap-store` goes with a release, or alone with `crossbind store snap-store --send`.':
        '업로드는 아키텍처마다 snap을 빌드해 테스트 채널에 올립니다. `--channel`이 `beta`나 `candidate`를 지정하지 않으면 `edge`입니다. release는 테스트 채널에 있는 최신 snap을 빌드 없이 `stable`에 올리며, `--rollout`은 먼저 일정 비율의 기기에 제공합니다. `store/snap-store`의 페이지는 release와 함께, 또는 `crossbind store snap-store --send`로 단독으로 보냅니다.',
    Platforms: '플랫폼',
    'A Linux app, which [`snap()`](/extensions/snap/) packs.': '[`snap()`](/extensions/snap/)이 패키징하는 Linux 앱.',
    "[The guide](/guide/snap-store/) has what it needs, how it signs in and the page's files.":
        '필요한 것, 로그인 방식, 페이지의 파일은 [가이드](/guide/snap-store/)에 있습니다.',
};
