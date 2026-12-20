// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Korean, keyed by its English.
export default {
    'Save a release in a new directory without uploading. Set `CROSSBIND_BUILD_NUMBER` and choose `-p android` or `-p ios`.':
        '업로드하지 않고 새 디렉터리에 릴리스를 저장합니다. `CROSSBIND_BUILD_NUMBER`를 설정하고 `-p android` 또는 `-p ios`를 선택하세요.',
    'crossbind build': 'crossbind build',
    build: 'build',
    'Build the outputs and platforms selected by the command or the project.': '명령이나 프로젝트가 선택한 출력과 플랫폼을 빌드합니다.',
    'Build the outputs and platforms selected by the command or the project. The [configuration](/reference/config/crossbind-config/) sets the output folder and the project defaults.':
        '명령이나 프로젝트가 선택한 출력과 플랫폼을 빌드합니다. 출력 폴더와 프로젝트 기본값은 [설정](/reference/config/crossbind-config/)이 정합니다.',
    'Choose platforms, separated by commas. `host` selects this machine.': '플랫폼을 쉼표로 구분해 선택합니다. `host`는 이 컴퓨터를 선택합니다.',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        '출력을 하나 이상 선택합니다. 다른 출력이 같은 형식을 만들면 `-o app`으로 앱을 선택합니다.',
    'Choose architectures, such as `arm64` or `x64`.': '`arm64`나 `x64` 같은 아키텍처를 선택합니다.',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        '출력이 둘 다 지원하면 싱글 스레드 코드에는 `st`를, 멀티스레드 코드에는 `mt`를 선택합니다.',
    'Select `debug` or `release`.': '`debug`나 `release`를 선택합니다.',
    'Build dependencies from source. [Clear these builds](/reference/cli/clean-deps/) to use prebuilt archives again.':
        '의존성을 소스에서 빌드합니다. 미리 빌드된 아카이브를 다시 쓰려면 [이 빌드를 삭제하세요](/reference/cli/clean-deps/).',
    'Include JavaScript imports in a browser build when the page resolves them itself. Node always includes imports.':
        '페이지가 가져오기를 직접 해석할 때 브라우저 빌드에 JavaScript 가져오기를 포함합니다. Node는 항상 가져오기를 포함합니다.',
    'For an output with a page, put the bundler’s arguments after `--`. The bundler builds the page first. The output then assembles the application.':
        '페이지가 있는 출력에서는 번들러 인수를 `--` 뒤에 두세요. 번들러가 먼저 페이지를 빌드하고, 그다음 출력이 애플리케이션을 조립합니다.',
};
