// The guide's "Snap Store" page (src/guide/pages/snap-store.js) in Vietnamese, keyed by its English.
export default {
    'Snap Store': 'Snap Store',
    'Release a Linux app in the Snap Store with one command, to its testers first and then to everyone, with its page kept in files.':
        'Phát hành một ứng dụng Linux trên Snap Store bằng một lệnh, trước tiên cho người kiểm thử rồi cho mọi người, với trang của nó được giữ trong các file.',
    "`crossbind upload snap-store -p linux` builds the Linux app's snaps, x64 and arm64, and puts them out to the testers of a Snap Store channel, `edge` unless you name another; `crossbind release snap-store -p linux` then puts them out to everyone.":
        '`crossbind upload snap-store -p linux` build các snap của ứng dụng Linux, x64 và arm64, và đưa chúng tới người kiểm thử của một kênh Snap Store, `edge` trừ khi bạn nêu kênh khác; sau đó `crossbind release snap-store -p linux` phát hành chúng cho mọi người.',
    'What it needs': 'Những gì nó cần',
    'Both extensions: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` installs and lists them.':
        'Cả hai extension: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` cài và khai báo chúng.',
    "The snap's name, registered to your account on [the Store's page](https://dashboard.snapcraft.io/register-snap/). It is the `name` in `crossbind.config.js`, in lower case with a hyphen for each underscore and dot.":
        'Tên của snap, được đăng ký cho tài khoản của bạn trên [trang của Store](https://dashboard.snapcraft.io/register-snap/). Đó là `name` trong `crossbind.config.js`, viết thường và thay mỗi dấu gạch dưới và dấu chấm bằng dấu gạch nối.',
    'A [sign-in](#sign-in) to that account.': '[Phiên đăng nhập](#sign-in) vào tài khoản đó.',
    'The upload checks all of it before the build, and `crossbind store snap-store` lists it at any time, with what each channel has now.':
        'Lần tải lên kiểm tra tất cả những điều này trước khi build, và `crossbind store snap-store` liệt kê chúng bất cứ lúc nào, cùng những gì mỗi kênh đang có.',
    'Signing in': 'Đăng nhập',
    "The Snap Store takes uploads from an Ubuntu One account. The first upload in a terminal signs you in to it in your browser, on Ubuntu One's own page, so crossbind never sees your password. The browser has to run on the same machine. The system keychain keeps the sign-in, which lasts a year; `crossbind config delete SNAP_STORE_CREDENTIALS` removes it.":
        'Snap Store nhận bản tải lên từ một tài khoản Ubuntu One. Lần tải lên đầu tiên trong terminal sẽ đăng nhập bạn vào tài khoản đó trong trình duyệt, trên trang của chính Ubuntu One, nên crossbind không bao giờ thấy mật khẩu của bạn. Trình duyệt phải chạy trên cùng máy. Chuỗi khóa của hệ thống giữ phiên đăng nhập, có hiệu lực trong một năm; `crossbind config delete SNAP_STORE_CREDENTIALS` xóa nó.',
    'Channels and rollouts': 'Kênh và phát hành dần',
    'The testing channel an upload puts the snaps on: `edge`, `beta` or `candidate`. A prerelease version, such as `1.2.3-beta.1`, goes to `edge` and `beta` alone.':
        'Kênh thử nghiệm mà một lần tải lên đưa các snap vào: `edge`, `beta` hoặc `candidate`. Một bản phát hành trước, như `1.2.3-beta.1`, chỉ được vào `edge` và `beta`.',
    'Testers get the app with `sudo snap install <name> --edge`. The Store checks each snap, and a person may look at the first one and at one with a new permission: the upload says so, and the snap goes out to its channel once it is let through.':
        'Người kiểm thử nhận ứng dụng bằng `sudo snap install <name> --edge`. Store kiểm tra từng snap, và có thể có người xem xét snap đầu tiên cũng như snap có quyền mới: lần tải lên sẽ báo điều đó, và snap ra kênh của nó khi được chấp thuận.',
    '`crossbind release snap-store` puts the newest snaps the testing channels have on `stable`, with no build, after the [page](#page). `--rollout 10` gives them to that percent of the devices first, and a release with a higher `--rollout`, or none, raises it.':
        '`crossbind release snap-store` gửi [trang](#page) trước, rồi đưa các snap mới nhất mà các kênh thử nghiệm có lên `stable`, không kèm bản build. `--rollout 10` trao chúng cho tỉ lệ phần trăm thiết bị đó trước, và một lần phát hành với `--rollout` cao hơn, hoặc không có, sẽ tăng tỉ lệ này.',
    "The app's page": 'Trang của ứng dụng',
    "The first snap brings its title, summary and description to the page. A release or `crossbind store snap-store --send` adds the app's icon where the page has none. `store/snap-store` holds the rest, in one language, as the Snap Store shows a page in one:":
        'Snap đầu tiên mang tiêu đề, tóm tắt và mô tả của nó lên trang. Một bản phát hành hoặc `crossbind store snap-store --send` thêm biểu tượng của ứng dụng khi trang chưa có. `store/snap-store` chứa phần còn lại, bằng một ngôn ngữ, vì Snap Store chỉ hiển thị một trang bằng một ngôn ngữ:',
    '`crossbind store snap-store --send` sends what differs from the page the Store has, and a release sends it too. What the folder leaves out stays as the Store has it. Images are PNG or JPEG, and one the Store would refuse stops the command before anything goes.':
        '`crossbind store snap-store --send` gửi những gì khác với trang mà Store có, và một lần phát hành cũng gửi như vậy. Những gì thư mục bỏ qua vẫn giữ nguyên như trên Store. Hình ảnh là PNG hoặc JPEG, và một hình mà Store sẽ từ chối sẽ dừng lệnh trước khi gửi bất cứ thứ gì.',
    Permissions: 'Quyền',
    "The user turns on the camera and the microphone of a snap, as [`snap()`](/extensions/snap/#permissions) says. The Store's reviewers can turn one on from the start for an app that needs it: ask in [the Store's forum](https://forum.snapcraft.io/c/store-requests/19).":
        'Người dùng bật camera và micrô của một snap, như [`snap()`](/extensions/snap/#permissions) mô tả. Người xét duyệt của Store có thể bật sẵn một trong hai cho ứng dụng cần đến: hãy đề nghị trên [diễn đàn của Store](https://forum.snapcraft.io/c/store-requests/19).',
    'From CI': 'Từ CI',
    "CI asks nothing, so it takes the sign-in from `CROSSBIND_SNAP_STORE_CREDENTIALS`, a secret that holds what this command of Canonical's snapcraft prints:":
        'CI không hỏi gì, nên nó lấy phiên đăng nhập từ `CROSSBIND_SNAP_STORE_CREDENTIALS`, một secret chứa những gì lệnh này của snapcraft, công cụ của Canonical, in ra:',
    "The snaps build in crossbind's linux image, so any Linux runner with Docker uploads them. A release builds nothing and runs anywhere.":
        'Các snap được build trong image linux của crossbind, nên bất kỳ runner Linux nào có Docker cũng tải chúng lên được. Một lần phát hành không build gì và chạy được ở mọi nơi.',
    'The [snap-store](/extensions/snap-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'Extension [snap-store](/extensions/snap-store/) là publisher này; một extension của bạn mang tên đó sẽ thay thế nó ([Extension](/guide/using-extensions/#replace)). Tài liệu tham khảo đầy đủ: [Cửa hàng](/reference/app/stores/).',
};
