// The zstd demo apps (src/apps/zstd.jsx) in Korean, keyed by the English.
export default {
    file: '파일',
    directory: '디렉터리',
    symlink: '심벌릭 링크',
    hardlink: '하드 링크',
    other: '기타',
    'Per-record compressed sizes': '레코드별 압축 크기',
    'The first {count} held-out records: raw size (outline), zstd alone (grey), zstd with the dictionary (green).':
        '학습에서 뺀 처음 {count}개 레코드입니다. 원래 크기는 윤곽선, zstd만 쓴 크기는 회색, 사전을 함께 쓴 zstd 크기는 초록색입니다.',
    'A single JSON record barely compresses: there is too little of it to learn from. Train a dictionary on a thousand records and every new record compresses about four times further. The training runs here, in this tab; none of the JavaScript zstd packages we checked can train one.':
        'JSON 레코드 하나는 거의 압축되지 않습니다. 배울 내용이 너무 적기 때문입니다. 레코드 천 개로 사전을 학습시키면 새 레코드마다 약 네 배 더 압축됩니다. 학습은 여기, 이 탭에서 실행되며, 확인해 본 JavaScript zstd 패키지 중 사전을 학습시킬 수 있는 것은 없었습니다.',
    'TRAIN ON': '학습 데이터',
    DICTIONARY: '사전',
    LEVEL: '수준',
    'Drop the content size and dictionary ID from each frame': '각 프레임에서 콘텐츠 크기와 사전 ID 빼기',
    'Train and compress': '학습하고 압축하기',
    "The records look like a public API's user objects and are generated in the module, so the numbers are the same on every machine.":
        '레코드는 공개 API의 사용자 객체처럼 생겼으며 모듈 안에서 생성되므로, 어느 컴퓨터에서나 숫자가 같습니다.',
    'smaller, with the dictionary': '사전을 쓸 때 더 작음',
    'smaller, zstd alone': 'zstd만 쓸 때 더 작음',
    '{count} record, raw': '레코드 {count}개, 원본',
    '{count} records, raw': '레코드 {count}개, 원본',
    'zstd, one frame per record': 'zstd, 레코드당 프레임 하나',
    'zstd + the {size}-byte dictionary': 'zstd + {size}바이트 사전',
    'WHAT THE TRAINER KEPT': '학습기가 남긴 것',
    'Download the .zdict': '.zdict 내려받기',
    'Works with `zstd -D` and every zstd binding.': '`zstd -D` 옵션과 모든 zstd 바인딩에서 동작합니다.',
    'dictionary ID {id}': '사전 ID {id}',
    'trained in {ms} ms': '{ms} ms 만에 학습',
    'every record decoded back byte for byte': '모든 레코드가 바이트 단위까지 그대로 디코딩됨',
    'ROUND TRIP FAILED': '왕복 실패',
    'Train a dictionary to compare zstd with and without it, record by record.':
        '사전을 학습시켜 사전이 있을 때와 없을 때의 zstd를 레코드별로 비교하세요.',
    'Version two of a 1 MB dataset changes a few numbers and adds twenty records. zstd compresses it with version one as its dictionary, and the page wraps the result in RFC 9842 dcz framing: the Compression Dictionary Transport format Chrome decodes natively over HTTP.':
        '1 MB 데이터 세트의 버전 2는 숫자 몇 개를 바꾸고 레코드 20개를 추가합니다. zstd는 버전 1을 사전으로 삼아 이를 압축하고, 페이지는 결과를 RFC 9842 dcz 프레이밍으로 감쌉니다. Chrome이 HTTP에서 기본으로 디코딩하는 Compression Dictionary Transport 형식입니다.',
    '{value} (fast)': '{value} (빠름)',
    '{value} (smallest)': '{value} (가장 작음)',
    'Long-distance matching': '장거리 일치',
    'Build the update': '업데이트 만들기',
    'Both versions are generated in the module: v1 is 2,000 records, and v2 raises every fiftieth follower count and appends 20 records.':
        '두 버전 모두 모듈 안에서 생성됩니다. v1은 레코드 2,000개이고, v2는 50번째마다 팔로워 수를 올리고 레코드 20개를 덧붙입니다.',
    'to ship {size} B of v2': 'v2 {size} B를 보낼 때',
    'smaller than zstd alone': 'zstd만 쓸 때보다 작음',
    "v2 with this browser's gzip": '이 브라우저의 gzip으로 압축한 v2',
    'v2 with zstd -{level}': 'zstd -{level} 옵션으로 압축한 v2',
    'v2 with zstd -{level}, v1 as the dictionary': 'zstd -{level} 옵션과 v1 사전으로 압축한 v2',
    'dcz = 40-byte header (v1 sha-256 {sha}…) + {size}-byte zstd frame':
        'dcz = 40바이트 헤더(v1 sha-256 {sha}…) + {size}바이트 zstd 프레임',
    'decoded back to v2 byte for byte': '바이트 단위까지 그대로 v2로 디코딩됨',
    'VERIFY FAILED': '검증 실패',
    'Build the update to compare gzip, zstd, and zstd with the previous version as its dictionary.':
        '업데이트를 만들어 gzip, zstd, 그리고 이전 버전을 사전으로 쓴 zstd를 비교하세요.',
    'Open a Linux package, a backup or a dataset archive and list what is inside. zstd streams the file in 128 KB steps while the tar headers are read as they pass, so nothing is unpacked, and windows up to 1 GiB decode, far past the 32 MB that fzstd, the popular pure-JavaScript decoder, supports.':
        'Linux 패키지, 백업, 데이터 세트 아카이브를 열어 안에 든 것을 나열하세요. zstd가 파일을 128 KB 단위로 스트리밍하는 동안 tar 헤더는 지나가는 대로 읽히므로 아무것도 풀지 않으며, 최대 1 GiB의 윈도가 디코딩됩니다. 인기 있는 순수 JavaScript 디코더인 fzstd가 지원하는 32 MB를 훨씬 넘는 크기입니다.',
    'Open your own .zst': '내 .zst 파일 열기',
    "The sample is a three-file .tar.zst the module writes itself. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        '샘플은 모듈이 직접 쓰는, 파일 세 개짜리 .tar.zst입니다. 내 파일은 이 탭 안에 머뭅니다. 모듈의 메모리 내 파일 시스템에 마운트될 뿐, 업로드되지 않습니다.',
    window: '윈도',
    'not stored': '저장 안 됨',
    'content size': '콘텐츠 크기',
    checksum: '체크섬',
    plain: '일반',
    'files inside': '안에 든 파일',
    'not a tar archive': 'tar 아카이브 아님',
    'Show the first 2 KB': '처음 2 KB 보기',
    'FIRST 2 KB OF {name}': '{name} 파일의 처음 2 KB',
    'FIRST 2 KB': '처음 2 KB',
    '{size} B decoded in a stream': '스트림으로 {size} B 디코딩됨',
    'Open the sample, or a .zst or .tar.zst of your own, to see its frame header and what is inside.':
        '샘플이나 내 .zst, .tar.zst 파일을 열어 프레임 헤더와 안에 든 것을 확인하세요.',
};
