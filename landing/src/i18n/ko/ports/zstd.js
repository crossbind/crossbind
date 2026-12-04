// The Zstandard library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Korean,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Zstandard: 'Zstandard',
    'Compress and decompress a buffer': '버퍼 압축과 압축 해제',
    'The two calls most zstd code makes: ZSTD_compress, and ZSTD_decompress with the original size read back from the frame.':
        '대부분의 zstd 코드가 하는 두 호출. ZSTD_compress, 그리고 프레임에서 다시 읽은 원래 크기로 푸는 ZSTD_decompress입니다.',
    'The same two calls on `zstd.h` as zstd ships it. What the C++ did for you is now yours: size and allocate each buffer (`allocBuffer` memory is released with its handle), copy bytes in and out as one character per byte, and check every return with `ZSTD_isError`. `ZSTD_getFrameContentSize` returns an `unsigned long long`, so it arrives as a BigInt.':
        'zstd가 배포하는 그대로의 `zstd.h`에서 같은 두 호출을 합니다. C++가 대신 해 주던 일은 이제 직접 해야 합니다. 각 버퍼의 크기를 정해 할당하고(`allocBuffer` 메모리는 핸들과 함께 해제됩니다), 바이트당 한 문자로 바이트를 복사해 넣고 꺼내며, 모든 반환값을 `ZSTD_isError`로 확인합니다. `ZSTD_getFrameContentSize`는 `unsigned long long`을 반환하므로 BigInt로 도착합니다.',
    'Stream a file through zstd': 'zstd로 파일 스트리밍하기',
    'For data you should not hold in one buffer: ZSTD_compressStream2 and ZSTD_decompressStream work file to file in 128 KB steps.':
        '버퍼 하나에 담으면 안 되는 데이터를 위해, ZSTD_compressStream2와 ZSTD_decompressStream이 128 KB 단위로 파일에서 파일로 작업합니다.',
    'The same two loops on `ZSTD_compressStream2` and `ZSTD_decompressStream`. `ZSTD_inBuffer` and `ZSTD_outBuffer` cross with their fields: `src` and `dst` take `allocBuffer` handles, kept while zstd uses them, and zstd moves `pos` as it reads and writes. `fread` and `fwrite` are not in `zstd.h`, so the log stays a JavaScript string: each step copies the next 128 KB slice into the input buffer and reads `pos` bytes back out of the output buffer.':
        '`ZSTD_compressStream2`와 `ZSTD_decompressStream`에서 같은 두 반복문을 돌립니다. `ZSTD_inBuffer`와 `ZSTD_outBuffer`는 필드와 함께 넘어갑니다. `src`와 `dst`는 zstd가 쓰는 동안 유지되는 `allocBuffer` 핸들을 받고, zstd는 읽고 쓰는 만큼 `pos`를 옮깁니다. `fread`와 `fwrite`는 `zstd.h`에 없으므로 로그는 JavaScript 문자열로 남습니다. 각 단계는 다음 128 KB 조각을 입력 버퍼에 복사하고, 출력 버퍼에서 `pos` 바이트만큼 다시 읽어 냅니다.',
    'Choose a level, a checksum and a window': '수준, 체크섬, 윈도 고르기',
    'A context set up with ZSTD_CCtx_setParameter decides what every frame it writes looks like; ZSTD_getFrameHeader reads the choices back.':
        'ZSTD_CCtx_setParameter로 설정한 컨텍스트가 그것이 쓰는 모든 프레임의 모양을 정하며, ZSTD_getFrameHeader가 그 선택을 다시 읽습니다.',
    'Setting parameters and compressing work the same way; enum values cross one member at a time (`await ZSTD_cParameter.ZSTD_c_windowLog`). Reading the choices back does not: `ZSTD_getFrameHeader` is behind `ZSTD_STATIC_LINKING_ONLY`, so JavaScript gets the content size but not the window or the checksum flag.':
        '매개변수 설정과 압축은 같은 방식으로 동작하며, 열거형 값은 멤버 하나씩 넘어갑니다(`await ZSTD_cParameter.ZSTD_c_windowLog`). 선택을 다시 읽는 것은 다릅니다. `ZSTD_getFrameHeader`는 `ZSTD_STATIC_LINKING_ONLY` 뒤에 있으므로, JavaScript는 콘텐츠 크기는 받지만 윈도와 체크섬 플래그는 받지 못합니다.',
    'Compress small messages with a dictionary': '사전으로 작은 메시지 압축하기',
    'Train once with ZDICT_trainFromBuffer, digest it once with ZSTD_createCDict and ZSTD_createDDict, then compress every message against it.':
        'ZDICT_trainFromBuffer로 한 번 학습하고, ZSTD_createCDict와 ZSTD_createDDict로 한 번 처리한 다음, 모든 메시지를 그 사전으로 압축하세요.',
    '`ZDICT_trainFromBuffer` takes the sample sizes as a `size_t` array, written here as little-endian 32-bit numbers because `size_t` is 4 bytes in wasm32 (8 on a 64-bit phone). Contexts and dictionaries are freed by hand.':
        '`ZDICT_trainFromBuffer`는 샘플 크기를 `size_t` 배열로 받으며, 여기서는 리틀 엔디언 32비트 숫자로 씁니다. wasm32에서 `size_t`는 4바이트이기 때문입니다(64비트 휴대폰에서는 8바이트). 컨텍스트와 사전은 직접 해제합니다.',
    'A zstd command-line tool': 'zstd 명령줄 도구',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams files through zstd in 128 KB steps.':
        'WASI에는 JavaScript 바인딩이 없습니다. 프로그램은 라이브러리를 링크하는 main()이며, .wasm 하나로 빌드해 wasmtime으로 실행합니다. 이 프로그램은 128 KB 단위로 zstd를 거쳐 파일을 스트리밍합니다.',
};
