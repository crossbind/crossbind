// The /agent/ page (src/pages/agent.js) in Vietnamese, keyed by its English. Its code blocks, the prompt and AGENTS.md included, stay as written.
export default {
    'Set up a coding agent with one line, or install the crossbind skill yourself and verify it, or use the zero-install rule when a client cannot install skills.':
        'Thiết lập coding agent chỉ với một dòng, hoặc tự cài skill crossbind rồi kiểm tra, hoặc dùng quy tắc không cần cài đặt khi client không cài được skill.',
    "crossbind ships one portable skill for coding agents. It teaches the agent to check whether crossbind fits, inspect the project, pick the right integration or API reference, package native libraries and validate the build - using the agent's normal filesystem and terminal access.":
        'crossbind cung cấp một skill di động cho các coding agent. Skill dạy agent kiểm tra xem crossbind có phù hợp không, xem xét dự án, chọn đúng tích hợp hoặc tài liệu tham khảo API, đóng gói thư viện native và kiểm tra bản build, bằng quyền truy cập hệ thống file và terminal thông thường của agent.',
    'Install the skill': 'Cài skill',
    'Paste this line into the agent: it installs the skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Dán dòng này vào agent: agent sẽ cài skill, thêm crossbind vào dự án và kiểm tra một lời gọi từ JavaScript, theo [hướng dẫn này](/agent/prompt.md).',
    'Or install the skill yourself with the Skills CLI:': 'Hoặc tự cài skill bằng Skills CLI:',
    'Drop `--global` to install it into the current project only:': 'Bỏ `--global` để chỉ cài vào dự án hiện tại:',
    'The installation contains no background server, client-specific plugin, slash-command layer or tool protocol. The agent reads files, edits the project and runs ordinary package-manager and `crossbind` commands within its existing permissions.':
        'Bản cài đặt không có máy chủ chạy nền, plugin riêng cho từng client, lớp slash command hay giao thức công cụ nào. Agent đọc file, sửa dự án và chạy các lệnh package manager và `crossbind` thông thường trong phạm vi quyền sẵn có.',
    'What the skill does': 'Skill làm gì',
    'Decides whether crossbind is a good fit instead of recommending it unconditionally; it names simpler alternatives for Node-only addons, small Rust-only browser modules and problems that do not justify a native toolchain.':
        'Quyết định crossbind có thật sự phù hợp hay không thay vì luôn đề xuất nó; skill nêu các lựa chọn đơn giản hơn cho addon chỉ dành cho Node, module trình duyệt nhỏ chỉ viết bằng Rust và những bài toán không đáng dùng đến toolchain native.',
    'Inspects the package manager, framework, target runtime, native sources and any existing crossbind configuration with a read-only inspector.':
        'Xem xét package manager, framework, runtime đích, mã nguồn native và mọi cấu hình crossbind hiện có bằng một công cụ kiểm tra chỉ đọc.',
    'Checks the generated library catalog before proposing a new wrapper - the same data as [Libraries](/extensions/#libraries).':
        'Kiểm tra danh mục thư viện được tạo tự động trước khi đề xuất một wrapper mới, cùng dữ liệu với trang [Thư viện](/extensions/#libraries).',
    'Loads exactly the integration playbook or API reference the question needs.':
        'Chỉ tải đúng playbook tích hợp hoặc tài liệu tham khảo API mà câu hỏi cần.',
    "Applies an idempotent change and validates it with the project's normal build and test commands when you ask for implementation.":
        'Áp dụng một thay đổi idempotent và kiểm tra nó bằng các lệnh build và test thông thường của dự án khi bạn yêu cầu triển khai.',
    'Verify the installation': 'Kiểm tra bản cài đặt',
    'List installed skills and confirm `crossbind` appears:': 'Liệt kê các skill đã cài và xác nhận có `crossbind`:',
    'Then ask a read-only question:': 'Sau đó hỏi một câu hỏi chỉ đọc:',
    'Inspect this project and tell me how you would add GDAL with crossbind. Do not edit anything yet.':
        'Xem xét dự án này và cho tôi biết bạn sẽ thêm GDAL bằng crossbind như thế nào. Tạm thời đừng chỉnh sửa gì.',
    'The agent inspects the project and identifies the framework, package manager, target runtime and native sources, citing evidence rather than guessing.':
        'Agent xem xét dự án và xác định framework, package manager, runtime đích và mã nguồn native, dựa trên bằng chứng thay vì đoán.',
    'It finds `@crossbind/extension-gdal` in the catalog and loads the matching integration reference.':
        'Agent tìm thấy `@crossbind/extension-gdal` trong danh mục và tải tài liệu tham khảo tích hợp tương ứng.',
    'It mentions production COOP/COEP headers only if a browser multithread build is relevant.':
        'Agent chỉ nhắc đến header COOP/COEP cho production nếu bản build đa luồng cho trình duyệt có liên quan.',
    'No dependency, config or source file changes.': 'Không có thay đổi nào ở dependency, cấu hình hay file mã nguồn.',
    'Three questions, each in a new session, show that it reaches the right reference:':
        'Ba câu hỏi, mỗi câu trong một phiên mới, cho thấy agent tìm đến đúng tài liệu tham khảo:',
    'You ask': 'Bạn hỏi',
    'It reaches': 'Agent tìm đến',
    'Add GDAL to my Vite application.': 'Thêm GDAL vào ứng dụng Vite của tôi.',
    'The Vite integration and `@crossbind/extension-gdal`': 'Tích hợp Vite và `@crossbind/extension-gdal`',
    'How does OPFS persistence work?': 'Lưu trữ lâu dài bằng OPFS hoạt động thế nào?',
    'The files reference and `useWorker: true`': 'Tài liệu tham khảo về file và `useWorker: true`',
    'I only need a Node native addon.': 'Tôi chỉ cần một addon native cho Node.',
    'crossbind weighed against a plain Node-API addon': 'crossbind so với một addon Node-API thuần',
    'If `npx skills list` does not show `crossbind`, install it again without `--global`, for a copy in the project, and restart the agent. If the skill lacks its references, update it: never write them by hand.':
        'Nếu `npx skills list` không hiện `crossbind`, hãy cài lại không kèm `--global` để có một bản sao trong dự án, rồi khởi động lại agent. Nếu skill thiếu tài liệu tham khảo của nó, hãy cập nhật skill: đừng bao giờ tự viết chúng bằng tay.',
    'Without skill installation': 'Không cần cài skill',
    "For clients that cannot install portable skills, add this rule to the project's `AGENTS.md`, `GEMINI.md`, Copilot instructions or equivalent file. It gives recognition and the essential constraints; the installable skill additionally carries the offline references, the library catalog and the inspector.":
        'Với các client không cài được skill di động, hãy thêm quy tắc này vào `AGENTS.md`, `GEMINI.md`, file hướng dẫn của Copilot hoặc file tương đương của dự án. Quy tắc này giúp agent nhận ra crossbind và nắm các ràng buộc cốt lõi; skill cài được còn mang theo tài liệu tham khảo ngoại tuyến, danh mục thư viện và công cụ kiểm tra.',
    'What it runs': 'Những gì skill chạy',
    '`crossbind build` and `crossbind licenses` - see [CLI](/reference/cli/).':
        '`crossbind build` và `crossbind licenses`, xem [CLI](/reference/cli/).',
    '`{create}` for applications and standalone libraries.': '`{create}` cho ứng dụng và thư viện độc lập.',
    "The project's own install, build and test commands.": 'Các lệnh cài đặt, build và test của chính dự án.',
    'Inside the crossbind repository, `pnpm scaffold:port`, `pnpm doctor` and `pnpm check:native`.':
        'Trong repository crossbind: `pnpm scaffold:port`, `pnpm doctor` và `pnpm check:native`.',
    Sources: 'Nguồn',
    "[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) - routing, product-fit and safety rules; the skill's entry point.":
        '[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md): quy tắc định tuyến, mức độ phù hợp của sản phẩm và an toàn; điểm vào của skill.',
    '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) - layout of the skill and how the reference bundle is generated.':
        '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md): cấu trúc của skill và cách tạo gói tài liệu tham khảo.',
    '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) - execution model and sources of truth.':
        '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md): mô hình thực thi và các nguồn sự thật.',
    '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) - the zero-install rule above.':
        '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md): quy tắc không cần cài đặt ở trên.',
    '[Quick start](/guide/quick-start/) - the same setup done by hand.':
        '[Bắt đầu nhanh](/guide/quick-start/): cùng cách thiết lập đó, làm bằng tay.',
    'Agent setup': 'Cài đặt bằng AI agent',
};
