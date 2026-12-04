// The LERC library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Korean,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    LERC: 'LERC',
    'Compress heights to within 1 cm': '높이를 1 cm 이내로 압축하기',
    "LERC's main job: `lerc_encode` stores a float raster so that no value moves by more than the error you allow, and `lerc_decode` reads it back. The example checks the bound on every one of the 65,536 heights.":
        'LERC의 주된 일. `lerc_encode`는 어떤 값도 허용한 오차보다 더 움직이지 않도록 부동소수점 래스터를 저장하고, `lerc_decode`는 이를 다시 읽습니다. 이 예시는 65,536개 높이 하나하나에서 한계를 확인합니다.',
    'The same `lerc_computeCompressedSize`, `lerc_encode` and `lerc_decode` calls the C++ codec makes. JavaScript now allocates every buffer, copies the float32 bytes in and out as one character per byte, reads the `unsigned int` blob size back with `readNumberAt` and works out the error bound, one float32 step under 1 cm, itself. The version macros `LERC_VERSION_MAJOR`, `LERC_VERSION_MINOR` and `LERC_VERSION_PATCH` are imported as numbers.':
        'C++ 코덱이 하는 것과 같은 `lerc_computeCompressedSize`, `lerc_encode`, `lerc_decode` 호출입니다. 이제 JavaScript가 모든 버퍼를 할당하고, float32 바이트를 바이트당 한 문자로 복사해 넣고 꺼내며, `unsigned int` 블롭 크기를 `readNumberAt`으로 다시 읽고, 오차 한계(1 cm보다 float32 한 단계 작은 값)도 직접 계산합니다. 버전 매크로 `LERC_VERSION_MAJOR`, `LERC_VERSION_MINOR`, `LERC_VERSION_PATCH`는 숫자로 가져옵니다.',
    "Read a blob's header without decoding it": '디코딩하지 않고 블롭의 헤더 읽기',
    '`lerc_getBlobInfo` answers from the header alone: size, data type, bands, valid pixels, the value range and the largest error the encoder allowed. A tile viewer uses it to size its buffers, or to skip an empty tile, before decoding. The blob comes from the codec in the first example, which asks for one float32 step less than 10 cm.':
        '`lerc_getBlobInfo`는 헤더만으로 답합니다. 크기, 데이터 유형, 밴드, 유효 픽셀, 값 범위, 그리고 인코더가 허용한 최대 오차입니다. 타일 뷰어는 디코딩하기 전에 이를 써서 버퍼 크기를 정하거나 빈 타일을 건너뜁니다. 블롭은 첫 번째 예시의 코덱에서 오며, 그 코덱은 10 cm보다 float32 한 단계 작은 값을 요청합니다.',
    'What the C++ wrapper packed into JSON, JavaScript reads straight from the two arrays `lerc_getBlobInfo` fills: an `unsigned int[11]` and a `double[3]` it allocates itself and reads one number at a time with `readNumberAt`, in the order of `InfoArrOrder` and `DataRangeArrOrder` in `Lerc_types.h`. Both lines print as in the C++ version.':
        'C++ 래퍼가 JSON으로 묶었던 것을 JavaScript는 `lerc_getBlobInfo`가 채우는 두 배열에서 바로 읽습니다. 직접 할당한 `unsigned int[11]`과 `double[3]`이며, `Lerc_types.h`의 `InfoArrOrder`와 `DataRangeArrOrder` 순서대로 `readNumberAt`으로 숫자를 하나씩 읽습니다. 두 줄 모두 C++ 버전처럼 출력됩니다.',
    'Keep integer data exact': '정수 데이터를 정확하게 유지하기',
    'Class maps and sensor counts must not change at all. With a `maxZError` of 0, LERC stores integers exactly (it raises 0 to 0.5, which rounds back to the same whole number) and float32 bit for bit. Here, a 12-bit sensor band in 16-bit pixels.':
        '분류 지도와 센서 카운트는 전혀 바뀌면 안 됩니다. `maxZError`가 0이면 LERC는 정수를 정확하게 저장하고(0을 0.5로 올리며, 이는 같은 정수로 다시 반올림됩니다) float32는 비트 단위로 그대로 저장합니다. 여기서는 16비트 픽셀에 담긴 12비트 센서 밴드입니다.',
    'A `maxZErr` of 0 through the same three calls, with data type 3 (`dt_ushort`), and the 16-bit values cross as their bytes. The C++ decoder read the type and the size from the blob header so it could decode any blob; this one already knows them and passes them straight to `lerc_decode`.':
        '같은 세 호출에 `maxZErr` 0과 데이터 유형 3(`dt_ushort`)을 쓰며, 16비트 값은 바이트로 넘어갑니다. C++ 디코더는 어떤 블롭이든 디코딩할 수 있도록 블롭 헤더에서 유형과 크기를 읽었지만, 이 예시는 이미 알고 있으므로 `lerc_decode`에 바로 넘깁니다.',
    'Leave out pixels that have no data': '데이터가 없는 픽셀 빼기',
    'Rasters mark gaps with a NoData value such as -9999. Stored as a height, it stretches the value range of every block it lands in. Passed as the validity mask (`pValidBytes` in `lerc_encode` and `lerc_decode`), it costs at most a bit per pixel, and decoding hands the mask back.':
        '래스터는 -9999 같은 NoData 값으로 빈 곳을 표시합니다. 높이로 저장하면 그 값이 들어간 모든 블록의 값 범위가 늘어납니다. 유효성 마스크(`lerc_encode`와 `lerc_decode`의 `pValidBytes`)로 넘기면 픽셀당 최대 1비트만 들고, 디코딩하면 마스크를 돌려받습니다.',
    'JavaScript builds the validity mask itself, a byte per pixel written with `writeBytes`, and `lerc_decode` fills a second one on the way back. Missing pixels decode as 0, so putting -9999 back is a JavaScript loop, and the error bound, one float32 step under 1 cm at the largest value each encode stores, is worked out in JavaScript too.':
        'JavaScript가 유효성 마스크를 직접 만들어 `writeBytes`로 픽셀당 한 바이트씩 쓰고, 돌아올 때는 `lerc_decode`가 두 번째 마스크를 채웁니다. 빠진 픽셀은 0으로 디코딩되므로 -9999를 되돌리는 것은 JavaScript 반복문이 하며, 오차 한계(각 인코딩이 저장하는 최댓값에서 1 cm보다 float32 한 단계 작은 값)도 JavaScript에서 계산합니다.',
    'A LERC command-line tool': 'LERC 명령줄 도구',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one compresses a float32 height grid within an error bound, reads the header back, then decodes and measures the largest difference.':
        'WASI에는 JavaScript 바인딩이 없습니다. 프로그램은 라이브러리를 링크하는 main()이며, .wasm 하나로 빌드해 wasmtime으로 실행합니다. 이 프로그램은 float32 높이 격자를 오차 한계 안에서 압축하고, 헤더를 다시 읽은 다음, 디코딩해 가장 큰 차이를 측정합니다.',
};
