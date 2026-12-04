// The zstd demo apps (src/apps/zstd.jsx) in Vietnamese, keyed by the English.
export default {
    file: 'file',
    directory: 'thư mục',
    symlink: 'symlink',
    hardlink: 'hardlink',
    other: 'khác',
    'Per-record compressed sizes': 'Kích thước nén của từng bản ghi',
    'The first {count} held-out records: raw size (outline), zstd alone (grey), zstd with the dictionary (green).':
        '{count} bản ghi đầu tiên không dùng để huấn luyện: kích thước thô (đường viền), chỉ zstd (xám), zstd với từ điển (xanh lá).',
    'A single JSON record barely compresses: there is too little of it to learn from. Train a dictionary on a thousand records and every new record compresses about four times further. The training runs here, in this tab; none of the JavaScript zstd packages we checked can train one.':
        'Một bản ghi JSON đơn lẻ gần như không nén được: nó quá ít để học được gì. Hãy huấn luyện một từ điển trên một nghìn bản ghi và mọi bản ghi mới sẽ nén tốt hơn khoảng bốn lần. Việc huấn luyện chạy ở đây, ngay trong tab này; không package zstd JavaScript nào mà chúng tôi đã kiểm tra huấn luyện được từ điển.',
    'TRAIN ON': 'HUẤN LUYỆN TRÊN',
    DICTIONARY: 'TỪ ĐIỂN',
    LEVEL: 'MỨC',
    'Drop the content size and dictionary ID from each frame': 'Bỏ kích thước nội dung và ID từ điển khỏi mỗi frame',
    'Train and compress': 'Huấn luyện và nén',
    "The records look like a public API's user objects and are generated in the module, so the numbers are the same on every machine.":
        'Các bản ghi trông giống object người dùng của một API công khai và được tạo trong module, nên các con số như nhau trên mọi máy.',
    'smaller, with the dictionary': 'nhỏ hơn, với từ điển',
    'smaller, zstd alone': 'nhỏ hơn, chỉ zstd',
    '{count} record, raw': '{count} bản ghi, thô',
    '{count} records, raw': '{count} bản ghi, thô',
    'zstd, one frame per record': 'zstd, mỗi bản ghi một frame',
    'zstd + the {size}-byte dictionary': 'zstd + từ điển {size} byte',
    'WHAT THE TRAINER KEPT': 'NHỮNG GÌ TRÌNH HUẤN LUYỆN GIỮ LẠI',
    'Download the .zdict': 'Tải file .zdict về',
    'Works with `zstd -D` and every zstd binding.': 'Dùng được với `zstd -D` và mọi binding zstd.',
    'dictionary ID {id}': 'ID từ điển {id}',
    'trained in {ms} ms': 'huấn luyện trong {ms} ms',
    'every record decoded back byte for byte': 'mọi bản ghi đều được giải mã lại đúng từng byte',
    'ROUND TRIP FAILED': 'GIẢI MÃ LẠI KHÔNG KHỚP',
    'Train a dictionary to compare zstd with and without it, record by record.':
        'Huấn luyện một từ điển để so sánh zstd có và không có nó, từng bản ghi một.',
    'Version two of a 1 MB dataset changes a few numbers and adds twenty records. zstd compresses it with version one as its dictionary, and the page wraps the result in RFC 9842 dcz framing: the Compression Dictionary Transport format Chrome decodes natively over HTTP.':
        'Phiên bản hai của một tập dữ liệu 1 MB thay đổi vài con số và thêm hai mươi bản ghi. zstd nén nó với phiên bản một làm từ điển, và trang bọc kết quả trong khung dcz của RFC 9842: định dạng Compression Dictionary Transport mà Chrome giải mã sẵn qua HTTP.',
    '{value} (fast)': '{value} (nhanh)',
    '{value} (smallest)': '{value} (nhỏ nhất)',
    'Long-distance matching': 'Khớp đường dài (long-distance matching)',
    'Build the update': 'Tạo bản cập nhật',
    'Both versions are generated in the module: v1 is 2,000 records, and v2 raises every fiftieth follower count and appends 20 records.':
        'Cả hai phiên bản đều được tạo trong module: v1 gồm 2.000 bản ghi, và v2 tăng số người theo dõi của mỗi bản ghi thứ năm mươi và thêm 20 bản ghi.',
    'to ship {size} B of v2': 'để gửi {size} B của v2',
    'smaller than zstd alone': 'nhỏ hơn chỉ dùng zstd',
    "v2 with this browser's gzip": 'v2 với gzip của trình duyệt này',
    'v2 with zstd -{level}': 'v2 với zstd -{level}',
    'v2 with zstd -{level}, v1 as the dictionary': 'v2 với zstd -{level}, v1 làm từ điển',
    'dcz = 40-byte header (v1 sha-256 {sha}…) + {size}-byte zstd frame':
        'dcz = header 40 byte (sha-256 của v1 {sha}…) + frame zstd {size} byte',
    'decoded back to v2 byte for byte': 'được giải mã lại thành v2 đúng từng byte',
    'VERIFY FAILED': 'XÁC MINH THẤT BẠI',
    'Build the update to compare gzip, zstd, and zstd with the previous version as its dictionary.':
        'Tạo bản cập nhật để so sánh gzip, zstd và zstd với phiên bản trước làm từ điển.',
    'Open a Linux package, a backup or a dataset archive and list what is inside. zstd streams the file in 128 KB steps while the tar headers are read as they pass, so nothing is unpacked, and windows up to 1 GiB decode, far past the 32 MB that fzstd, the popular pure-JavaScript decoder, supports.':
        'Mở một package Linux, một bản sao lưu hoặc một archive tập dữ liệu và liệt kê những gì bên trong. zstd xử lý file dạng stream theo từng bước 128 KB trong khi các header tar được đọc khi chúng đi qua, nên không có gì được giải nén ra, và các window tới 1 GiB đều giải mã được, vượt xa mức 32 MB mà fzstd, bộ giải mã JavaScript thuần phổ biến, hỗ trợ.',
    'Open your own .zst': 'Mở file .zst của bạn',
    "The sample is a three-file .tar.zst the module writes itself. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'File mẫu là một .tar.zst ba file do chính module ghi. File của riêng bạn ở lại trong tab này: nó được mount vào hệ thống file trong bộ nhớ của module, không bao giờ được tải lên.',
    window: 'window',
    'not stored': 'không lưu',
    'content size': 'kích thước nội dung',
    checksum: 'checksum',
    plain: 'thường',
    'files inside': 'file bên trong',
    'not a tar archive': 'không phải archive tar',
    'Show the first 2 KB': 'Hiện 2 KB đầu tiên',
    'FIRST 2 KB OF {name}': '2 KB ĐẦU CỦA {name}',
    'FIRST 2 KB': '2 KB ĐẦU',
    '{size} B decoded in a stream': '{size} B được giải mã dạng stream',
    'Open the sample, or a .zst or .tar.zst of your own, to see its frame header and what is inside.':
        'Mở file mẫu, hoặc một file .zst hay .tar.zst của bạn, để xem header frame của nó và những gì bên trong.',
};
