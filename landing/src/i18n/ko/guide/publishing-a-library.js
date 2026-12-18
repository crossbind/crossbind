// The guide's "Publishing packages" page (src/guide/pages/publishing-a-library.js) in Korean, keyed by its English.
export default {
    'Publishing packages': '패키지 게시',
    'A library package exports its descriptor from the package root.': '라이브러리 패키지는 패키지 루트에서 설명자를 내보냅니다.',
    'A library package exports its descriptor from the package root. A project installs it for the build and lists the extension in its config.':
        '라이브러리 패키지는 패키지 루트에서 설명자를 내보냅니다. 프로젝트는 빌드용으로 이를 설치하고 설정에 확장을 나열합니다.',
    'Choose the package layout': '패키지 구성 선택하기',
    'Start with `npm create crossbind@beta -- my-lib Library Prebuilt` for a prebuilt library. Use one package if the source and supported architectures fit together. For large archives, put the descriptor in a base package and list [platform packages](/reference/extension-api/libraries/#libraries) in `library.packages`.':
        '미리 빌드된 라이브러리는 `npm create crossbind@beta -- my-lib Library Prebuilt`로 시작하세요. 소스와 지원하는 아키텍처가 함께 들어가면 패키지 하나를 쓰세요. 아카이브가 크면 설명자를 기본 패키지에 두고, [플랫폼 패키지](/reference/extension-api/libraries/#libraries)를 `library.packages`에 나열하세요.',
    'Write the descriptor': '설명자 작성하기',
    'Declare the packages the descriptor imports as dependencies. Set `type` to `module`, export `./index.js` and include the `crossbind-extension` keyword. Include the headers and archives in the published files. Install build tools as development dependencies.':
        '설명자가 가져오는 패키지를 의존성으로 선언하세요. `type`을 `module`로 설정하고, `./index.js`를 내보내고, `crossbind-extension` 키워드를 넣으세요. 헤더 파일과 아카이브를 게시하는 파일에 포함하세요. 빌드 도구는 개발 의존성으로 설치하세요.',
    'Build and try it': '빌드하고 시험하기',
    'Use `npm pack` to make a tarball. In a clean consumer, run `crossbind add ./paper-1.0.0.tgz` and call one of its functions. Check every architecture you intend to publish.':
        '`npm pack`으로 tarball을 만드세요. 라이브러리를 사용하는 깨끗한 프로젝트에서 `crossbind add ./paper-1.0.0.tgz`를 실행하고 함수 하나를 호출하세요. 게시하려는 모든 아키텍처를 확인하세요.',
    'Platform packages': '플랫폼 패키지',
    'The base package tells crossbind where each platform’s archives are available. Build each platform package before packing it. The iOS build links the archives for the requested SDK through the React Native module.':
        '기본 패키지는 각 플랫폼의 아카이브가 어디에 있는지 crossbind에 알려 줍니다. 각 플랫폼 패키지는 패킹하기 전에 빌드하세요. iOS 빌드는 요청된 SDK용 아카이브를 React Native 모듈을 통해 링크합니다.',
    'Building upstream sources': '업스트림 소스 빌드하기',
    'A [recipe](/reference/config/crossbind-build/) can download, verify and patch a source archive. Pin the upstream version with `nativeVersion` and the download with `sha256`.':
        '[레시피](/reference/config/crossbind-build/)는 소스 아카이브를 다운로드하고, 검증하고, 패치할 수 있습니다. 업스트림 버전은 `nativeVersion`으로, 다운로드는 `sha256` 해시로 고정하세요.',
    'Native dependencies': '네이티브 의존성',
    'Declare the extension dependencies and their npm packages together. The resolved dependency graph determines build order and which archives a consumer links.':
        '확장 의존성과 그 npm 패키지를 함께 선언하세요. 해석된 의존성 그래프가 빌드 순서와, 라이브러리를 사용하는 프로젝트가 링크하는 아카이브를 정합니다.',
    Licenses: '라이선스',
    'Ship the upstream license, identify the source revision and include notices for bundled code. [Check the licenses](/reference/cli/licenses/) in a consumer build before publishing.':
        '업스트림 라이선스를 함께 배포하고, 소스 리비전을 밝히고, 번들된 코드의 라이선스 고지를 포함하세요. 게시하기 전에 라이브러리를 사용하는 프로젝트의 빌드에서 [라이선스를 확인하세요](/reference/cli/licenses/).',
    'Rust crates': 'Rust 크레이트',
    "A package that ships a Rust crate lists `rust({ crate: '.' })` in the descriptor. Include its sources and Cargo.toml so consumers can generate bindings.":
        "Rust 크레이트를 배포하는 패키지는 설명자에 `rust({ crate: '.' })`를 나열합니다. 라이브러리를 사용하는 프로젝트가 바인딩을 생성할 수 있도록 그 소스와 Cargo.toml을 포함하세요.",
};
