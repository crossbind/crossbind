// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Korean, keyed by its English.
export default {
    'Library recipes': '라이브러리 레시피',
    'Describe how to build a library under library.recipe in the extension descriptor.':
        '확장 설명자의 library.recipe에 라이브러리를 빌드하는 방법을 기술하세요.',
    'Describe how to build a library under `library.recipe` in the extension descriptor. Its paths start at the package root.':
        '확장 설명자의 `library.recipe`에 라이브러리를 빌드하는 방법을 기술하세요. 그 경로는 패키지 루트에서 시작합니다.',
    'A local CMake library': '로컬 CMake 라이브러리',
    'Source trees': '소스 트리',
    'A local directory or a download URL. A function can choose a source for a version or platform.':
        '로컬 디렉터리 또는 다운로드 URL. 함수로 버전이나 플랫폼별 소스를 고를 수 있습니다.',
    'Required for a download. Pin the source version and verify the digest when updating it.':
        '다운로드에는 필수입니다. 소스 버전을 고정하고, 업데이트할 때 다이제스트를 검증하세요.',
    'A local copy skips `.git`, `node_modules`, `.crossbind`, a `dist` next to a package.json, build, cache and output folders, the library’s own `outDir` and separate projects inside the package. A nested project has its own package.json and crossbind config. This also applies when the package is a subfolder of the source.':
        '로컬 사본은 `.git`, `node_modules`, `.crossbind`, package.json 옆의 `dist`, 빌드, 캐시, 출력 폴더, 라이브러리 자체의 `outDir`, 패키지 안의 별도 프로젝트를 건너뜁니다. 중첩된 프로젝트는 자체 package.json과 crossbind 설정을 가집니다. 패키지가 소스의 하위 폴더일 때도 마찬가지입니다.',
    'Prepare a copy': '사본 준비하기',
    'Patch files applied to the prepared source.': '준비한 소스에 적용하는 패치 파일.',
    'Text changes, each with `files`, `find` and a string `replace`.':
        '텍스트 변경. 각각 `files`, `find`, 문자열 `replace`를 가집니다.',
    'Map files from the package to paths inside the prepared source.': '패키지의 파일을 준비한 소스 안의 경로에 대응시킵니다.',
    'Map files to destinations in the package.': '파일을 패키지 안의 위치에 대응시킵니다.',
    'Build the archive': '아카이브 빌드하기',
    'Arguments for the build system. A function can inspect the platform and the paths in `deps`.':
        '빌드 시스템에 전달할 인수. 함수로 플랫폼과 `deps`의 경로를 살펴볼 수 있습니다.',
    'Environment for the build tools.': '빌드 도구용 환경 변수.',
    'Use `cmake`, `configure` or `make` from `crossbind/kit`, or supply your own build function.':
        '`crossbind/kit`의 `cmake`, `configure`, `make`를 쓰거나, 직접 만든 빌드 함수를 제공하세요.',
    'The kit also provides `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` and `iconPng`.':
        'kit은 `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco`, `iconPng`도 제공합니다.',
    'For page outputs, import `localPage` from `crossbind/kit`. Set `name` and `files`. Supply a `source` directory or let the project build the page. Use `prepare(directory, context)` to edit the staged copy.':
        '페이지를 출력하려면 `crossbind/kit` 모듈에서 `localPage` 함수를 가져오고 `name` 및 `files` 값을 설정하세요. `source` 디렉터리를 지정하거나 프로젝트에서 페이지를 빌드하도록 하세요. 패키징을 위해 준비한 사본은 `prepare(directory, context)` 함수로 수정할 수 있습니다.',
    '`checkProgram(source, { target, machine, loader })` checks an ELF64 executable from a file path or a `Buffer`. Optional settings include `abi`, `libraries` and `allowStatic`.':
        '`checkProgram(source, { target, machine, loader })`는 파일 경로나 `Buffer`를 받아 ELF64 실행 파일을 검사합니다. `abi`, `libraries`, `allowStatic`는 선택 사항입니다.',
    '`checkFiles(page, files)` rejects duplicate paths and symbolic links. `copyPage(page, directory, files)` checks and copies the listed files into a new or empty directory. `await embedWasm(file, bytes)` replaces one `/* crossbind.wasm */` marker with the validated Wasm bytes as a list of decimal numbers.':
        '`checkFiles(page, files)` 함수는 중복 경로와 심볼릭 링크를 거부합니다. `copyPage(page, directory, files)` 함수는 목록에 있는 파일을 확인한 다음 새 디렉터리나 빈 디렉터리에 복사합니다. `await embedWasm(file, bytes)` 코드는 한 곳에만 있는 `/* crossbind.wasm */` 표시를 검증된 Wasm 바이트의 10진수 목록으로 바꿉니다.',
    'Use `args` for project-specific configuration flags. Resolve dependency paths from `deps`, including packages supplied by package sources.':
        '프로젝트별 구성 플래그에는 `args`를 쓰세요. 의존성 경로는 패키지 소스가 제공하는 패키지를 포함해 `deps`에서 해석하세요.',
    Reuse: '재사용',
    'Several targets may share one prepared tree. Changes to source or edits create a new tree. Once no target uses the old tree, the build can discard it.':
        '여러 타깃이 준비된 트리 하나를 공유할 수 있습니다. 소스나 텍스트 변경이 달라지면 새 트리가 만들어집니다. 이전 트리를 쓰는 타깃이 없으면 빌드가 그 트리를 버릴 수 있습니다.',
    'Consumer builds': '라이브러리를 사용하는 프로젝트의 빌드',
    '[Override a recipe](/reference/config/overrides/#dependencies) to try a patch before publishing a new version.':
        '새 버전을 게시하기 전에 패치를 시험하려면 [레시피를 재정의하세요](/reference/config/overrides/#dependencies).',
    Source: '소스',
};
