// The back extension's page, its README (extensions/back/README.md), in Vietnamese, keyed by its English.
export default {
    back: 'back',
    "Android's Back, which a page takes while it shows what Back closes.":
        'Nút Quay lại của Android, mà trang nhận lấy khi đang hiển thị thứ mà Quay lại sẽ đóng.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    "`back.take(listener)` resolves once the app holds Back for the page, with the function that lets go of it. While it is taken, each Back calls `listener` and does nothing else: the page's history stays where it is, and the app stays in front. Of several takers the newest alone hears a Back, and once it lets go, the one before it hears the next. While the keyboard shows, Back is the keyboard's, as it is with none taken: it takes the keyboard down, and no listener hears it; the next Back is the newest taker's. With none, Back is the app's own: back in the page's history first, and out of the app with none, by the system's own back, whose animation of leaving shows.":
        '`back.take(listener)` resolve khi ứng dụng giữ nút Quay lại cho trang, với một hàm để nhả nó ra. Trong khi nút được giữ, mỗi lần nhấn Quay lại sẽ gọi `listener` và không làm gì khác: lịch sử của trang vẫn ở nguyên chỗ, và ứng dụng vẫn ở phía trước. Trong số nhiều bên giữ, chỉ bên mới nhất nghe thấy Quay lại, và khi nó nhả ra, bên trước đó nghe thấy lần nhấn tiếp theo. Khi bàn phím đang hiện, Quay lại thuộc về bàn phím, giống như khi không có bên nào giữ: nó ẩn bàn phím, và không listener nào nghe thấy; lần nhấn Quay lại tiếp theo thuộc về bên giữ mới nhất. Khi không có bên nào giữ, Quay lại thuộc về chính ứng dụng: trước tiên lùi lại trong lịch sử của trang, và khi hết lịch sử thì thoát ứng dụng, bằng thao tác quay lại của chính hệ thống, có hiện hiệu ứng rời đi.',
    "The function that lets go returns nothing and may be called again. A page that goes, by a reload or another page, lets go of all it took. A `listener` that throws leaves Back taken, and its error is the page's, as any uncaught one.":
        'Hàm nhả ra không trả về gì và có thể được gọi lại. Một trang rời đi, do tải lại hoặc chuyển sang trang khác, sẽ nhả mọi thứ nó đã giữ. Một `listener` throw lỗi vẫn để nút Quay lại bị giữ, và lỗi của nó thuộc về trang, như mọi lỗi không được bắt.',
    Platforms: 'Nền tảng',
    "Android, for pages of the role `app`: a page of another role, as a project's in the crossbind app, is refused in the host's words for a role. macOS, iOS, Linux and Windows have no Back: there `back.take` resolves with a function that does nothing, asks the app for nothing, and never calls `listener`.":
        'Android, cho các trang có vai trò `app`: một trang có vai trò khác, như trang của một dự án trong ứng dụng crossbind, bị từ chối bằng thông báo của host về vai trò. macOS, iOS, Linux và Windows không có nút Quay lại: ở đó `back.take` resolve với một hàm không làm gì, không yêu cầu gì từ ứng dụng, và không bao giờ gọi `listener`.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `back`. An extension with `replaces: 'back'` takes it; `app: { without: ['back'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Extension này giữ vai trò `back`. Một extension có `replaces: 'back'` sẽ nhận vai trò đó; `app: { without: ['back'] }` trong `crossbind.config.js` bỏ nó đi. [Hướng dẫn](/guide/extensions/#replace) chỉ cách làm, và [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has the app's other functions.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) có các hàm khác của ứng dụng.',
};
