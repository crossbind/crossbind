// The reference's "Module" page (src/reference/pages/js/module.js) in Korean, keyed by its English.
export default {
    Module: '모듈',
    'The object initNative resolves with: its bound names and its helpers.': 'initNative가 이행되는 객체: 바인딩된 이름과 도우미 함수.',
    'What `initNative()` resolves with: the bound functions and classes, and helpers to move data and files in and out.':
        '`initNative()`가 이행되는 값: 바인딩된 함수와 클래스, 그리고 데이터와 파일을 들이고 내보내는 도우미 함수입니다.',
    'The promise of `initNative()` resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with these helpers. In a wasm build it is the Emscripten module.':
        '`initNative()`의 Promise는 모듈로 이행됩니다. 바인딩된 클래스, 함수, 열거형, 상수(이름 있는 import가 받는 것과 같은 값)와 다음 도우미 함수입니다. wasm 빌드에서는 Emscripten 모듈입니다.',
    Helpers: '도우미 함수',
    'Returns a bound `std::vector` as an array. Every runtime.': '바인딩된 `std::vector`를 배열로 반환합니다. 모든 런타임.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        '배열을 바인딩된 벡터로 반환합니다. 클래스나 그 이름을 받습니다. 모든 런타임.',
    'The Emscripten virtual file system, as `FS.mkdir` and `FS.writeFile`, in memory on the edge. Wasm builds only: browser, Node.js and edge. In an `st` build it does not reach `/opfs`, which C++ and the helpers below do.':
        '`FS.mkdir`, `FS.writeFile` 같은 Emscripten 가상 파일 시스템. 에지에서는 메모리에 있습니다. wasm 빌드 전용: 브라우저, Node.js, 에지. `st` 빌드에서는 `/opfs`에 닿지 않으며, C++와 아래의 도우미는 닿습니다.',
    'A file as a `Uint8Array`. Browser and Node.js wasm builds.': '파일을 `Uint8Array`로 반환합니다. 브라우저와 Node.js wasm 빌드.',
    'Every file under `start`, as `[{ path, size }]`. Browser and Node.js wasm builds.':
        '`start` 아래의 모든 파일을 `[{ path, size }]`로 반환합니다. 브라우저와 Node.js wasm 빌드.',
    "`'/opfs'` or `'/memfs'`, as the options say. Browser only.": "옵션에 따라 `'/opfs'` 또는 `'/memfs'`. 브라우저 전용.",
    'Checks a path, and moves it to `/memfs` where OPFS is not available. Browser only.':
        '경로를 확인하고, OPFS를 쓸 수 없는 곳에서는 `/memfs`로 옮깁니다. 브라우저 전용.',
    'Makes a new folder, `<start>/<app>/automounted/<random>`, with its parents, and returns its path. Browser only.':
        '상위 폴더와 함께 새 폴더 `<start>/<app>/automounted/<random>`을 만들고 그 경로를 반환합니다. 브라우저 전용.',
    'Streams `File` objects, as an `<input type=file>` gives them, into the file system, under `parent` or else a `getRandomPath()`, and resolves with the path of each. Browser only; see [Files](/guide/files/).':
        '`<input type=file>`이 주는 것 같은 `File` 객체를 파일 시스템의 `parent` 아래, 없으면 `getRandomPath()` 아래로 스트리밍하고, 각각의 경로로 이행됩니다. 브라우저 전용. [파일](/guide/files/)을 참고하세요.',
    Calls: '호출',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'C++가 `std::vector`를 받는 곳에서 워커 모드는 일반 배열을 호출할 때마다 변환합니다. 그 밖의 경우에는 함수와 생성자에서만 변환하므로, 메서드에는 `toVector(...)`를 넘기세요.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/cpp/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        '포인터를 바인딩하는 모듈은 포인터 도우미 함수(`cstring`, `allocBuffer`, `readBuffer` 등)도 내보냅니다. [C++](/guide/cpp/#pointers)를 참고하세요. 모든 헤더 모듈은 시작된 모듈 자체인 `AllSymbols`도 내보내며, 이를 가져오면 그 헤더 파일의 모든 함수가 바인딩됩니다.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/cpp/#exceptions).':
        '호출이 던진 C++ 예외는 `Error`로 JavaScript에 전달됩니다. [예외](/guide/cpp/#exceptions)를 참고하세요.',
    'In [worker mode](/reference/js/init-native/#worker) the module is a proxy of the one in the worker, and so is each bound object. Every call returns a promise, even where the C++ is synchronous, and `toArray` takes a returned vector as on the page thread.':
        '[워커 모드](/reference/js/init-native/#worker)에서 모듈은 워커 안 모듈의 프록시이며, 바인딩된 각 객체도 마찬가지입니다. C++가 동기식이어도 모든 호출은 Promise를 반환하며, `toArray`는 페이지 스레드에서처럼 반환된 vector를 받습니다.',
};
