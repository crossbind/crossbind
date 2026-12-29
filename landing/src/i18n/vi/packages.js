import { mobile } from './extensions/index.js';

// What crossbind's own packages say of themselves (each package.json's description, as the guide shows it) in Vietnamese,
// keyed by the English. Pages fill them into their own sentences, so a package published in a later release reads in
// Vietnamese from the start; test/i18n.test.mjs holds them to the packages.
export default {
    ...mobile.packages,
    "Native controls, forms and lists for app pages, with React, Vue and Svelte adapters.": "Điều khiển, biểu mẫu và danh sách gốc cho trang ứng dụng cùng bộ điều hợp React, Vue và Svelte.",
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'Handoff trên iOS và macOS, cho các user activity mà trang đặt và tiếp tục.',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Tải ứng dụng iOS hoặc macOS lên App Store Connect, cho TestFlight và App Review.',
    "The system clipboard's text, read and written whenever the system lets an app.":
        'Văn bản trong clipboard của hệ thống, đọc và ghi bất cứ khi nào hệ thống cho phép ứng dụng.',
    'Sends an Android app to the Meta Horizon Store, to testers first and then to everyone.':
        'Gửi một ứng dụng Android lên Meta Horizon Store, tới người kiểm thử trước rồi tới mọi người.',
    "Sends a Linux app's snaps to the Snap Store, to testers first and then to everyone.":
        'Gửi các snap của một ứng dụng Linux lên Snap Store, tới người kiểm thử trước rồi tới mọi người.',
    "An Android app in a window on Meta Quest headsets.":
        "Ứng dụng Android trong cửa sổ trên kính Meta Quest.",
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'Snap của một ứng dụng Linux, được cách ly nghiêm ngặt, cho Snap Store.',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Đưa trình cài đặt và bản cập nhật của ứng dụng desktop lên một bản phát hành trên GitHub.',
    'Sends an Android bundle to a Google Play track, as a draft or a staged rollout.':
        'Gửi bundle Android lên một kênh Google Play, dưới dạng bản nháp hoặc phát hành theo giai đoạn.',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API.":
        'Gửi các package MSIX và trang ứng dụng của một ứng dụng Windows lên Microsoft Store qua API gửi xét duyệt của Partner Center.',
    "The quick actions of a phone app's icon.": 'Thao tác nhanh trên biểu tượng của ứng dụng điện thoại.',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'Cơ chế tự cập nhật của ứng dụng, toàn bộ hoặc chỉ trang của nó, mỗi bản cập nhật được kiểm tra bằng chữ ký Ed25519.',
};
