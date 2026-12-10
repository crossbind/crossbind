// The reference's "crossbind licenses" page (src/reference/pages/cli/licenses.js) in Vietnamese, keyed by its English.
export default {
    'crossbind licenses': 'crossbind licenses',
    licenses: 'licenses',
    'Lists the licenses of the native dependencies, and writes notices and an SBOM.':
        'Liệt kê giấy phép của các dependency native, và ghi thông báo giấy phép cùng một SBOM.',
    '`crossbind licenses` lists the native code a build bundles, with its license, and writes the notices and SBOM files a release ships.':
        '`crossbind licenses` liệt kê code native mà một bản build đóng gói, kèm giấy phép của nó, và ghi các file thông báo giấy phép và SBOM mà một bản phát hành mang theo.',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'In ra từng dependency native được đóng gói cùng giấy phép SPDX, phiên bản native và URL mã nguồn của nó, và đánh dấu các giấy phép copyleft bằng `!`. Nó chỉ ghi file khi có tùy chọn yêu cầu.',
    'Writes a third-party notices file in Markdown.': 'Ghi một file thông báo bên thứ ba bằng Markdown.',
    'Writes a CycloneDX SBOM.': 'Ghi một SBOM CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`, hoặc đường dẫn trong `crossbind.provenance.sbom` của package',
    'Writes the list with each license text.': 'Ghi danh sách kèm văn bản của từng giấy phép.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Thoát với mã khác 0 khi một trường giấy phép bị thiếu hoặc không phải SPDX hợp lệ. Với `-e`, cũng thoát như vậy khi binary thiếu một thông báo mà giấy phép của một runtime được đóng gói yêu cầu.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Thêm những gì binary của nền tảng đó link tĩnh ngoài đồ thị package: các bản sao vendored và runtime của toolchain.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Thêm runtime crossbind mà một addon cho `--platform` biên dịch kèm; nếu không có `--platform`, runtime mà trình tải của nó đóng gói.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Thêm những gì một ứng dụng mang theo bên cạnh các package của nó: runtime của crossbind, Hermes, `jsi.cpp` của JSI và webview/webview, cho ứng dụng mà `--platform` nêu.',
    "Adds musl's libc, which a static musl executable links.":
        'Thêm libc của musl, thứ mà một file thực thi musl tĩnh link vào.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'Với `-e node`: ghi `LICENSE`, `sbom.cdx.json` và trường license trong `package.json` của một package Node-API.',
};
