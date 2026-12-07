// The files extension's page, its README (extensions/files/README.md), in Korean, keyed by its English.
export default {
    files: 'files',
    'The files the system opens the app with.': '시스템이 앱을 열 때 넘기는 파일.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    Options: '옵션',
    "`app({ fileTypes })` lists the types of files the app opens, as `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. The page gets those no extension's type takes. The app has this extension only where a type is listed.":
        "`app({ fileTypes })`는 앱이 여는 파일의 유형을 `[{ name: 'GeoJSON', extensions: ['geojson'] }]`처럼 나열합니다. 페이지는 어떤 확장의 유형도 가져가지 않는 파일을 받습니다. 유형이 나열된 경우에만 앱이 이 확장을 가집니다.",
    Platforms: '플랫폼',
    'macOS, Linux, Windows, iOS and Android.': 'macOS, Linux, Windows, iOS, Android.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `files`. An extension with `replaces: 'files'` takes it; `without: ['files']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ fileTypes })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`files` 역할을 맡습니다. `replaces: 'files'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `without: ['files']` 설정으로 이 확장을 뺄 수 있습니다. `app({ fileTypes })`가 설정된 상태에서 이 확장을 빼면 빌드가 멈춥니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) has each platform's rules.":
        '플랫폼별 규칙은 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files)에 있습니다.',
};
