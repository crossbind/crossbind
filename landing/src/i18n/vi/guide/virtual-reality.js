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
    "An app in a window on Quest":
        "Ứng dụng trong cửa sổ trên Quest",
    "Quest shows an Android app in a window that its user moves and resizes. Add the extension to a [crossbind app](/guide/apps/). The same APK still runs on phones:":
        "Quest hiển thị ứng dụng Android trong một cửa sổ mà người dùng có thể di chuyển và đổi kích thước. Thêm phần mở rộng vào một [ứng dụng crossbind](/guide/apps/). Cùng một APK vẫn chạy trên điện thoại:",
    "The window opens at 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` sets another size and the least it shrinks to. A window is 320 to 1600 dp wide and 500 to 960 dp high. Check the page at 800 × 500 dp too, the size Meta VR Glasses open the default window at.":
        "Cửa sổ mở ở 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` đặt kích thước khác và kích thước nhỏ nhất mà cửa sổ thu lại được. Cửa sổ rộng từ 320 đến 1600 dp và cao từ 500 đến 960 dp. Hãy kiểm tra trang cả ở 800 × 500 dp, kích thước mà Meta VR Glasses mở cửa sổ mặc định.",
    "On Quest 3, Quest 3S and Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` gives the page a camera that shows the room. A request that names no direction gets the front camera, which shows the user's avatar.":
        "Trên Quest 3, Quest 3S và Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` cho trang một camera hiển thị căn phòng. Yêu cầu không nêu hướng sẽ nhận camera trước, camera này hiển thị avatar của người dùng.",
    "On Quest, extensions that depend on Google services, including `admob`, `firebase-messaging` and `in-app-review`, do not work. The build warns about permissions that Meta’s store prohibits.":
        "Trên Quest, các phần mở rộng phụ thuộc vào dịch vụ của Google như `admob`, `firebase-messaging` và `in-app-review` không hoạt động. Quá trình dựng sẽ cảnh báo về các quyền mà cửa hàng Meta cấm.",
    "Enter VR from a Quest window":
        "Vào VR từ cửa sổ trên Quest",
    "This Android APK opens in a 2D window. If `XR.isSupported()` succeeds, let the user click a button to call `XR.start()`. Selecting the cube calls `session.end()`. Both that action and the system Back button return to the same window.":
        "Ứng dụng Android trong tệp APK này mở trong cửa sổ 2D. Nếu `XR.isSupported()` xác nhận có hỗ trợ, hãy bật nút để người dùng nhấn và gọi `XR.start()`. Khi người dùng chọn khối lập phương, ứng dụng gọi `session.end()`. Thao tác này và nút Quay lại của hệ thống đều đưa người dùng về cùng cửa sổ.",
    "On a supported headset with a hybrid build of crossbind Lab, try **Playground → Light grid → Enter VR** even with Projects off. To test your own page, run `npx crossbind app preview` and choose **Open with VR** in [Projects](/reference/cli/app/#lab-xr). Your page still needs to call `XR.start()`.":
        "Trên kính được hỗ trợ có cài bản dựng kết hợp của crossbind Lab, hãy thử **Playground → Lưới đèn → Vào VR** ngay cả khi mục “Dự án” bị tắt. Để thử trang của bạn, hãy chạy `npx crossbind app preview` rồi chọn **Mở với VR** trong mục [Dự án](/reference/cli/app/#lab-xr). Trang của bạn vẫn phải tự gọi `XR.start()`.",
    'To publish the app, follow [Meta Horizon Store](/guide/meta-horizon-store/).':
        'Để phát hành ứng dụng, hãy làm theo trang [Meta Horizon Store](/guide/meta-horizon-store/).',
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "Để chạy [ví dụ Godot](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), hãy cài Docker, Godot 4.8 và các mẫu xuất tương ứng. Với Quest hoặc Pico, hãy cấu hình Android SDK và JDK 17 trong Godot. Với SteamVR, hãy dựng cho Windows hoặc Linux.",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "Dùng `addonOnly` để dựng GDExtension cho trình biên tập trước, sau đó xuất trò chơi. Nhấn luân phiên cò bên trái và bên phải để tăng điểm.",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "Xem [cài đặt OpenXR](/reference/js/xr/#godot) để biết cách theo dõi bàn tay và hiển thị môi trường thực.",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "Khi kính được kết nối qua USB, `godot open` cài và mở bản build Android gần nhất rồi hiển thị nhật ký của nó, kèm tốc độ khung hình trên Quest. Nếu không có kính, máy Mac dùng Apple silicon chạy dự án trong [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/) do bạn tự cài. Trình mô phỏng cho thấy cảnh và thao tác điều khiển, không cho thấy tốc độ khung hình trên kính.",
    "While you work on the game, `godot dev` keeps it open on the headset and shows each edit as you save it. The [Godot extension](/extensions/godot/) says which edits restart the scene or the game:":
        "Khi bạn làm trò chơi, `godot dev` giữ nó mở trên kính và hiển thị từng thay đổi ngay khi bạn lưu. [Tiện ích Godot](/extensions/godot/) cho biết những thay đổi nào khởi động lại cảnh hoặc trò chơi:",
    "**Record session** in the simulator's header saves what your head, hands and buttons did. With `--replay`, the same moves test the game after each change. The command fails if the game logs an error, as `push_error()` does, if it crashes, or if it no longer has an action of the recording:":
        "**Record session** ở thanh trên cùng của trình giả lập lưu lại những gì đầu, tay và các nút của bạn đã làm. Với `--replay`, chính các chuyển động đó kiểm tra trò chơi sau mỗi thay đổi. Lệnh thất bại nếu trò chơi ghi lỗi vào log, như `push_error()` vẫn làm, nếu trò chơi bị sập, hoặc nếu trò chơi không còn một hành động có trong bản ghi:",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "Để tạo bản dựng Pulse cho một thiết bị cụ thể, hãy cài [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) vào dự án và chạy `pnpm run build:android` với `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` hoặc `PULSE_DEVICE=androidxr`.",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Với kính Android XR, hãy ghi `androidxr` trong `devices`. Google yêu cầu Godot 4.6.2 và OpenXR Vendors 5.1 trở lên, đồng thời khuyên dùng trình kết xuất Mobile của Godot. crossbind nâng SDK tối thiểu của bản xuất lên 34 theo yêu cầu của Google. Trong Play Console, thêm Android XR ở Test and release > Advanced settings > Form factors. Sau đó [Google Play](/guide/google-play/) nhận trò chơi trên một kênh thử nghiệm riêng, và một lần phát hành chỉ đưa nó lên Android XR:",
    "For Steam Frame, add a Linux export preset with the architecture `arm64` in Godot. A Linux build without `-a arm64` stays x64:":
        "Với Steam Frame, hãy thêm trong Godot một preset xuất cho Linux có kiến trúc `arm64`. Bản build Linux không có `-a arm64` vẫn là x64:",
    'Share a Godot game': 'Chia sẻ trò chơi Godot',
    '`godot preview` writes the game as a preview that opens in VR in crossbind Lab. The players install no APK of the game. They need a build of Lab [with Godot in it](https://github.com/crossbind/crossbind/tree/main/app#with-godot), which the stores do not have yet. See [what a preview takes](/reference/cli/godot/#preview) first.':
        '`godot preview` ghi trò chơi thành bản xem trước mở trong VR ở crossbind Lab. Người chơi không phải cài APK của trò chơi. Họ cần một bản build của Lab [có sẵn Godot](https://github.com/crossbind/crossbind/tree/main/app#with-godot), hiện chưa có trên các cửa hàng. Trước hết, hãy xem [bản xem trước cần những gì](/reference/cli/godot/#preview).',
    'Create an organization in [crossbind cloud](https://cloud.crossbind.dev/) and invite the players. `cloud workspaces` lists its ID, and `cloud create` prints the ID of the project:':
        'Tạo một tổ chức trên [crossbind cloud](https://cloud.crossbind.dev/) và mời người chơi. `cloud workspaces` hiển thị ID của tổ chức, còn `cloud create` in ra ID của dự án:',
    'In Lab, each player signs in, chooses the organization in **Projects** and opens the game with **Open with VR**. To send a new version, run the last two commands again.':
        'Trong Lab, mỗi người chơi đăng nhập, chọn tổ chức trong mục **Dự án** và mở trò chơi bằng **Mở với VR**. Để gửi phiên bản mới, hãy chạy lại hai lệnh cuối.',
    "A game's scripts run with Lab's own permissions, so open only the games of people you trust. See the [limits of an upload](/reference/cli/account/#uploads).":
        'Script của trò chơi chạy với chính các quyền của Lab, vì vậy chỉ mở trò chơi của những người bạn tin tưởng. Xem thêm [giới hạn của một lần tải lên](/reference/cli/account/#uploads).',
};
