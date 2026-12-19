// The reference's "Environment variables" page (src/reference/pages/config/environment.js) in Vietnamese, keyed by its English.
export default {
    'Environment variables': 'Biến môi trường',
    'The environment variables crossbind reads, at build time and in the app.':
        'Các biến môi trường mà crossbind đọc, lúc build và trong ứng dụng.',
    'The environment variables crossbind and the apps it builds read.':
        'Các biến môi trường mà crossbind và các ứng dụng nó build đọc.',
    'Opens this page instead of `crossbind://app/`, in a debug build only; the Vite plugin sets it to the dev server.':
        'Mở trang này thay vì `crossbind://app/`, chỉ trong bản build debug; plugin Vite đặt nó thành dev server.',
    "In a debug build on an iPhone or iPad, the dev server's address and port, as `192.168.1.6:5173` or `[2001:db8::5]:5173`: the app listens on the device's `localhost` at the port of `CROSSBIND_APP_URL` and carries every connection there to it. `crossbind app dev -p ios -a device` sets it, and `CROSSBIND_APP_URL` to `http://localhost:<port>/`.":
        'Trong bản build debug trên iPhone hoặc iPad, địa chỉ và cổng của dev server, như `192.168.1.6:5173` hoặc `[2001:db8::5]:5173`: ứng dụng lắng nghe trên `localhost` của thiết bị tại cổng của `CROSSBIND_APP_URL` và chuyển mọi kết nối ở đó tới địa chỉ này. `crossbind app dev -p ios -a device` đặt nó, và đặt `CROSSBIND_APP_URL` thành `http://localhost:<port>/`.',
    "Writes the page's console and uncaught errors to the app's output; on during development. A Windows app has no console of its own, so it writes only to an output that is redirected, as a development session's is. With it, an app that cannot start says why in its output alone, without a message box.":
        'Ghi console và các lỗi chưa được bắt của trang vào đầu ra của ứng dụng; bật trong lúc phát triển. Một ứng dụng Windows không có console riêng, nên nó chỉ ghi vào đầu ra đã được chuyển hướng, như đầu ra của một phiên phát triển. Khi bật, một ứng dụng không khởi động được chỉ nêu lý do trong đầu ra của nó, không có hộp thông báo.',
    "An Android app takes them as its activity's string extras (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) and writes to logcat, under the tag `Crossbind`: the URL only on `localhost`, and the console only in a debuggable app.":
        'Một ứng dụng Android nhận chúng dưới dạng string extra của activity (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) và ghi vào logcat, dưới tag `Crossbind`: URL chỉ trên `localhost`, và console chỉ trong ứng dụng debuggable.',
};
