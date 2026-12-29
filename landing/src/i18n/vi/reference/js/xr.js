export default {
    "On Android, `quest()` opens a window and `openxr()` starts in VR. To [combine them](/guide/virtual-reality/#hybrid), use `quest({ hybrid: true })` with `openxr()`. Only the Lab host uses `openxr({ preview: true })` to allow calls from the `project-xr` role.":
        "Trên Android, `quest()` mở một cửa sổ còn `openxr()` khởi động ứng dụng trong VR. Để [kết hợp hai chế độ](/guide/virtual-reality/#hybrid), hãy dùng `quest({ hybrid: true })` cùng `openxr()`. Chỉ ứng dụng chủ Lab dùng `openxr({ preview: true })` để cho phép các lệnh gọi từ vai trò `project-xr`.",
    "@crossbind/extension-xr": "@crossbind/extension-xr",
    "JavaScript and React scenes for WebXR and OpenXR.": "Cảnh JavaScript và React cho WebXR và OpenXR.",
    "XR.start()": "XR.start()",
    "The default mode is `immersive-vr`. The [examples](/guide/virtual-reality/) use WebXR in the browser and OpenXR in the app. Preview and frame callbacks are web only. Each subscription returns a function to unsubscribe.":
        "Chế độ mặc định là `immersive-vr`. Các [ví dụ](/guide/virtual-reality/) dùng WebXR trong trình duyệt và OpenXR trong ứng dụng. Chế độ xem trước và hàm gọi lại theo khung hình chỉ có trên web. Mỗi lần đăng ký trả về một hàm hủy đăng ký.",
    "OpenXR": "OpenXR",
    "In native apps, enable optional features at build time and request them again at startup. Both default to false. Support depends on the device and runtime. WebXR can request hand tracking only.":
        "Trong ứng dụng gốc, hãy bật các tính năng tùy chọn khi dựng và yêu cầu lại khi khởi động. Cả hai đều tắt theo mặc định. Khả năng hỗ trợ tùy thuộc vào thiết bị và môi trường chạy. WebXR chỉ có thể yêu cầu theo dõi bàn tay.",
    "Native `startSimulation()` follows the headset's frames, and a slow step never holds them up. `XR.start()` can fail after a successful probe. On Android, pausing ends the session. Start a new one on resume. A hybrid app keeps its session through a pause. Returning to the window ends it.":
        "Trong ứng dụng gốc, `startSimulation()` chạy theo khung hình của kính, và một bước chậm không làm trễ khung hình. `XR.start()` có thể thất bại dù đã kiểm tra thành công. Trên Android, việc tạm dừng ứng dụng sẽ kết thúc phiên. Hãy bắt đầu phiên mới khi tiếp tục. Ứng dụng lai giữ phiên khi tạm dừng. Quay lại cửa sổ sẽ kết thúc phiên.",
    "Scene": "Scene",
    "Use metres and XYZ rotations in radians. Replace a vector to update it. A scene takes one sky and up to 1,024 objects with unique IDs. Keep labels on one line, up to 256 characters each. Native text takes up to 4,096 printable ASCII characters per scene.":
        "Dùng mét cho chiều dài và radian cho góc xoay XYZ. Để cập nhật một vectơ, hãy thay thế nó. Mỗi cảnh chứa một bầu trời và tối đa 1.024 đối tượng có ID riêng. Mỗi nhãn chỉ được có một dòng dài tối đa 256 ký tự. Văn bản trong ứng dụng gốc có thể chứa tối đa 4.096 ký tự ASCII in được mỗi cảnh.",
    "React": "React",
    "The button starts and ends the session. Unmounting ends it too. Set `autoStart` for preview or an explicit native backend. WebXR requires a gesture.":
        "Nút này bắt đầu và kết thúc phiên. Phiên cũng kết thúc khi gỡ thành phần. Đặt `autoStart` cho chế độ xem trước hoặc khi chọn rõ backend gốc. WebXR yêu cầu thao tác của người dùng.",
    "Godot / OpenXR": "Godot / OpenXR",
    "Enable the crossbind plugin, OpenXR and XR shaders. Android uses a Gradle preset and an ARM64 APK, or an app bundle for Google Play. XR on Android requires Godot 4.6 or later. Quest and Pico can share one APK. For vendor features, install OpenXR Vendors and choose one vendor per preset.":
        "Bật plugin crossbind, OpenXR và shader XR. Android dùng cấu hình Gradle có sẵn và APK ARM64, hoặc app bundle cho Google Play. XR trên Android yêu cầu Godot 4.6 trở lên. Quest và Pico có thể dùng chung một APK. Để dùng tính năng riêng của nhà sản xuất, hãy cài OpenXR Vendors rồi chọn một nhà sản xuất cho mỗi cấu hình.",
    "`devices` takes `quest`, `pico`, `androidxr` and `steamvr`, and has all of them by default. On Android XR, `passthrough: true` needs no setting in `project.godot`: the game turns passthrough on with `environment_blend_mode`.":
        "`devices` nhận `quest`, `pico`, `androidxr` và `steamvr`, và mặc định có đủ cả bốn. Trên Android XR, `passthrough: true` không cần thiết lập nào trong `project.godot`: trò chơi bật passthrough bằng `environment_blend_mode`.",
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'Xem [các tùy chọn xuất của Godot](/reference/config/crossbind-config/#godot).',
    "The Android app targets SDK 34, the only level Meta's store takes for VR apps. With `handTracking: true`, it also declares support for Meta VR Glasses, whose controllers are sold separately.":
        "Ứng dụng Android nhắm đến SDK 34, mức duy nhất mà cửa hàng của Meta chấp nhận cho ứng dụng VR. Với `handTracking: true`, ứng dụng cũng khai báo hỗ trợ Meta VR Glasses, loại kính có tay cầm bán riêng.",
    "In a Quest preset, an empty Target SDK becomes 34, the only level Meta's store takes for VR apps. A level you set stays.":
        "Trong cấu hình xuất cho Quest, Target SDK để trống sẽ thành 34, mức duy nhất mà cửa hàng của Meta chấp nhận cho ứng dụng VR. Mức do bạn đặt được giữ nguyên.",
};
