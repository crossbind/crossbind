// The rsbuild extension's page, its README (extensions/rsbuild/README.md), in Korean, keyed by its English.
export default {
    rsbuild: 'rsbuild',
    "`crossbind()` in Rsbuild's plugin list.": 'Rsbuild의 플러그인 목록에 넣는 `crossbind()`.',
    npm: 'npm',
    Source: '소스',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind의 의존성이므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    "Rsbuild builds with Rspack, on which crossbind's webpack extension builds the page: it adds the rule for headers and `.rs` files and puts `crossbind.js` and `crossbind.wasm` beside the production build. Rsbuild's dev and preview servers send the headers that isolate the page, and the dev server gets the middleware that links and serves the glue the boot code asks for, and reloads the page after a native source changes.":
        'Rsbuild는 Rspack으로 빌드하며, 그 위에서 crossbind의 webpack 확장이 페이지를 빌드합니다. 헤더 파일과 `.rs` 파일을 위한 규칙을 추가하고, `crossbind.js`와 `crossbind.wasm`을 프로덕션 빌드 옆에 둡니다. Rsbuild의 개발 서버와 미리 보기 서버는 페이지를 격리하는 헤더를 보내며, 개발 서버는 부트 코드가 요청하는 글루 코드를 링크하고 제공하는 미들웨어를 받아, 네이티브 소스가 바뀌면 페이지를 다시 불러옵니다.',
    Replace: '대체하기',
    'An extension named `rsbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js`가 나열하는, 자체 통합을 가진, 이름이 `rsbuild`인 확장이 이 자리를 차지합니다.',
};
