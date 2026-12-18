// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Vietnamese, keyed by its English.
export default {
    'Changing a build': 'Thay đổi một bản build',
    'Use a command option for a single build, a project setting for a repeatable choice and a library override for a dependency.':
        'Dùng tùy chọn của lệnh cho một bản build, cài đặt của dự án cho lựa chọn lặp lại và override của thư viện cho dependency.',
    'Select targets': 'Chọn target',
    'Measure performance with `-b release`. Debug builds use `-O0` and skip optimization. Explicit selections must have a job to run. A default list can cover several platforms and outputs. See [configuration](/reference/config/crossbind-config/#target).':
        'Đo hiệu năng với `-b release`. Bản build debug dùng `-O0` và bỏ qua tối ưu hóa. Một lựa chọn tường minh phải có job để chạy. Danh sách mặc định có thể bao gồm nhiều nền tảng và đầu ra. Xem [cấu hình](/reference/config/crossbind-config/#target).',
    'Choose flags per target': 'Chọn flag theo target',
    'Change a dependency': 'Thay đổi một dependency',
    'Each key of `overrides` names an extension. Write the field directly under that key, even for a [recipe](/reference/config/crossbind-build/) field. A function receives the original value in `own` together with the recipe context.':
        'Mỗi khóa của `overrides` nêu tên một extension. Viết trường ngay dưới khóa đó, kể cả trường của [recipe](/reference/config/crossbind-build/). Một hàm nhận giá trị gốc trong `own` cùng với ngữ cảnh của recipe.',
    'Changing a recipe, version, native folder, archive type or dependencies requests a source build. Relative override paths start in the project. Relative paths from the original recipe stay relative to its package.':
        'Thay đổi recipe, phiên bản, thư mục native, loại archive hoặc dependency sẽ yêu cầu build từ mã nguồn. Đường dẫn tương đối của override bắt đầu trong dự án. Đường dẫn tương đối từ recipe gốc vẫn tương đối so với package của nó.',
    Defaults: 'Giá trị mặc định',
    'Omit a setting to keep the extension’s default. In a function setting, return `null` to leave the target unchanged. Use [crossbind config](/reference/cli/config/) to set the runner for this machine.':
        'Bỏ một cài đặt để giữ giá trị mặc định của extension. Trong một cài đặt dạng hàm, trả về `null` để giữ nguyên target. Dùng [crossbind config](/reference/cli/config/) để đặt runner cho máy này.',
    Source: 'Mã nguồn',
};
