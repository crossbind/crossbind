// The page-location extension's page, its README (extensions/page-location/README.md), in Vietnamese, keyed by its English.
export default {
    'page-location': 'page-location',
    'navigator.geolocation on macOS, which WKWebView leaves out.':
        'Navigator.geolocation trên macOS, thứ mà WKWebView bỏ qua.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/extension-app`: không cần cài đặt hay khai báo gì.',
    'What it does': 'Chức năng',
    'A macOS page gets `navigator.geolocation`, which WKWebView does not give it, when `app({ permissions })` lists the location. The system asks its user first.':
        'Một trang macOS nhận `navigator.geolocation`, thứ mà WKWebView không cung cấp, khi `app({ permissions })` liệt kê vị trí. Hệ thống hỏi người dùng trước.',
    Options: 'Tùy chọn',
    "`app({ permissions: { location } })` turns it on, with the reason the system shows, as `{ location: 'To show where you are' }`.":
        "`app({ permissions: { location } })` bật nó lên, kèm lý do mà hệ thống hiển thị, như `{ location: 'To show where you are' }`.",
    Platforms: 'Nền tảng',
    'macOS alone.': 'Chỉ macOS.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `page-location`. An extension with `replaces: 'page-location'` takes it; `without: ['page-location']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions: { location } })` is set stops the build. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Extension này giữ vai trò `page-location`. Một extension có `replaces: 'page-location'` sẽ nhận vai trò đó; `without: ['page-location']` trong `crossbind.config.js` bỏ nó đi. Bỏ nó đi trong khi `app({ permissions: { location } })` được đặt sẽ làm bản build dừng lại. [Hướng dẫn](/guide/using-extensions/#replace) chỉ cách làm, và [tài liệu tham khảo](/reference/extension-api/host/#the-host-s-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        '[Tài liệu tham khảo](/reference/extension-api/page/#the-page-s-requests) có các hook mà một extension thay thế phải đáp ứng.',
};
