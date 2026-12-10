// The reference's "SWIG directives" page (src/reference/pages/bindings/swig.js) in Korean, keyed by its English.
export default {
    'SWIG directives': 'SWIG 지시문',
    'How crossbind generates a SWIG interface for each header, and the caveats of writing one by hand.':
        'crossbind가 각 헤더 파일에 대해 SWIG 인터페이스를 생성하는 방법과 직접 작성할 때의 주의 사항.',
    'crossbind generates a SWIG `.i` interface file for every header. This page says how, and what a hand-written one must keep.':
        'crossbind는 모든 헤더 파일에 대해 SWIG `.i` 인터페이스 파일을 생성합니다. 이 페이지는 그 방법과, 직접 작성한 파일이 유지해야 하는 것을 설명합니다.',
    'How auto-generation works': '자동 생성 방식',
    "For each header in cpp's `paths.header` (defaults to `paths.native`, defaults to `src/native`), crossbind generates an `.i` file with:":
        'cpp의 `paths.header`(기본값 `paths.native`, 그 기본값 `src/native`)에 있는 각 헤더 파일에 대해 crossbind는 다음 내용의 `.i` 파일을 생성합니다.',
    'The header is included as it is, `shared_ptr` support is on, and the module is named after the file. That is right for almost every header.':
        '헤더 파일은 그대로 포함되고, `shared_ptr` 지원이 켜지며, 모듈 이름은 파일 이름을 따릅니다. 거의 모든 헤더 파일에 이것이 맞습니다.',
    Caveats: '주의 사항',
    '**Manual `.i` overrides the auto-gen entirely.** You\'re responsible for `%feature("shared_ptr")` and the rest. Forget them, and `shared_ptr` returns become opaque pointers in JS.':
        '**직접 작성한 `.i`는 자동 생성을 완전히 대체합니다.** `%feature("shared_ptr")` 등은 직접 챙겨야 합니다. 빠뜨리면 `shared_ptr` 반환값이 JS에서 불투명한 포인터가 됩니다.',
    '**`%include "myheader.h"` is what tells SWIG about your symbols.** Without it, the `.i` is empty even with the `%{ #include ... %}` block (that one only injects into the generated wrapper, not into SWIG\'s symbol table).':
        '**SWIG에 심벌을 알려 주는 것은 `%include "myheader.h"`입니다.** 이것이 없으면 `%{ #include ... %}` 블록이 있어도 `.i`는 비어 있습니다(그 블록은 생성된 래퍼에만 삽입되고 SWIG의 심벌 테이블에는 들어가지 않습니다).',
    '**The `.i` is part of the build cache.** Edit it alone and the next build makes its bridge again; the header need not change.':
        '**`.i`는 빌드 캐시의 일부입니다.** 이 파일만 편집해도 다음 빌드가 브리지를 다시 만들며, 헤더 파일은 바뀌지 않아도 됩니다.',
};
