// The activities extension's page, its README (extensions/activities/README.md), in Korean, keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        '페이지가 설정하고 이어 가는 사용자 활동을 위한 iOS와 macOS의 Handoff.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    Options: '옵션',
    "`app.activityTypes` lists the types of user activities the app sets and continues, as `['com.example.notes.edit']`. The app has this extension only where a type is listed.":
        "`app.activityTypes`는 앱이 설정하고 이어 가는 사용자 활동의 유형을 `['com.example.notes.edit']`처럼 나열합니다. 유형이 나열된 경우에만 앱이 이 확장을 가집니다.",
    Platforms: '플랫폼',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.': 'iOS와 macOS. 다른 곳에서는 `app.setUserActivity`가 거부됩니다.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `activities`. An extension with `replaces: 'activities'` takes it; `app: { without: ['activities'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.activityTypes` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`activities` 역할을 맡습니다. `replaces: 'activities'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `app: { without: ['activities'] }` 설정으로 이 확장을 뺄 수 있습니다. `app.activityTypes`가 설정된 상태에서 이 확장을 빼면 빌드가 멈춥니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        '유형의 규칙은 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities)에 있습니다.',
};
