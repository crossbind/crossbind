# Korean glossary

How the site speaks Korean (ko). Every Korean string follows it, and a new term is added here before a page uses it.
Microsoft's Korean Localization Style Guide (Microsoft Learn, Localization Style Guides: kor-kor-StyleGuide.pdf) sets
the register, the word order around placeholders and the counters; ko.react.dev's translation wiki
(github.com/reactjs/ko.react.dev, wiki/translate-glossary.md and wiki/best-practices-for-translation.md) is the base for
developer terms, and Microsoft's terminology (Microsoft Terminology Collection, KOREAN.tbx) fills in where it has none.

## Voice

- Prose is 합니다체, and an instruction to the reader ends in ~하세요, as ko.react.dev, ko.vuejs.org, ko.vite.dev,
  MDN's Korean pages and Apple's Korean site write, and as Microsoft's guide asks (~세요, never ~십시오, outside legal
  text): 「이 명령은 프로젝트에 crossbind를 추가합니다.」 「실행 버튼을 다시 누르세요.」 The honorific ~시~ stands in ~하세요 alone,
  never in 살펴보시면 or 사용하시는 (ko.react.dev's rule).
- The reader is never 당신, 여러분 or 우리: Korean leaves the subject out, as ko.react.dev and Microsoft's guide (4.1.9)
  do: 「앱을 빌드합니다」, never 「당신은 앱을 빌드합니다」. Where an owner is needed, 내 or 사용자의 names it: 「사용자의
  에이전트」.
- A control that acts in a tool is a noun, as an app's own buttons are: 실행, 복사, 초기화, 닫기, 로그인. A button or
  link that invites the reader is a noun in ~하기, as ko.react.dev's (학습하기, 시작하기) and Apple's (더 알아보기) are:
  시작하기, 가이드 읽기, 플레이그라운드에서 해 보기.
- Prose names a control by its label and what it is, as ko.react.dev writes 「Fork 버튼을 클릭하여」: 「실행 버튼을 다시
  누르세요.」 A product's own labels stay as the product shows them in English, its path joined by ›: 「Xcode의 Settings ›
  Accounts › Manage Certificates에서」.
- The line a reader pastes into their own agent, and the sample question beside it, are the reader's words to the
  agent, a friendly request in 해 줘, as Microsoft's guide asks of Copilot's prompts (5.3): 「{url}의 안내를 읽고 이
  프로젝트에 crossbind를 추가해 줘.」 Every other string keeps 합니다체.
- Korean nouns have no grammatical gender, and a person is never 그 or 그녀 unless a real person uses it (Microsoft's
  guide, 3): 「테스터」, 「개발자」, or the sentence leaves the person out.
- Code is never translated, its comments and strings included. Commands, file names, package names, API names and
  config keys stay as they are, and so does the hero's terminal.
- A particle follows the Korean reading of the word it joins, its final consonant choosing 은/는, 이/가, 을/를, 과/와
  and 으로/로: crossbind(크로스바인드)는, React를, Rust와, C++는 and C++를 (씨플러스플러스, as Microsoft's and MDN's
  Korean pages write it), npm(엔피엠)은, npm으로, wasm(와즘)을, GDAL(지달)은, GDAL로 (ㄹ takes 로), Electron(일렉트론)을, zlib(지립)은.
  Where the reading is unsure, a noun stands between: COOP/COEP 헤더를, `.lib` 값이, `std::unique_ptr` 타입을.
  Inline code takes the particle its reading asks for, as ko.react.dev writes (`useState`를, `initNative`를 호출합니다).
  A placeholder never takes a particle whose form follows the sound before it (은/는, 이/가, 을/를, 과/와, 으로/로),
  as its value is unknown: a noun stands between, 「{name} 라이브러리를」, 「{name} 파일을 삭제할까요?」, or the sentence is
  worded so the placeholder ends a phrase (「로그인한 계정: {name}」, 「버전 {version}」). A particle of one form (에, 에서,
  의, 도, 까지) may follow it: 「“{query}”에 해당하는」, 「npm의 {name}」.
- Words are spaced as the standard orthography (한글 맞춤법) spaces them; a compound technical term is spaced word
  by word, as the orthography allows: 헤더 파일, 개발 서버, 앱 스토어. No space stands between a Latin word, inline code
  or a number and the particle or counter that follows it: crossbind를, `crossbind.config.js` 파일에, 3개, 10초. A
  number keeps a space before a Latin unit symbol, as the site's code writes it: 1.2 MB, 32 B, 200 ms.
- Korean has one plural form: a counted noun's English singular and plural ({count} day, {count} days) both read
  {count}일. ko's plural rule has no `one`, so the site shows the plural entry, and the singular mirrors it. The plural
  suffix ~들 is left out where the sentence reads without it, as ko.react.dev and Microsoft's guide (4.1.8) advise:
  「아래 예시는 차이점을 보여 줍니다」, never 「예시들은 차이점들을」.
- A counted noun takes a counter after its number, joined to it, and the noun comes first, as Microsoft's guide
  writes (%d일, %d자): 개 for files, packages, libraries and other things (파일 3개); 줄 for lines; 행 for rows of a
  table; 건 for results, records and issues; 일, 시간, 분, 초 for time; 번 for times something happens; 자 for
  characters; 바이트 for bytes; 장 for images and tiles; 명 for people.
- A sentence with release data in it (a version, a count, the npm tag, a row only a published package brings) is a
  template in the page's source, `fill('…', values)`, and the catalog keys the template: translate the template, keep
  every placeholder, and translate the sentence a stable release shows as well as the beta one.
- Numbers keep the ko-KR grouping, as Intl writes them: 1,234, 12,345.6, 65%, 1.2 MB. Dates read 2026년 11월 30일, as
  Intl writes them, and 10월 27일 without a year. Punctuation is the English marks Korean shares: . , ? ! ( ) and “ ”
  for a quotation with ‘ ’ inside. Korean ends no sentence with a colon (ko.react.dev, Microsoft's guide 4.1.10): an
  English sentence that ends in one ends in a period, 「다음 예시를 보세요.」 A colon stays only between a label and its
  value (버전: 1.0) or a name and what it says of it, [빠른 시작](/guide/quick-start/): 같은 설정을 직접 하는 방법. The
  standard orthography has no semicolon: an English semicolon in prose becomes a period or a joining ending (~고,
  ~며), and a dash becomes a comma or parentheses. Korean uses fewer commas than English: none after an opening
  phrase such as 예를 들어 (ko.react.dev). The code's separators stay the site's default: ', ' between a list's items
  (웹, 모바일, 데스크톱), '; ' where the items hold commas themselves, ': ' after a label. An ellipsis is ….
- Lines break between words, never inside one: Korean pages set `word-break: keep-all` (`:lang(ko)` in
  landing/src/styles.css), as Apple's Korean site does on every page, and Toss, Kakao, Naver D2 and Samsung on theirs,
  where a browser's own rule would break between any two syllables (데스|크톱). A word wider than its box still breaks
  (`overflow-wrap: break-word`), so nothing spills.
- The headline reads "JavaScript를 위한\n크로스 플랫폼 도구 모음".
- The three claims are "기존 기술 스택 유지", "바인딩 없는 C++와 Rust" and "앱 스토어 출시".
- The editor's short label for Try in Playground, 해 보기, is joined by a no-break space too, so it keeps to one line
  in the hero's narrow tab bar at 320 pixels.
- An extension's or a package's one-line summary stays a noun phrase, as its English is.
- Upper case goes through the page's language (`toLocaleUpperCase(lang)`). Hangul has no case: an English label in
  capitals is plain Korean, and a Latin word inside it is upper-cased with it.
- A link to a guide page names the page as its Korean title does: [스레드와 워커](/guide/threads/).
- A comparison's title keeps "crossbind vs <tool>", as developers write and search it, a reason to pick a tool is a
  noun phrase ending in 경우: 「같은 앱을 휴대폰에서도 제공하려는 경우.」, and a table's Yes and No are 지원 and 미지원.
- Place names in sample data are the Korean names, as the National Institute of Korean Language writes them: 베이징,
  도쿄, 뭄바이, 이스탄불.
- Privacy, Terms and License are translated for information: each says 이 번역은 참고용이며 법적 효력은 영어 원문에
  있습니다. (DocumentPage, from the page's `bindingInEnglish`), and an instruction in them ends in ~하십시오, as
  Microsoft's guide asks of legal text; their dates and periods are translated as written. The MIT License has no
  official Korean translation; its copyright line keeps the notice and the names as written and says the rest as the
  footer does.
- Geist has no Hangul, and a Korean web font is several megabytes: a ko page names system fonts for it (`SCRIPT_FACES`
  in theme.js: Apple SD Gothic Neo, Malgun Gothic, Noto Sans KR, Noto Sans CJK KR), and its `lang` picks the Korean
  forms of the Han characters Chinese and Japanese share. No Chinese or Japanese font is in the stack.

## Terms

On first use the English stays in parentheses when a reader may know only it: 예측기(predictor). The parentheses go in
the first body sentence of a page that uses the term, never in a heading, a table cell or the page's description. A
term ko.react.dev keeps in English stays English: Hook, Effect, props, Promise.

| English | Korean |
|---|---|
| About panel (macOS) | About 패널 |
| accelerator (a menu item's) | 바로 가기 키 |
| access key (a storage's) | 액세스 키 |
| action sheet (Apple) | 액션 시트 |
| activity (Android's) | 액티비티 |
| addon (Node-API) | 애드온: Node-API 애드온 |
| advisory (a security one) | 보안 권고 |
| agent (coding) | 코딩 에이전트, 에이전트 |
| amplification (XML entities) | 증폭: 증폭 한도 |
| app | 앱; app platform: 앱 플랫폼; app store: 앱 스토어 |
| app delegate | 앱 델리게이트 |
| App Review, App Review Information | 앱 심사, 앱 심사 정보 |
| App Review, Data safety, required reason API (the stores' own names) | as written: 「Data safety」 CSV |
| Apple's user identifier (Sign in with Apple) | Apple이 발급한 사용자 식별자 |
| area of use (a CRS's) | 사용 영역 |
| artifact (a build's) | 결과물 |
| as is (a license's) | 「있는 그대로」: 「본 소프트웨어는 '있는 그대로' 제공되며」 |
| asset (a page's, a bundle's) | 에셋 (ko.vite.dev); a GitHub release's assets are 자산, as GitHub writes them |
| asset catalog | 에셋 카탈로그 |
| associated function (Rust's) | 연관 함수 |
| attack names (billion laughs, quadratic blowup) | as written: 「billion laughs 공격」 |
| attribute (Rust; a GIS feature's; XML) | 속성; 속성(attribute) on first use for Rust |
| Back (Android's) | 뒤로 버튼: 「Android의 뒤로 버튼」; a page takes it: 가로채다, and lets it go: 놓아주다 |
| balloon (a Windows notification) | 풍선 |
| band (a raster's) | 밴드 |
| base class | 기반 클래스 |
| bind, bound (a C++ or Rust name) | JavaScript에 바인딩하다: 「public 멤버는 JavaScript에 바인딩됩니다」 |
| binding | 바인딩: 「생성된 바인딩」 |
| blob | 블롭 |
| bound (a trait bound) | 바운드 |
| breaking change | 호환성이 깨지는 변경 |
| bridge (generated) | 브리지: 생성된 브리지 |
| browser engine, web engine | 브라우저 엔진, 웹 엔진 |
| bucket (R2's) | 버킷 |
| budget (an error budget) | 허용 오차 |
| buffer (memory) | 버퍼; in a title, 메모리: 「포인터와 메모리」 |
| build (verb) | 빌드하다 |
| build (noun) | 빌드; what it writes: 빌드 결과물 |
| build dependency, development dependency | 빌드 의존성, 개발 의존성 |
| build minutes (crossbind cloud's) | 빌드 시간 |
| bundle (a bundler's output), bundle id (Apple) | 번들, 번들 ID |
| bundler | 번들러 (ko.react.dev) |
| cache | 캐시 |
| callback | 콜백 |
| caret (a version requirement) | 캐럿 |
| Changelog | 변경 로그 |
| certificate, certificate signing request (CSR) | 인증서, 인증서 서명 요청(CSR) |
| channel (an extension's: `app:part`, opened by the app) | 채널: 「`app:part` 채널」 |
| check (one `crossbind doctor` runs); it passes | 검사; 통과: 「통과하면」 (VS Code, GitHub Docs) |
| checksum | 체크섬 |
| chroma subsampling | 크로마 서브샘플링 |
| cleartext (http) | 암호화되지 않은 http |
| client component (React) | 클라이언트 컴포넌트 |
| common name (a certificate's) | 일반 이름 |
| compile (noun), compiler | 컴파일, 컴파일러 |
| component | 컴포넌트 (ko.react.dev) |
| composition | 컴포지션 |
| config (a tool's) | 설정: 「도구의 설정」 |
| conformal, equal-area (projections) | 정각, 정적: 정각 도법, 정적 도법 |
| conformance | 적합성 |
| console | 콘솔 |
| constructor | 생성자 |
| consumer (a project that uses a library) | 라이브러리를 사용하는 프로젝트 |
| container | 컨테이너 |
| context menu | 상황에 맞는 메뉴 |
| contour lines | 등고선 |
| contract (an extension's) | 계약: 「확장 계약은 7입니다」 |
| contribution (to a channel) | 기여, as VS Code's Korean pages name an extension's: 「채널에 대한 기여」 |
| copyright notice, permission notice | 저작권 표시, 허가 표시 |
| coverage (GEOS, polygons that share borders) | 커버리지; (coverage) on first use |
| crash, crash report | 충돌, 충돌 보고서, as Apple and Microsoft write them |
| crate | 크레이트 |
| data files (assets) | 데이터 파일 |
| Data safety (Google Play's) | 데이터 보안 |
| datum, ellipsoid (a CRS's) | 측지 기준계, 타원체 |
| debug build, release build, dev build | 디버그 빌드, 릴리스 빌드, 개발 빌드 |
| debug symbols; stripped | 디버그 기호 (Play Console: 네이티브 디버그 기호); 기호를 제거한 |
| declarer (of a package or crate) | 선언자 |
| decompress | 압축을 풀다: 「압축하고 압축을 풉니다」 |
| dependency | 의존성 (ko.react.dev) |
| designated requirement (code signing) | 지정 요구 사항; (designated requirement) on first use |
| destructor | 소멸자 |
| dev server | 개발 서버 |
| Developer Mode (iOS) | 개발자 모드, as Apple writes it |
| device page (crossbind cloud's) | 기기 페이지 |
| devices (camera, microphone, location) | 장치; the phone or computer itself: 기기 |
| diamond (inheritance) | 다이아몬드 상속 |
| digest (a hash function's output) | 다이제스트; the function by its name: 다이제스트 알고리즘 |
| dictionary (compression) | 사전 |
| discriminant | 판별값 |
| Docs | 문서 |
| draft release | 릴리스 초안 |
| edge (where code runs) | 에지: 「서버와 에지」 |
| effect (React) | Effect, as ko.react.dev writes it |
| element (XML) | 요소 |
| encoding (text), code page | 인코딩, 코드 페이지 |
| entitlement | 인타이틀먼트 |
| entity (XML) | 엔티티: 외부 엔티티, 매개변수 엔티티 |
| entry (an extension's) | 진입점 |
| enum | 열거형: 「`GEOSBufCapStyles` 열거형」 |
| escape hatch | 탈출구 (ko.react.dev): 「SWIG의 탈출구 페이지」 |
| Example, Examples (the page) | 예시 (ko.react.dev; never 예제) |
| exception | 예외 |
| executable | 실행 파일 |
| execution alias (a Windows app's) | 실행 별칭 |
| exit code | 종료 코드 (VS Code) |
| export compliance (App Store Connect) | 수출 규정 준수 |
| extension | 확장, as VS Code and Microsoft's terminology name them (ko.react.dev's 확장 프로그램 is a browser's add-on) |
| extension point (Apple's) | 확장 지점 |
| extras (an intent's) | 엑스트라 |
| facade | 퍼사드 |
| fail closed | 실패하면 차단하다 |
| feature (a GIS vector record) | 피처 |
| fingerprint | 핑거프린트 |
| flag (compiler) | 플래그: 컴파일러 플래그 |
| flat binding ABI | 평면 바인딩 ABI |
| fluent (a method that returns `*this`) | 메서드 체이닝: 「메서드 체이닝용 `*this`」 |
| frame (zstd) | 프레임 |
| framework | 프레임워크 |
| free (a license's: "free under the MIT license") | 무료이자 자유로운, both, as the MIT license grants both: 「MIT 라이선스에 따라 무료로 자유롭게 사용할 수 있습니다」; beside "open source", 무료 alone: 「무료 오픈 소스」 |
| free (a price: a Free plan, a free Personal Team) | 무료 |
| free (memory) | 해제하다 |
| free function | 자유 함수 |
| full trust (a Windows app's) | 완전 신뢰: 「완전 신뢰 앱」 |
| function | 함수 |
| function-like macro | 함수형 매크로 |
| garbage collector | 가비지 컬렉터 |
| geodesic, rhumb line | 측지선, 항정선 |
| geospatial | 지리 공간, spaced as a compound term is: 「지리 공간 데이터」 |
| global shortcut | 전역 단축키 |
| glue (code) | 글루 코드 |
| glue code | 글루 코드 |
| graticule | 경위선망 |
| ground control point (GeoTIFF) | 지상 기준점 |
| Guide | 가이드 |
| handle (a native object's) | 핸들 |
| handler (a parser's callback) | 핸들러: 시작 핸들러 |
| Handoff, Restart Manager | stay in English |
| handshake (TLS) | 핸드셰이크 |
| hash | 해시 |
| header (a file format's: JPEG, gzip, a blob's) | 헤더: 「JPEG 헤더」 |
| header (C, C++) | 헤더 파일 |
| header (HTTP) | 헤더: COOP/COEP 헤더 |
| heap (memory) | 힙; the stack is 스택 |
| helpers (a module's) | 도우미 함수 |
| hillshade | 음영 기복 |
| holder (of a role) | 맡은 확장: 「`page-downloads`를 맡은 확장」 |
| hook | 훅; a React Hook stays Hook, as ko.react.dev writes it |
| idempotent | 멱등 |
| identity (an app's) | 식별 정보 |
| image (a container's) | 이미지: 툴체인 이미지 |
| host (the app's native side) | 호스트 |
| host (a server that serves the site) | 서버 |
| host (a URL's part) | 호스트 |
| hot reload | 핫 리로드 |
| import (verb) | 가져오다; the statement is `import` |
| inspect element | 요소 검사 |
| installer | 설치 프로그램 |
| issue (GitHub) | 이슈: 「이슈를 생성합니다」 |
| job (a CI workflow's) | 작업 |
| keychain | 키체인 |
| keystore | 키 저장소 |
| known issues | 알려진 문제 |
| launch screen | 실행 화면 |
| launcher (a program that starts another) | 런처 |
| layer (GIS) | 레이어 |
| legacy provider (OpenSSL) | legacy 프로바이더, as OpenSSL names it |
| lesson (the tutorial's) | 단계: 「crossbind 자습서 {number}단계」 |
| liability, liable | 책임, 책임을 지다 |
| library | 라이브러리 |
| link (native code), linker | 링크, 링커 |
| listing (a store's) | 스토어 등록정보, as Google Play Console names it |
| loader (JavaScript) | 로더: JavaScript 로더 |
| lock file | 잠금 파일 |
| log (what a program writes) | 로그; a log callback: 로그 콜백 |
| machine (where a developer works) | 컴퓨터: 「Docker가 있는 모든 컴퓨터」 |
| macro | 매크로 |
| main export (a package's) | 메인 내보내기 (기본 내보내기 is the default export) |
| main process (a desktop app's) | 메인 프로세스 |
| menu bar | 메뉴 막대 |
| menus of macOS: App, Edit, View, Window | 앱, 편집, 보기, 윈도우 |
| message box | 메시지 상자 |
| metadata | 메타데이터 |
| mount | 마운트 (ko.react.dev) |
| multithreaded, single-threaded | 멀티스레드, 싱글 스레드 |
| mutex | 뮤텍스 |
| namespace (XML) | 네임스페이스 |
| native | 네이티브 (Microsoft's 원시 reads as primitive) |
| native view | 네이티브 뷰 |
| no-data (a raster's) | no-data, as written: 「no-data 값」 |
| notarize (Apple) | 공증 |
| notices (the license texts an app carries) | 라이선스 고지 |
| optional (`std::optional`) | optional: 「오류와 optional」 |
| optional peer (dependency) | 선택적 피어 의존성 |
| out-parameter | 출력 매개변수 |
| output (a run's) | 출력 |
| overlay (GEOS: intersection, union, difference) | 오버레이 |
| overload | 오버로드 |
| override layer | 계층: 「계층 1」 |
| override point | 재정의 지점 |
| overview (a raster's) | 오버뷰 |
| package | 패키지 |
| packager (an extension's: it makes a form, as a `.dmg` or an MSIX package, from an output) | 패키저 |
| page thread | 페이지 스레드 |
| page update, update of the page | 페이지 업데이트 |
| parameter | 매개변수 (ko.react.dev) |
| parse, parser | 파싱하다, 파서 |
| part (an app's, `app:part`) | 부분, as the mobile page names an extension's `ios` part: 「앱의 네이티브 부분」 |
| peer dependency | 피어 의존성 |
| plain Rust | 일반 Rust |
| playground | 플레이그라운드, the page's name too, as Microsoft's terminology and TypeScript's Korean site name one; its address stays /ko/playground/ |
| playbook (docs/playbooks) | playbook |
| plugin | 플러그인 (ko.react.dev) |
| pointer | 포인터; a Git LFS pointer file: Git LFS 포인터 파일 |
| port (a crossbind port) | Not used since ADR-0021 (8 Dec 2026): 라이브러리, "crossbind 라이브러리" where it must be told from another's. The guide page "Prebuilt libraries" is 미리 빌드된 라이브러리. |
| port (a library's port to another language) | 포트: 「zlib의 JavaScript 포트인 pako」 |
| post-quantum | 양자 내성 |
| prebuilt | 미리 빌드된; a package's prebuilt, a noun: 미리 빌드된 버전; as a label: 미리 빌드됨 |
| predicate | 조건식 |
| predictor (compression) | 예측기; (predictor) on first use |
| prerelease | 프리릴리스 |
| preview (an app's, crossbind cloud's) | 미리 보기 |
| principal class | 주 클래스 |
| private key, public key | 개인 키, 공개 키 |
| procedural macro | 절차적 매크로 |
| production | 프로덕션: 프로덕션 환경 |
| production track, testing track | 프로덕션 트랙, 테스트 트랙 |
| progressive, baseline (JPEG) | 프로그레시브, 베이스라인 |
| projection, projected CRS | 투영, 투영 좌표계 |
| promise | Promise |
| prompt (the line a reader pastes into their agent) | the reader's own words to the agent, in 해 줘: 「{url}의 안내를 읽고 이 프로젝트에 crossbind를 추가해 줘.」; the word itself: 프롬프트 |
| property | 프로퍼티 (ko.react.dev) |
| provenance (npm) | 출처 증명 |
| provider (an identity's) | 공급자 |
| publish (to an app store) | 게시하다: 「앱 스토어에 게시합니다」; npm too |
| public (a package's headers or API) | 공개: 「공개 헤더」; public and private stay as C++ keywords for members |
| quick actions (an app's) | 빠른 동작 |
| recipe | 레시피 |
| registry (npm, crates.io, container images) | 레지스트리; a container image registry: 컨테이너 레지스트리 |
| release (a version) | 버전 |
| release (putting one out), GitHub release | 릴리스; GitHub Release |
| release notes | 릴리스 노트 |
| release train | 릴리스 트레인 |
| relief, shaded relief | 기복, 음영 기복 |
| remote (Conan's) | 원격 저장소 |
| render | 렌더링하다 (ko.react.dev) |
| repository | 저장소 |
| reproject, reprojection | 재투영 |
| resolver | 리졸버 |
| revision (a recipe's) | 리비전 |
| revocation | 폐기 |
| right click | 마우스 오른쪽 버튼 클릭; short: 오른쪽 클릭 |
| roaming folder (Windows) | 로밍 폴더 |
| rollout, staged rollout | 출시, 단계적 출시, as Google Play Console names them |
| round trip (to the worker) | 왕복 |
| route (an extension's) | 라우트 |
| runner | 러너 |
| runtime (where code runs: a browser, Node.js) | 실행 환경 |
| runtime (the layer, run time) | 런타임 |
| Runtime API (the page) | Runtime API |
| sample (the playground's) | 샘플; the Samples menu reads 샘플 |
| sandbox | 샌드박스; App Sandbox as Apple names it |
| SBOM | SBOM |
| scene (UIKit's) | 씬 |
| scope (a token's) | 범위 |
| secret (CI) | 시크릿 |
| second (a run's time) | 초: 「1.2초」 |
| secure context | 보안 컨텍스트 |
| self-signed | 자체 서명 |
| served origin | 제공되는 출처 |
| service account | 서비스 계정 |
| ship | 배포하다; files a package carries: 포함하다 |
| sign in, sign out | 로그인, 로그아웃 |
| sign-in (a way to sign in: GitHub, Apple) | 로그인 방법 |
| signing identity | 서명 ID |
| silent push | 사일런트 푸시 |
| skill | 스킬 |
| slice (Rust) | 슬라이스 |
| sliver (a thin gap or overlap) | 슬리버; (가늘고 긴 틈이나 겹침) on first use |
| slot (a pointer's, a module's) | 슬롯: 포인터 슬롯 |
| snapshot (a preview's web build) | 스냅샷 |
| spatial index, spatial filter | 공간 인덱스, 공간 필터 |
| spec (a Nitro Module's) | 명세: 「TypeScript 명세」; 명세(spec) on first use |
| specifier (an import's) | 모듈 지정자 (MDN) |
| stack (memory) | 스택 |
| staged rollout | 단계적 출시 |
| start at login | 로그인 시 자동 실행 |
| static export (Next.js) | 정적 내보내기 |
| status tray (Linux) | 시스템 트레이 |
| store (Conan's package store) | 패키지 저장소 |
| store listing | 스토어 등록정보 |
| store review | 스토어 심사 |
| stream (data) | 스트림 |
| streaming compile (wasm) | 스트리밍 컴파일 |
| string | 문자열 |
| struct (C, C++) | 구조체: 「C 구조체」; a class is 클래스 |
| structured cloning | 구조화된 복제 |
| sublicense | 재라이선스 |
| submission (a store's) | 제출 |
| suspend (JSPI) | 일시 중단 |
| symbol (a linker's) | 심벌 |
| tarball | tarball |
| target | 타깃 |
| template (C++) | 템플릿 |
| template (create-crossbind) | 템플릿: 「템플릿으로 시작하기」 |
| tester | 테스터 |
| third-party | 서드 파티 (ko.react.dev) |
| thread, main thread | 스레드, 메인 스레드 |
| tiepoint (GeoTIFF) | 타이포인트 |
| tile (an image's, a map's) | 타일 |
| token | 토큰 |
| tool (a project's: Vite, Rsbuild, webpack…) | 도구: 「프로젝트의 도구」 |
| toolchain | 툴체인 |
| track (Google Play) | 트랙: 테스트 트랙, 내부 테스트, 프로덕션 트랙 |
| track (GPS, GPX) | 트랙; a route is 경로, a waypoint 웨이포인트 |
| transliterate | 음역하다 |
| Try it (the tutorial's) | 해 보기: 「플레이그라운드에서 해 보기」 |
| Turkish (the language) | 튀르키예어, as the National Institute of Korean Language writes Türkiye |
| Tutorial | 자습서 (ko.react.dev, Microsoft) |
| typed array | 형식화 배열 |
| umbrella package | 엄브렐라 패키지 |
| union (C) | 공용체: 「`PJ_COORD` 공용체」 |
| upload, upload key | 업로드, 업로드 키 |
| updater | 업데이터 |
| upstream | 업스트림 |
| user | 사용자 (ko.react.dev; never 유저) |
| user activity (Apple's) | 사용자 활동 |
| variadic | 가변 인자 |
| variadic function | 가변 인자 함수 |
| variant (a library's) | 변형 |
| viewshed | 가시권 |
| warning; problem (what a check finds) | 경고; 문제 (VS Code) |
| warranty | 보증 |
| watch (files, a dev server's) | 감시하다 |
| webview (the system's) | 웹뷰: 「시스템 웹뷰」 |
| well-formed (XML) | 올바른 형식: 올바른 형식의 XML |
| worker runtime, direct runtime | 워커 런타임, 직접 실행 런타임 |
| worker, worker mode | 워커, 워커 모드; `useWorker` and Web Worker as written |
| workflow (CI's) | 워크플로 |
| workflow, job (GitHub Actions) | 워크플로, 작업 |
| workspace (npm, pnpm) | 워크스페이스 |
| workspace root | 워크스페이스 루트 |
| zoom (a page's) | 확대/축소 |

## Release notes

A translated note, releases/crossbind/ko/<version>.md, keeps its English block for block: the same headings,
paragraphs, list items and code blocks, and each inline code span and link target as written (test/changelog.test.mjs
checks). A bold lead-in is translated with its sentence. The headings read:

| English | Korean |
|---|---|
| Highlights | 주요 내용 |
| Breaking changes | 호환성이 깨지는 변경 사항 |
| Migration notes | 마이그레이션 안내 |
| Fixes | 수정 사항 |
| Known limitations | 알려진 제한 사항 |
| None. / None known. | 없음. / 알려진 제한 사항이 없습니다. |
| What is in it, Upgrading (entries before the notes) | 포함된 내용, 업그레이드 |
| Patch changes | 패치 변경 사항 |
| Note on versions | 버전 관련 참고 |
| For extension authors | 확장 작성자를 위한 안내 |
| Reference: (a lead-in) | 참고: |

A subheading reads as its term does: 포트, 이미지, 앱, 바인딩. A sentence several notes carry, as a known limitation
does from release to release, reads the same in each.
