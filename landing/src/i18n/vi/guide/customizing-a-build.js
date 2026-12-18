// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Vietnamese, keyed by its English.
export default {
    'Customizing a build': 'Tùy chỉnh bản build',
    'Start with one command, then move repeatable choices into the project.':
        'Bắt đầu với một lệnh, rồi chuyển các lựa chọn lặp lại vào dự án.',
    'Start with one command, then move repeatable choices into the project. Look at the [configuration reference](/reference/config/crossbind-config/) for the complete set of settings.':
        'Bắt đầu với một lệnh, rồi chuyển các lựa chọn lặp lại vào dự án. Xem [tài liệu tham khảo cấu hình](/reference/config/crossbind-config/) để biết toàn bộ cài đặt.',
    'Select one build': 'Chọn một bản build',
    'For a setting that varies with the target, write a function. Return the whole list for that target. A compiler can reuse an object across outputs, so select by platform or build type in `compileFlags`.':
        'Với cài đặt thay đổi theo target, hãy viết một hàm. Trả về toàn bộ danh sách cho target đó. Compiler có thể dùng lại một object cho nhiều đầu ra, nên trong `compileFlags` hãy chọn theo nền tảng hoặc kiểu build.',
    'Choose dependencies': 'Chọn dependency',
    'Install a library with `crossbind add`. To choose a dependency per platform, make `extensions` a function of `{ platform }`. Use `without` to leave out a named extension brought in by another package.':
        'Cài thư viện bằng `crossbind add`. Để chọn dependency theo nền tảng, hãy biến `extensions` thành một hàm của `{ platform }`. Dùng `without` để bỏ một extension có tên do package khác mang vào.',
    'Change a recipe': 'Thay đổi recipe',
    'Set [overrides](/reference/config/overrides/) to patch one library in this project. Rebuild after changing the recipe. Use `crossbind clean-deps` to discard locally rebuilt dependencies when you return to the published archives.':
        'Đặt [override](/reference/config/overrides/) để vá một thư viện trong dự án này. Build lại sau khi thay đổi recipe. Dùng `crossbind clean-deps` để bỏ các dependency được build lại cục bộ khi bạn quay về các archive đã phát hành.',
    'Keep the settings separate': 'Tách riêng các cài đặt',
    'Use `outDir` for files and `output` for the kind of build. Put C++ options on [cpp()](/reference/extension-options/cpp/), bundler arguments after `--` and runtime options in [initNative](/reference/js/init-native/).':
        'Dùng `outDir` cho file và `output` cho loại build. Đặt tùy chọn C++ trong [cpp()](/reference/extension-options/cpp/), đối số bundler sau `--` và tùy chọn runtime trong [initNative](/reference/js/init-native/).',
};
