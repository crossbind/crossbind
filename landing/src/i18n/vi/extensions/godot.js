// The godot extension's page, its README (extensions/godot/README.md), in Vietnamese, keyed by its English.
export default {
    godot: 'godot',
    "A Godot project's app, with its C++ as a GDExtension: Godot's editor exports it with the project's export preset, and crossbind hands it to its installers and stores.":
        'Ứng dụng của một dự án Godot, cùng phần C++ của nó dưới dạng GDExtension: trình soạn thảo của Godot xuất ứng dụng bằng preset xuất của dự án, và crossbind giao nó cho các trình cài đặt và cửa hàng ứng dụng của mình.',
    npm: 'npm',
    Source: 'Mã nguồn',
    Install: 'Cài đặt',
    "After each install it puts a `.gdignore` in `node_modules`, so that Godot's editor, opened before the first build, does not import the packages' files or load a GDExtension it finds there. A build writes it too.":
        'Sau mỗi lần cài đặt, nó đặt một `.gdignore` vào `node_modules`, để trình soạn thảo của Godot, khi được mở trước bản build đầu tiên, không nhập các file của package và không nạp một GDExtension mà nó tìm thấy ở đó. Một bản build cũng ghi file này.',
    Use: 'Cách dùng',
    "The build exports with Godot's editor of this machine, of the project's Godot version and with its export templates: the one `crossbind config set GODOT /path/to/Godot.app` names, else `godot` on the PATH, else `/Applications/Godot.app`. It exports with the platform's only export preset; `godot({ presets: { macos: 'Name' } })` names one where there are more. Where nothing changed, nothing is exported again.":
        "Bản build xuất bằng trình soạn thảo Godot của máy này, đúng phiên bản Godot của dự án và với các template xuất của phiên bản đó: trình soạn thảo mà `crossbind config set GODOT /path/to/Godot.app` chỉ định, nếu không thì `godot` trên PATH, nếu không nữa thì `/Applications/Godot.app`. Nó xuất bằng preset xuất duy nhất của nền tảng; khi có nhiều hơn, `godot({ presets: { macos: 'Name' } })` chỉ định một preset. Khi không có gì thay đổi, không có gì được xuất lại.",
    "`npx crossbind godot open -p android` installs the last build on the connected phone or headset, opens it and shows its log until the game ends. Ctrl+C ends the game too.":
        "`npx crossbind godot open -p android` cài bản build gần nhất lên điện thoại hoặc kính đang kết nối, mở nó và hiển thị nhật ký cho đến khi trò chơi kết thúc. Ctrl+C cũng đóng trò chơi.",
    "Before it exports, the build writes the project's `addons/crossbind`: crossbind's plugin and, for a game with C++, its libraries in `bin/`, which a `.gitignore` there keeps out of git. What crossbind sets over the preset, a build number and what a store asks of the app, the plugin gives Godot: commit its files and enable crossbind in Godot's Project > Project Settings > Plugins. Godot's editor turns off an enabled plugin that a clone lacks.":
        'Trước khi xuất, bản build ghi thư mục `addons/crossbind` của dự án: plugin của crossbind và, với một game có C++, các thư viện của nó trong `bin/`, mà một `.gitignore` ở đó giữ ngoài git. Những gì crossbind đặt đè lên preset, gồm số build và những gì cửa hàng ứng dụng yêu cầu ở ứng dụng, plugin sẽ chuyển cho Godot: hãy commit các file của plugin và bật crossbind trong Project > Project Settings > Plugins của Godot. Trình soạn thảo của Godot tắt một plugin đã bật mà bản clone thiếu.',
    'C++': 'C++',
    "The project's C++ in `src/native`, or the folders `nativeDir` names, becomes a GDExtension, with godot-cpp of this package and the crossbind packages the project depends on. crossbind's entry calls the project's two functions at each level from `SCENE` up:":
        'Phần C++ của dự án trong `src/native`, hoặc trong các thư mục mà `nativeDir` chỉ định, trở thành một GDExtension, cùng với godot-cpp của package này và các package crossbind mà dự án phụ thuộc. Hàm entry của crossbind gọi hai hàm của dự án ở mỗi cấp từ `SCENE` trở lên:',
    "`godot({ buildProfile: 'profile.json' })` compiles only the engine classes the project's C++ uses, with those they need, instead of all of them. The path is from the project's folder, and the file names the classes:":
        "`godot({ buildProfile: 'profile.json' })` chỉ biên dịch các lớp của engine mà C++ của dự án dùng, cùng các lớp mà chúng cần, thay vì tất cả. Đường dẫn tính từ thư mục dự án, và tệp nêu tên các lớp:",
    "A Mac build compiles with this machine's CMake and Xcode, and godot-cpp generates its bindings with Python 3.4 or later. The project's Godot is 4.3 or later. While Godot's editor is open, a debug build reloads the library in it.":
        'Bản build cho máy Mac dùng CMake và Xcode của máy này, và godot-cpp tạo binding của nó bằng Python 3.4 trở lên. Dự án dành cho Godot 4.3 trở lên. Khi trình soạn thảo của Godot đang mở, một bản build debug nạp lại thư viện trong đó.',
    Platforms: 'Nền tảng',
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'Xem [các tùy chọn xuất của Godot](/reference/config/crossbind-config/#godot).',
};
