// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Korean, keyed by its English.
export default {
    'Targets and build state': '타깃과 빌드 상태',
    'A platform defines the machines available to a build.': '플랫폼은 빌드에 쓸 수 있는 머신을 정의합니다.',
    'A platform defines the machines available to a build. An output specifies which of those machines it can use. Crossbind selects their compatible combinations before invoking a tool.':
        '플랫폼은 빌드에 쓸 수 있는 머신을 정의합니다. 출력은 그중 어떤 머신을 쓸 수 있는지 지정합니다. crossbind는 도구를 호출하기 전에 둘의 호환되는 조합을 고릅니다.',
    'One target': '타깃 하나',
    'The public platform name, such as `macos`.': '`macos` 같은 공개 플랫폼 이름.',
    'The architecture or device choice for the platform.': '플랫폼에 대해 고른 아키텍처나 기기.',
    '`st` or `mt`.': '`st` 또는 `mt`.',
    '`release` by default, or `debug`.': '`release`(기본값) 또는 `debug`.',
    'The selected output. A compiler can share an archive across outputs, so `compileFlags` is evaluated without an output.':
        '선택한 출력. 컴파일러는 아카이브를 여러 출력에서 공유할 수 있으므로, `compileFlags`는 출력 없이 평가됩니다.',
    'Machine information provided by the platform.': '플랫폼이 제공하는 머신 정보.',
    'Choosing targets': '타깃 선택',
    'A project can choose several outputs and platforms. Use `crossbind build -p host` to select the current machine’s platform. Request a single architecture with `-a`.':
        '프로젝트는 여러 출력과 플랫폼을 고를 수 있습니다. 현재 컴퓨터의 플랫폼을 선택하려면 `crossbind build -p host`를 쓰세요. `-a`로 아키텍처 하나만 요청하세요.',
    'Browser, edge and Node outputs use `wasm`. The default is wasm32 and single-threaded. A multithreaded browser build needs cross-origin isolation.':
        '브라우저, edge, Node 출력은 `wasm`을 씁니다. 기본값은 싱글 스레드 wasm32입니다. 멀티스레드 브라우저 빌드에는 교차 출처 격리가 필요합니다.',
    Memory64: 'Memory64',
    'Choose `-a wasm64` explicitly when supported by the output and runtime.':
        '출력과 런타임이 지원하면 `-a wasm64`를 명시적으로 선택하세요.',
    WASI: 'WASI',
    'Choose `wasi-cli` for a command or `wasi-http` for an HTTP component on `wasi`.':
        '`wasi`에서는 명령에 `wasi-cli`를, HTTP 컴포넌트에 `wasi-http`를 선택하세요.',
    Android: 'Android',
    'The machines are `arm64`, `x64` and the 32-bit `arm`, which a TV may run alone. A library’s own package builds all three. An app builds `arm` in its package for TVs, and no other output does unless you name it. React Native requests its native module from Gradle.':
        '머신은 `arm64`, `x64`, 32비트 `arm`이며, TV에 따라 마지막 것만 실행할 수도 있습니다. 라이브러리 자체 패키지는 셋을 모두 빌드합니다. 앱은 TV용 패키지에서 `arm`을 빌드하고, 다른 출력은 직접 지정하지 않는 한 빌드하지 않습니다. React Native는 Gradle에서 네이티브 모듈을 요청합니다.',
    'Extension context': '확장 컨텍스트',
    'Read the arguments of your extension callback. The [descriptor](/reference/extension-api/descriptor/) determines which callbacks crossbind calls.':
        '확장 콜백의 인수를 읽으세요. crossbind가 어떤 콜백을 호출할지는 [설명자](/reference/extension-api/descriptor/)가 정합니다.',
    '[Project settings](/reference/config/crossbind-config/) apply to the selected target. Extensions receive their own options.':
        '[프로젝트 설정](/reference/config/crossbind-config/)은 선택한 타깃에 적용됩니다. 확장은 자체 옵션을 받습니다.',
    Reuse: '재사용',
    'The project’s `.crossbind` folder holds intermediate files. New lists of bound headers can create separate bridge directories. An unchanged header list reuses the same directory.':
        '프로젝트의 `.crossbind` 폴더에는 중간 파일이 들어 있습니다. 바인딩하는 헤더 파일 목록이 새로 바뀌면 별도의 브리지 디렉터리가 생길 수 있습니다. 헤더 파일 목록이 바뀌지 않으면 같은 디렉터리를 재사용합니다.',
    'Machine settings': '컴퓨터 설정',
    '[Machine settings](/reference/cli/config/) belong to the extensions that declare them.':
        '[컴퓨터 설정](/reference/cli/config/)은 그 설정을 선언한 확장에 속합니다.',
    'Target-specific settings': '타깃별 설정',
    'Use [functions of the target](/reference/config/crossbind-config/#target-specs) for flags, environment and data.':
        '플래그, 환경 변수, 데이터에는 [타깃의 함수](/reference/config/crossbind-config/#target-specs)를 쓰세요.',
    'Build tools': '빌드 도구',
    'Use [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) for recipe helpers.':
        '레시피 도우미에는 [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies)을 쓰세요.',
    iOS: 'iOS',
    'Use `device` or `simulator` to distinguish the SDKs.': 'SDK를 구분하려면 `device`나 `simulator`를 쓰세요.',
};
