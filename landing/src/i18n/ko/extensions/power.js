// The power extension's page, its README (extensions/power/README.md), in Korean, keyed by its English.
export default {
    power: 'power',
    'Tells a desktop page when the system sleeps and wakes.': '시스템이 잠자기 상태가 되거나 깨어날 때 데스크톱 페이지에 알립니다.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    Platforms: '플랫폼',
    "macOS, Linux and Windows, from the time the app's first window opens.":
        'macOS, Linux, Windows. 앱의 첫 창이 열린 때부터 동작합니다.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `power`. An extension with `replaces: 'power'` takes it; `app: { without: ['power'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`power` 역할을 맡습니다. `replaces: 'power'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `app: { without: ['power'] }` 설정으로 이 확장을 뺄 수 있습니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) has the app's other events.":
        '앱의 다른 이벤트는 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks)에 있습니다.',
};
