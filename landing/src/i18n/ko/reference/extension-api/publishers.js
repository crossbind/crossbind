// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in Korean, keyed by its English.
export default {
    'Publishers, packagers and commands': '게시자, 패키저, 명령',
    'A publisher declares the files it accepts.': '게시자는 받아들이는 파일을 선언합니다.',
    'A publisher declares the files it accepts. Crossbind finds the path from each output through any packagers that can make the requested form.':
        '게시자는 받아들이는 파일을 선언합니다. crossbind는 각 출력에서 요청된 형식을 만들 수 있는 패키저를 거치는 경로를 찾습니다.',
    'What a store takes': '스토어가 받는 것',
    'Use platform names for one call per platform, `any` for a single call across platforms or `project` to receive the project itself.':
        '플랫폼마다 한 번씩 호출하려면 플랫폼 이름을, 모든 플랫폼에 걸쳐 한 번 호출하려면 `any`를, 프로젝트 자체를 받으려면 `project`를 쓰세요.',
    'Request a form from one output. If two outputs qualify, use `-o` to select one. Omit the form to receive all matching files.':
        '출력 하나에서 형식을 요청하세요. 해당하는 출력이 둘이면 `-o`로 하나를 선택하세요. 일치하는 모든 파일을 받으려면 형식을 생략하세요.',
    'Declare options for the upload command.': '업로드 명령의 옵션을 선언합니다.',
    'Validate the request before building. A returned session is available to the upload.':
        '빌드하기 전에 요청을 검증합니다. 반환된 세션은 업로드에서 쓸 수 있습니다.',
    'Send the selected files or the project.': '선택한 파일이나 프로젝트를 보냅니다.',
    'A project upload': '프로젝트 업로드',
    'A call groups one version. Crossbind rejects different versions and conflicting filenames before sending files.':
        '호출 한 번은 버전 하나를 묶습니다. crossbind는 파일을 보내기 전에 서로 다른 버전과 충돌하는 파일 이름을 거부합니다.',
    '`files` contains each file’s path, form, architecture and product. `product` at the call level contains the facts shared by the whole group.':
        '`files`에는 각 파일의 경로, 형식, 아키텍처, 제품 정보가 들어 있습니다. 호출 수준의 `product`에는 그룹 전체가 공유하는 정보가 들어 있습니다.',
    'A packager': '패키저',
    'Declare `packager.from` as a map of platforms to input forms. `makes` names the resulting form. The `make` callback receives the file, platform, architecture, product and work directory and returns the files it produced. An installer is one use of a packager.':
        '`packager.from`을 플랫폼에서 입력 형식으로의 대응으로 선언하세요. `makes`는 결과 형식을 나타냅니다. `make` 콜백은 파일, 플랫폼, 아키텍처, 제품 정보, 작업 디렉터리를 받아 만든 파일을 반환합니다. 설치 프로그램은 패키저를 쓰는 한 가지 방법입니다.',
    'Extension commands': '확장 명령',
    'An extension named `notes` exposes that command as `crossbind notes open todo.md --theme dark`. Missing arguments, extra words and unknown options stop the command.':
        '`notes`라는 확장은 그 명령을 `crossbind notes open todo.md --theme dark`로 제공합니다. 인수가 빠지거나, 단어가 남거나, 알 수 없는 옵션이 있으면 명령이 멈춥니다.',
    "With `platform: true` the command works for one platform, which `-p` names. `run` also gets `output(name)`, a release of one of the project’s outputs: `await output('app')` gives its `product`, the facts a publisher gets, and `page()`, which builds its page and resolves to the folder.":
        "`platform: true`이면 명령은 `-p`가 지정한 한 플랫폼에 대해 작동합니다. `run`은 프로젝트의 출력 중 하나의 릴리스 빌드인 `output(name)`도 받습니다. `await output('app')`은 게시자가 받는 정보인 `product`와, 페이지를 빌드하고 그 폴더를 반환하는 `page()`를 줍니다.",
    'Settings and keys': '설정과 키',
    'A setting declares `help` and may supply a default or mark a path or secret. Use `keys` to describe how to create or import a key. The core saves declared settings and puts secrets in the system keychain when available. See [crossbind config](/reference/cli/config/).':
        '설정은 `help`를 선언하며, 기본값을 주거나 경로나 시크릿임을 표시할 수 있습니다. 키를 만들거나 가져오는 방법은 `keys`로 기술하세요. 코어는 선언된 설정을 저장하고, 가능하면 시크릿을 시스템 키체인에 둡니다. [crossbind config](/reference/cli/config/)를 참고하세요.',
    Installers: '설치 프로그램',
};
