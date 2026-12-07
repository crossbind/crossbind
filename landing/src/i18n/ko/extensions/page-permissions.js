// The page-permissions extension's page, its README (extensions/page-permissions/README.md), in Korean, keyed by its English.
export default {
    'page-permissions': 'page-permissions',
    'What a page may use, such as the camera and the microphone.': '카메라와 마이크처럼 페이지가 사용할 수 있는 것.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    'What it does': '하는 일',
    "The page gets the devices `app({ permissions })` lists, such as the camera and the microphone, and the clipboard's text on a user gesture, and nothing else, so the webview never asks the app's user anything itself. The system still asks for each device.":
        '페이지는 카메라와 마이크처럼 `app({ permissions })`가 나열한 장치, 그리고 사용자 동작이 있을 때 클립보드의 텍스트를 받으며 그 밖에는 아무것도 받지 않으므로, 웹뷰가 앱 사용자에게 직접 묻는 일은 없습니다. 시스템은 여전히 장치마다 묻습니다.',
    Options: '옵션',
    "`app({ permissions })` lists each device with the reason the system shows, as `{ camera: 'To scan barcodes' }`.":
        "`app({ permissions })`는 `{ camera: 'To scan barcodes' }`처럼 각 장치를 시스템이 표시하는 이유와 함께 나열합니다.",
    Platforms: '플랫폼',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows, Android.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `page-permissions`. An extension with `replaces: 'page-permissions'` takes it; `without: ['page-permissions']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`page-permissions` 역할을 맡습니다. `replaces: 'page-permissions'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `without: ['page-permissions']` 설정으로 이 확장을 뺄 수 있습니다. `app({ permissions })`가 설정된 상태에서 이 확장을 빼면 빌드가 멈춥니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '대체 확장이 응답해야 하는 훅은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests)에 있습니다.',
};
