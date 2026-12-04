// The tutorial's "A Conan package" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    Libraries: '라이브러리',
    'A Conan package': 'Conan 패키지',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    'Use a C or C++ library from ConanCenter by naming it in the config.':
        '설정에 이름을 적어 ConanCenter의 C 또는 C++ 라이브러리를 사용하세요.',
    "ConanCenter's C and C++ libraries are a line of config away: `conan:zlib/zlib.h` is zlib's header from its Conan package.":
        'ConanCenter의 C와 C++ 라이브러리는 설정 한 줄이면 쓸 수 있습니다. `conan:zlib/zlib.h`는 zlib Conan 패키지에 들어 있는 zlib의 헤더 파일입니다.',
    "`crossbind.config.js` names the package and its version, and crossbind has Conan build it for the platform. `main.js` imports from the header with `conan:` before the package's name, and the functions it names are bound.":
        '`crossbind.config.js`가 패키지와 버전을 지정하면, crossbind가 Conan에게 플랫폼용으로 빌드하게 합니다. `main.js`는 패키지 이름 앞에 `conan:`을 붙여 헤더 파일에서 가져오며, 가져오는 함수가 바인딩됩니다.',
    'That suits a package with a C API. A C++ library that is all templates binds nothing by itself: include it from your own C++, as [A library in your C++](/tutorial/zstd/) does. [ConanCenter](/guide/conan/) covers both.':
        '이는 C API가 있는 패키지에 적합합니다. 전부 템플릿으로 된 C++ 라이브러리는 그것만으로는 아무것도 바인딩되지 않으므로, [C++에서 쓰는 라이브러리](/tutorial/zstd/)처럼 내 C++에서 include하세요. 두 경우 모두 [ConanCenter](/guide/conan/)에서 다룹니다.',
    'Try it': '해 보기',
    'Ask `compressBound` about 10 bytes and about a million, and see how little the overhead grows.':
        '`compressBound`에 10바이트와 100만 바이트를 물어보고, 오버헤드가 얼마나 적게 늘어나는지 보세요.',
    'Tutorial: {title}': '자습서: {title}',
};
