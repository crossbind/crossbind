// The instance extension's page, its README (extensions/instance/README.md), in Korean, keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.':
        '데스크톱 앱을 인스턴스 하나로 유지하고, 나중에 실행한 것은 실행 중인 인스턴스에 넘깁니다.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        '나중에 실행하면 실행 중인 앱의 창을 앞으로 가져오고 그 인수를 넘깁니다.',
    Options: '옵션',
    '`app.singleInstance: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `false` turns that off.':
        '`app.singleInstance: true`는 앱을 인스턴스 하나로 유지합니다. Windows와 Linux에서는 링크나 파일이 앱을 다시 시작하므로, URL 스킴이나 파일 유형이 있는 앱은 요청하지 않아도 이 확장을 가지며, `false`로 이를 끌 수 있습니다.',
    Platforms: '플랫폼',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS, Linux, Windows. 휴대폰은 스스로 모든 앱을 인스턴스 하나로 유지합니다.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `app: { without: ['instance'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.singleInstance` is true stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`instance` 역할을 맡습니다. `replaces: 'instance'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `app: { without: ['instance'] }` 설정으로 이 확장을 뺄 수 있습니다. `app.singleInstance`가 true인 상태에서 이 확장을 빼면 빌드가 멈춥니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) has how a launch is handed over.':
        '실행이 넘겨지는 방식은 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance)에 있습니다.',
};
