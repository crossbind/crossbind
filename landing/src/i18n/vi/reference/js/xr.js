export default {
    "@crossbind/extension-xr": "@crossbind/extension-xr",
    "JavaScript and React scenes for WebXR and OpenXR.": "Cảnh JavaScript và React cho WebXR và OpenXR.",
    "XR.start()": "XR.start()",
    "The default mode is `immersive-vr`. The [examples](/guide/virtual-reality/) use WebXR in the browser and OpenXR in the app. Preview and frame callbacks are web only. Each subscription returns a function to unsubscribe.":
        "Chế độ mặc định là `immersive-vr`. Các [ví dụ](/guide/virtual-reality/) dùng WebXR trong trình duyệt và OpenXR trong ứng dụng. Chế độ xem trước và hàm gọi lại theo khung hình chỉ có trên web. Mỗi lần đăng ký trả về một hàm hủy đăng ký.",
    "OpenXR": "OpenXR",
    "In native apps, enable optional features at build time and request them again at startup. Both default to false. Support depends on the device and runtime. WebXR can request hand tracking only.":
        "Trong ứng dụng gốc, hãy bật các tính năng tùy chọn khi dựng và yêu cầu lại khi khởi động. Cả hai đều tắt theo mặc định. Khả năng hỗ trợ tùy thuộc vào thiết bị và môi trường chạy. WebXR chỉ có thể yêu cầu theo dõi bàn tay.",
    "Native `startSimulation()` follows the page clock while the headset draws independently. `XR.start()` can fail after a successful probe. On Android, pausing ends the session. Start a new one on resume.":
        "Trong ứng dụng gốc, `startSimulation()` chạy theo đồng hồ của trang còn kính kết xuất độc lập. `XR.start()` có thể thất bại dù đã kiểm tra thành công. Trên Android, việc tạm dừng ứng dụng sẽ kết thúc phiên. Hãy bắt đầu phiên mới khi tiếp tục.",
    "Scene": "Scene",
    "Use metres and XYZ rotations in radians. Replace a vector to update it. A scene takes one sky and up to 1,024 objects with unique IDs. Keep labels on one line, up to 256 characters each. Native text takes up to 4,096 printable ASCII characters per scene.":
        "Dùng mét cho chiều dài và radian cho góc xoay XYZ. Để cập nhật một vectơ, hãy thay thế nó. Mỗi cảnh chứa một bầu trời và tối đa 1.024 đối tượng có ID riêng. Mỗi nhãn chỉ được có một dòng dài tối đa 256 ký tự. Văn bản trong ứng dụng gốc có thể chứa tối đa 4.096 ký tự ASCII in được mỗi cảnh.",
    "React": "React",
    "The button starts and ends the session. Unmounting ends it too. Set `autoStart` for preview or an explicit native backend. WebXR requires a gesture.":
        "Nút này bắt đầu và kết thúc phiên. Phiên cũng kết thúc khi gỡ thành phần. Đặt `autoStart` cho chế độ xem trước hoặc khi chọn rõ backend gốc. WebXR yêu cầu thao tác của người dùng.",
    "Godot / OpenXR": "Godot / OpenXR",
    "Enable the crossbind plugin, OpenXR and XR shaders. Android uses a Gradle preset and an ARM64 APK, or an app bundle for Google Play. XR on Android requires Godot 4.6 or later. Quest and Pico can share one APK. For vendor features, install OpenXR Vendors and choose one vendor per preset.":
        "Bật plugin crossbind, OpenXR và shader XR. Android dùng cấu hình Gradle có sẵn và APK ARM64, hoặc app bundle cho Google Play. XR trên Android yêu cầu Godot 4.6 trở lên. Quest và Pico có thể dùng chung một APK. Để dùng tính năng riêng của nhà sản xuất, hãy cài OpenXR Vendors rồi chọn một nhà sản xuất cho mỗi cấu hình.",
    "`devices` takes `quest`, `pico`, `androidxr` and `steamvr`, and has all of them by default. On Android XR, `passthrough: true` needs `openxr/environment_blend_mode=2` in `project.godot` in place of `openxr/extensions/meta/passthrough`.":
        "`devices` nhận `quest`, `pico`, `androidxr` và `steamvr`, và mặc định có đủ cả bốn. Trên Android XR, `passthrough: true` cần `openxr/environment_blend_mode=2` trong `project.godot` thay cho `openxr/extensions/meta/passthrough`.",
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'Xem [các tùy chọn xuất của Godot](/reference/config/crossbind-config/#godot).',
};
