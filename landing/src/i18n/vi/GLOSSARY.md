# Vietnamese glossary

How the site speaks Vietnamese. Every Vietnamese string follows it, and a new term is added here before a page uses it.

## Voice

Sources opened for these decisions, 4 Dec 2026: Microsoft's Vietnamese localization style guide
(aka.ms/vietnamese-styleguide, 60 pages), the Microsoft Terminology Collection's Vietnamese file (VIETNAMESE.tbx), Vue's
Vietnamese documentation (github.com/vuejs-translations/docs-vi: its quick start, introduction, tooling, plugins and
production deployment pages and its navigation) and vi.react.dev (its learn pages; unfinished, and not in React's list
of finished translations).

- Vietnamese, with the locale `vi` (Node 26, ICU 78): a point between thousands and a decimal comma, 1.234 and 12.345,6,
  65% with no space, and "30 tháng 11, 2026", as `Intl` writes a date.
- The reader is bạn, in lower case inside a sentence, as Microsoft's guide (2.2) and Vue's Vietnamese docs write it:
  "Với extension, bạn có thể kết nối công cụ bên thứ ba." A sentence names bạn only where it needs a subject, as
  Microsoft's guide (2.1.1, 4.1.15) shortens it ("Bạn nên thường xuyên sao lưu tệp", "Nếu còn sự cố"): a step is the
  bare verb ("Chạy lệnh sau:"), and hãy stands before a verb that answers a condition or closes a sentence to bạn ("Nếu
  chưa có, hãy cài Node.js trước."). A possessive follows its noun, "dự án của bạn", and is left out where the page
  already says whose. No vui lòng or xin outside an error that asks the reader to try again.
- A button, a link, a menu item and a demo's title are a verb or a short verb phrase, as Microsoft labels its controls
  (Lưu, Hủy, Chọn tất cả): Chạy, Sao chép, Đóng, Đặt lại, Đăng nhập, Đăng xuất, Bắt đầu, Thử, "Đọc hướng dẫn". A state is
  a word, not a sentence: "Đã sao chép", "Đang chạy…", "Đang tải…". Prose names a control in “ ”, as Vietnamese quotes a
  phrase (Microsoft's guide 4.1.14): "Nhấn “Chạy” lần nữa."
- Capitals as Vietnamese writes them, as Microsoft's guide (4.1.5) asks: a heading, a page's title, a button and a menu
  item capitalize their first word and proper names alone ("Bắt đầu nhanh", "Thread và worker", "Đọc hướng dẫn"), never
  every word.
- Vietnamese nouns have no grammatical gender, and the site names people by what they do: nhà phát triển, người dùng,
  người kiểm thử, người đóng góp. No anh, chị or em, which name an age and a sex; họ stands for people.
- Code is never translated, its comments and strings included. Commands, file names, package names, API names and config
  keys stay as they are, and so does the hero's terminal. A product's own label stays as the product shows it in
  English, in “ ”, a path's steps joined by ›: “Settings” › “Accounts” › “Manage Certificates”. An operating system's
  own places, which Windows and macOS show in Vietnamese, take those names: menu Bắt đầu, Cài đặt, Cài đặt hệ thống, thư
  mục Ứng dụng; a button among them is quoted: “Gỡ cài đặt”.
- English terms are written as Vue's Vietnamese docs write them, chosen by the maintainer on 4 Dec 2026 over the
  Microsoft Terminology Collection's: an everyday concept in Vietnamese (ứng dụng, thư viện, trình duyệt, dự án, lệnh,
  máy chủ, cài đặt, triển khai, phát hành, hàm, kiểu, lỗi), and the words Vietnamese developers write in English as
  they are (file, build, package, framework, plugin, bundler, cache, callback, hook, thread, worker, binding, runtime,
  dev server, production, dependency). Microsoft's entry decides a term neither use settles, for its own sense alone:
  its bộ đệm ẩn would rename the cache developers say, and its luồng a thread, so both stay English; its chứng chỉ,
  khóa riêng tư and đăng nhập are what developers say. A term stays in its English spelling and capitals, plain, never
  in italics or quotes: "file `crossbind.config.js`", "bản build cho production".
- Vietnamese puts the head noun first, and an English term takes Vietnamese word order: "package npm", "thư viện C++",
  "ứng dụng React", "module Wasm", "header HTTP", "file header C++". Nothing attaches to a word, so a name, inline code
  and a placeholder stand as they are; the sentence puts before them a noun that says what they are: "thư viện {name}",
  "hàm `initNative`", "lệnh `npm run build`".
- A sentence with release data in it (a version, a count, the npm tag, a row only a published package brings) is a
  template in the page's source, `fill('…', values)`, and the catalog keys the template: translate the template, keep
  every placeholder, and translate the sentence a stable release shows as well as the beta one.
- A count's noun is the same after every number, as Vietnamese has it and as CLDR's one category for `vi` (other) says:
  "0 file", "1 file", "1,5 giờ", "3 package". A number takes no các or những, and no classifier where the noun counts
  on its own ("3 file", "12 dòng", "2 thư viện"). The catalog's singular entry reads as its plural.
- Numbers and units: the `vi` locale's (1.234, 12.345,6, 65%), as Microsoft's guide (4.1.14) writes them. A version
  keeps its points (2.0.0-beta.85), and a year, a port or an EPSG code is not grouped. A size or a time is in the units
  the demos print, after a space, as Microsoft's guide (4.1.16) spaces a unit: "19,6 KB", "1,2 s", "12 ms". A
  coordinate pair is "{x}; {y}", as each number takes a decimal comma. A size in pixels is written as the English
  writes it: 1024 × 768, 4032×3024.
- Punctuation is English's, as Microsoft's guide (4.1.14) says, with no space before . , : ; ! ? and none inside
  parentheses; no comma before the và or hoặc that closes a list, as the guide asks and `Intl.ListFormat('vi')` writes
  it ("Web, Android và iOS"); quotation marks “ ” with ‘ ’ inside them, a sentence's period after the closing mark; a
  hyphen joins no Vietnamese words (Microsoft's guide: "Từ trái sang phải"); an em dash between clauses becomes a
  comma, a colon or parentheses, and a range keeps the en dash, unspaced (2024–2026). Where the code joins what it
  shows, Vietnamese writes as English does: ", " between a list's items and a description's parts, "; " where English
  puts a semicolon, ": " between a label and its value, ". " after a sentence and a space between words
  (`separatorsOf` in src/i18n/index.js).
- Geist's Vietnamese subset (Sans and Mono) is self-hosted in src/fonts.css with its unicode-range, so a page fetches it
  only where it shows Vietnamese letters (ă, ơ, ư, đ and the tone marks of U+1EA0–1EF9), about 4 kB a weight.
- The headline reads "Bộ công cụ đa nền tảng\ncho JavaScript".
- The three claims are "Giữ nguyên stack", "C++ và Rust không cần binding" and "Lên kho ứng dụng".
- Upper case goes through the page's language (`toLocaleUpperCase('vi')`), which keeps every tone mark: "NGUỒN CỦA BẠN".
- A link to a guide page names the page as its Vietnamese title does: "[Thread và worker](/guide/threads/)".
- A comparison's title keeps "crossbind vs <tool>", as developers write and search it, and a reason to pick a tool is a
  sentence about the reader: "Bạn muốn cùng một ứng dụng chạy được cả trên điện thoại."
- The prompt a reader pastes into their agent is the reader's own words to it: a polite request that starts with its
  verb, as Microsoft's guide (5.3) asks of Copilot prompts, with no pronoun: "Đọc và làm theo hướng dẫn tại {url} để
  thêm crossbind vào dự án này."
- Place names in sample data take the names Vietnamese writing gives them: Bắc Kinh, Mát-xcơ-va, Viên (Vienna), and
  every other as written (Tokyo, Mumbai, Istanbul, Cairo, Paris).
- Privacy, Terms and License are translated for information, the English being binding, which each page says: "Bản dịch
  này chỉ để tham khảo; văn bản tiếng Anh mới có giá trị ràng buộc."

## Terms

Every term Turkish decided, and the words the Vietnamese pages use most. An English term the column keeps is written
as it is, in Vietnamese word order.

| English | Vietnamese |
|---|---|
| access key (a storage's) | khóa truy cập |
| action sheet (Apple) | action sheet |
| addon (Node-API) | addon, the name Node.js gives it: "addon Node-API" |
| agent (coding) | AI agent; agent alone where the page already said AI agent, or where the English names a kind: "coding agent" |
| amplification (XML entities) | khuếch đại: "giới hạn khuếch đại" |
| app | ứng dụng (Microsoft, Vue) |
| App Group (Apple) | App Group, as Apple names it: "thư mục App Group" |
| App Review, TestFlight | as Apple names them: "sau App Review", "qua TestFlight" |
| app store | cửa hàng ứng dụng; a store by its name: App Store, Google Play, Microsoft Store |
| Apple Account | Tài khoản Apple, as Apple names it in Vietnamese |
| area of use (a CRS's) | phạm vi sử dụng |
| as is (a license's) | “nguyên trạng”: "ĐƯỢC CUNG CẤP “NGUYÊN TRẠNG”" |
| async function | hàm async: "hàm async của Rust" |
| attack names (billion laughs, quadratic blowup) | as written: "tấn công billion laughs" |
| attribute (Rust; a GIS feature's; XML) | thuộc tính (Microsoft); Rust's `#[…]`: attribute |
| Back (Android's) | nút Quay lại, as Android labels it in Vietnamese |
| band (a raster's) | band, as Vietnamese remote sensing writes it: "band 1" |
| bind, bound (a C++ or Rust name) | dùng được trong JavaScript; to make it so: đưa sang JavaScript: "Các thành viên public dùng được trong JavaScript". The reference, which names what binds, says có binding, and of what makes it tạo binding cho: "các class và hàm có binding", "`cpp()` tạo binding cho file header C và C++" |
| binding | binding: "binding và kiểu TypeScript được tạo tự động". Microsoft's liên kết and ràng buộc name the act of linking |
| blob | Blob |
| breaking (a change), major (a version) | không tương thích: "thay đổi không tương thích"; phiên bản major |
| bridge (generated) | cầu nối: "cầu nối được tạo tự động" |
| browser | trình duyệt (Microsoft, Vue) |
| browser engine, web engine | engine trình duyệt, engine web |
| bucket (R2's) | bucket |
| budget (an error budget) | sai số cho phép |
| buffer (memory) | buffer: Microsoft's bộ đệm reads as a cache |
| build (verb) | build: "build dự án" (Vue) |
| build (noun) | bản build: "bản build cho production" (Vue) |
| bundle (a bundler's output), bundle id (Apple) | bundle; Bundle ID, as Apple names it |
| bundler | bundler (Vue) |
| cache | cache; to cache: lưu vào cache |
| callback | callback |
| Changelog | Nhật ký thay đổi (Microsoft) |
| certificate, certificate signing request (CSR) | chứng chỉ, yêu cầu ký chứng chỉ (CSR) |
| channel (an extension's: `app:part`, opened by the app) | kênh: "kênh `app:part`"; a Google Play track is a kênh too, on its own pages |
| check (one `crossbind doctor` runs); it passes | kiểm tra; đạt (Android Developers) |
| checksum | checksum |
| chroma subsampling | lấy mẫu con sắc độ (chroma subsampling) |
| client component (React) | client component |
| code | code, as Vue writes it: "code C++"; mã nguồn for source code |
| codebase | bộ mã nguồn: "từ một bộ mã nguồn" |
| command | lệnh (Vue) |
| compile (noun), compiler | biên dịch, quá trình biên dịch; trình biên dịch (Microsoft) |
| config (a tool's) | cấu hình; its file is file cấu hình |
| conformal, equal-area (projections) | đồng góc, đồng diện tích |
| conformance kit, conformance app | bộ kiểm tra tuân thủ; ứng dụng kiểm thử conformance |
| console | console |
| constructor | constructor |
| consumer (a project that uses a library) | dự án dùng thư viện |
| container | container |
| contour lines | đường đồng mức |
| contract (an extension's, a role's) | hợp đồng |
| contribution (to a channel) | đóng góp |
| copyright notice, permission notice | thông báo bản quyền, thông báo cấp phép |
| coverage (GEOS, polygons that share borders) | coverage: "coverage, tập đa giác có chung ranh giới" on first use |
| crate | crate |
| data files (assets) | file dữ liệu |
| decompress | giải nén |
| dependency | dependency (Vue) |
| deploy | triển khai (Microsoft, Vue) |
| descriptor (a package's `crossbind.extension.js`) | descriptor |
| desktop entry (Linux) | desktop entry |
| destructor | destructor |
| desktop | desktop: "ứng dụng desktop" |
| dev server | dev server (Vue) |
| Developer Mode (iOS) | Chế độ nhà phát triển, as iOS names it in Vietnamese |
| digest (a hash function's output) | digest |
| dictionary (compression) | từ điển |
| disk image (macOS) | ảnh đĩa: "một ảnh đĩa chứa ứng dụng" |
| Docs | Tài liệu (Vue) |
| download | tải về (Microsoft's modern word) |
| effect (React) | effect |
| element (XML) | phần tử |
| emulator (Android) | trình mô phỏng; Apple's iOS Simulator keeps its name |
| encoding (text), code page | bảng mã, code page: "bảng mã UTF-8" |
| entitlement (Apple) | entitlement |
| entity (XML) | thực thể (entity) |
| entry (an extension's C++ entry function) | hàm entry |
| enum | enum |
| Env: (a CLI option's environment variable) | Biến môi trường: |
| error | lỗi |
| example | ví dụ (Vue) |
| exception | ngoại lệ (Microsoft) |
| executable | file thực thi |
| exit code | mã: "thoát với mã 1", as the page says of `licenses --check` |
| extension | extension, as plugin stays: "extension của crossbind" |
| feature (a GIS vector record) | đối tượng (feature) |
| file | file (Vue) |
| flag (compiler) | flag |
| flat binding ABI | ABI binding phẳng |
| frame (zstd) | frame |
| framework | framework (Vue) |
| free (a license's: "free under the MIT license") | miễn phí và tự do: "dùng miễn phí và tự do theo giấy phép MIT" |
| free (a price: a Free plan, a free Personal Team) | miễn phí |
| free (memory) | giải phóng |
| function | hàm |
| garbage collector | bộ thu gom rác (garbage collector) |
| geodesic, rhumb line | đường trắc địa, đường tà hành |
| global shortcut (a desktop app's) | phím tắt toàn cục |
| glue code; glue (the reference's word for it) | glue code; the reference's glue alone: phần code kết nối |
| graph (a build's dependencies) | đồ thị: "mọi nơi mà đồ thị link nó" |
| graticule | lưới kinh vĩ tuyến |
| Guide | Hướng dẫn (Vue) |
| handle (a native object's) | handle |
| handler (a parser's callback) | handler |
| handshake (TLS) | handshake TLS |
| hash | hash; hàm băm for the function |
| header (a file format's: JPEG, gzip, a blob's) | header: "header JPEG" |
| header (C, C++) | file header: "file header C++" |
| header (HTTP) | header HTTP; named ones: header COOP/COEP |
| heap (memory) | heap |
| held event | sự kiện được giữ lại |
| hillshade | bóng địa hình (hillshade) |
| Home Screen (iOS) | Màn hình chính, as iOS names it in Vietnamese |
| hook | hook |
| idempotent | idempotent |
| identity (an app's in a store, a signing identity) | danh tính |
| image (a container's) | image: "image container" |
| host (the app's native side) | host: "host native" |
| host (a server that serves the site) | máy chủ, hosting |
| hot reload | hot reload |
| import (verb) | import |
| installer | trình cài đặt |
| intent filter (Android) | intent filter |
| issue (GitHub) | issue, as GitHub names it: "mở issue" |
| key (an object's, a config file's, JSON's) | key: "các key trong `store.json`"; a cryptographic key is khóa |
| keychain | chuỗi khóa, as macOS names it in Vietnamese; the app is Truy cập Chuỗi khóa |
| known issues | vấn đề đã biết: "các vấn đề đã biết" |
| launcher (a program that starts another) | launcher |
| layer (GIS) | lớp |
| layer (the override hierarchy's) | tầng: "tầng cao nhất" |
| legacy provider (OpenSSL) | legacy provider |
| lesson, step (the tutorial's) | bài, bước |
| liability, liable | trách nhiệm pháp lý, chịu trách nhiệm |
| library | thư viện (Microsoft, Vue) |
| link (native code), linker | link, linker: "link thư viện tĩnh" |
| listing (a store's) | trang ứng dụng trên cửa hàng: "trang ứng dụng trên Google Play" |
| loader (JavaScript) | loader |
| log (what a program writes) | log |
| macro | macro |
| main export (a package's) | export chính |
| main process (a desktop app's) | main process |
| memory | bộ nhớ |
| menu bar (macOS) | thanh menu |
| metadata | metadata |
| method | phương thức |
| mobile | di động: "ứng dụng di động" |
| module | module |
| mount | mount |
| multithreaded, single-threaded | đa luồng, đơn luồng, as Vietnamese developers say them, though a thread stays thread |
| mutex | mutex |
| namespace (XML) | namespace |
| native | native (Vue): "thư viện native", "code native" |
| native view | view native: "view native của iOS" |
| notarize (Apple) | notarize: "notarize ứng dụng" |
| notices (the license texts an app carries) | thông báo giấy phép |
| notification service, share extension, widget (Apple app extensions) | as Apple names them; an Apple app extension is app extension, a crossbind one extension của ứng dụng |
| open source | mã nguồn mở |
| optional (`std::optional`) | `std::optional`, as written |
| origin (web) | origin: "origin của ứng dụng" |
| out-parameter | tham số đầu ra (out-parameter) |
| output (a run's) | đầu ra |
| overlay (GEOS: intersection, union, difference) | phép chồng lớp (overlay) |
| overload | overload |
| override (crossbind's) | override: "một override `functions.isEnabled`"; to override a value: ghi đè |
| overview (a raster's) | overview |
| package | package (Vue): "package npm" |
| packager (an extension's: it makes a form, as a `.dmg` or an MSIX package, from an output) | packager |
| page thread | thread của trang |
| page update, update of the page | bản cập nhật trang |
| parse, parser | phân tích (parse), parser |
| part (an app's, `app:part`) | phần: "phần native của ứng dụng" |
| passcode (iOS) | mật mã, as iOS names it in Vietnamese |
| performance | hiệu năng |
| plain Rust | Rust thuần |
| playground | Playground, chosen by the maintainer on 4 Dec 2026, as Vue's Vietnamese docs name theirs: the page's name, the navbar's label and a link to it ("Thử trong Playground"); its address stays /vi/playground/ |
| playbook (docs/playbooks) | playbook |
| plugin | plugin (Vue) |
| pointer | con trỏ (Microsoft) |
| port (a crossbind port) | Not used since ADR-0021 (8 Dec 2026): thư viện, "thư viện của crossbind" where it must be told from another's. The guide page "Prebuilt libraries" is "Thư viện build sẵn". |
| post-quantum | hậu lượng tử |
| prebuilt | build sẵn: "thư viện build sẵn"; the noun, a package's prebuilt: bản build sẵn |
| predictor (compression) | predictor |
| prerelease | bản prerelease |
| preview | bản xem trước (Microsoft); to preview: xem trước; a preview's gate: chốt kiểm soát |
| private key, public key | khóa riêng tư, khóa công khai |
| production | production (Vue): "bản build cho production" |
| progressive, baseline (JPEG) | progressive, baseline |
| project | dự án (Vue) |
| projection, projected CRS | phép chiếu, hệ tọa độ phẳng (projected CRS) |
| promise | promise |
| prompt (the line a reader pastes into their agent) | prompt; the prompt itself is a request to the agent that starts with its verb; the word itself: prompt |
| publish (to an app store) | phát hành: "phát hành lên App Store" |
| public (a package's headers or API) | public: "header public", "API public" |
| publisher (a store's extension) | publisher |
| quick action (iOS) | thao tác nhanh |
| Quit (macOS's command) | lệnh Thoát |
| recipe | recipe |
| registry (npm, crates.io, container images) | registry: "registry npm" |
| release (a version) | bản phát hành (Microsoft) |
| release (putting one out), GitHub release | phát hành; bản phát hành trên GitHub |
| release build | bản build release |
| release train | đợt phát hành (release train) |
| relief, shaded relief | địa hình, bóng địa hình |
| relink kit (LGPL) | bộ relink |
| repository | repository (Vue's repo); Microsoft's kho lưu trữ reads as storage |
| reproject, reprojection | chiếu lại, phép chiếu lại |
| resolve, reject (a promise) | resolve: "resolve với", "resolve thành"; bị reject |
| role, holder, owner, declarer (an extension's) | vai trò, bên giữ, bên sở hữu, bên khai báo; to take a role: đảm nhận vai trò |
| rollout, staged rollout | phát hành, phát hành theo giai đoạn, as Google Play Console writes it in Vietnamese |
| round trip (to the worker) | một lượt đi và về (round trip) |
| runner | runner (CI) |
| runtime (where code runs: a browser, Node.js) | runtime: "runtime JavaScript" |
| runtime (the layer, run time) | runtime; lúc chạy |
| Runtime API (the page) | Runtime API |
| sample (the playground's) | ví dụ |
| sandbox | sandbox; App Sandbox as Apple names it |
| SBOM | SBOM: "một SBOM" |
| scene (iOS) | scene |
| secret (CI) | secret |
| second (a run's time) | s, the SI symbol the demos print: "1,2 s" |
| secure context (web) | ngữ cảnh bảo mật (secure context) |
| self-signed | tự ký |
| server | máy chủ (Microsoft); English in a name: dev server, server component |
| service account | tài khoản dịch vụ, as Google Cloud writes it in Vietnamese |
| settings | cài đặt (Microsoft) |
| sheet (macOS: a dialog on a window) | sheet; iOS's export sheet: bảng xuất |
| ship | phát hành; for files a package carries, đi kèm |
| sign in, sign out | đăng nhập, đăng xuất (Microsoft) |
| sign-in (a way to sign in: GitHub, Apple) | đăng nhập: "đăng nhập bằng GitHub" |
| skill | skill: "skill crossbind" |
| slice (Rust) | slice |
| sliver (a thin gap or overlap) | khe hở hoặc chồng lấn mỏng (sliver) |
| slot (a pointer's, a module's) | slot |
| snapshot (a preview's web build) | snapshot |
| spatial index, spatial filter | chỉ mục không gian, bộ lọc không gian |
| spec (a Nitro Module's) | spec: "spec TypeScript" |
| specifier (an import's) | đường dẫn import (specifier) |
| stack (memory) | stack |
| start at login (a desktop app's) | khởi động cùng hệ thống |
| static export (Next.js) | static export |
| store (Conan's package store) | kho: "kho package" |
| store review | cửa hàng xét duyệt: "không cần cửa hàng xét duyệt" |
| stream (data) | stream; to stream: xử lý dạng stream |
| streaming compile (wasm) | biên dịch streaming (streaming compile) |
| string | chuỗi (string) |
| struct (C, C++) | struct |
| sublicense | cấp phép lại |
| submission (a store's) | bản gửi xét duyệt; to submit: gửi xét duyệt |
| tarball | tarball |
| target | target; a platform: nền tảng đích |
| taskbar (Windows) | thanh tác vụ, as Windows names it in Vietnamese |
| template (C++) | template |
| template (create-crossbind) | template |
| test | kiểm thử; a test file or suite: test |
| tester | người kiểm thử |
| third-party | bên thứ ba |
| thread, main thread, UI thread (Android) | thread, main thread, UI thread |
| tiepoint (GeoTIFF) | điểm nối (tiepoint) |
| tile (an image's, a map's) | tile |
| token | token |
| tool (a project's: Vite, Rsbuild, webpack…) | công cụ: "công cụ của dự án" |
| toolchain | toolchain |
| tooltip | tooltip |
| track (Google Play) | kênh, as Google Play Console writes it in Vietnamese: kênh thử nghiệm, kênh phát hành công khai |
| track (GPS, GPX) | track; a route is tuyến đường, a waypoint điểm tham chiếu (waypoint) |
| transliterate | chuyển tự |
| tray (the system's), status tray, notification area | khay hệ thống; Linux's status tray: khay trạng thái; Windows's notification area: vùng thông báo |
| Try it (the tutorial's) | Thử |
| Tutorial | Hướng dẫn tương tác, as Vue's Vietnamese docs name theirs |
| type | kiểu |
| union (C) | union |
| upload, upload key | tải lên, khóa tải lên (upload key) |
| updater | trình cập nhật |
| upstream | dự án gốc (upstream): "thư viện gốc" |
| user activity (Apple) | user activity |
| variadic | variadic |
| variant (a library's) | biến thể |
| version | phiên bản |
| viewshed | vùng nhìn thấy (viewshed) |
| warning; problem (what a check finds) | cảnh báo; vấn đề (Android Developers) |
| warranty | bảo đảm |
| webview (the system's) | webview: "webview của hệ thống" |
| well-formed (XML) | đúng cú pháp (well-formed) |
| worker, worker mode | worker, chế độ worker |
| workflow, job (GitHub Actions) | workflow, job |
| workspace (npm, pnpm) | workspace |
| workspace root | thư mục gốc của workspace |

## Release notes

| English | Vietnamese |
|---|---|
| Highlights | Điểm nổi bật |
| Breaking changes | Thay đổi không tương thích |
| Migration notes | Ghi chú chuyển đổi |
| Fixes | Sửa lỗi |
| Known limitations | Hạn chế đã biết |
| None. / None known. | Không có. / Chưa phát hiện. |
| What is in it, Upgrading (entries before the notes) | Nội dung, Nâng cấp |
