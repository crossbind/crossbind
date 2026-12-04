// The webpack extension's page, its README (extensions/webpack/README.md), in Korean, keyed by its English.
export default {
    webpack: 'webpack',
    "`crossbind()` in webpack's plugin list, and Rspack's, with the loader and the dev server's part it needs.":
        'webpack과 Rspack의 플러그인 목록에 넣는 `crossbind()`. 필요한 로더와 개발 서버 부분도 함께 제공합니다.',
    npm: 'npm',
    Source: '소스',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind의 의존성이므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    "The plugin adds the rule for headers and `.rs` files, and gives the dev server the headers that isolate the page and the middleware that links and serves the glue the boot code asks for, under the public path. A production build puts `crossbind.js` and `crossbind.wasm` beside webpack's output, or where `crossbind.config.js` names.":
        '플러그인은 헤더 파일과 `.rs` 파일을 위한 규칙을 추가하고, 개발 서버에 페이지를 격리하는 헤더와, 부트 코드가 요청하는 글루 코드를 public path 아래에서 링크하고 제공하는 미들웨어를 줍니다. 프로덕션 빌드는 `crossbind.js`와 `crossbind.wasm`을 webpack 출력 옆이나 `crossbind.config.js`가 지정하는 곳에 둡니다.',
    Replace: '대체하기',
    'An extension named `webpack` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js`가 나열하는, 자체 통합을 가진, 이름이 `webpack`인 확장이 이 자리를 차지합니다.',
};
