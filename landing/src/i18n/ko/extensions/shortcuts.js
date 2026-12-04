// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Korean, keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": '휴대폰 앱 아이콘의 빠른 동작.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    Options: '옵션',
    "`app.shortcutItems` lists the quick actions of the app's icon, as `[{ type: 'new-note', title: 'New note' }]`. The app has this extension only where one is listed.":
        "`app.shortcutItems`는 `[{ type: 'new-note', title: 'New note' }]`처럼 앱 아이콘의 빠른 동작을 나열합니다. 하나라도 나열된 경우에만 앱이 이 확장을 가집니다.",
    Platforms: '플랫폼',
    'iOS and Android.': 'iOS와 Android.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `shortcuts`. An extension with `replaces: 'shortcuts'` takes it; `app: { without: ['shortcuts'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.shortcutItems` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`shortcuts` 역할을 맡습니다. `replaces: 'shortcuts'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `app: { without: ['shortcuts'] }` 설정으로 이 확장을 뺄 수 있습니다. `app.shortcutItems`가 설정된 상태에서 이 확장을 빼면 빌드가 멈춥니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        '항목이 받는 것은 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions)에 있습니다.',
};
