// The zlib library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Korean,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    zlib: 'zlib',
    'Compress and decompress a buffer': '버퍼 압축과 압축 해제',
    'The two calls most zlib code makes: compress2 at a chosen level, and uncompress with the original size the caller kept.':
        '대부분의 zlib 코드가 하는 두 호출. 고른 수준으로 압축하는 compress2와, 호출자가 보관한 원래 크기로 푸는 uncompress입니다.',
    'The same `compress2` and `uncompress` calls as the C++. JavaScript now allocates the buffers, copies bytes in and out as one character per byte, and passes each length as a `uLongf *`: a 4-byte handle that zlib reads as the room it has and overwrites with the size it used. `Z_OK` is a macro; imported by name, it binds as a number, read with `await` over the worker.':
        'C++와 같은 `compress2`와 `uncompress` 호출입니다. 이제 JavaScript가 버퍼를 할당하고, 바이트당 한 문자로 바이트를 복사해 넣고 꺼내며, 각 길이를 `uLongf *` 인수로 넘깁니다. zlib이 사용할 수 있는 공간으로 읽고 사용한 크기로 덮어쓰는 4바이트 핸들입니다. `Z_OK`는 매크로이며, 이름으로 가져오면 숫자로 바인딩되고, 워커를 거칠 때는 `await`로 읽습니다.',
    'Write a .gz that remembers its file name': '파일 이름을 기억하는 .gz 쓰기',
    'deflateInit2 with windowBits 15 + 16 writes gzip instead of zlib, and deflateSetHeader fills the header fields that gunzip -N restores. inflateGetHeader reads them back.':
        'windowBits를 15 + 16으로 준 deflateInit2는 zlib 대신 gzip 형식으로 쓰고, deflateSetHeader는 gunzip -N이 복원하는 헤더 필드를 채웁니다. inflateGetHeader가 이를 다시 읽습니다.',
    'The same calls as the C++, macros and constants included: `z_stream` and `gz_header` cross with their fields, so JavaScript fills `name`, `time` and `os` for `deflateSetHeader`, and after `inflateGetHeader` reads `time`, `done` and the name zlib copied into the buffer `name` points at. A pointer field keeps only the address of the `allocBuffer` handle it is given, so the handles stay in variables while zlib works, and each buffer has one zero byte more to end a C string. One inflating stream reads the header with `Z_BLOCK` and then the data, where the C++ opens a second one.':
        '매크로와 상수를 포함해 C++와 같은 호출입니다. `z_stream`과 `gz_header`는 필드와 함께 넘어가므로, JavaScript가 `deflateSetHeader`를 위해 `name`, `time`, `os`를 채우고, `inflateGetHeader` 후에는 `time`, `done`, 그리고 zlib이 `name`이 가리키는 버퍼에 복사한 이름을 읽습니다. 포인터 필드는 받은 `allocBuffer` 핸들의 주소만 보관하므로, zlib이 작업하는 동안 핸들을 변수에 유지하며, 각 버퍼에는 C 문자열을 끝내는 0바이트가 하나 더 있습니다. C++는 두 번째 스트림을 열지만, 여기서는 압축 해제 스트림 하나가 `Z_BLOCK`으로 헤더를 읽은 다음 데이터를 읽습니다.',
    'Stream a file through gzip': 'gzip으로 파일 스트리밍하기',
    'For data you should not hold in one buffer: the deflate() and inflate() loops of zpipe.c, the example that ships with zlib, work file to file in 64 KB steps.':
        '버퍼 하나에 담으면 안 되는 데이터를 위해, zlib과 함께 배포되는 예시인 zpipe.c의 deflate()와 inflate() 반복문이 64 KB 단위로 파일에서 파일로 작업합니다.',
    'The same `deflate()` and `inflate()` loops on a `z_stream`, whose fields cross: `next_in` and `next_out` take `allocBuffer` handles and `avail_in` and `avail_out` count down as zlib reads and writes. `fread` and `fwrite` are not in `zlib.h`, so the log stays a JavaScript string: each step copies the next 64 KB slice into the input buffer and reads what zlib wrote out of the output buffer.':
        '필드가 함께 넘어가는 `z_stream`에서 같은 `deflate()`와 `inflate()` 반복문을 돌립니다. `next_in`과 `next_out`은 `allocBuffer` 핸들을 받고, `avail_in`과 `avail_out`은 zlib이 읽고 쓰는 만큼 줄어듭니다. `fread`와 `fwrite`는 `zlib.h`에 없으므로 로그는 JavaScript 문자열로 남습니다. 각 단계는 다음 64 KB 조각을 입력 버퍼에 복사하고, zlib이 출력 버퍼에 쓴 것을 읽어 냅니다.',
    'Compress small messages with a preset dictionary': '미리 설정한 사전으로 작은 메시지 압축하기',
    'A short message has little to refer back to. Load earlier messages with deflateSetDictionary and inflateSetDictionary, and each new one compresses against them.':
        '짧은 메시지에는 되돌아가 참조할 것이 거의 없습니다. deflateSetDictionary와 inflateSetDictionary로 이전 메시지를 불러오면, 새 메시지는 그것을 기준으로 압축됩니다.',
    'The same calls as the C++ on a `z_stream`, which crosses with its fields: `next_in` and `next_out` take `allocBuffer` handles, kept while zlib uses them, and `avail_out` and `total_out` read back what zlib wrote. `deflateInit2` and `inflateInit2` are macros over `deflateInit2_` and `inflateInit2_`, and `Z_DEFLATED`, `Z_FINISH` and the other constants are macros too; imported by name, each binds, and over the worker a constant is read with `await` like any other value.':
        '필드와 함께 넘어가는 `z_stream`에서 C++와 같은 호출을 합니다. `next_in`과 `next_out`은 zlib이 쓰는 동안 유지되는 `allocBuffer` 핸들을 받고, `avail_out`과 `total_out`은 zlib이 쓴 것을 다시 읽습니다. `deflateInit2`와 `inflateInit2`는 `deflateInit2_`와 `inflateInit2_`를 감싼 매크로이며, `Z_DEFLATED`, `Z_FINISH`와 다른 상수도 매크로입니다. 이름으로 가져오면 각각 바인딩되며, 워커를 거칠 때 상수는 다른 값처럼 `await`로 읽습니다.',
    'Checksum data in pieces': '데이터를 조각으로 나눠 체크섬 계산하기',
    'crc32 and adler32 continue a running value across pieces, and crc32_combine and adler32_combine join the checksums of pieces computed separately.':
        'crc32와 adler32는 조각을 넘어 누적 값을 이어 가고, crc32_combine과 adler32_combine은 따로 계산한 조각의 체크섬을 합칩니다.',
    'The same four zlib functions. The C++ took strings; the C functions take a `const Bytef *` and a length, so each piece is copied into its own `allocBuffer` first. The length that `crc32_combine` and `adler32_combine` take is a 64-bit `z_off_t`, and a plain Number works for it.':
        '같은 zlib 함수 네 개입니다. C++는 문자열을 받았지만, C 함수는 `const Bytef *` 인수와 길이를 받으므로 각 조각을 먼저 각자의 `allocBuffer`에 복사합니다. `crc32_combine`과 `adler32_combine`이 받는 길이는 64비트 `z_off_t`이며, 일반 Number로 충분합니다.',
    'A gzip command-line tool': 'gzip 명령줄 도구',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one uses gzopen, gzwrite and gzread, the .gz file functions zlib ships, and streams in 64 KB steps.':
        'WASI에는 JavaScript 바인딩이 없습니다. 프로그램은 라이브러리를 링크하는 main()이며, .wasm 하나로 빌드해 wasmtime으로 실행합니다. 이 프로그램은 zlib이 제공하는 .gz 파일 함수인 gzopen, gzwrite, gzread를 쓰며 64 KB 단위로 스트리밍합니다.',
};
