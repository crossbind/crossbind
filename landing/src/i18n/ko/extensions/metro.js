// The metro extension's page, its README (extensions/metro/README.md), in Korean, keyed by its English.
export default {
    metro: 'metro',
    "`crossbind(config)` around Metro's config, for React Native and Expo apps and Expo's web.":
        'React Native 앱, Expo 앱, Expo 웹을 위해 Metro 설정을 감싸는 `crossbind(config)`.',
    npm: 'npm',
    Source: '소스',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind의 의존성이므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for, so it wraps the others: a wrapper that adds to the config, as one for styles does, goes inside it.':
        '`crossbind(config)`는 Metro와 Expo가 기다리는 설정의 Promise를 Metro에 주므로, 다른 래퍼를 감쌉니다. 스타일용 래퍼처럼 설정에 무언가를 더하는 래퍼는 그 안에 들어갑니다.',
    "Expo's web": 'Expo 웹',
    "`expo start --web` and `expo export --platform web` run as they are. In an app with `react-native-web`, the config stages the web build's dependencies before Metro starts, the dev server serves the glue the page asks for, and an export puts `crossbind.js` and `crossbind.wasm` beside the page.":
        '`expo start --web`과 `expo export --platform web`은 그대로 실행됩니다. `react-native-web`이 있는 앱에서는 Metro가 시작하기 전에 설정이 웹 빌드의 의존성을 준비하고, 개발 서버가 페이지가 요청하는 글루 코드를 제공하며, 내보내기는 `crossbind.js`와 `crossbind.wasm`을 페이지 옆에 둡니다.',
    Replace: '대체하기',
    'An extension named `metro` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js`가 나열하는, 자체 통합을 가진, 이름이 `metro`인 확장이 이 자리를 차지합니다.',
};
