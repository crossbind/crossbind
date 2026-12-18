// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Korean, keyed by its English.
export default {
    'Changing a build': '빌드 바꾸기',
    'Use a command option for a single build, a project setting for a repeatable choice and a library override for a dependency.':
        '한 번의 빌드에는 명령 옵션을, 반복되는 선택에는 프로젝트 설정을, 의존성에는 라이브러리 재정의를 쓰세요.',
    'Select targets': '타깃 선택하기',
    'Measure performance with `-b release`. Debug builds use `-O0` and skip optimization. Explicit selections must have a job to run. A default list can cover several platforms and outputs. See [configuration](/reference/config/crossbind-config/#target).':
        '성능은 `-b release`로 측정하세요. 디버그 빌드는 `-O0` 옵션을 쓰고 최적화를 건너뜁니다. 명시적인 선택에는 실행할 작업이 있어야 합니다. 기본 목록은 여러 플랫폼과 출력에 걸칠 수 있습니다. [설정](/reference/config/crossbind-config/#target)을 참고하세요.',
    'Choose flags per target': '타깃별로 플래그 고르기',
    'Change a dependency': '의존성 바꾸기',
    'Each key of `overrides` names an extension. Write the field directly under that key, even for a [recipe](/reference/config/crossbind-build/) field. A function receives the original value in `own` together with the recipe context.':
        '`overrides`의 각 키는 확장을 가리킵니다. [레시피](/reference/config/crossbind-build/) 필드라도 필드는 그 키 바로 아래에 쓰세요. 함수는 원래 값을 `own`으로, 레시피 컨텍스트와 함께 받습니다.',
    'Changing a recipe, version, native folder, archive type or dependencies requests a source build. Relative override paths start in the project. Relative paths from the original recipe stay relative to its package.':
        '레시피, 버전, 네이티브 폴더, 아카이브 유형, 의존성을 바꾸면 소스 빌드가 필요해집니다. 재정의의 상대 경로는 프로젝트에서 시작합니다. 원래 레시피의 상대 경로는 그 패키지 기준으로 유지됩니다.',
    Defaults: '기본값',
    'Omit a setting to keep the extension’s default. In a function setting, return `null` to leave the target unchanged. Use [crossbind config](/reference/cli/config/) to set the runner for this machine.':
        '확장의 기본값을 유지하려면 설정을 생략하세요. 함수 설정에서 타깃을 바꾸지 않으려면 `null`을 반환하세요. 이 컴퓨터의 러너는 [crossbind config](/reference/cli/config/)로 설정하세요.',
    Source: '소스',
};
