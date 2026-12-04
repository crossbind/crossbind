// The page-feel extension's page, its README (extensions/page-feel/README.md), in Vietnamese, keyed by its English.
export default {
    'page-feel': 'page-feel',
    "A page that behaves as an app's own view, not as a web page.":
        'Trang hoạt động như giao diện riêng của ứng dụng, không như một trang web.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    'What it does': 'Chức năng',
    'The page': 'Trang',
    Phones: 'Điện thoại',
    Desktop: 'Desktop',
    'Zoom, by a pinch, a double tap or focusing a small input':
        'Phóng to, bằng thao tác chụm, chạm hai lần hoặc focus vào một ô nhập nhỏ',
    Off: 'Tắt',
    'Off on Windows, where Ctrl and the wheel zoom the page':
        'Tắt trên Windows, nơi Ctrl và con lăn chuột phóng to trang',
    'The window moving past its edges': 'Cửa sổ bị kéo vượt quá các cạnh của nó',
    'Only where the page scrolls': 'Chỉ ở nơi trang cuộn',
    'Selecting text, and the I-beam over it': 'Chọn văn bản, và con trỏ chữ I trên văn bản',
    'Only in what its user edits': 'Chỉ trong nội dung người dùng chỉnh sửa',
    'The menu of a long press or a right click': 'Menu khi nhấn giữ hoặc nhấp chuột phải',
    'Only on what its user edits': 'Chỉ trên nội dung người dùng chỉnh sửa',
    'Dragging an image or a link out': 'Kéo một hình ảnh hoặc một liên kết ra ngoài',
    'The grey flash of a tap': 'Vệt sáng xám khi chạm',
    'A tapped element staying `:hover`': 'Phần tử vừa chạm vẫn giữ trạng thái `:hover`',
    'Its `:hover` styles show as pressed, while the finger is down':
        'Style `:hover` của nó hiện như đang được nhấn, trong khi ngón tay còn đặt trên màn hình',
    "Windows' status bar, autofill, swipe navigation and browser keys":
        'Thanh trạng thái, tự động điền, điều hướng bằng thao tác vuốt và phím trình duyệt của Windows',
    'Off in a build for its users': 'Tắt trong bản build cho người dùng',
    "A build for development keeps the right-click menu, for Inspect Element, and on Windows the browser's keys.":
        'Bản build để phát triển giữ menu chuột phải, cho Inspect Element, và trên Windows giữ các phím trình duyệt.',
    "Every style it adds loses to any rule of the app's, so the app can undo it where it wants:":
        'Mọi style mà extension thêm vào đều thua bất kỳ rule nào của ứng dụng, nên ứng dụng có thể hoàn tác nó ở nơi muốn:',
    'An app that names `maximum-scale` or `user-scalable` in its own viewport keeps its zoom.':
        'Ứng dụng nêu `maximum-scale` hoặc `user-scalable` trong viewport riêng của nó sẽ giữ khả năng phóng to.',
    Platforms: 'Nền tảng',
    'macOS, iOS, Android, Linux and Windows.': 'macOS, iOS, Android, Linux và Windows.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `page-feel`. An extension with `replaces: 'page-feel'` takes it; `app: { without: ['page-feel'] }` in `crossbind.config.js` leaves it out, and the page behaves as in a browser.":
        "Extension này giữ vai trò `page-feel`. Một extension có `replaces: 'page-feel'` sẽ nhận vai trò đó; `app: { without: ['page-feel'] }` trong `crossbind.config.js` bỏ nó đi, và trang hoạt động như trong trình duyệt.",
};
