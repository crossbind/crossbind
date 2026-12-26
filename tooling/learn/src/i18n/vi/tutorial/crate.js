// The tutorial's "A crate" lesson (tooling/learn/src/tutorial.js) in Vietnamese, keyed by its English.
export default {
    Libraries: 'Thư viện',
    'A crate': 'Một crate',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Bài {number} trong hướng dẫn tương tác của crossbind.',
    'Import a crate from crates.io by name and use its types from JavaScript.':
        'Import một crate từ crates.io theo tên và dùng các kiểu của nó từ JavaScript.',
    'A crate from crates.io is imported by its name: `cargo:semver` is the `semver` crate.':
        'Một crate từ crates.io được import theo tên: `cargo:semver` là crate `semver`.',
    "`crossbind.config.js` lists the crate with its version, and `main.js` imports the crate's own types. `VersionReq::parse` is `VersionReq.parse`; it returns a `Result`, so a requirement it cannot read throws.":
        '`crossbind.config.js` khai báo crate cùng phiên bản của nó, và `main.js` import chính các kiểu của crate. `VersionReq::parse` là `VersionReq.parse`; nó trả về một `Result`, nên một yêu cầu mà nó không đọc được sẽ throw lỗi.',
    "crossbind reads the crate's public API as it reads a Rust file of yours: no wrapper crate and no attributes. Not every crate fits; [crates.io](/guide/crates-io/) says what binds.":
        'crossbind đọc API công khai của crate giống như đọc một file Rust của bạn: không cần crate wrapper và không cần attribute. Không phải crate nào cũng phù hợp; [crates.io](/guide/crates-io/) nêu những gì có binding.',
    'Try it': 'Thử ngay',
    'Change the requirement to `>=1.0, <1.4`. Then give `VersionReq.parse` a text that is no requirement and catch the error.':
        'Đổi yêu cầu thành `>=1.0, <1.4`. Sau đó đưa cho `VersionReq.parse` một văn bản không phải là yêu cầu và bắt lỗi.',
    'Tutorial: {title}': 'Hướng dẫn tương tác: {title}',
};
