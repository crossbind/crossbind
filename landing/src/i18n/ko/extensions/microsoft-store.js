// The microsoft-store extension's page, its README (extensions/microsoft-store/README.md), in Korean, keyed by its English.
export default {
    'microsoft-store': 'microsoft-store',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and submits them for certification.":
        'Partner Center의 제출 API로 Windows 앱의 MSIX 패키지와 스토어 등록정보를 Microsoft Store에 보내고, 인증을 위해 제출합니다.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    '`crossbind app store` lists what only Partner Center does: reserving the app\'s name as an "MSIX or PWA app", whose identity goes in `app.windows.msix`; the Entra ID application its API takes, whose tenant the account\'s owner associates first; and what the app\'s first submission still wants there, its age ratings first. An upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a submission of the app, not submitted yet; the app\'s first goes up the same way and is finished in Partner Center. A release puts the listing into that submission again and commits it for certification, with no build, and `--rollout` gives the packages to a share of the app\'s users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the release.':
        '`crossbind app store`는 Partner Center에서만 할 수 있는 일을 나열합니다. 앱 이름을 "MSIX or PWA app"으로 예약하는 일(그 ID는 `app.windows.msix`에 들어갑니다), API가 받는 Entra ID 애플리케이션(계정 소유자가 먼저 그 테넌트를 연결합니다), 그리고 앱의 첫 제출에 아직 필요한 것(먼저 연령 등급)입니다. 업로드는 x64와 arm64용 MSIX 패키지를 빌드하고, `store/microsoft-store`의 스토어 등록정보와 함께 아직 제출하지 않은 앱의 제출에 남겨 둡니다. 앱의 첫 제출도 같은 방식으로 올라가며 Partner Center에서 마무리합니다. release는 그 제출에 스토어 등록정보를 다시 넣고 빌드 없이 인증을 위해 커밋하며, `--rollout`은 패키지를 앱 사용자의 일부에게 먼저 제공합니다. `crossbind app store microsoft-store --send`는 Partner Center에 있는 패키지의 제출에 스토어 등록정보만 빌드 없이 보내며, 업로드가 남긴 제출이 있으면 멈추고 release를 알려 줍니다.',
    Platforms: '플랫폼',
    'A Windows app.': 'Windows 앱.',
    'Replace or leave out': '대체하거나 빼기',
    "An extension named `microsoft-store` with a publisher takes its place, and `app: { without: ['microsoft-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "게시자를 가진, 이름이 `microsoft-store`인 확장이 이 자리를 차지하며, `crossbind.config.js`의 `app: { without: ['microsoft-store'] }` 설정으로 이 확장을 뺄 수 있습니다. 게시자가 제공해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers)에 있습니다.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) has what it needs, the listing's files and how an upload asks for what is missing.":
        '필요한 것, 스토어 등록정보 파일, 업로드가 빠진 것을 묻는 방식은 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store)에 있습니다.',
};
