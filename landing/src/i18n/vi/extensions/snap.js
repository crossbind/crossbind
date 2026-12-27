// The snap extension's page, its README (extensions/snap/README.md), in Vietnamese, keyed by its English.
export default {
    snap: 'snap',
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'Snap của một ứng dụng Linux, được cách ly nghiêm ngặt, cho Snap Store.',
    npm: 'npm',
    Source: 'Mã nguồn',
    Use: 'Cách dùng',
    "A Linux build then writes a `.snap` named after the app and its architecture beside the app's folder. It holds the app alone: WebKitGTK and GTK come from the GNOME runtime snap, which snapd installs with it.":
        'Sau đó bản build Linux ghi một file `.snap` mang tên ứng dụng và kiến trúc của nó bên cạnh thư mục của ứng dụng. File này chỉ chứa ứng dụng: WebKitGTK và GTK đến từ snap runtime GNOME mà snapd cài cùng với nó.',
    'Try it on a Linux machine with `sudo snap install --dangerous ./my-app-linux-x64.snap`, then send it to the Snap Store with [`snapStore()`](/guide/snap-store/).':
        'Hãy thử trên một máy Linux bằng `sudo snap install --dangerous ./my-app-linux-x64.snap`, rồi gửi nó lên Snap Store bằng [`snapStore()`](/guide/snap-store/).',
    'The Store updates the app. It keeps a prerelease, such as `1.2.3-beta.1`, to its `edge` and `beta` channels.':
        'Store cập nhật ứng dụng. Một bản phát hành trước, như `1.2.3-beta.1`, chỉ được vào các kênh `edge` và `beta`.',
    Permissions: 'Quyền',
    "A snap reaches only what its plugs name. The app gets its windows, sound, network, sign-in and the user's files without asking. `plugs` adds others by [snapd's names](https://snapcraft.io/docs/supported-interfaces), as `camera` and `audio-record`. The user turns those two on, in the system's settings or with `sudo snap connect my-app:camera`, and opens the app again.":
        'Một snap chỉ truy cập được những gì các plug của nó nêu tên. Ứng dụng có cửa sổ, âm thanh, mạng, đăng nhập và file của người dùng mà không cần hỏi. `plugs` thêm các quyền khác theo [tên của chúng trong snapd](https://snapcraft.io/docs/supported-interfaces), như `camera` và `audio-record`. Người dùng bật hai quyền này trong cài đặt của hệ thống hoặc bằng `sudo snap connect my-app:camera`, rồi mở lại ứng dụng.',
    Platforms: 'Nền tảng',
    'Linux, x64 and arm64.': 'Linux, x64 và arm64.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "An extension named `snap` with an installer takes its place, and `without: ['snap']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Một extension tên `snap` có trình cài đặt sẽ thế chỗ nó, và `without: ['snap']` trong `crossbind.config.js` bỏ nó đi. [Tài liệu tham khảo](/reference/extension-api/publishers/#installers) nêu những gì một trình cài đặt cung cấp.",
};
