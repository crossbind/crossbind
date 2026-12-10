// The Expat library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Korean,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Expat: 'Expat',
    'Turn XML into JavaScript objects': 'XML을 JavaScript 객체로 바꾸기',
    'The calls most Expat code makes: XML_ParserCreate, an element handler and a character data handler, then XML_Parse. A malformed document throws with the line and column where Expat stopped.':
        '대부분의 Expat 코드가 하는 호출. XML_ParserCreate, 요소 핸들러와 문자 데이터 핸들러, 그리고 XML_Parse입니다. 형식이 잘못된 문서는 Expat이 멈춘 줄과 열과 함께 예외를 던집니다.',
    "Handlers are JavaScript functions, which cannot be sent to a worker, so the module runs on the page's thread and each handler is freed with `releaseCallback` (64 can be registered at a time). Attributes arrive as a handle to walk with `readPointerAt`, and character data as a handle that `readBuffer` reads for exactly its `length` bytes; `XML_Parse` wants the UTF-8 byte count too, `xml.length` stops one byte short here and fails with `unclosed token`.":
        '핸들러는 워커로 보낼 수 없는 JavaScript 함수이므로, 모듈은 페이지의 스레드에서 실행되며 각 핸들러는 `releaseCallback`으로 해제합니다(한 번에 64개까지 등록할 수 있습니다). 속성은 `readPointerAt`으로 순회하는 핸들로, 문자 데이터는 `readBuffer`가 정확히 `length` 바이트만큼 읽는 핸들로 도착합니다. `XML_Parse`도 UTF-8 바이트 수를 원하며, 여기서 `xml.length`는 한 바이트 모자라 `unclosed token`으로 실패합니다.',
    'Stream a file through Expat': 'Expat으로 파일 스트리밍하기',
    "For documents you should not hold in one string: XML_GetBuffer hands out Expat's own buffer, fread fills it and XML_ParseBuffer parses it, 64 KiB at a time.":
        '문자열 하나에 담으면 안 되는 문서를 위해, XML_GetBuffer가 Expat 자체의 버퍼를 내주고, fread가 채우고, XML_ParseBuffer가 64 KiB씩 파싱합니다.',
    "`fread` is gone: JavaScript cuts the document into 64 KiB pieces and copies each one into the buffer `XML_GetBuffer` hands out with `writeBytes`, which takes one character per byte, so this ASCII sitemap goes in as it is and other text would have to become a byte string first. The start-element handler is a JavaScript function, so the module runs on the page's thread and the handler is freed with `releaseCallback` along with the parser.":
        '`fread`는 없습니다. JavaScript가 문서를 64 KiB 조각으로 자르고, 바이트당 한 문자를 받는 `writeBytes`로 각 조각을 `XML_GetBuffer`가 내준 버퍼에 복사합니다. 그래서 이 ASCII 사이트맵은 그대로 들어가지만, 다른 텍스트는 먼저 바이트 문자열이 되어야 합니다. 시작 요소 핸들러는 JavaScript 함수이므로, 모듈은 페이지의 스레드에서 실행되며 핸들러는 파서와 함께 `releaseCallback`으로 해제합니다.',
    'Read namespaced XML whatever the prefixes': '접두사와 관계없이 네임스페이스가 있는 XML 읽기',
    'XML_ParserCreateNS resolves every prefix to its namespace URI before your handlers see a name, and XML_SetStartNamespaceDeclHandler reports the declarations themselves.':
        'XML_ParserCreateNS는 핸들러가 이름을 보기 전에 모든 접두사를 네임스페이스 URI로 해석하고, XML_SetStartNamespaceDeclHandler는 선언 자체를 알려 줍니다.',
    "The namespace separator is a C `char`, which takes a one-character string, so `'|'` goes in as in C. The handlers run on the page's thread as in the tree example, the default namespace's prefix arrives as `null`, and the text inside `hr` is read with `readBuffer` for the byte count Expat reports.":
        "네임스페이스 구분자는 한 글자짜리 문자열을 받는 C `char`이므로, `'|'` 문자가 C에서처럼 들어갑니다. 핸들러는 트리 예시에서처럼 페이지의 스레드에서 실행되고, 기본 네임스페이스의 접두사는 `null`로 도착하며, `hr` 안의 텍스트는 Expat이 알려 주는 바이트 수만큼 `readBuffer`로 읽습니다.",
    'Expand entities without a billion laughs': 'billion laughs 없이 엔티티 확장하기',
    'Expat expands the entities a document declares and stops the ones that blow up: XML_SetBillionLaughsAttackProtectionMaximumAmplification and …ActivationThreshold set how far.':
        'Expat은 문서가 선언한 엔티티를 확장하고, 폭증하는 것은 멈춥니다. 그 한도는 XML_SetBillionLaughsAttackProtectionMaximumAmplification과 …ActivationThreshold로 정합니다.',
    'The same two limit setters the C++ calls. `expat.h` declares them only when `XML_DTD` or `XML_GE` is set, and the port binds it after `expat_config.h`, which sets both; the threshold is an `unsigned long long` and takes a Number. Each piece of character data is a call into JavaScript that reads its `length` bytes with `readBuffer`, 867,703 of them before Expat stops the 9-level document, so this version runs about 10 times longer than the C++ one.':
        'C++가 호출하는 것과 같은 두 한도 설정 함수입니다. `expat.h`는 `XML_DTD`나 `XML_GE`가 설정된 경우에만 이를 선언하며, 라이브러리는 둘 다 설정하는 `expat_config.h` 다음에 바인딩합니다. 임계값은 `unsigned long long`이며 Number를 받습니다. 문자 데이터 조각마다 `readBuffer`로 `length` 바이트를 읽는 JavaScript 호출이 일어나며, Expat이 9단계 문서를 멈추기 전까지 867,703번 호출되므로 이 버전은 C++ 버전보다 약 10배 오래 걸립니다.',
    'An XML summary command': 'XML 요약 명령',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams each file through Expat in 64 KiB reads and prints what is inside, or the first error with its line and column.':
        'WASI에는 JavaScript 바인딩이 없습니다. 프로그램은 라이브러리를 링크하는 main()이며, .wasm 하나로 빌드해 wasmtime으로 실행합니다. 이 프로그램은 각 파일을 64 KiB씩 읽어 Expat으로 스트리밍하고, 안에 있는 것이나 첫 오류를 줄, 열과 함께 출력합니다.',
};
