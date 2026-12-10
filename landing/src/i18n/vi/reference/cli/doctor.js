// The reference's "crossbind doctor" page (src/reference/pages/cli/doctor.js) in Vietnamese, keyed by its English.
export default {
    'crossbind doctor': 'crossbind doctor',
    doctor: 'doctor',
    'Checks this machine and the project for what a build needs.':
        'Kiểm tra máy này và dự án xem có đủ những gì một bản build cần.',
    "`crossbind doctor` checks this machine and the project for what crossbind's builds need.":
        '`crossbind doctor` kiểm tra máy này và dự án xem có đủ những gì các bản build của crossbind cần.',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Kiểm tra máy này và dự án trong thư mục hiện tại xem có đủ những gì các bản build của crossbind cần: Node; Docker, hoặc các runner của `RUNNER=REMOTE`; trên Mac là Xcode, CMake và `@crossbind/bridge-tools`; cấu hình và các extension của dự án có tải được không; và với một ứng dụng là công cụ của nó, `adb` và những gì mỗi trình cài đặt cần. Một extension có thể thêm các bước kiểm tra riêng, như `@crossbind/extension-conan` kiểm tra `conan` trong `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Mỗi bước kiểm tra in ra một dòng: `✓` khi đạt, `!` nếu là cảnh báo (khiến một số bản build dừng lại), hoặc `✗` nếu là vấn đề (khiến bản build dừng lại), kèm theo việc cần làm. Lệnh thoát với mã 1 khi có vấn đề. Lệnh không hỏi gì và không thay đổi gì, nên CI cũng có thể chạy nó; bên ngoài một dự án, lệnh chỉ kiểm tra máy. Với các cửa hàng ứng dụng và các khóa ký ứng dụng, hãy chạy `crossbind app store` và `crossbind app key`.',
};
