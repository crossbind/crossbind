// The reference's "The api and doctor" page (src/reference/pages/extension-api/api.js) in Korean, keyed by its English.
export default {
    'Outputs and build services': '출력과 빌드 서비스',
    'An output declares how to make its files and what kind of file each one is.': '출력은 파일을 만드는 방법과 각 파일의 종류를 선언합니다.',
    'An output declares how to make its files and what kind of file each one is. An extension uses the services passed into its callbacks.':
        '출력은 파일을 만드는 방법과 각 파일의 종류를 선언합니다. 확장은 콜백에 전달된 서비스를 씁니다.',
    'Output callbacks': '출력 콜백',
    'The `outputs` map keys are the names selected by `-o`. An output that needs a web page sets `page: true`. The core asks the selected tool for the page before calling `assemble`. A development session serves the page separately.':
        '`outputs` 맵의 키는 `-o`가 선택하는 이름입니다. 웹 페이지가 필요한 출력은 `page: true`를 설정합니다. 코어는 `assemble`을 호출하기 전에 선택된 도구에 페이지를 요청합니다. 개발 세션은 페이지를 따로 제공합니다.',
    'Return `true` from `optIn(target)` to require an explicit `arch` selection. Set `optIn: false` to also build by default the machines that their platform leaves to an explicit selection, as Android’s 32-bit `arm`. Set `native: false` on an output that handles its own native inputs. This requires `product` and excludes `binding` and `compiles`.':
        '`optIn(target)`에서 `true`를 반환하면 `arch`를 명시적으로 선택해야 합니다. Android의 32비트 `arm`처럼 플랫폼이 명시적 선택에 맡긴 머신도 기본으로 빌드하려면 `optIn: false`를 설정하세요. 네이티브 입력을 직접 처리하는 출력에 `native: false`를 설정하세요. 이 설정에는 `product`가 필요하며 `binding` 또는 `compiles`와 함께 사용할 수 없습니다.',
    '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.':
        '`build`와 `assemble`은 만든 파일에서 그 게시 이름으로의 맵을 반환합니다. 일반 이름은 파일을 하나씩 출력 디렉터리로 복사합니다. Xcode나 Gradle이 파일을 추가하는 편집 가능한 프로젝트에 쓰세요. 이 모드는 심벌릭 링크를 게시할 수 없습니다.',
    'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.':
        '`{ name, form, arch }` 같은 객체는 항목을 한 덩어리로 게시합니다. 심벌릭 링크를 유지합니다. 기존 디렉터리에 관련 없는 파일이 있으면 교체할 수 없습니다. macOS 앱 같은 자체 완결형 번들에는 이 방식을 고르세요.',
    'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.':
        '출력의 `product`는 앱 ID 같은 속성을 기술합니다. [게시자](/reference/extension-api/publishers/)는 공유 속성을 한 번, 플랫폼별 값을 각 파일에서 받습니다.',
    'An output with a `product` or a `page` can write a folder of the project, such as a game engine’s plugin folder. `into.folder` names it relative to the project. It lies outside `node_modules`, `.git`, `.crossbind` and the output directory, and no symbolic link leads to it.':
        '`product`나 `page`가 있는 출력은 프로젝트의 폴더, 예를 들어 게임 엔진의 플러그인 폴더를 쓸 수 있습니다. `into.folder`는 그 폴더를 프로젝트 기준 상대 경로로 지정합니다. 폴더는 `node_modules`, `.git`, `.crossbind`, 출력 디렉터리 밖에 있어야 하며, 그곳으로 이어지는 심벌릭 링크가 없어야 합니다.',
    'The core calls `into.files` once, after all of a run’s builds and before `assemble`. The call receives every target of the config as `targets`, each with the files of its latest build: from this run, from an earlier one, or none. `into.files` returns a map from files to their paths in the folder. The core writes them in that order and skips those already in place. It removes a file it wrote earlier, unchanged since, that the map no longer names.':
        '코어는 한 번의 실행에서 모든 빌드가 끝난 뒤, `assemble` 전에 `into.files`를 한 번 호출합니다. 이 호출은 설정의 모든 타깃을 `targets`로 받으며, 각 타깃에는 최신 빌드의 파일이 들어 있습니다. 파일은 이번 실행이나 이전 실행에서 온 것이고, 한 번도 빌드하지 않은 타깃에는 없습니다. `into.files`는 파일에서 폴더 안 경로로의 맵을 반환합니다. 코어는 그 순서대로 파일을 쓰고, 이미 제자리에 있는 파일은 건너뜁니다. 예전에 썼고 그 뒤로 바뀌지 않은 파일은, 맵이 더 이상 가리키지 않으면 삭제합니다.',
    Diagnostics: '진단',
    'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).':
        '프로젝트를 확인하려면 `crossbind doctor`를 쓰세요. 직접 만든 명령은 선언한 인수와 옵션을 받습니다. 프로그램에는 제공되는 `run` 서비스를, 컴퓨터 설정에는 `settings`를 쓰세요. 공유 빌드 유틸리티는 [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies)에서 쓸 수 있습니다.',
};
