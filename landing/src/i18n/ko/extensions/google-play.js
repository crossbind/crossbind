// The google-play extension's page, its README (extensions/google-play/README.md), in Korean, keyed by its English.
export default {
    'google-play': 'google-play',
    "Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged rollout's share, and sends the app's listing alone.":
        'Android 번들을 Google Play 테스트 트랙으로 보내고, 테스터가 가진 것을 단계적 출시 비율로 프로덕션에 출시하며, 앱의 스토어 등록정보만 따로 보냅니다.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    "An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of a testing track: `internal` unless `--track` names another. `crossbind app upload -p android` with no store name uses it. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a release, or alone with `crossbind app store google-play --send`; an upload sends the release's notes.":
        '업로드는 Google Play가 받는 다음 versionCode로 Android 앱을 빌드하고, 그 번들을 테스트 트랙의 테스터에게 출시합니다. `--track`이 다른 트랙을 지정하지 않으면 `internal`입니다. 스토어 이름 없이 실행한 `crossbind app upload -p android`도 이 확장을 씁니다. release는 테스트 트랙에 있는 최신 릴리스를 빌드 없이 프로덕션에 출시하며, `--rollout`은 먼저 일정 비율의 사용자에게 제공합니다. `store/google-play`의 스토어 등록정보(텍스트, 이미지, 설정)는 release와 함께, 또는 `crossbind app store google-play --send`로 단독으로 보내며, 업로드는 릴리스 노트를 보냅니다.',
    Platforms: '플랫폼',
    'An Android app.': 'Android 앱.',
    'Replace or leave out': '대체하거나 빼기',
    "An extension named `google-play` with a publisher takes its place, and `app: { without: ['google-play'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "게시자를 가진, 이름이 `google-play`인 확장이 이 자리를 차지하며, `crossbind.config.js`의 `app: { without: ['google-play'] }` 설정으로 이 확장을 뺄 수 있습니다. 게시자가 제공해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers)에 있습니다.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) has what it needs before the build, and how it asks for what is missing.':
        '빌드 전에 필요한 것과 빠진 것을 묻는 방식은 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play)에 있습니다.',
};
