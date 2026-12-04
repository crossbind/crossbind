// The clipboard extension's page, its README (extensions/clipboard/README.md), in Korean, keyed by its English.
export default {
    clipboard: 'clipboard',
    "The system clipboard's text, read and written from an app's page on macOS, iOS, Android, Windows and Linux. The page has the web's `navigator.clipboard` as well, which reads on its user's gesture alone; this reads and writes at any time the system lets an app.":
        'macOS, iOS, Android, Windows, Linux에서 앱의 페이지가 읽고 쓰는 시스템 클립보드의 텍스트. 페이지에는 웹의 `navigator.clipboard`도 있지만, 이는 사용자의 동작이 있을 때만 읽습니다. 이 확장은 시스템이 앱에 허락하는 언제든 읽고 씁니다.',
    npm: 'npm',
    Source: '소스',
    Install: '설치',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, whose host builds its native code in:":
        '이 명령은 앱의 패키지 관리자로 확장을 설치하고 앱의 `crossbind.config.js`에 나열하며, 앱의 호스트가 확장의 네이티브 코드를 함께 빌드합니다.',
    Use: '사용',
    "A page of the role `project`, of an origin an extension serves, writes the clipboard on every platform, and reads it on iOS and Android alone, which tell their user of each read: elsewhere the host refuses it the read, as it refuses a page every function that does not name the page's role (see [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).":
        '확장이 제공하는 출처의 `project` 역할 페이지는 모든 플랫폼에서 클립보드에 쓰고, 읽을 때마다 사용자에게 알리는 iOS와 Android에서만 읽습니다. 다른 곳에서는 페이지의 역할을 지정하지 않은 모든 함수를 페이지에 거부하듯, 호스트가 읽기를 거부합니다([extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins) 참고).',
    Platforms: '플랫폼',
    'iOS asks its user before an app reads what another app copied.': 'iOS는 앱이 다른 앱에서 복사한 것을 읽기 전에 사용자에게 묻습니다.',
    'Android lets the app in front alone read the clipboard, and from Android 13 tells its user when one does.':
        'Android는 앞에 있는 앱만 클립보드를 읽게 하며, Android 13부터는 앱이 읽을 때 사용자에게 알립니다.',
    'Windows waits a moment for another app that holds the clipboard, then rejects.':
        'Windows는 클립보드를 잡고 있는 다른 앱을 잠시 기다린 다음 거부합니다.',
};
