// The reference's "Environment variables" page (src/reference/pages/config/environment.js) in Korean, keyed by its English.
export default {
    'Environment variables': '환경 변수',
    'The environment variables crossbind reads, at build time and in the app.': 'crossbind가 빌드 시점과 앱에서 읽는 환경 변수.',
    'The environment variables crossbind and the apps it builds read.': 'crossbind와 crossbind가 빌드하는 앱이 읽는 환경 변수입니다.',
    'Opens this page instead of `crossbind://app/`, in a debug build only; the Vite plugin sets it to the dev server.':
        '디버그 빌드에서만 `crossbind://app/` 대신 이 페이지를 엽니다. Vite 플러그인이 개발 서버로 설정합니다.',
    "In a debug build on an iPhone or iPad, the dev server's address and port, as `192.168.1.6:5173` or `[2001:db8::5]:5173`: the app listens on the device's `localhost` at the port of `CROSSBIND_APP_URL` and carries every connection there to it. `crossbind app dev -p ios -a device` sets it, and `CROSSBIND_APP_URL` to `http://localhost:<port>/`.":
        'iPhone이나 iPad의 디버그 빌드에서 `192.168.1.6:5173`이나 `[2001:db8::5]:5173` 같은 개발 서버의 주소와 포트. 앱은 기기의 `localhost`에서 `CROSSBIND_APP_URL`의 포트로 수신하고, 그곳으로 오는 모든 연결을 개발 서버로 전달합니다. `crossbind app dev -p ios -a device`가 이 변수를 설정하고, `CROSSBIND_APP_URL`을 `http://localhost:<port>/`로 설정합니다.',
    "Writes the page's console and uncaught errors to the app's output; on during development. A Windows app has no console of its own, so it writes only to an output that is redirected, as a development session's is. With it, an app that cannot start says why in its output alone, without a message box.":
        '페이지의 콘솔과 처리되지 않은 오류를 앱의 출력에 씁니다. 개발 중에는 켜져 있습니다. Windows 앱에는 자체 콘솔이 없으므로, 개발 세션의 출력처럼 리디렉션된 출력에만 씁니다. 이 변수가 있으면 시작할 수 없는 앱은 메시지 상자 없이 출력에만 이유를 씁니다.',
    "An Android app takes them as its activity's string extras (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) and writes to logcat, under the tag `Crossbind`: the URL only on `localhost`, and the console only in a debuggable app.":
        'Android 앱은 이 변수들을 액티비티의 문자열 엑스트라로 받고(`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) `Crossbind` 태그로 logcat에 씁니다. URL은 `localhost`일 때만, 콘솔은 디버그 가능한 앱에서만 적용됩니다.',
};
