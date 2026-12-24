// The guide's "Your first App Store release" page (src/guide/pages/first-app-store-release.js) in Vietnamese, keyed by its
// English.
export default {
    'Your first App Store release': 'Lần phát hành đầu tiên trên App Store',
    'Take a new iOS or macOS app from its first upload to App Review: what to decide first, what crossbind sends, what you answer yourself and what a reviewer needs.':
        'Đưa một ứng dụng iOS hoặc macOS mới từ lần tải lên đầu tiên đến App Review: quyết định gì trước, crossbind gửi gì, bạn tự trả lời gì và người xét duyệt cần gì.',
    'A first release has steps no later one has, and some of them only you can do, in App Store Connect. This page puts them in order. The [App Store](/guide/app-store/) page has each command, file and limit.':
        'Lần phát hành đầu tiên có những bước mà các lần sau không có, và một số bước chỉ bạn mới làm được, trong App Store Connect. Trang này sắp xếp chúng theo thứ tự. Mọi lệnh, file và giới hạn đều có ở trang [App Store](/guide/app-store/).',
    Step: 'Bước',
    'Who does it': 'Ai làm',
    '[Decide what stays](#decide): the app ID and the name':
        '[Quyết định những gì không đổi](#decide): ID ứng dụng và tên',
    You: 'Bạn',
    '[Upload a build](#upload) and create the app in App Store Connect':
        '[Tải lên một bản build](#upload) và tạo ứng dụng trong App Store Connect',
    'crossbind uploads, you fill in one form': 'crossbind tải lên, bạn điền một biểu mẫu',
    '[Write the store page](#store-page)': '[Viết trang ứng dụng](#store-page)',
    'You write files, crossbind sends them': 'Bạn viết file, crossbind gửi đi',
    "[Answer App Store Connect's questions](#questions): price, privacy, rights":
        '[Trả lời các câu hỏi của App Store Connect](#questions): giá, quyền riêng tư, quyền nội dung',
    'You, on its site': 'Bạn, trên trang web của Apple',
    '[Prepare App Review](#review): a demo account, notes, a recording':
        '[Chuẩn bị cho App Review](#review): tài khoản demo, ghi chú, video quay màn hình',
    '[Try the TestFlight build](#try) as the reviewer will':
        '[Dùng thử bản build trên TestFlight](#try) như người xét duyệt',
    'You, on a real device': 'Bạn, trên thiết bị thật',
    '[Submit](#submit)': '[Gửi xét duyệt](#submit)',
    'crossbind, when you run the command': 'crossbind, khi bạn chạy lệnh',
    'Decide what stays': 'Quyết định những gì không đổi',
    '**The app ID**, `app({ id })`. App Store Connect keeps it for good. Sign in with Apple and the links that open your app are tied to it too, so settle it before you set those up. Use a domain you own, reversed: `com.example.myapp`.':
        '**ID ứng dụng**, `app({ id })`. App Store Connect giữ nó vĩnh viễn. Sign in with Apple và các liên kết mở ứng dụng của bạn cũng gắn với nó, nên hãy chốt ID trước khi thiết lập chúng. Dùng một tên miền của bạn, viết ngược lại: `com.example.myapp`.',
    '**The name in the store**, at most 30 characters. No other app may have it in the same language.':
        '**Tên trên cửa hàng**, tối đa 30 ký tự. Không ứng dụng nào khác được dùng tên đó trong cùng ngôn ngữ.',
    '**The name under the icon**, `app({ name })`. iOS shortens one that does not fit, and may drop its space. Look at it on a phone.':
        '**Tên dưới biểu tượng**, `app({ name })`. iOS rút ngắn tên không vừa chỗ và có thể bỏ dấu cách. Hãy xem nó trên điện thoại.',
    'Then check the app against the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Start with these four:':
        'Sau đó đối chiếu ứng dụng với [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Bắt đầu với bốn điều này:',
    'The app is finished: no demo, no beta, no placeholder text, no dead link (2.1, 2.2).':
        'Ứng dụng đã hoàn thiện: không phải bản demo hay beta, không có văn bản giữ chỗ, không có liên kết hỏng (2.1, 2.2).',
    'An app that lets people create an account lets them delete it too, inside the app (5.1.1).':
        'Ứng dụng cho phép tạo tài khoản thì cũng phải cho phép xóa tài khoản, ngay trong ứng dụng (5.1.1).',
    "An app that signs people in with Google or another company's account also offers a login that lets them hide their email address, such as Sign in with Apple (4.8).":
        'Ứng dụng cho đăng nhập bằng tài khoản Google hoặc của công ty khác thì cũng phải có một cách đăng nhập cho phép ẩn địa chỉ email, như Sign in with Apple (4.8).',
    'The privacy policy is linked in the app as well as on its store page (5.1.1).':
        'Chính sách quyền riêng tư có liên kết trong ứng dụng, không chỉ trên trang ứng dụng ở cửa hàng (5.1.1).',
    'Upload a build and create the app': 'Tải lên một bản build và tạo ứng dụng',
    'Upload first, as the upload registers the app ID with Apple, and the form for a new app lists only registered ones:':
        'Hãy tải lên trước, vì việc tải lên đăng ký ID ứng dụng với Apple, và biểu mẫu tạo ứng dụng mới chỉ liệt kê những ID đã đăng ký:',
    'Run it in a terminal. It stops at the missing app and opens App Store Connect. Choose **Apps › + › New App**, tick iOS, and macOS if the app goes there too, and pick your app ID as the bundle ID. The SKU is a name for your own records, which nobody else sees: the app ID will do. Then press Enter in the terminal, and the upload goes on without building again.':
        'Chạy lệnh trong terminal. Lệnh dừng lại vì chưa có ứng dụng và mở App Store Connect. Chọn **Apps › + › New App**, đánh dấu iOS, và cả macOS nếu ứng dụng cũng có mặt ở đó, rồi chọn ID ứng dụng của bạn làm bundle ID. SKU là tên để bạn tự quản lý, không ai khác nhìn thấy: dùng ID ứng dụng là được. Sau đó nhấn Enter trong terminal, việc tải lên sẽ tiếp tục mà không build lại.',
    'Write the store page': 'Viết trang ứng dụng',
    'The page is a folder of files in your project, `store/app-store` ([its files](/guide/app-store/#listing)). A first release needs a description, keywords, a support address, a privacy policy address, a category, the age rating, a copyright line and screenshots.':
        'Trang ứng dụng là một thư mục file trong dự án của bạn, `store/app-store` ([các file của nó](/guide/app-store/#listing)). Lần phát hành đầu tiên cần phần mô tả, từ khóa, địa chỉ hỗ trợ, địa chỉ chính sách quyền riêng tư, danh mục, phân loại độ tuổi, dòng bản quyền và ảnh chụp màn hình.',
    "**Screenshots**: one set for the large iPhone (`APP_IPHONE_67`), one for the 13-inch iPad (`APP_IPAD_PRO_3GEN_129`) and one for the Mac (`APP_DESKTOP`). App Store Connect scales the iPhone's down for smaller ones: their tabs show the pictures faded, with 0 of 10, and that is fine. Show the app in use.":
        '**Ảnh chụp màn hình**: một bộ cho iPhone lớn (`APP_IPHONE_67`), một bộ cho iPad 13 inch (`APP_IPAD_PRO_3GEN_129`) và một bộ cho Mac (`APP_DESKTOP`). App Store Connect thu nhỏ bộ của iPhone cho các iPhone nhỏ hơn: tab của chúng hiện ảnh mờ kèm chữ 0 of 10, và như vậy là bình thường. Hãy cho thấy ứng dụng đang được sử dụng.',
    '**Copyright**: the year and the person or company that owns the app, as `2026 Example Ltd.` Apple adds the © sign.':
        '**Bản quyền**: năm và người hoặc công ty sở hữu ứng dụng, như `2026 Example Ltd.` Apple tự thêm ký hiệu ©.',
    'Then look at the page in App Store Connect. Change what you do not like in the files and send again: the next send replaces what you type there. The icon shows once a build is attached, which the release does.':
        'Sau đó xem trang trong App Store Connect. Chỗ nào chưa ưng, hãy sửa trong file rồi gửi lại: lần gửi sau sẽ thay thế những gì bạn gõ ở đó. Biểu tượng xuất hiện khi trang đã gắn một bản build, và lần phát hành sẽ làm việc này.',
    "Answer App Store Connect's questions": 'Trả lời các câu hỏi của App Store Connect',
    'Apple takes these on its site alone. crossbind cannot see all of them, so go through the list yourself:':
        'Apple chỉ nhận những câu trả lời này trên trang web của mình. crossbind không thể thấy hết, nên bạn hãy tự rà soát danh sách:',
    '**Pricing and Availability**: the price, 0 for a free app, and the countries.':
        '**Pricing and Availability**: giá, 0 cho ứng dụng miễn phí, và các quốc gia.',
    '**App Privacy**: each kind of data that the app, your server and the code you use collect. Then press **Publish**: answers that are only saved do not count.':
        '**App Privacy**: từng loại dữ liệu mà ứng dụng, máy chủ của bạn và mã bạn dùng thu thập. Sau đó nhấn **Publish**: câu trả lời mới chỉ được lưu thì chưa được tính.',
    "**App Information › Content Rights**: whether the app has or shows other people's content, and that you may use it.":
        '**App Information › Content Rights**: ứng dụng có chứa hoặc hiển thị nội dung của người khác hay không, và bạn có quyền dùng nội dung đó.',
    "**Business**: the agreements Apple asks you to accept, and whether you are a trader under European Union law. A trader's address, phone and email show on the store page there.":
        '**Business**: các thỏa thuận Apple yêu cầu bạn chấp nhận, và bạn có phải là thương nhân (trader) theo luật Liên minh châu Âu hay không. Địa chỉ, số điện thoại và email của thương nhân hiện trên trang ứng dụng ở đó.',
    "**App Compliance**: for China mainland, whether the app makes content with AI or needs a security assessment. An open answer holds the app back there alone ([Apple's page](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).":
        '**App Compliance**: với Trung Quốc đại lục, ứng dụng có tạo nội dung bằng AI hoặc cần đánh giá an ninh hay không. Câu trả lời còn bỏ trống chỉ giữ ứng dụng lại ở đó ([trang của Apple](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).',
    "**App Store Version Release**, on the version's own page: whether an approved version goes out by itself or waits for you. By itself means that nobody asks you again.":
        '**App Store Version Release**, trên trang của chính phiên bản đó: phiên bản được duyệt sẽ tự ra mắt hay chờ bạn. Tự ra mắt nghĩa là không ai hỏi lại bạn nữa.',
    'Prepare App Review': 'Chuẩn bị cho App Review',
    'A person at Apple opens the app with nothing but what you send. Apple rejects a submission that leaves something out ([its list](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Everything goes in `store/app-store/review_information/`:':
        'Một người ở Apple mở ứng dụng mà chỉ có trong tay những gì bạn gửi. Apple từ chối bản gửi xét duyệt bị thiếu thông tin ([danh sách của Apple](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Mọi thứ nằm trong `store/app-store/review_information/`:',
    '**Your contact details**, in `private.json`: name, phone and email. Keep this file out of Git.':
        '**Thông tin liên hệ của bạn**, trong `private.json`: tên, số điện thoại và email. Đừng đưa file này vào Git.',
    '**A demo account**, in `private.json` too, if the app has a login. It has to work every time, on several devices, until the review ends. A code sent by email or text message never reaches the reviewer, so give this one account a fixed code, and keep nothing of value in it.':
        '**Một tài khoản demo**, cũng trong `private.json`, nếu ứng dụng có đăng nhập. Tài khoản này phải luôn hoạt động, trên nhiều thiết bị, cho đến khi xét duyệt xong. Mã gửi qua email hoặc tin nhắn không bao giờ đến được người xét duyệt, nên hãy đặt một mã cố định cho riêng tài khoản này, và đừng để thứ gì có giá trị trong đó.',
    '**Something to look at**: put sample content in that account, enough to reach every feature and every permission the app asks for.':
        '**Thứ để xem**: đưa nội dung mẫu vào tài khoản đó, đủ để đi tới mọi tính năng và mọi quyền mà ứng dụng yêu cầu.',
    '**Notes**, in `notes.txt`: what the app is, how to sign in, where each permission is asked for, which services it uses and what you tested it on.':
        '**Ghi chú**, trong `notes.txt`: ứng dụng là gì, đăng nhập thế nào, từng quyền được yêu cầu ở đâu, ứng dụng dùng những dịch vụ nào và bạn đã thử nó trên thiết bị nào.',
    '**A screen recording**, in `attachments/`: a minute that shows the main use and the permissions, one for iOS and one for macOS. Apple requires a video only of an app that needs other hardware, filmed with a camera. For any other app a recording helps where the main use takes more than opening it. Check it for your own location, messages and notifications.':
        '**Một video quay màn hình**, trong `attachments/`: một phút cho thấy cách dùng chính và các quyền, một video cho iOS và một cho macOS. Apple chỉ bắt buộc có video với ứng dụng cần phần cứng khác, và phải quay bằng máy quay. Với các ứng dụng còn lại, video hữu ích khi cách dùng chính đòi hỏi nhiều hơn việc mở ứng dụng. Hãy kiểm tra xem vị trí, tin nhắn và thông báo của bạn có lọt vào không.',
    '`crossbind store app-store --send` sends these too. Where the iOS and macOS apps differ, give each [its own notes and files](/reference/app/stores/#store-metadata-files).':
        '`crossbind store app-store --send` cũng gửi những thứ này. Nếu ứng dụng iOS và macOS khác nhau, hãy cho mỗi bên [ghi chú và file riêng](/reference/app/stores/#store-metadata-files).',
    'Try the TestFlight build': 'Dùng thử bản build trên TestFlight',
    'The build TestFlight has is the one the reviewer gets. Install it on a real device, not a simulator, and follow your own notes line by line:':
        'Bản build trên TestFlight chính là bản mà người xét duyệt nhận được. Hãy cài nó trên thiết bị thật, không phải trình mô phỏng, rồi làm theo ghi chú của chính bạn từng dòng một:',
    'Sign out, then sign in with the demo account.': 'Đăng xuất, rồi đăng nhập bằng tài khoản demo.',
    'Create a new account, and delete it.': 'Tạo một tài khoản mới, rồi xóa nó.',
    'Allow each permission, then refuse it: the app says what is missing and goes on.':
        'Cho phép từng quyền, rồi từ chối: ứng dụng nói rõ thiếu gì và vẫn chạy tiếp.',
    'Open every link of the store page and of the app.': 'Mở mọi liên kết trên trang ứng dụng và trong ứng dụng.',
    'A fault you find here costs you an upload. The same fault costs a rejection once the reviewer finds it.':
        'Một lỗi bạn tìm thấy ở đây chỉ tốn thêm một lần tải lên. Cũng lỗi đó mà người xét duyệt tìm thấy thì ứng dụng bị từ chối.',
    Submit: 'Gửi xét duyệt',
    'This attaches the newest TestFlight build, sends the page and hands each version to App Review. Apple reviews iOS and macOS apart, so one may go out before the other. It asks nothing first: when an agent works for you, have it wait for your word before this command.':
        'Lệnh này gắn bản build TestFlight mới nhất, gửi trang ứng dụng và chuyển từng phiên bản cho App Review. Apple xét duyệt iOS và macOS riêng, nên một bên có thể ra mắt trước. Lệnh không hỏi gì trước khi chạy: nếu có agent làm việc thay bạn, hãy yêu cầu nó chờ bạn đồng ý trước lệnh này.',
    'While a version waits or is in review, its build and its screenshots stay as they are, and so do the name, the subtitle, the privacy policy address, the categories and the age rating, which both platforms share. Keep your server up, and leave the demo account and its content alone.':
        'Trong khi một phiên bản đang chờ hoặc đang được xét duyệt, bản build và ảnh chụp màn hình của nó giữ nguyên, và tên, phụ đề, địa chỉ chính sách quyền riêng tư, danh mục cùng phân loại độ tuổi mà hai nền tảng dùng chung cũng vậy. Hãy giữ máy chủ hoạt động, và đừng động đến tài khoản demo cùng nội dung của nó.',
    "To take it back, choose **App Review** in App Store Connect's sidebar, then the submission, then **Cancel Submission**. A later release starts the review over.":
        'Để rút lại, hãy chọn **App Review** ở thanh bên của App Store Connect, rồi chọn bản gửi xét duyệt, rồi **Cancel Submission**. Lần phát hành sau sẽ bắt đầu xét duyệt lại từ đầu.',
    "After Apple's answer": 'Sau khi Apple trả lời',
    '**Approved**: the version goes out by itself, or once you press **Release This Version**. Allow a day for it to show in every country. Then turn off the fixed code of the demo account, and put the store link on your site.':
        '**Được duyệt**: phiên bản tự ra mắt, hoặc ra mắt khi bạn nhấn **Release This Version**. Hãy chờ một ngày để nó hiện ở mọi quốc gia. Sau đó tắt mã cố định của tài khoản demo, và đặt liên kết cửa hàng lên trang web của bạn.',
    '**Rejected, and the reviewer missed something**: answer with **Reply to App Review**, on the App Review page. Say where to tap, or attach a recording. This needs no new build.':
        '**Bị từ chối vì người xét duyệt bỏ sót điều gì đó**: trả lời bằng **Reply to App Review**, trên trang App Review. Nói rõ cần chạm vào đâu, hoặc đính kèm một video. Việc này không cần bản build mới.',
    '**Rejected, and the text or a picture is at fault**: cancel the submission, correct the files and run `crossbind release app-store` again.':
        '**Bị từ chối vì văn bản hoặc hình ảnh**: hủy bản gửi xét duyệt, sửa file và chạy lại `crossbind release app-store`.',
    '**Rejected, and the app is at fault**: correct it, cancel the submission, upload a new build, try it, and release again. The version number may stay: each upload takes the next build number.':
        '**Bị từ chối vì lỗi của ứng dụng**: sửa lỗi, hủy bản gửi xét duyệt, tải lên bản build mới, dùng thử rồi phát hành lại. Số phiên bản có thể giữ nguyên: mỗi lần tải lên nhận số build tiếp theo.',
};
