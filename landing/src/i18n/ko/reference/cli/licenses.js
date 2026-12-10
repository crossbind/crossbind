// The reference's "crossbind licenses" page (src/reference/pages/cli/licenses.js) in Korean, keyed by its English.
export default {
    'crossbind licenses': 'crossbind licenses',
    licenses: 'licenses',
    'Lists the licenses of the native dependencies, and writes notices and an SBOM.':
        '네이티브 의존성의 라이선스를 나열하고, 라이선스 고지와 SBOM을 작성합니다.',
    '`crossbind licenses` lists the native code a build bundles, with its license, and writes the notices and SBOM files a release ships.':
        '`crossbind licenses`는 빌드가 번들하는 네이티브 코드를 라이선스와 함께 나열하고, 릴리스에 포함되는 라이선스 고지와 SBOM 파일을 작성합니다.',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        '번들된 각 네이티브 의존성을 SPDX 라이선스, 네이티브 버전, 소스 URL과 함께 출력하고, 카피레프트 라이선스에는 `!`를 표시합니다. 옵션이 요청할 때만 파일을 작성합니다.',
    'Writes a third-party notices file in Markdown.': 'Markdown 형식의 서드 파티 고지 파일을 작성합니다.',
    'Writes a CycloneDX SBOM.': 'CycloneDX SBOM을 작성합니다.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`, 또는 패키지의 `crossbind.provenance.sbom`에 지정된 경로',
    'Writes the list with each license text.': '각 라이선스 텍스트와 함께 목록을 작성합니다.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        '라이선스 필드가 없거나 유효한 SPDX가 아니면 0이 아닌 코드로 종료합니다. `-e`가 있으면, 번들된 런타임의 라이선스가 요구하는 고지가 바이너리에 없을 때도 마찬가지입니다.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        '그 플랫폼의 바이너리가 패키지 그래프 밖에서 정적으로 링크하는 것을 추가합니다. 포함된 사본과 툴체인 런타임입니다.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        '`--platform`용 애드온이 함께 컴파일하는 crossbind 런타임을 추가합니다. `--platform`이 없으면 로더가 번들하는 런타임입니다.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        '`--platform`이 지정하는 앱에 대해, 앱이 패키지 외에 담는 것을 추가합니다. crossbind 런타임, Hermes, JSI의 `jsi.cpp`, webview/webview입니다.',
    "Adds musl's libc, which a static musl executable links.": '정적 musl 실행 파일이 링크하는 musl의 libc를 추가합니다.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        '`-e node`와 함께: Node-API 패키지의 `LICENSE`, `sbom.cdx.json`, `package.json`의 license 필드를 작성합니다.',
};
