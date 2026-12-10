// The page-permissions extension's page, its README (extensions/page-permissions/README.md), in Vietnamese, keyed by its English.
export default {
    'page-permissions': 'page-permissions',
    'What a page may use, such as the camera and the microphone.': 'Những gì một trang được dùng, như camera và micro.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/extension-app`: không cần cài đặt hay khai báo gì.',
    'What it does': 'Chức năng',
    "The page gets the devices `app({ permissions })` lists, such as the camera and the microphone, and the clipboard's text on a user gesture, and nothing else, so the webview never asks the app's user anything itself. The system still asks for each device.":
        'Trang nhận các thiết bị mà `app({ permissions })` liệt kê, như camera và micro, và văn bản trong clipboard khi người dùng thao tác, và không gì khác, nên webview không bao giờ tự hỏi người dùng ứng dụng điều gì. Hệ thống vẫn hỏi cho từng thiết bị.',
    Options: 'Tùy chọn',
    "`app({ permissions })` lists each device with the reason the system shows, as `{ camera: 'To scan barcodes' }`.":
        "`app({ permissions })` liệt kê từng thiết bị kèm lý do mà hệ thống hiển thị, như `{ camera: 'To scan barcodes' }`.",
    Platforms: 'Nền tảng',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows và Android.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `page-permissions`. An extension with `replaces: 'page-permissions'` takes it; `without: ['page-permissions']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions })` is set stops the build. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Extension này giữ vai trò `page-permissions`. Một extension có `replaces: 'page-permissions'` sẽ nhận vai trò đó; `without: ['page-permissions']` trong `crossbind.config.js` bỏ nó đi. Bỏ nó đi trong khi `app({ permissions })` được đặt sẽ làm bản build dừng lại. [Hướng dẫn](/guide/using-extensions/#replace) chỉ cách làm, và [tài liệu tham khảo](/reference/extension-api/host/#the-host-s-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        '[Tài liệu tham khảo](/reference/extension-api/page/#the-page-s-requests) có các hook mà một extension thay thế phải đáp ứng.',
};
