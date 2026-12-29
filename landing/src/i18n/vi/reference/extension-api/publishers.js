// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in Vietnamese, keyed by its English.
export default {
    'Publishers, packagers and commands': 'Publisher, packager và lệnh',
    'A publisher declares the files it accepts.': 'Một publisher khai báo các file mà nó nhận.',
    'A publisher declares the files it accepts. Crossbind finds the path from each output through any packagers that can make the requested form.':
        'Một publisher khai báo các file mà nó nhận. crossbind tìm đường đi từ mỗi đầu ra qua các packager có thể tạo dạng được yêu cầu.',
    'What a store takes': 'Những gì cửa hàng nhận',
    'Use platform names for one call per platform, `any` for a single call across platforms or `project` to receive the project itself.':
        'Dùng tên nền tảng cho một lần gọi trên mỗi nền tảng, `any` cho một lần gọi duy nhất trên mọi nền tảng hoặc `project` để nhận chính dự án.',
    'Request a form from one output. If two outputs qualify, use `-o` to select one. Omit the form to receive all matching files.':
        'Yêu cầu một dạng từ một đầu ra. Nếu hai đầu ra đều phù hợp, dùng `-o` để chọn một. Bỏ dạng để nhận mọi file phù hợp.',
    'Declare options for the upload command.': 'Khai báo tùy chọn cho lệnh tải lên.',
    'Validate the request before building. A returned session is available to the upload.':
        'Xác thực yêu cầu trước khi build. Phiên được trả về sẽ có sẵn cho việc tải lên.',
    'Send the selected files or the project.': 'Gửi các file đã chọn hoặc dự án.',
    'A project upload': 'Tải lên một dự án',
    'A call groups one version. Crossbind rejects different versions and conflicting filenames before sending files.':
        'Một lần gọi gom một phiên bản. crossbind từ chối các phiên bản khác nhau và tên file xung đột trước khi gửi file.',
    '`files` contains each file’s path, form, architecture and product. `product` at the call level contains the facts shared by the whole group.':
        '`files` chứa đường dẫn, dạng, kiến trúc và sản phẩm của từng file. `product` ở cấp lần gọi chứa các thông tin chung của cả nhóm.',
    'A packager': 'Một packager',
    'Declare `packager.from` as a map of platforms to input forms. `makes` names the resulting form. The `make` callback receives the file, platform, architecture, product and work directory and returns the files it produced. An installer is one use of a packager.':
        'Khai báo `packager.from` là một ánh xạ từ nền tảng sang dạng đầu vào. `makes` nêu dạng kết quả. Callback `make` nhận file, nền tảng, kiến trúc, sản phẩm và thư mục làm việc, rồi trả về các file nó tạo ra. Trình cài đặt là một cách dùng packager.',
    'Extension commands': 'Lệnh của extension',
    'An extension named `notes` exposes that command as `crossbind notes open todo.md --theme dark`. Missing arguments, extra words and unknown options stop the command.':
        'Một extension tên `notes` cung cấp lệnh đó dưới dạng `crossbind notes open todo.md --theme dark`. Thiếu đối số, thừa từ và tùy chọn không xác định sẽ dừng lệnh.',
    "With `platform: true` the command works for one platform, which `-p` names. `run` also gets `output(name)`, a release of one of the project’s outputs: `await output('app')` gives its `product`, the facts a publisher gets, and `page()`, which builds its page and resolves to the folder.":
        "Với `platform: true`, lệnh hoạt động cho một nền tảng, do `-p` chỉ định. `run` còn nhận `output(name)`, bản build phát hành của một trong các đầu ra của dự án: `await output('app')` cho `product` của nó, tức các thông tin mà một publisher nhận được, và `page()`, hàm build trang của nó và trả về thư mục.",
    'Settings and keys': 'Cài đặt và khóa',
    'A setting declares `help` and may supply a default or mark a path or secret. Use `keys` to describe how to create or import a key. The core saves declared settings and puts secrets in the system keychain when available. See [crossbind config](/reference/cli/config/).':
        'Một cài đặt khai báo `help` và có thể cung cấp giá trị mặc định hoặc đánh dấu một đường dẫn hay một bí mật. Dùng `keys` để mô tả cách tạo hoặc import một khóa. Phần lõi lưu các cài đặt đã khai báo và đặt bí mật vào chuỗi khóa của hệ thống khi có. Xem [crossbind config](/reference/cli/config/).',
    Installers: 'Trình cài đặt',
};
