// The reference's "login, logout, usage and account" page (src/reference/pages/cli/account.js) in Vietnamese, keyed by its English.
export default {
    'login, logout, usage and account': 'login, logout, usage và account',
    account: 'account',
    'The commands of your crossbind cloud account.': 'Các lệnh cho tài khoản crossbind cloud của bạn.',
    'Sign in to crossbind cloud, see what you used, sign out, and delete the account.':
        'Đăng nhập vào crossbind cloud, xem những gì bạn đã dùng, đăng xuất và xóa tài khoản.',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Đăng nhập vào crossbind cloud: nhập mã được in ra trên crossbind.dev/device, khi đã đăng nhập ở đó bằng Apple, Google hoặc GitHub, rồi gõ con số mà trang hiển thị, nên lệnh này cần một terminal. Token được giữ trong `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Quên và thu hồi token của máy này. `--all` thu hồi token của mọi máy đã đăng nhập vào tài khoản.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'Thời gian build trên cloud của tháng này theo từng image và phần còn lại, và số lần biên dịch Playground còn lại trong hôm nay.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Xóa tài khoản và đăng xuất mọi máy. Không có `--yes` thì nó không xóa gì.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Chúng làm việc với `CLOUD_URL`: `https://api.crossbind.dev` trừ khi `~/.crossbind/config.json` hoặc `CROSSBIND_CLOUD_URL` chỉ định địa chỉ khác. Giới hạn, và những gì cloud lưu giữ: [Build từ xa](/guide/remote-builds/#cloud).',
    "List workspaces, view usage and list or create projects.":
        "Liệt kê không gian làm việc, xem mức sử dụng và liệt kê hoặc tạo dự án.",
    "Build a Playground JSON file, list builds and read logs or results. Reuse the same key for retries.":
        "Biên dịch tệp JSON từ Playground, liệt kê bản dựng và đọc nhật ký hoặc kết quả. Dùng lại cùng khóa khi thử lại.",
    "List shared previews or upload a web build for project members.":
        "Liệt kê bản xem trước đã chia sẻ hoặc tải bản dựng web lên cho thành viên dự án.",
    "Select the workspace and project. For CI, set `CROSSBIND_API_KEY` or grant a GitHub Actions workflow `id-token: write` and set `CROSSBIND_OIDC_GRANT`.":
        "Chọn không gian và dự án. Với CI, đặt `CROSSBIND_API_KEY` hoặc cấp `id-token: write` cho quy trình GitHub Actions và đặt `CROSSBIND_OIDC_GRANT`.",
    'Limits of an upload': 'Giới hạn của một lần tải lên',
    'At most 50 MB and 500 files, with `index.html` at the root.':
        'Tối đa 50 MB và 500 tệp, với `index.html` ở thư mục gốc.',
    'Each upload stays for 30 days. Your next upload to the same project replaces it.':
        'Mỗi bản tải lên được giữ 30 ngày. Lần tải lên tiếp theo của bạn vào cùng dự án sẽ thay thế nó.',
    'An account keeps ten uploads at a time, those of `crossbind app preview --cloud` included.':
        'Một tài khoản giữ cùng lúc mười bản tải lên, tính cả các bản từ `crossbind app preview --cloud`.',
    'Every member of the workspace can open them. A viewer cannot upload.':
        'Mọi thành viên của không gian làm việc đều mở được. Thành viên chỉ có quyền xem (viewer) không thể tải lên.',
};
