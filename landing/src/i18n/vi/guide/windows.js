// The guide's "Windows" page (src/guide/pages/windows.js) in Vietnamese, keyed by its English.
export default {
    'App windows': 'Cửa sổ ứng dụng',
    "Size an app's first window, open more windows of its pages, and draw a window without a frame, from crossbind.config.js and the page.":
        'Đặt kích thước cửa sổ đầu tiên của ứng dụng, mở thêm cửa sổ cho các trang của nó, và vẽ một cửa sổ không có khung, từ crossbind.config.js và trang.',
    "An app opens with one window, which `app({ window })` sizes. A desktop page opens more, each with one of the app's own pages, through `windows` in `@crossbind/extension-app/page`, and a window without a frame draws its own title bar.":
        'Một ứng dụng mở với một cửa sổ, có kích thước do `app({ window })` đặt. Một trang desktop mở thêm cửa sổ, mỗi cửa sổ chứa một trang riêng của ứng dụng, qua `windows` trong `@crossbind/extension-app/page`, và một cửa sổ không có khung tự vẽ thanh tiêu đề của nó.',
    'The first window': 'Cửa sổ đầu tiên',
    "`app({ name })` is the window's title, and `app({ window })` sizes it and colors what shows before the page paints:":
        '`app({ name })` là tiêu đề của cửa sổ, và `app({ window })` đặt kích thước cho nó và tô màu phần hiển thị trước khi trang được vẽ:',
    "Every option is in [The window](/reference/app/window/#the-window): the limits, `titleBar: 'hidden'` for a toolbar of your own under a macOS title bar, and full screen, which a page asks for with `element.requestFullscreen()`, as in a browser.":
        "Mọi tùy chọn có trong [Cửa sổ](/reference/app/window/#the-window): các giới hạn, `titleBar: 'hidden'` cho một thanh công cụ của riêng bạn dưới thanh tiêu đề macOS, và chế độ toàn màn hình, thứ mà trang yêu cầu bằng `element.requestFullscreen()`, như trong trình duyệt.",
    'More windows': 'Thêm cửa sổ',
    "A desktop page opens a window of another of the app's pages with `windows.open`, and hears of it closing as the event `window-closed`:":
        'Một trang desktop mở cửa sổ cho một trang khác của ứng dụng bằng `windows.open`, và nhận biết khi cửa sổ đó đóng qua sự kiện `window-closed`:',
    "Opening a `name` again brings its window to the front. `open()` resolves with the window's `id`, which `windows.set()`, `close()` and `focus()` take to change it, and with `ignored`, the options its platform went without. Each window's page reaches the app's one module; the pages talk to each other as pages of one origin do. Every option and function: [Windows](/reference/app/window/#windows).":
        'Mở lại một `name` sẽ đưa cửa sổ của nó lên trước. `open()` resolve với `id` của cửa sổ, thứ mà `windows.set()`, `close()` và `focus()` nhận để thay đổi nó, và với `ignored`, các tùy chọn mà nền tảng đã bỏ qua. Trang của mỗi cửa sổ truy cập cùng một module duy nhất của ứng dụng; các trang trao đổi với nhau như các trang cùng một origin. Mọi tùy chọn và hàm: [Các cửa sổ](/reference/app/window/#windows).',
    'A window without a frame': 'Cửa sổ không có khung',
    '`frame: false` opens a window without its title bar and buttons. Its page draws its own, and its user drags the window by an element of `data-crossbind-drag`, where a double click maximizes or restores it, as on a title bar:':
        '`frame: false` mở một cửa sổ không có thanh tiêu đề và các nút. Trang của nó tự vẽ chúng, và người dùng kéo cửa sổ bằng một phần tử có `data-crossbind-drag`, nơi nhấp đúp sẽ phóng to hoặc khôi phục cửa sổ, như trên thanh tiêu đề:',
    'A button, a link or a field in the bar takes its own presses, and an element of `data-crossbind-drag="false"` keeps its part from dragging.':
        'Một nút, một liên kết hoặc một ô nhập trong thanh nhận các lần nhấn của riêng nó, và một phần tử có `data-crossbind-drag="false"` giữ cho phần của nó không kéo được cửa sổ.',
    'On iPad, iPhone and Android': 'Trên iPad, iPhone và Android',
    "iOS sizes, places and closes an app's windows itself. An iPad page opens more windows where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)); an iPhone shows one window of an app, and an Android app its activity's one, so `windows.open()` rejects there. What each function does on iOS: [Windows](/reference/app/window/#windows).":
        'iOS tự đặt kích thước, vị trí và đóng các cửa sổ của ứng dụng. Một trang trên iPad mở thêm cửa sổ khi `app({ ios: { multipleWindows } })` cho phép ([iOS](/reference/app/ios-and-android/#ios)); iPhone chỉ hiển thị một cửa sổ của ứng dụng, và ứng dụng Android chỉ hiển thị cửa sổ của activity, nên `windows.open()` bị reject ở đó. Mỗi hàm làm gì trên iOS: [Các cửa sổ](/reference/app/window/#windows).',
    Windows: 'Windows',
};
