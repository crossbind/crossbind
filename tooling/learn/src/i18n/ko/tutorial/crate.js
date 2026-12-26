// The tutorial's "A crate" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    Libraries: '라이브러리',
    'A crate': '크레이트',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    'Import a crate from crates.io by name and use its types from JavaScript.':
        'crates.io의 크레이트를 이름으로 가져오고 JavaScript에서 그 타입을 사용하세요.',
    'A crate from crates.io is imported by its name: `cargo:semver` is the `semver` crate.':
        'crates.io의 크레이트는 이름으로 가져옵니다. `cargo:semver`가 `semver` 크레이트입니다.',
    "`crossbind.config.js` lists the crate with its version, and `main.js` imports the crate's own types. `VersionReq::parse` is `VersionReq.parse`; it returns a `Result`, so a requirement it cannot read throws.":
        '`crossbind.config.js`가 크레이트를 버전과 함께 나열하고, `main.js`는 크레이트 자체의 타입을 가져옵니다. `VersionReq::parse`는 `VersionReq.parse`가 됩니다. 이 함수는 `Result`를 반환하므로, 읽을 수 없는 요구 사항이면 예외를 던집니다.',
    "crossbind reads the crate's public API as it reads a Rust file of yours: no wrapper crate and no attributes. Not every crate fits; [crates.io](/guide/crates-io/) says what binds.":
        'crossbind는 내 Rust 파일을 읽듯 크레이트의 공개 API를 읽습니다. 래퍼 크레이트도 속성도 필요 없습니다. 모든 크레이트가 맞는 것은 아니며, 무엇이 바인딩되는지는 [crates.io](/guide/crates-io/)에서 설명합니다.',
    'Try it': '해 보기',
    'Change the requirement to `>=1.0, <1.4`. Then give `VersionReq.parse` a text that is no requirement and catch the error.':
        '요구 사항을 `>=1.0, <1.4`로 바꾸세요. 그런 다음 `VersionReq.parse`에 요구 사항이 아닌 텍스트를 넘기고 오류를 잡아 보세요.',
    'Tutorial: {title}': '자습서: {title}',
};
