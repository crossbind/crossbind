import { mobile } from './extensions/index.js';

// What crossbind's own packages say of themselves (each package.json's description, as the guide shows it) in Korean,
// keyed by the English. Pages fill them into their own sentences, so a package published in a later release reads in
// Korean from the start; test/i18n.test.mjs holds them to the packages.
export default {
    ...mobile.packages,
    "Native controls, forms and lists for app pages, with React, Vue and Svelte adapters.": "앱 페이지용 네이티브 컨트롤, 양식, 목록 및 React, Vue, Svelte 어댑터.",
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        '페이지가 설정하고 이어 가는 사용자 활동을 위한 iOS와 macOS의 Handoff.',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'TestFlight와 App Review를 위해 iOS 또는 macOS 앱을 App Store Connect에 업로드합니다.',
    "The system clipboard's text, read and written whenever the system lets an app.":
        '시스템 클립보드의 텍스트. 시스템이 앱에 허용할 때마다 읽고 씁니다.',
    'Sends an Android app to the Meta Horizon Store, to testers first and then to everyone.':
        'Android 앱을 Meta Horizon Store로 보내 먼저 테스터에게, 그다음 모두에게 출시합니다.',
    "Sends a Linux app's snaps to the Snap Store, to testers first and then to everyone.":
        'Linux 앱의 snap을 Snap Store로 보내 먼저 테스터에게, 그다음 모두에게 출시합니다.',
    "An Android app in a window on Meta Quest headsets.":
        "Meta Quest 헤드셋의 창에서 열리는 Android 앱.",
    "A Linux app's snap, strictly confined, for the Snap Store.": 'Snap Store를 위한, 엄격하게 격리된 Linux 앱의 snap.',
    "Puts a desktop app's installers and update on a GitHub release.": '데스크톱 앱의 설치 파일과 업데이트를 GitHub 릴리스에 올립니다.',
    'Sends an Android bundle to a Google Play track, as a draft or a staged rollout.':
        'Android 번들을 초안이나 단계적 출시로 Google Play 트랙에 보냅니다.',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API.":
        'Partner Center의 제출 API로 Windows 앱의 MSIX 패키지와 스토어 등록정보를 Microsoft Store에 보냅니다.',
    "The quick actions of a phone app's icon.": '휴대폰 앱 아이콘의 빠른 동작.',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        '각각 Ed25519 서명으로 확인하는, 앱 전체 또는 페이지만의 자체 업데이트.',
};
