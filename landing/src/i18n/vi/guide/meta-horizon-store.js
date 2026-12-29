// The guide's "Meta Horizon Store" page (src/guide/pages/meta-horizon-store.js) in Vietnamese, keyed by its English.
export default {
    'Meta Horizon Store': 'Meta Horizon Store',
    "Release a Quest app in the Meta Horizon Store, from your organization's verification and a private testing channel to Meta's review.":
        'Phát hành ứng dụng Quest trên Meta Horizon Store, từ việc xác minh tổ chức của bạn và một kênh thử nghiệm riêng tư đến khâu xét duyệt của Meta.',
    "`crossbind upload meta-horizon-store -p android` builds the app's APK and puts it on a private testing channel of the Meta Horizon Store. `crossbind release meta-horizon-store -p android` copies the tested build to the store's own channel, with no build. Meta reviews a new app before it goes out to everyone.":
        '`crossbind upload meta-horizon-store -p android` build APK của ứng dụng và đưa nó lên một kênh thử nghiệm riêng tư của Meta Horizon Store. `crossbind release meta-horizon-store -p android` sao chép bản build đã thử sang kênh của chính cửa hàng mà không build lại. Meta xét duyệt ứng dụng mới trước khi nó đến với mọi người.',
    'What it needs': 'Những gì nó cần',
    "The store's extension: `crossbind add @crossbind/extension-meta-horizon-store` installs and lists it. An app in a window also takes [`quest()`](/guide/virtual-reality/#quest).":
        'Extension của cửa hàng: `crossbind add @crossbind/extension-meta-horizon-store` cài đặt và khai báo nó. Ứng dụng trong cửa sổ còn cần [`quest()`](/guide/virtual-reality/#quest).',
    "An app in [Meta's dashboard](https://developers.meta.com/vr/manage/). Its App ID is under **Development › API**.":
        'Một ứng dụng trong [bảng điều khiển của Meta](https://developers.meta.com/vr/manage/). App ID của nó nằm trong **Development › API**.',
    "[Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), the program that sends the build.":
        '[`ovr-platform-util` của Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), chương trình gửi bản build.',
    'A [release key](/guide/google-play/#upload-key). Keep a copy of it and its password: Meta takes each update [signed with the key of the first build](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) alone.':
        'Một [khóa phát hành](/guide/google-play/#upload-key). Hãy giữ một bản sao của khóa cùng mật khẩu: Meta chỉ nhận mỗi bản cập nhật [được ký bằng khóa của bản build đầu tiên](https://developers.meta.com/vr/resources/publish-mobile-app-signing/).',
    '`ageGroup` says who the app is for: `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`. Unless the program is on the `PATH`, say where it is:':
        '`ageGroup` cho biết ứng dụng dành cho ai: `TEENS_AND_ADULTS`, `MIXED_AGES` hoặc `CHILDREN`. Nếu chương trình không nằm trong `PATH`, hãy chỉ ra vị trí của nó:',
    '`crossbind store meta-horizon-store` lists what is left to do at any time, with what each channel has now.':
        '`crossbind store meta-horizon-store` liệt kê bất cứ lúc nào những việc còn phải làm, cùng những gì mỗi kênh đang có.',
    'Verifying your organization': 'Xác minh tổ chức của bạn',
    "Meta publishes no app of [an organization it has not verified](https://developers.meta.com/vr/resources/publish-organization-verification/), so start with this. If you have no registered business, answer **No / I'm not sure** when the dashboard asks. [Admin verification](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) then checks your own photo ID:":
        "Meta không phát hành ứng dụng của [tổ chức mà họ chưa xác minh](https://developers.meta.com/vr/resources/publish-organization-verification/), nên hãy bắt đầu từ đây. Nếu bạn không có doanh nghiệp đã đăng ký, hãy trả lời **No / I'm not sure** khi bảng điều khiển hỏi. Khi đó [xác minh quản trị viên](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) kiểm tra giấy tờ tùy thân có ảnh của chính bạn:",
    'The name and the date of birth of your Meta account have to match the ID. Correct them first: the date can change four times in all, a week apart.':
        'Tên và ngày sinh trong tài khoản Meta của bạn phải khớp với giấy tờ. Hãy sửa trước: ngày sinh chỉ đổi được tổng cộng bốn lần, mỗi lần cách nhau một tuần.',
    "Have the ID itself at hand, a passport, a driver's license or an identity card, and a phone with a camera.":
        'Chuẩn bị sẵn giấy tờ gốc, là hộ chiếu, giấy phép lái xe hoặc căn cước, và một điện thoại có camera.',
    'The token': 'Token',
    "Meta takes builds with your account's token. Make one in the dashboard under **Account › Account settings › Get Oculus platform utility token**. The first upload in a terminal asks for it, and the system keychain keeps it; `crossbind config delete META_HORIZON_STORE_TOKEN` removes it. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Meta nhận bản build bằng token của tài khoản bạn. Hãy tạo token trong bảng điều khiển, tại **Account › Account settings › Get Oculus platform utility token**. Lần tải lên đầu tiên trong terminal sẽ hỏi token, và chuỗi khóa của hệ thống giữ nó; `crossbind config delete META_HORIZON_STORE_TOKEN` xóa nó. Chương trình của Meta nhận token trên dòng lệnh, nơi những người dùng khác của máy có thể thấy nó trong khi chương trình chạy.',
    'Testing on a headset': 'Thử trên kính',
    'The testing channel an upload puts the build on: `alpha`, `beta`, `rc` or one of your own.':
        'Kênh thử nghiệm mà lần tải lên đưa bản build vào: `alpha`, `beta`, `rc` hoặc kênh của riêng bạn.',
    'The text of `store/meta-horizon-store/release_notes.txt` goes with the build as its release notes. Then:':
        'Văn bản trong `store/meta-horizon-store/release_notes.txt` đi kèm bản build làm ghi chú phát hành. Sau đó:',
    'Under **Release Channels** in the dashboard, invite your testers by email. Invite your own account too, and accept the invitation: Meta lists a channel to its members alone, even where you own the app, and a release needs to see its builds.':
        'Trong **Release Channels** ở bảng điều khiển, mời người kiểm thử qua email. Hãy mời cả tài khoản của chính bạn và chấp nhận lời mời: Meta chỉ hiển thị một kênh cho thành viên của kênh, kể cả khi bạn sở hữu ứng dụng, và một lần phát hành cần thấy các bản build của kênh.',
    "Wait until Meta has checked the build. Its results are on the build's page in the dashboard.":
        'Đợi đến khi Meta kiểm tra xong bản build. Kết quả nằm trên trang của bản build trong bảng điều khiển.',
    'Remove the app from the headset if `crossbind app open` put it there. That build has another key, so the one from the store does not install over it. Its data goes with it.':
        'Gỡ ứng dụng khỏi kính nếu `crossbind app open` đã cài nó ở đó. Bản build ấy dùng khóa khác, nên bản từ cửa hàng không cài đè lên được. Dữ liệu của ứng dụng cũng mất theo.',
    'Install the app from the store with the invited account, and try all of it, with the controllers and with your hands.':
        'Cài ứng dụng từ cửa hàng bằng tài khoản được mời, rồi thử toàn bộ, bằng tay cầm và bằng tay không.',
    "The app's page": 'Trang của ứng dụng',
    "Meta takes the page in its dashboard alone, under the app's submission, so crossbind sends none of it. The name takes 40 characters, the short description 500 and the long one 1500. Prepare these pictures as PNG ([Meta's rules](https://developers.meta.com/vr/resources/asset-guidelines/)):":
        'Meta chỉ nhận trang này trong bảng điều khiển của họ, trong phần gửi duyệt ứng dụng, nên crossbind không gửi phần nào của trang. Tên được 40 ký tự, mô tả ngắn 500 và mô tả dài 1500. Hãy chuẩn bị những hình ảnh này ở dạng PNG ([quy tắc của Meta](https://developers.meta.com/vr/resources/asset-guidelines/)):',
    'Store image': 'Hình ảnh cho cửa hàng',
    Pixels: 'Pixel',
    'Hero cover': 'Ảnh bìa chính (hero)',
    '3000 × 900': '3000 × 900',
    'Landscape cover': 'Ảnh bìa ngang',
    '2560 × 1440': '2560 × 1440',
    'Square cover': 'Ảnh bìa vuông',
    '1440 × 1440': '1440 × 1440',
    'Portrait cover': 'Ảnh bìa dọc',
    '1008 × 1440': '1008 × 1440',
    Icon: 'Biểu tượng',
    '512 × 512': '512 × 512',
    'Logo, transparent': 'Logo, trong suốt',
    'at most 9000 × 1440': 'tối đa 9000 × 1440',
    'Five screenshots': 'Năm ảnh chụp màn hình',
    "The covers carry the app's title, away from the edges. The screenshots show five different scenes of the app as it is, with no text or frame added. Two more parts of the submission:":
        'Các ảnh bìa mang tên ứng dụng, cách xa mép ảnh. Các ảnh chụp màn hình cho thấy năm cảnh khác nhau của ứng dụng đúng như thực tế, không thêm chữ hay khung. Hai phần khác của hồ sơ gửi duyệt:',
    "**Age rating**: An app that another store has rated can [use the same IARC certificate](https://developers.meta.com/vr/policy/app-policies/), if its content and features are the same. Play Console shows its number under **App content › Content rating**. Without one, the dashboard opens IARC's questionnaire, which is free.":
        '**Xếp hạng độ tuổi**: Ứng dụng đã được cửa hàng khác xếp hạng có thể [dùng cùng chứng nhận IARC](https://developers.meta.com/vr/policy/app-policies/), nếu nội dung và tính năng giống nhau. Play Console hiển thị số của chứng nhận trong **App content › Content rating**. Nếu chưa có, bảng điều khiển mở bảng câu hỏi miễn phí của IARC.',
    "**Data use**: Only an app that takes user data through Meta's Platform SDK needs a [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).":
        '**Sử dụng dữ liệu**: Chỉ ứng dụng lấy dữ liệu người dùng qua Platform SDK của Meta mới cần [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).',
    "Meta's review": 'Khâu xét duyệt của Meta',
    '**Submit for Review** stays off until the Production channel has a build. Copy the one your testers have there:':
        '**Submit for Review** vẫn bị tắt cho đến khi kênh Production có một bản build. Hãy sao chép sang đó bản mà người kiểm thử đang có:',
    'For a new app, [nothing goes out yet](https://developers.meta.com/vr/resources/publish-release-channels/). Fill in the rest of the submission first:':
        'Với ứng dụng mới, [chưa có gì được phát hành](https://developers.meta.com/vr/resources/publish-release-channels/). Trước hết hãy điền phần còn lại của hồ sơ:',
    'Why the app needs each permission the dashboard lists, such as the camera, the microphone or the location. Name the feature that uses it.':
        'Vì sao ứng dụng cần từng quyền mà bảng điều khiển liệt kê, như camera, micrô hoặc vị trí. Hãy nêu tên tính năng dùng quyền đó.',
    'Whether the app shows ads.': 'Ứng dụng có hiển thị quảng cáo hay không.',
    'For an app with a sign-in, a test account with something in it to look at. Make one for the review alone, as the reviewer may delete it.':
        'Với ứng dụng có đăng nhập, một tài khoản thử có sẵn nội dung để xem. Hãy tạo tài khoản dành riêng cho việc xét duyệt, vì người xét duyệt có thể xóa nó.',
    "A contact address you read: Meta's questions go there.":
        'Một địa chỉ liên hệ mà bạn có đọc: câu hỏi của Meta được gửi đến đó.',
    'Then press **Submit for Review**, [at least two weeks](https://developers.meta.com/vr/resources/publish-submit/) before the day the app is to be out. You set the release date once Meta has approved the app.':
        'Sau đó nhấn **Submit for Review**, [ít nhất hai tuần](https://developers.meta.com/vr/resources/publish-submit/) trước ngày ứng dụng cần ra mắt. Bạn đặt ngày phát hành sau khi Meta đã phê duyệt ứng dụng.',
    Updates: 'Cập nhật',
    'Once Meta has approved the app, `crossbind release meta-horizon-store` gives the newest tested build to everyone at once. To start with a share of the users, set up a [phased release](https://developers.meta.com/vr/resources/publish-phased-releases/) in the dashboard: the command takes no `--rollout`.':
        'Sau khi Meta phê duyệt ứng dụng, `crossbind release meta-horizon-store` đưa bản build đã thử mới nhất đến mọi người cùng lúc. Để bắt đầu với một phần người dùng, hãy thiết lập [phát hành theo giai đoạn](https://developers.meta.com/vr/resources/publish-phased-releases/) trong bảng điều khiển: lệnh này không nhận `--rollout`.',
    'From CI': 'Từ CI',
    "CI asks nothing, so it takes the token from `CROSSBIND_META_HORIZON_STORE_TOKEN`, a secret. Meta's program has to be on the `PATH` there. The release key goes in as it does for [Google Play](/guide/google-play/#ci). Meta calls its Linux program experimental.":
        'CI không hỏi gì, nên nó lấy token từ `CROSSBIND_META_HORIZON_STORE_TOKEN`, một secret. Chương trình của Meta phải nằm trong `PATH` ở đó. Khóa phát hành được cung cấp như với [Google Play](/guide/google-play/#ci). Meta gọi chương trình cho Linux của họ là thử nghiệm.',
    'The [meta-horizon-store](/extensions/meta-horizon-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'Extension [meta-horizon-store](/extensions/meta-horizon-store/) là publisher này; một extension của bạn mang tên đó sẽ thay thế nó ([Extension](/guide/using-extensions/#replace)). Tài liệu tham khảo đầy đủ: [Cửa hàng](/reference/app/stores/).',
};
