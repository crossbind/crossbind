// The esbuild extension's page, its README (extensions/esbuild/README.md), in Korean, keyed by its English.
export default {
    esbuild: 'esbuild',
    "`crossbind()` in esbuild's plugin list, and Bun's.": 'esbuild와 Bun의 플러그인 목록에 넣는 `crossbind()`.',
    npm: 'npm',
    Source: '소스',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind의 의존성이므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    "The plugin turns header and `.rs` imports into modules and a `cargo:` import or a dependency's header into its file. After each build it puts `crossbind.js` and `crossbind.wasm` beside the build's output, or where `crossbind.config.js` names, and the page loads them from `publicPath`, or from the root. esbuild's own server sends no headers, so a multithreaded page needs a server that isolates it.":
        '플러그인은 헤더 파일과 `.rs` import를 모듈로 바꾸고, `cargo:` import나 의존성의 헤더 파일을 해당 파일로 바꿉니다. 빌드할 때마다 `crossbind.js`와 `crossbind.wasm`을 빌드 출력 옆이나 `crossbind.config.js`가 지정하는 곳에 두며, 페이지는 이를 `publicPath`에서, 없으면 루트에서 불러옵니다. esbuild 자체 서버는 헤더를 보내지 않으므로, 멀티스레드 페이지에는 페이지를 격리하는 서버가 필요합니다.',
    Replace: '대체하기',
    'An extension named `esbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js`가 나열하는, 자체 통합을 가진, 이름이 `esbuild`인 확장이 이 자리를 차지합니다.',
};
