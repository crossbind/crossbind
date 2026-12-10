// The guide's "Custom bindings" page (src/guide/pages/custom-bindings.js) in Korean, keyed by its English.
export default {
    'Custom bindings': '사용자 지정 바인딩',
    'Write a SWIG interface by hand where the generated one is not enough: type mappings, a template registered by hand, a method a class lacks.':
        '타입 매핑, 직접 등록하는 템플릿, 클래스에 없는 메서드처럼 생성된 인터페이스로 충분하지 않을 때 SWIG 인터페이스를 직접 작성합니다.',
    'crossbind generates a SWIG `.i` interface for every header it binds. Write one by hand only when the generated one is not enough; for anything else a [C++ wrapper](/guide/cpp/#wrapper) is easier to reason about, and does not drift when SWIG changes.':
        'crossbind는 바인딩하는 모든 헤더 파일에 대해 SWIG `.i` 인터페이스를 생성합니다. 생성된 인터페이스로 충분하지 않을 때만 직접 작성하세요. 그 밖의 경우에는 [C++ 래퍼](/guide/cpp/#wrapper)가 더 이해하기 쉽고, SWIG가 바뀌어도 어긋나지 않습니다.',
    'When to write one': '직접 작성할 때',
    'Write your own `.i` for one of these:': '다음 중 하나라면 `.i` 파일을 직접 작성하세요.',
    '**Type mappings** with `%typemap`, as turning an unusual upstream type into one JavaScript takes.':
        '**타입 매핑**(`%typemap`): 업스트림의 특이한 타입을 JavaScript가 받을 수 있는 타입으로 바꿀 때.',
    '**Some names only:** a header has 100 and you want 10, while a generated `.i` binds them all.':
        '**일부 이름만:** 헤더 파일에 100개가 있는데 10개만 필요한 경우. 생성된 `.i` 파일은 모두 바인딩합니다.',
    '**Renaming** with `%rename`, for a C++ name that is a reserved word in JavaScript, or a more idiomatic one.':
        '**이름 바꾸기**(`%rename`): JavaScript의 예약어인 C++ 이름이나, 더 관용적인 이름을 쓰고 싶을 때.',
    "**Leaving members out** with `%ignore`: a declaration the library never defines, or a member you do not want bound, in a header you cannot change. For whole names, cpp's `ignoredDeclarations` does the same without a `.i` file ([cpp()](/reference/extension-options/cpp/)).":
        '**멤버 제외**(`%ignore`): 바꿀 수 없는 헤더 파일에서 라이브러리가 정의하지 않는 선언이나 바인딩하고 싶지 않은 멤버. 이름 전체라면 cpp의 `ignoredDeclarations`가 `.i` 파일 없이 같은 일을 합니다([cpp()](/reference/extension-options/cpp/)).',
    '**Directors**, for polymorphism across the two languages (rare).': '**디렉터**: 두 언어에 걸친 다형성(드묾).',
    '**A type the generator leaves out**, as a template instance or a container outside the [type table](/guide/cpp/#types), registered by hand ([below](#register)).':
        '**생성기가 빠뜨리는 타입**: 템플릿 인스턴스나 [타입 표](/guide/cpp/#types)에 없는 컨테이너를 직접 등록([아래](#register)).',
    "**A method or a constructor the class lacks**, with `%extend`, written in the `.i` and called from JavaScript as the class's own ([below](#extend)).":
        '**클래스에 없는 메서드나 생성자**(`%extend`): `.i` 파일에 작성하고 JavaScript에서 클래스 자체의 것처럼 호출([아래](#extend)).',
    'Where crossbind finds it': 'crossbind가 찾는 위치',
    'crossbind uses a hand-written `.i` instead of generating one when it finds it in one of two places, in this order.':
        'crossbind는 직접 작성한 `.i` 파일을 다음 두 위치 중 한 곳에서 이 순서로 찾으면, 생성하는 대신 그 파일을 사용합니다.',
    'Beside the header': '헤더 파일 옆',
    'When `src/native/foo.h` has `src/native/foo.i` beside it, crossbind uses that file:':
        '`src/native/foo.h` 옆에 `src/native/foo.i`가 있으면 crossbind는 그 파일을 사용합니다.',
    'In another folder': '다른 폴더',
    'Point cpp at the folder that holds the `.i` files, in `crossbind.config.js`:':
        '`crossbind.config.js`에서 cpp가 `.i` 파일이 있는 폴더를 가리키게 하세요.',
    "cpp reads `paths.module`, which defaults to `paths.native`, for `.i` files, and `ext.module` names the endings it takes, `['i']` by default.":
        "cpp는 `.i` 파일을 `paths.module`(기본값 `paths.native`)에서 읽으며, `ext.module`은 받는 확장자를 지정합니다(기본값 `['i']`).",
    'A minimal interface': '최소 인터페이스',
    'Name the module after the file in upper case, as generated files do, and save the file beside the header it includes.':
        '생성된 파일처럼 모듈 이름은 파일 이름을 대문자로 쓰고, 파일은 포함하는 헤더 파일 옆에 저장하세요.',
    'Register a type by hand': '타입 직접 등록하기',
    'A `.i` file can carry embind registrations of its own, for a type the generator leaves out: a template instantiation, or a container outside the type table. This one stands beside `box.h`, whose `Box<T>` is a template, as `src/native/boxes.i`:':
        '`.i` 파일은 생성기가 빠뜨리는 타입(템플릿 인스턴스화나 타입 표에 없는 컨테이너)을 위해 자체 embind 등록을 담을 수 있습니다. 다음 파일은 `Box<T>`가 템플릿인 `box.h` 옆에 `src/native/boxes.i`로 둔 것입니다.',
    'Import it from JavaScript, beside the header:': 'JavaScript에서 헤더 파일과 함께 가져오세요.',
    "The module then has the classes `BoxInt` and `MapStringDouble`, and a function of `box.h` that takes or returns a `Box<int>` can be called. A template instance also binds through SWIG's own `%template`, in the `.i` beside its header after the `%include`: `%template(BoxInt) Box<int>;` binds the class `BoxInt`, and `%template(largerInt) larger<int>;` the function `largerInt`.":
        '그러면 모듈에 `BoxInt`와 `MapStringDouble` 클래스가 생기고, `Box<int>`를 받거나 반환하는 `box.h`의 함수를 호출할 수 있습니다. 템플릿 인스턴스는 SWIG 자체의 `%template`으로도 바인딩되며, 헤더 파일 옆의 `.i` 파일에서 `%include` 뒤에 씁니다. `%template(BoxInt) Box<int>;`는 `BoxInt` 클래스를, `%template(largerInt) larger<int>;`는 `largerInt` 함수를 바인딩합니다.',
    'Add a method to a class': '클래스에 메서드 추가하기',
    "`%extend` gives a class methods its header does not have. A method's body is C++ and reaches the object as `$self`. This one stands beside `reading.h` as `src/native/reading.i`. `Reading::as<T>()` is a member template, which the generator leaves out, and the added methods call it with a type:":
        '`%extend`는 헤더 파일에 없는 메서드를 클래스에 추가합니다. 메서드 본문은 C++ 코드이며 객체에 `$self`로 접근합니다. 다음 파일은 `reading.h` 옆에 `src/native/reading.i`로 둔 것입니다. `Reading::as<T>()`는 생성기가 빠뜨리는 멤버 템플릿이며, 추가한 메서드가 타입을 지정해 이를 호출합니다.',
    'An added method takes strings, numbers and objects as a method of the class does, may be `static`, and may overload a method the class has itself under another argument count.':
        '추가한 메서드는 클래스의 메서드처럼 문자열, 숫자, 객체를 받으며, `static`일 수 있고, 인자 개수가 다르면 클래스 자체의 메서드를 오버로드할 수 있습니다.',
    'A constructor is added the same way, as a function that returns the new object: with `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` in the block, `new m.Reading(21, 6).value()` is `21.6`. Its argument count must be one that no constructor of the class has. When the class has a constructor of the same argument count, the build leaves the added one out with a line; give the class a static method that returns the object instead, as `fromFahrenheit` does.':
        '생성자도 같은 방법으로, 새 객체를 반환하는 함수로 추가합니다. 블록에 `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` 코드가 있으면 `new m.Reading(21, 6).value()`는 `21.6`입니다. 인자 개수는 클래스의 어떤 생성자에도 없는 것이어야 합니다. 클래스에 같은 인자 개수의 생성자가 있으면 빌드가 한 줄을 출력하고 추가한 생성자를 제외합니다. 대신 `fromFahrenheit`처럼 객체를 반환하는 정적 메서드를 클래스에 추가하세요.',
    'When a .i file is not enough': '.i 파일로 충분하지 않을 때',
    'Wrap the code in C++: a plain class over it, with types that bind, binds as any other ([Wrapping what does not fit](/guide/cpp/#wrapper)). How the generator writes an interface, and what it cannot do: [SWIG directives](/reference/bindings/swig/).':
        '코드를 C++로 감싸세요. 바인딩되는 타입을 쓰는 일반 클래스로 감싸면 다른 클래스처럼 바인딩됩니다([맞지 않는 것 감싸기](/guide/cpp/#wrapper)). 생성기가 인터페이스를 작성하는 방식과 할 수 없는 일: [SWIG 지시문](/reference/bindings/swig/).',
};
