// The reference's "Environment variables" page (src/reference/pages/config/environment.js) in Russian, keyed by its English.
export default {
    'Environment variables': 'Переменные окружения',
    'The environment variables crossbind reads, at build time and in the app.':
        'Переменные окружения, которые crossbind читает во время сборки и в приложении.',
    'The environment variables crossbind and the apps it builds read.':
        'Переменные окружения, которые читают crossbind и собираемые им приложения.',
    'Opens this page instead of `crossbind://app/`, in a debug build only; the Vite plugin sets it to the dev server.':
        'Открывает эту страницу вместо `crossbind://app/`, только в отладочной сборке; плагин Vite задаёт в ней адрес dev-сервера.',
    "In a debug build on an iPhone or iPad, the dev server's address and port, as `192.168.1.6:5173` or `[2001:db8::5]:5173`: the app listens on the device's `localhost` at the port of `CROSSBIND_APP_URL` and carries every connection there to it. `crossbind app dev -p ios -a device` sets it, and `CROSSBIND_APP_URL` to `http://localhost:<port>/`.":
        'В отладочной сборке на iPhone или iPad\u00a0— адрес и порт dev-сервера, например `192.168.1.6:5173` или `[2001:db8::5]:5173`: приложение слушает `localhost` устройства на порту из `CROSSBIND_APP_URL` и перенаправляет на него каждое соединение с этим портом. Её задаёт `crossbind app dev -p ios -a device`, а `CROSSBIND_APP_URL` он задаёт равной `http://localhost:<port>/`.',
    "Writes the page's console and uncaught errors to the app's output; on during development. A Windows app has no console of its own, so it writes only to an output that is redirected, as a development session's is. With it, an app that cannot start says why in its output alone, without a message box.":
        'Пишет консоль страницы и необработанные ошибки в вывод приложения; включена во время разработки. У приложения для Windows нет собственной консоли, поэтому оно пишет только в перенаправленный вывод, как в сеансе разработки. С этой переменной приложение, которое не может запуститься, сообщает причину только в своём выводе, без окна сообщения.',
    "An Android app takes them as its activity's string extras (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) and writes to logcat, under the tag `Crossbind`: the URL only on `localhost`, and the console only in a debuggable app.":
        'Приложение для Android получает их как строковые extras своей activity (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) и пишет в logcat с тегом `Crossbind`: URL\u00a0— только на `localhost`, а консоль\u00a0— только в отлаживаемом приложении.',
};
