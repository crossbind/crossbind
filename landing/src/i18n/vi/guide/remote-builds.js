// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Vietnamese, keyed by its English.
export default {
    'Use HTTPS for `CROSSBIND_REMOTE_URL`. HTTP is allowed only on `localhost`, `127.0.0.1` and `[::1]`.':
        'Dùng HTTPS cho `CROSSBIND_REMOTE_URL`. HTTP chỉ được phép trên `localhost`, `127.0.0.1` và `[::1]`.',
    'Remote builds': 'Build từ xa',
    'Run toolchain commands on crossbind cloud or on a server you operate.':
        'Chạy lệnh toolchain trên crossbind cloud hoặc trên máy chủ do bạn vận hành.',
    'Run toolchain commands on crossbind cloud or on a server you operate. Crossbind cloud includes 60 build minutes a month per account. Select a runner in the environment or in [machine settings](/reference/cli/config/).':
        'Chạy lệnh toolchain trên crossbind cloud hoặc trên máy chủ do bạn vận hành. Crossbind cloud có 60 phút build mỗi tháng cho mỗi tài khoản. Chọn runner trong biến môi trường hoặc trong [cài đặt của máy](/reference/cli/config/).',
    'Where compilation runs': 'Nơi biên dịch chạy',
    'Docker runs container steps by default. macOS and iOS steps that use Xcode still run on your Mac. A runner changes where a tool runs and leaves the project’s outputs in the usual folder.':
        'Mặc định Docker chạy các bước trong container. Các bước macOS và iOS dùng Xcode vẫn chạy trên máy Mac của bạn. Runner thay đổi nơi công cụ chạy và giữ đầu ra của dự án trong thư mục thông thường.',
    'Crossbind cloud': 'Crossbind cloud',
    'Use `CROSSBIND_CLOUD_TOKEN` for a cloud token in CI. Keep it in the job’s secret settings.':
        'Dùng `CROSSBIND_CLOUD_TOKEN` cho token cloud trong CI. Giữ nó trong cài đặt secret của job.',
    'Your own server': 'Máy chủ của riêng bạn',
    'Keep the token generated at startup. For a hosted service, [crossbind remote init](/reference/cli/runner/) writes deployment files. Set `CROSSBIND_REMOTE_URL` to the server address and `CROSSBIND_REMOTE_TOKEN` to its token. For several servers, supply comma-separated addresses and tokens in matching order. Give each server its own token.':
        'Giữ token được tạo khi khởi động. Với dịch vụ được host, [crossbind remote init](/reference/cli/runner/) ghi các file triển khai. Đặt `CROSSBIND_REMOTE_URL` thành địa chỉ máy chủ và `CROSSBIND_REMOTE_TOKEN` thành token của nó. Với nhiều máy chủ, cung cấp địa chỉ và token phân tách bằng dấu phẩy theo cùng thứ tự. Cấp cho mỗi máy chủ một token riêng.',
    'Reuse a local container': 'Dùng lại container cục bộ',
    '[docker-exec](/reference/cli/docker/) reuses a container in the workspace. Deleting it also interrupts any other projects currently using it.':
        '[docker-exec](/reference/cli/docker/) dùng lại một container trong workspace. Xóa nó cũng làm gián đoạn mọi dự án khác đang dùng nó.',
    'What travels': 'Những gì được truyền đi',
    'A remote build sends what its steps read: from the workspace, the source, header, build and output folders of the project and its dependencies, and the package that holds each file a command names; from outside the workspace, each package linked in, whole. JavaScript and TypeScript files, `node_modules`, `.git` and credential files such as `.env`, `.npmrc` and `.netrc` stay on the machine. Keep other private files out of those folders, and use a runner you trust.':
        'Bản build từ xa gửi những gì các bước của nó đọc: từ workspace, các thư mục mã nguồn, header, build và đầu ra của dự án và các dependency của nó, cùng package chứa từng file mà một lệnh nêu tên; từ bên ngoài workspace, toàn bộ từng package được liên kết. Các file JavaScript và TypeScript, `node_modules`, `.git` và các file thông tin xác thực như `.env`, `.npmrc` và `.netrc` ở lại trên máy. Giữ các file riêng tư khác bên ngoài những thư mục đó, và dùng runner mà bạn tin tưởng.',
    'See [runner limits](/reference/cli/runner/#limits) for image versions, concurrency and file transfers.':
        'Xem [giới hạn của runner](/reference/cli/runner/#limits) về phiên bản image, mức đồng thời và việc truyền file.',
};
