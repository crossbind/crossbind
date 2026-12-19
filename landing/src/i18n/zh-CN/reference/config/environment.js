// The reference's "Environment variables" page (src/reference/pages/config/environment.js) in Chinese (China), keyed by its English.
export default {
    'Environment variables': '环境变量',
    'The environment variables crossbind reads, at build time and in the app.': 'crossbind 在构建时和应用中读取的环境变量。',
    'The environment variables crossbind and the apps it builds read.': 'crossbind 及其构建的应用所读取的环境变量。',
    'Opens this page instead of `crossbind://app/`, in a debug build only; the Vite plugin sets it to the dev server.':
        '打开这个页面，而不是 `crossbind://app/`，仅限调试构建；Vite 插件会把它设为开发服务器。',
    "In a debug build on an iPhone or iPad, the dev server's address and port, as `192.168.1.6:5173` or `[2001:db8::5]:5173`: the app listens on the device's `localhost` at the port of `CROSSBIND_APP_URL` and carries every connection there to it. `crossbind app dev -p ios -a device` sets it, and `CROSSBIND_APP_URL` to `http://localhost:<port>/`.":
        '在 iPhone 或 iPad 上的调试构建中，开发服务器的地址和端口，例如 `192.168.1.6:5173` 或 `[2001:db8::5]:5173`：应用在设备的 `localhost` 上监听 `CROSSBIND_APP_URL` 的端口，并把那里的每个连接转发到开发服务器。`crossbind app dev -p ios -a device` 会设置它，并把 `CROSSBIND_APP_URL` 设为 `http://localhost:<port>/`。',
    "Writes the page's console and uncaught errors to the app's output; on during development. A Windows app has no console of its own, so it writes only to an output that is redirected, as a development session's is. With it, an app that cannot start says why in its output alone, without a message box.":
        '把页面的控制台输出和未捕获的错误写到应用的输出中；开发期间默认开启。Windows 应用没有自己的控制台，因此只会写入被重定向的输出，开发会话的输出就是如此。开启它时，无法启动的应用只在输出中说明原因，不会显示消息框。',
    "An Android app takes them as its activity's string extras (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) and writes to logcat, under the tag `Crossbind`: the URL only on `localhost`, and the console only in a debuggable app.":
        'Android 应用以其 activity 的字符串 extras 接收它们（`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`），并以标签 `Crossbind` 写入 logcat：URL 只能是 `localhost` 上的，控制台输出只在可调试的应用中写入。',
};
