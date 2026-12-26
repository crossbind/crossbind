// The tutorial's "A C API from JavaScript" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    Libraries: '라이브러리',
    'A C API from JavaScript': 'JavaScript에서 C API 쓰기',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    "Call a C library's own functions from JavaScript: handles, out-parameters and constants.":
        'JavaScript에서 C 라이브러리 자체의 함수를 호출하세요. 핸들, 출력 매개변수, 상수까지 다룹니다.',
    "A C library's own functions are callable as they are. Its handles, its out-parameters and its constants cross too.":
        'C 라이브러리 자체의 함수를 있는 그대로 호출할 수 있습니다. 핸들, 출력 매개변수, 상수도 넘어갑니다.',
    '`sqlite3_open` returns the database through a `sqlite3 **`. `allocPointer(1)` makes room for that pointer and `readPointerAt` reads it back as a handle, which later calls take as their `sqlite3 *`. `SQLITE_OK` is a `#define`, bound because `main.js` imports it.':
        '`sqlite3_open`은 `sqlite3 **` 매개변수를 통해 데이터베이스를 반환합니다. `allocPointer(1)`이 그 포인터를 위한 공간을 만들고 `readPointerAt`이 이를 핸들로 다시 읽으며, 이후 호출은 그 핸들을 `sqlite3 *` 인수로 받습니다. `SQLITE_OK`는 `#define`이며, `main.js`가 가져오기 때문에 바인딩됩니다.',
    '`null` stands for a C `NULL`, here for the callback and the two pointers `sqlite3_exec` can do without. Nothing closes the database for you: a C API is tidied up by hand, as `sqlite3_close` does here.':
        '`null`은 C의 `NULL`을 나타내며, 여기서는 콜백과, `sqlite3_exec`에 없어도 되는 포인터 두 개에 쓰입니다. 데이터베이스를 대신 닫아 주는 것은 없습니다. 여기서 `sqlite3_close`가 하듯, C API는 직접 정리합니다.',
    'Try it': '해 보기',
    'Insert three more rows with another `sqlite3_exec` and print `sqlite3_changes` again.':
        '`sqlite3_exec` 호출을 하나 더 추가해 행 세 개를 더 삽입하고, `sqlite3_changes`를 다시 출력하세요.',
    'Tutorial: {title}': '자습서: {title}',
};
