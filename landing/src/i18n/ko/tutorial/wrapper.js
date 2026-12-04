// The tutorial's "A class around a C API" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    Libraries: '라이브러리',
    'A class around a C API': 'C API를 감싸는 클래스',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    'Wrap a C API in a small C++ class so JavaScript gets an object instead of pointers.':
        'C API를 작은 C++ 클래스로 감싸서 JavaScript가 포인터 대신 객체를 받게 하세요.',
    'A few lines of C++ turn a C API into a class: the constructor opens, the destructor closes, and a status code becomes an exception.':
        'C++ 몇 줄이면 C API가 클래스가 됩니다. 생성자가 열고, 소멸자가 닫으며, 상태 코드는 예외가 됩니다.',
    '`database.h` includes `sqlite3.h` and keeps the `sqlite3 *` private, so JavaScript sees no pointer. `await new Database()` opens the database, `run` executes a statement, and `delete()` runs the destructor, which closes it.':
        '`database.h`는 `sqlite3.h`를 include하고 `sqlite3 *` 포인터를 비공개로 두므로, JavaScript에는 포인터가 보이지 않습니다. `await new Database()`가 데이터베이스를 열고, `run`이 문을 실행하며, `delete()`가 소멸자를 실행해 데이터베이스를 닫습니다.',
    'This is the pattern for whatever the generator does not bind as it is, and for an API you want shaped for JavaScript. [Wrapping what does not fit](/guide/bindings/#wrapper) has more of it.':
        '생성기가 그대로 바인딩하지 않는 것과, JavaScript에 맞게 다듬고 싶은 API에 쓰는 패턴입니다. 더 자세한 내용은 [맞지 않는 것 감싸기](/guide/bindings/#wrapper)에 있습니다.',
    'Try it': '해 보기',
    'Run a statement with a typo in it inside a `try`, and print the error the class throws.':
        '`try` 안에서 오타가 있는 문을 실행하고, 클래스가 던지는 오류를 출력하세요.',
    'Tutorial: {title}': '자습서: {title}',
};
