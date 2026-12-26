// The tutorial's "Option and Result" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    Rust: 'Rust',
    'Option and Result': 'Option과 Result',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    "Rust's Option and Result as null and thrown errors in JavaScript.":
        'JavaScript에서 null과 던져진 오류로 다루는 Rust의 Option과 Result.',
    '`None` arrives as `null`, and an `Err` as a thrown `Error`.': '`None`은 `null`로, `Err`는 던져진 `Error`로 도착합니다.',
    '`first_long_word` returns an `Option<String>`: the word, or `null` for `None`. An `Option` parameter works the other way round, taking `null` or `undefined` as `None`.':
        '`first_long_word`는 `Option<String>`을 반환합니다. 단어를 반환하거나, `None`이면 `null`을 반환합니다. `Option` 매개변수는 반대로 동작해, `null`이나 `undefined`를 `None`으로 받습니다.',
    "`parse_score` returns a `Result`. An `Ok` crosses as its value, and an `Err` is thrown as an `Error` whose message is the error's text. A panic arrives as an `Error` too, but the module is unusable after it: treat one as a crash.":
        '`parse_score`는 `Result`를 반환합니다. `Ok`는 그 값으로 넘어가고, `Err`는 오류의 텍스트를 메시지로 가진 `Error`로 던져집니다. 패닉도 `Error`로 도착하지만, 그 후에는 모듈을 쓸 수 없으므로 충돌로 다루세요.',
    'Try it': '해 보기',
    "Ask for a word of at least 2 letters, and add `'100'` and `'-1'` to the list.":
        "2글자 이상인 단어를 요청하고, 목록에 `'100'`과 `'-1'`을 추가하세요.",
    'Tutorial: {title}': '자습서: {title}',
};
