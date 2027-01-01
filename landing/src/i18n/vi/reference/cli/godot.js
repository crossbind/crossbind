// The reference's "crossbind godot" page (src/reference/pages/cli/godot.js) in Vietnamese, keyed by its English.
export default {
    'crossbind godot': 'crossbind godot',
    godot: 'godot',
    'Run, test and share a Godot game.': 'Chạy, kiểm thử và chia sẻ trò chơi Godot.',
    'Run, test and share a Godot game. Install [the Godot extension](/extensions/godot/) and run the commands in the folder of `project.godot`. [crossbind build](/reference/cli/build/) exports the game.':
        'Chạy, kiểm thử và chia sẻ trò chơi Godot. Cài [extension Godot](/extensions/godot/) rồi chạy các lệnh trong thư mục chứa `project.godot`. [crossbind build](/reference/cli/build/) xuất trò chơi.',
    Commands: 'Lệnh',
    'Install the last Android build on the attached phone or headset, open it and show its log until the game ends. On a Quest the log includes the frame rate.':
        'Cài bản build Android gần nhất lên điện thoại hoặc kính đang kết nối, mở nó và hiển thị log cho đến khi trò chơi kết thúc. Trên Quest, log còn có tốc độ khung hình.',
    'Install a debug build on the attached phone or headset and show each edit as you save it. It needs Godot 4.4 or later. [The extension](/extensions/godot/) says which edits restart the scene or the game.':
        'Cài bản build debug lên điện thoại hoặc kính đang kết nối và hiển thị từng thay đổi ngay khi bạn lưu. Cần Godot 4.4 trở lên. [Extension này](/extensions/godot/) cho biết những thay đổi nào khởi động lại cảnh hoặc trò chơi.',
    'Write the game to `dist/preview`, to [share it in crossbind Lab on a headset](/guide/virtual-reality/#share-godot). With `outDir` set, the folder is `preview` in it.':
        'Ghi trò chơi vào `dist/preview` để [chia sẻ trong crossbind Lab trên kính](/guide/virtual-reality/#share-godot). Nếu đã đặt `outDir`, đó là thư mục `preview` bên trong nó.',
    "Put a `.gdignore` in `node_modules`, so that Godot's editor does not import the packages in it. A build does it too.":
        'Đặt một tệp `.gdignore` vào `node_modules` để trình soạn thảo của Godot không nhập các gói trong đó. Lệnh build cũng làm việc này.',
    'Open the project in Meta XR Simulator on a Mac with Apple silicon. It comes with `@crossbind/extension-openxr`. Arguments after `--` go to the game.':
        'Mở dự án trong Meta XR Simulator trên máy Mac dùng Apple silicon. Lệnh này đi kèm `@crossbind/extension-openxr`. Các đối số sau `--` được chuyển cho trò chơi.',
    Options: 'Tùy chọn',
    'Choose `android`, the only platform of `godot open` and `godot dev`.':
        'Chọn `android`, nền tảng duy nhất của `godot open` và `godot dev`.',
    'Choose the architecture `godot dev` builds for. The default is `arm64`.':
        'Chọn kiến trúc mà `godot dev` build. Mặc định là `arm64`.',
    'Play back a recording of the simulator, such as `test/walk.vrs`. The command fails if the game logs an error.':
        'Phát lại một bản ghi của trình giả lập, như `test/walk.vrs`. Lệnh thất bại nếu trò chơi ghi lỗi vào log.',
    'What a preview takes': 'Bản xem trước cần những gì',
    'A project for Godot 4.8 with a main scene and an Android export preset.':
        'Một dự án cho Godot 4.8 có cảnh chính và một preset xuất cho Android.',
    'A game without C++ or other GDExtensions. Godot OpenXR Vendors is the exception, as Lab carries it. Run a game with C++ with `godot dev`.':
        'Một trò chơi không có C++ hay GDExtension nào khác. Ngoại lệ là Godot OpenXR Vendors, vì Lab đã có sẵn. Hãy chạy trò chơi có C++ bằng `godot dev`.',
    "The controllers' actions in `openxr_action_map.tres`, in the project's folder. Lab does not read an action map from another file.":
        'Các hành động của tay cầm trong `openxr_action_map.tres`, nằm trong thư mục dự án. Lab không đọc bản đồ hành động từ tệp khác.',
};
