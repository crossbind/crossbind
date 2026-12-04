// The shell extension's page, its README (extensions/shell/README.md), in Korean, keyed by its English.
export default {
    shell: 'shell',
    'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash.':
        '주소와 파일을 앱 밖에서 열고, 파일 관리자에서 보여 주고, 휴지통으로 옮깁니다.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    Options: '옵션',
    "`app.openPath` lists where `shell.openPath` may open files: `data`, `cache`, `logs` and `picked`. Without it, nowhere, since opening a program runs it. `shell.revealInFolder` and `shell.trash` reach the app's own folders and what a dialog picked during this run. The app's native code, calling these by name with `invoke()`, reaches any path. A page of the role `project`, of an origin an extension serves, reaches `shell.openExternal` alone, for an http, https or mailto address as any page.":
        '`app.openPath`는 `shell.openPath`가 파일을 열 수 있는 곳(`data`, `cache`, `logs`, `picked`)을 나열합니다. 이 설정이 없으면 어디에서도 열 수 없습니다. 프로그램을 열면 그 프로그램이 실행되기 때문입니다. `shell.revealInFolder`와 `shell.trash`는 앱 자체의 폴더와 이번 실행 중에 대화 상자로 고른 것에 닿습니다. `invoke()`로 이 함수들을 이름으로 호출하는 앱의 네이티브 코드는 어떤 경로에든 닿습니다. 확장이 제공하는 출처의 `project` 역할 페이지는 다른 페이지처럼 http, https, mailto 주소에 대해 `shell.openExternal`에만 닿습니다.',
    Platforms: '플랫폼',
    '`shell.openExternal` on macOS, Linux, Windows and iOS; the others on the desktop alone.':
        '`shell.openExternal`은 macOS, Linux, Windows, iOS에서, 나머지는 데스크톱에서만 쓸 수 있습니다.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `shell`. An extension with `replaces: 'shell'` takes it; `app: { without: ['shell'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.openPath` lists a place stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`shell` 역할을 맡습니다. `replaces: 'shell'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `app: { without: ['shell'] }` 설정으로 이 확장을 뺄 수 있습니다. `app.openPath`가 장소를 나열한 상태에서 이 확장을 빼면 빌드가 멈춥니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has each function.':
        '각 함수는 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions)에 있습니다.',
};
