export default {
    "Virtual reality": "Thực tế ảo",
    "Run a VR scene in a browser, a native app or Godot.": "Chạy cảnh VR trong trình duyệt, ứng dụng gốc hoặc Godot.",
    "Run the [Three.js example](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) from the repository root. Select a bar to start a wave. Try `?view=react` for the JSX version.":
        "Chạy [ví dụ Three.js](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) từ thư mục gốc của kho mã. Chọn một thanh để tạo sóng. Thử `?view=react` để xem phiên bản JSX.",
    "Check the [GitHub release]({release}) for `Crossbind-Quest-Pico-Test.zip` (two Android APKs) or `Crossbind-VR.zip` (all examples). The APKs use test keys.":
        "Tìm `Crossbind-Quest-Pico-Test.zip` (hai tệp APK Android) hoặc `Crossbind-VR.zip` (tất cả ví dụ) trong [bản phát hành trên GitHub]({release}). Các tệp APK được ký bằng khóa thử nghiệm.",
    "WebXR": "WebXR",
    "Serve the page over HTTPS. In a headset browser, start VR directly from a click. On a desktop without a headset, use the preview. Select the orange cube to turn it green.":
        "Phục vụ trang qua HTTPS. Trong trình duyệt trên kính, hãy khởi động VR ngay trong sự kiện nhấp. Trên máy tính không có kính, hãy dùng chế độ xem trước. Chọn khối lập phương màu cam để đổi sang màu xanh lá.",
    "Android / Windows": "Android / Windows",
    "In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pull the trigger to light each cube. Set `VITE_XR_FEATURES=1` to try hand tracking and passthrough.":
        "Trong [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), bóp cò để thắp sáng từng khối lập phương. Đặt `VITE_XR_FEATURES=1` để thử tính năng theo dõi bàn tay và nhìn xuyên ra môi trường thực.",
    "In a [crossbind app](/guide/apps/), add the native OpenXR extension. Wait for `initNative()` before starting the [scene](/reference/js/xr/). Check head tracking, selection and exit on a headset with an active OpenXR runtime.":
        "Thêm phần mở rộng OpenXR gốc vào [ứng dụng crossbind](/guide/apps/). Chờ `initNative()` hoàn tất trước khi khởi chạy [cảnh](/reference/js/xr/). Trên kính có môi trường chạy OpenXR đang hoạt động, hãy kiểm tra tính năng theo dõi chuyển động đầu, chọn đối tượng và thoát.",
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "Để chạy [ví dụ Godot](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), hãy cài Docker, Godot 4.8 và các mẫu xuất tương ứng. Với Quest hoặc Pico, hãy cấu hình Android SDK và JDK 17 trong Godot. Với SteamVR, hãy dựng cho Windows hoặc Linux.",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "Dùng `addonOnly` để dựng GDExtension cho trình biên tập trước, sau đó xuất trò chơi. Nhấn luân phiên cò bên trái và bên phải để tăng điểm.",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "Xem [cài đặt OpenXR](/reference/js/xr/#godot) để biết cách theo dõi bàn tay và hiển thị môi trường thực.",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "Khi kính được kết nối qua USB, `godot open` cài và mở bản build Android gần nhất rồi hiển thị nhật ký của nó, kèm tốc độ khung hình trên Quest. Nếu không có kính, máy Mac dùng Apple silicon chạy dự án trong [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/) do bạn tự cài. Trình mô phỏng cho thấy cảnh và thao tác điều khiển, không cho thấy tốc độ khung hình trên kính.",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "Để tạo bản dựng Pulse cho một thiết bị cụ thể, hãy cài [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) vào dự án và chạy `pnpm run build:android` với `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` hoặc `PULSE_DEVICE=androidxr`.",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Với kính Android XR, hãy ghi `androidxr` trong `devices`. Google yêu cầu Godot 4.6.2 và OpenXR Vendors 5.1 trở lên, đồng thời khuyên dùng trình kết xuất Mobile của Godot. crossbind nâng SDK tối thiểu của bản xuất lên 34 theo yêu cầu của Google. Trong Play Console, thêm Android XR ở Test and release > Advanced settings > Form factors. Sau đó [Google Play](/guide/google-play/) nhận trò chơi trên một kênh thử nghiệm riêng, và một lần phát hành chỉ đưa nó lên Android XR:",
};
