// The links extension's page, its README (extensions/links/README.md), in Korean, keyed by its English.
export default {
    links: 'links',
    'URL schemes and, on a phone, the https links of your sites.': 'URL 스킴, 그리고 휴대폰에서는 내 사이트의 https 링크.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    'Listening first, then asking, misses no link, the one the app was launched with among them.':
        '먼저 수신을 시작한 다음 요청하면, 앱을 실행한 링크를 포함해 어떤 링크도 놓치지 않습니다.',
    Options: '옵션',
    "`app({ urlSchemes })` names the schemes whose links open the app, as `['myapp']`, and on iOS and Android `app({ links })` the https links of your sites, as `['example.com/invite']`. The app has this extension only where one of them is set.":
        "`app({ urlSchemes })`는 `['myapp']`처럼 링크가 앱을 여는 스킴을 지정하고, iOS와 Android에서 `app({ links })`는 `['example.com/invite']`처럼 내 사이트의 https 링크를 지정합니다. 둘 중 하나가 설정된 경우에만 앱이 이 확장을 가집니다.",
    Platforms: '플랫폼',
    'URL schemes on macOS, Linux, Windows, iOS and Android; https links on iOS and Android.':
        'URL 스킴은 macOS, Linux, Windows, iOS, Android에서, https 링크는 iOS와 Android에서 쓸 수 있습니다.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `links`. An extension with `replaces: 'links'` takes it; `without: ['links']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ urlSchemes })` or `app({ links })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`links` 역할을 맡습니다. `replaces: 'links'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `without: ['links']` 설정으로 이 확장을 뺄 수 있습니다. `app({ urlSchemes })`나 `app({ links })`가 설정된 상태에서 이 확장을 빼면 빌드가 멈춥니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) has the rules of each.':
        '각각의 규칙은 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links)에 있습니다.',
};
