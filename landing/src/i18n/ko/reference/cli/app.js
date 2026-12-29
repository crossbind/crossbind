// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in Korean, keyed by its English.
export default {
    "VR previews in crossbind Lab":
        "crossbind Lab의 VR 미리보기",
    "In hybrid builds, **Open in window** blocks `openxr.*` calls. **Open with VR** allows only the verified project to make those calls while its preview is open. After `session.end()` the project can start another session. After pressing Back in VR, reopen the project from Lab to grant access again.":
        "하이브리드 빌드에서 **창에서 열기** 옵션은 `openxr.*` 호출을 차단합니다. **VR을 켜고 열기** 옵션은 미리보기가 열려 있는 동안 검증된 프로젝트에만 호출을 허용합니다. `session.end()` 이후에는 프로젝트가 새 세션을 시작할 수 있습니다. VR에서 뒤로 가기를 눌렀다면 Lab에서 프로젝트를 다시 열어 접근 권한을 부여하세요.",
    "Override Lab detection with `window`, `vr` or `hybrid`.":
        "`window`, `vr` 또는 `hybrid`로 Lab 자동 감지를 재정의합니다.",
    'Add this option to `app preview --web --snapshot <id>` to print a private browser link. The recipient needs their own project key with `snapshots:read` permission. The browser displays the offline web build in a sandbox. For the local simulator, omit `--link`.':
        '`app preview --web --snapshot <id>` 명령에 이 옵션을 추가하면 비공개 링크가 표시됩니다. 받는 사람은 `snapshots:read` 권한이 있는 본인의 프로젝트 키가 필요합니다. 브라우저는 오프라인 웹 빌드를 격리된 환경에서 표시합니다. 로컬 시뮬레이터를 사용하려면 `--link` 옵션을 생략하세요.',
    'Use `crossbind app preview --web` or `crossbind app dev --web` to simulate native controls in a browser without signing in. It uses the web build on 127.0.0.1 and excludes `--cloud` and `--remove`. Check appearance and system features with `app dev`.':
        '`crossbind app preview --web` 또는 `crossbind app dev --web`으로 로그인 없이 브라우저에서 네이티브 컨트롤을 시뮬레이션하세요. 이 명령은 127.0.0.1에서 웹 빌드를 제공하며 `--cloud` 및 `--remove`와 함께 사용할 수 없습니다. `app dev`로 화면과 시스템 기능을 확인하세요.',
    'With `app preview --web`, open a trusted build from `crossbind cloud previews`. You need `snapshots:read` access. The build must work offline with `index.html` at the root. The CLI serves it from memory on a fresh local port. Omit `--host` and `--port`.':
        '`app preview --web` 명령으로 `crossbind cloud previews` 목록에서 신뢰할 수 있는 빌드를 여세요. `snapshots:read` 권한이 필요합니다. 빌드는 오프라인에서 작동해야 하며 루트에 `index.html` 파일이 있어야 합니다. CLI는 메모리의 빌드를 새 로컬 포트에서 제공합니다. `--host` 및 `--port` 옵션은 생략하세요.',
    'For `--snapshot`, supply both IDs or set `CROSSBIND_WORKSPACE` and `CROSSBIND_PROJECT`.':
        '`--snapshot` 옵션에는 두 ID를 모두 지정하거나 `CROSSBIND_WORKSPACE` 및 `CROSSBIND_PROJECT` 변수를 설정하세요.',
    'Upload the directory saved by `--stage-package` without rebuilding. Specify one store and platform.':
        '`--stage-package`로 저장한 디렉터리를 다시 빌드하지 않고 업로드합니다. 스토어와 플랫폼을 하나씩 지정하세요.',
    'Stop `release` if the latest tested build has a different number. Send Google Play listing changes separately with `store --send`.':
        '마지막으로 테스트한 빌드 번호가 다르면 `release`가 중단됩니다. Google Play 등록정보 변경 사항은 `store --send`로 따로 보내세요.',
    'Use `store` to check this build in Google Play production or App Store review.':
        '`store`로 이 빌드의 Google Play 프로덕션 트랙 상태 또는 App Store 심사 상태를 확인하세요.',
    'crossbind app': 'crossbind app',
    app: 'app',
    'Run an app during development or share a preview.': '개발 중에 앱을 실행하거나 미리 보기를 공유합니다.',
    "Run an app during development or share a preview. Install [the app extension](/guide/apps/) and select `output: 'app'`. Linux, Windows and Android builds use Docker by default. Build a distributable app with [crossbind build](/reference/cli/build/).":
        "개발 중에 앱을 실행하거나 미리 보기를 공유합니다. [앱 확장](/guide/apps/)을 설치하고 `output: 'app'`을 선택하세요. Linux, Windows, Android 빌드는 기본적으로 Docker를 씁니다. 배포용 앱은 [crossbind build](/reference/cli/build/)로 빌드하세요.",
    Commands: '명령',
    'Serve the page, open the app and watch for changes. A failed rebuild keeps the last working version open.':
        '페이지를 제공하고, 앱을 열고, 변경을 감시합니다. 다시 빌드하다 실패해도 마지막으로 동작한 버전을 열어 둡니다.',
    'Build the project that `crossbind build -p ios` or `-p android` wrote and open the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page console appears in the terminal, and the command ends when the app ends.':
        '`crossbind build -p ios` 또는 `-p android`가 작성한 프로젝트를 빌드하고, 개발 서버 없이 앱 자체 페이지로 iOS 시뮬레이터, iPhone이나 iPad(`-a device` 사용) 또는 연결된 Android 기기에서 앱을 엽니다. 페이지의 콘솔은 터미널에 표시되고, 앱이 끝나면 명령도 끝납니다.',
    'Run `crossbind app preview` to open a preview in the crossbind app. Use `--cloud` for a cloud preview.':
        '`crossbind app preview`를 실행하면 crossbind 앱에서 미리 보기가 열립니다. 클라우드 미리 보기에는 `--cloud`를 쓰세요.',
    'List the key types. Use `crossbind key create <name>` to generate a key.':
        '키 유형을 나열합니다. 키를 생성하려면 `crossbind key create <name>`을 쓰세요.',
    'Build, package and send files to the selected stores. List store names separated by commas. A store receives each group of files in one call with a single version.':
        '파일을 빌드하고 패키징해 선택한 스토어로 보냅니다. 스토어 이름은 쉼표로 구분해 나열하세요. 스토어는 파일의 각 그룹을 하나의 버전으로 한 번의 호출에서 받습니다.',
    'Release the pending version in the selected stores. A store must provide a release action. `crossbind release app-store` sends the newest TestFlight build to App Review. `crossbind release microsoft-store` sends the submission to certification.':
        '선택한 스토어에서 대기 중인 버전을 출시합니다. 스토어가 출시 작업을 제공해야 합니다. `crossbind release app-store`는 최신 TestFlight 빌드를 App Review에 보냅니다. `crossbind release microsoft-store`는 대기 중인 제출을 인증에 넘깁니다.',
    "Build and sign an update of the app's page for one platform. Installed apps get it from the `pageUrl` of `updater()`.":
        '한 플랫폼용으로 앱 페이지의 업데이트를 빌드하고 서명합니다. 설치된 앱은 `updater()`의 `pageUrl`에서 업데이트를 받습니다.',
    'Upload the updates that `updater build` made to the bucket that `uploadTo` of `updater()` names.':
        '`updater build`가 만든 업데이트를 `updater()`의 `uploadTo`가 지정한 버킷에 업로드합니다.',
    'Prepare a store page. Use `--send` to submit it.': '스토어 페이지를 준비합니다. 제출하려면 `--send`를 쓰세요.',
    Options: '옵션',
    'Choose platforms, separated by commas. `host` selects this machine.': '플랫폼을 쉼표로 구분해 선택합니다. `host`는 이 컴퓨터를 선택합니다.',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        '출력을 하나 이상 선택합니다. 다른 출력이 같은 형식을 만들면 `-o app`으로 앱을 선택합니다.',
    'Choose architectures, such as `arm64` or `x64`.': '`arm64`나 `x64` 같은 아키텍처를 선택합니다.',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        '출력이 둘 다 지원하면 싱글 스레드 코드에는 `st`를, 멀티스레드 코드에는 `mt`를 선택합니다.',
    'Choose a connected iPhone or iPad by name when several are connected. Use `-a device` for a physical iOS device.':
        '여러 대가 연결되어 있으면 연결된 iPhone이나 iPad를 이름으로 선택합니다. 실제 iOS 기기에는 `-a device`를 씁니다.',
    'Choose the host for the development or preview server.': '개발 서버나 미리 보기 서버의 호스트를 선택합니다.',
    'Choose its port.': '그 포트를 선택합니다.',
    'Remove a preview.': '미리 보기를 삭제합니다.',
    'Use crossbind cloud for a preview.': '미리 보기에 crossbind cloud를 씁니다.',
    'Select the Google Play track on upload, for example `internal`.':
        '업로드할 Google Play 트랙을 선택합니다. 예를 들면 `internal`입니다.',
    'Select the testing channel on upload: `edge`, `beta` or `candidate` in the Snap Store, `alpha`, `beta`, `rc` or one of your own in the Meta Horizon Store.':
        '업로드할 테스트 채널을 선택합니다: Snap Store에서는 `edge`, `beta` 또는 `candidate`, Meta Horizon Store에서는 `alpha`, `beta`, `rc` 또는 직접 만든 채널.',
    'Limit the release where the store supports a staged rollout. For example, `--rollout 10%` requests ten percent.':
        '스토어가 단계적 출시를 지원하면 출시 범위를 제한합니다. 예를 들어 `--rollout 10%`는 10%를 요청합니다.',
    'Send the store page.': '스토어 페이지를 제출합니다.',
    'Open an app that `app open` built earlier instead of building it again.':
        '`app open`이 이전에 빌드한 앱을 다시 빌드하지 않고 엽니다.',
    'Require this app id. If the app has another, nothing is installed or removed.':
        '이 앱 ID를 요구합니다. 앱의 ID가 다르면 아무것도 설치하거나 삭제하지 않습니다.',
    'Remove the app and its data before installing it.':
        '앱을 설치하기 전에 앱과 그 데이터를 삭제합니다.',
    "Write the app's id, the device and the app's path to this file once the app is open.":
        '앱이 열리면 앱의 ID, 기기, 앱의 경로를 이 파일에 씁니다.',
    'Page tool': '페이지 도구',
    "crossbind chooses the page tool from the config files in the project root. If it finds more than one, set `page` to the tool name, for example `page: 'webpack'`. To select Rspack or Rolldown, include its config file.":
        "crossbind는 프로젝트 루트의 설정 파일을 보고 페이지 도구를 고릅니다. 둘 이상을 찾으면 `page`를 도구 이름으로 설정하세요. 예를 들면 `page: 'webpack'`입니다. Rspack이나 Rolldown을 선택하려면 그 설정 파일을 포함하세요.",
    Tool: '도구',
    Rolldown: 'Rolldown',
    "For a custom script, set `page` to the command and its arguments, for example `page: ['node', 'build.mjs']` for esbuild or `page: ['bun', 'build.ts']` for Bun. For scripts, Rollup and Rolldown, crossbind serves the page itself and reruns the command on edits.":
        "직접 만든 스크립트라면 `page`를 명령과 그 인수로 설정하세요. 예를 들어 esbuild에는 `page: ['node', 'build.mjs']`, Bun에는 `page: ['bun', 'build.ts']`를 씁니다. 스크립트, Rollup, Rolldown에서는 crossbind가 직접 페이지를 제공하고, 편집할 때마다 명령을 다시 실행합니다.",
    "Pass page arguments after `--`. If the page and app folders overlap, set `outDir: 'release'` in crossbind.config.js and keep the page in `dist`.":
        "페이지 인수는 `--` 뒤에 전달하세요. 페이지와 앱 폴더가 겹치면 crossbind.config.js에서 `outDir: 'release'`를 설정하고 페이지는 `dist`에 두세요.",
};
