// What the playground service answers with (tooling/cloud-contracts/playground.js) and what its compiler says of a project it
// will not take (tooling/playground/compiler/validate.js), in Vietnamese, keyed by the English they send. A message that names
// a number stays English.
export default {
    'Send JSON.': 'Hãy gửi JSON.',
    'The body is not JSON.': 'Nội dung gửi lên không phải JSON.',
    'The compiler is restarting; try again in a moment.':
        'Trình biên dịch đang khởi động lại; hãy thử lại sau giây lát.',
    'The compiler is busy; try again in a moment.': 'Trình biên dịch đang bận; hãy thử lại sau giây lát.',
    'The compiler failed; try again later.': 'Trình biên dịch gặp lỗi; hãy thử lại sau.',
    'The playground has run out of compiles for today; it opens again tomorrow.':
        'Playground đã hết lượt biên dịch cho hôm nay; ngày mai sẽ mở lại.',
    'The playground is paused; the examples on this page still run.':
        'Playground đang tạm dừng; các ví dụ trên trang này vẫn chạy được.',
    'Compiles are accepted from the playground page only.': 'Chỉ nhận yêu cầu biên dịch từ trang Playground.',
    'This account was deleted; sign in again to make a new one.':
        'Tài khoản này đã bị xóa; hãy đăng nhập lại để tạo tài khoản mới.',
    'This account or network may not compile here.': 'Tài khoản hoặc mạng này không được phép biên dịch ở đây.',
    'This account was signed out everywhere; sign in again.':
        'Tài khoản này đã bị đăng xuất khỏi mọi nơi; hãy đăng nhập lại.',
    'The browser check did not pass; reload the page and try again.':
        'Bước kiểm tra trình duyệt không thành công; hãy tải lại trang và thử lại.',
    'Sign out from the playground page.': 'Hãy đăng xuất từ trang Playground.',
    'crossbind cloud answers over https alone.': 'crossbind cloud chỉ phản hồi qua https.',
    'Too many requests from this network; try again in a minute.':
        'Có quá nhiều yêu cầu từ mạng này; hãy thử lại sau một phút.',
    'Not found.': 'Không tìm thấy.',
    'Send {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.':
        'Hãy gửi {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.',
    'Each file must be text.': 'Mỗi file phải là văn bản.',
    'Send "packages" as a list of package ids.': 'Hãy gửi "packages" dưới dạng danh sách ID của package.',
    'Send {"files": {...}, "packages": [...]} and nothing else.':
        'Chỉ gửi {"files": {...}, "packages": [...]}, không gửi gì khác.',
    'Nothing to bind: add a header or a Rust file under native/, or a package main.js imports.':
        'Không có gì để tạo binding: hãy thêm một file header hoặc file Rust trong native/, hoặc một package mà main.js import.',
};
