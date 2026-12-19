// The reference's "The api and doctor" page (src/reference/pages/extension-api/api.js) in Vietnamese, keyed by its English.
export default {
    'Outputs and build services': 'Đầu ra và dịch vụ build',
    'An output declares how to make its files and what kind of file each one is.':
        'Một đầu ra khai báo cách tạo các file của nó và loại của từng file.',
    'An output declares how to make its files and what kind of file each one is. An extension uses the services passed into its callbacks.':
        'Một đầu ra khai báo cách tạo các file của nó và loại của từng file. Extension dùng các dịch vụ được truyền vào callback của nó.',
    'Output callbacks': 'Callback của đầu ra',
    'The `outputs` map keys are the names selected by `-o`. An output that needs a web page sets `page: true`. The core asks the selected tool for the page before calling `assemble`. A development session serves the page separately.':
        'Các khóa của ánh xạ `outputs` là những tên mà `-o` chọn. Một đầu ra cần trang web đặt `page: true`. Phần lõi yêu cầu công cụ đã chọn cung cấp trang trước khi gọi `assemble`. Một phiên phát triển phục vụ trang riêng.',
    '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.':
        '`build` và `assemble` trả về một ánh xạ từ các file được tạo sang tên phát hành của chúng. Một tên thường sao chép từng file vào thư mục đầu ra. Dùng cách này cho dự án có thể chỉnh sửa, nơi Xcode hoặc Gradle thêm file. Chế độ này không thể phát hành symlink.',
    'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.':
        'Một object như `{ name, form, arch }` phát hành mục đó như một khối. Nó giữ nguyên symlink. Một file không liên quan trong thư mục đã tồn tại sẽ ngăn việc thay thế. Chọn cách này cho một bundle khép kín như ứng dụng macOS.',
    'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.':
        '`product` của đầu ra mô tả các thuộc tính như danh tính của ứng dụng. [Publisher](/reference/extension-api/publishers/) nhận các thuộc tính chung một lần và các giá trị riêng của nền tảng trên từng file.',
    Diagnostics: 'Chẩn đoán',
    'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).':
        'Dùng `crossbind doctor` để kiểm tra dự án. Một lệnh tùy chỉnh nhận các đối số và tùy chọn đã khai báo. Dùng dịch vụ `run` được cung cấp cho các chương trình và `settings` cho cài đặt của máy. Các tiện ích build dùng chung có trong [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).',
};
