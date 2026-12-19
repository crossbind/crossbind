// The guide's "Extensions" page (src/guide/pages/using-extensions.js) in Vietnamese, keyed by its English.
export default {
    'What an extension of a crossbind app is, how to add, replace, leave out or write one, what it reaches and what the contract promises.':
        'Extension của một ứng dụng crossbind là gì, cách thêm, thay thế, bỏ đi hoặc viết một extension, những gì nó chạm tới được và những gì hợp đồng cam kết.',
    "Almost everything a crossbind app does beyond running your page and native code comes from npm packages: the dialogs, the menus, the updater, the installers, the store uploads. Yours use the same contract, so you can add to an app, replace a part or take one out. [The catalog](/extensions/) lists crossbind's own.":
        'Gần như mọi thứ một ứng dụng crossbind làm ngoài việc chạy trang và code native của bạn đều đến từ các package npm: hộp thoại, menu, trình cập nhật, trình cài đặt, tải lên cửa hàng. Extension của bạn dùng cùng hợp đồng đó, nên bạn có thể thêm vào ứng dụng, thay một phần hoặc bỏ một phần đi. [Danh mục](/extensions/) liệt kê các extension của crossbind.',
    'What an extension is': 'Extension là gì',
    "A package with three parts: a descriptor the build reads, native code the app's host compiles in, and functions your page imports. Below is a whole one, from `examples/app-extension`.":
        'Một package gồm ba phần: một descriptor mà bản build đọc, code native mà host của ứng dụng biên dịch vào, và các hàm mà trang của bạn import. Dưới đây là một extension hoàn chỉnh, từ `examples/app-extension`.',
    'The build reads the descriptor with your config and compiles the sources into the app. A call from the page goes by name, `starter.greet`, to the function the extension registered, with JSON values and bytes either way.':
        'Bản build đọc descriptor cùng cấu hình của bạn và biên dịch mã nguồn vào ứng dụng. Một lời gọi từ trang đi theo tên, `starter.greet`, tới hàm mà extension đã đăng ký, với giá trị JSON và byte theo cả hai chiều.',
    'Code that is the same everywhere goes in `app:part.sources`. What one platform needs goes under `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` or `app:part.android`, in Objective-C, Swift, Java or Kotlin where that is what the platform speaks.':
        'Code giống nhau ở mọi nơi được đặt trong `app:part.sources`. Những gì một nền tảng cần được đặt dưới `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` hoặc `app:part.android`, bằng Objective-C, Swift, Java hoặc Kotlin nếu đó là ngôn ngữ của nền tảng.',
    Descriptor: 'Descriptor',
    'Native code': 'Code native',
    'Page functions': 'Hàm của trang',
    'Your config': 'Cấu hình của bạn',
    'Your page': 'Trang của bạn',
    'Add one': 'Thêm một extension',
    '`crossbind add` installs the package with your package manager and lists it in your config. The next build compiles it in.':
        '`crossbind add` cài package bằng trình quản lý package của bạn và khai báo nó trong cấu hình của bạn. Lần build tiếp theo sẽ biên dịch nó vào.',
    "Only the extensions `extensions` lists are built in, with those they bring and the host's own; nothing loads at run time. An extension's options are its call's, as `shell({ openPath: ['logs'] })` gives the host's `shell` one.":
        "Chỉ các extension mà `extensions` khai báo được build vào, cùng những extension chúng kéo theo và các extension riêng của host; không có gì được tải lúc chạy. Tùy chọn của một extension là tùy chọn của lời gọi nó, như `shell({ openPath: ['logs'] })` trao một tùy chọn cho `shell` của host.",
    "A build checks each extension as the config loads, before anything compiles, and what they give together, as their Info.plist keys and Android manifests, as it writes each platform's project. In Docker it sees the project's workspace root, and a package linked in from outside it, as a sibling folder's, read-only.":
        'Quá trình build kiểm tra từng extension khi cấu hình được tải, trước khi biên dịch bất cứ thứ gì, và những gì chúng cùng cung cấp, như khóa Info.plist và manifest Android, khi ghi dự án của từng nền tảng. Trong Docker, nó thấy thư mục gốc của workspace của dự án và, ở chế độ chỉ đọc, package được liên kết từ bên ngoài, chẳng hạn từ một thư mục bên cạnh.',
    'Replace one': 'Thay thế một extension',
    "Each default holds roles. Take a role with `roles` and the default gives up that role alone: here `menu` keeps the menus and notifications while this extension answers `tray.set` and `tray.remove`, and the page's code stays as it is. The `page-*` extensions are roles too: a browser-like app takes `page-navigation` to decide where its pages go.":
        'Mỗi extension mặc định giữ các vai trò. Nhận một vai trò bằng `roles` thì extension mặc định chỉ nhường đúng vai trò đó: ở đây `menu` giữ các menu và thông báo trong khi extension này trả lời `tray.set` và `tray.remove`, và code của trang vẫn giữ nguyên. Các extension `page-*` cũng là vai trò: một ứng dụng kiểu trình duyệt nhận `page-navigation` để quyết định các trang của nó đi đâu.',
    "Or give an extension the name of a default other than a `page-*` one: it takes that default's whole place, with a warning. This is how to replace a store or an installer, with an extension named `google-play`, `dmg` and so on.":
        'Hoặc đặt cho một extension tên của một extension mặc định không thuộc nhóm `page-*`: nó sẽ thế chỗ hoàn toàn extension mặc định đó, kèm một cảnh báo. Đây là cách thay một cửa hàng hoặc một trình cài đặt, bằng một extension tên `google-play`, `dmg` và tương tự.',
    'Leave one out': 'Bỏ một extension',
    "Its native code, commands, stores and installers go with it. A setting that nothing would honor stops the build: `without: ['links']` beside `app({ urlSchemes })` is an error. Name unwanted packagers in `without` as well.":
        "Code native, lệnh, cửa hàng và trình cài đặt của nó cũng bị bỏ theo. Một cài đặt không có gì thực hiện sẽ dừng quá trình build: `without: ['links']` bên cạnh `app({ urlSchemes })` là lỗi. Hãy liệt kê cả các packager không mong muốn trong `without`.",
    'Write one': 'Viết một extension',
    'The template is the extension above, ready to rename; [Writing an extension](/guide/writing-an-extension/) takes it from a name to a publish. Publish it with the npm keyword `crossbind-extension` so others can [find it](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).':
        'Template là extension ở trên, sẵn sàng để đổi tên; [Viết extension](/guide/writing-an-extension/) dẫn nó từ một cái tên đến lúc phát hành. Hãy phát hành nó với từ khóa npm `crossbind-extension` để người khác có thể [tìm thấy nó](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).',
    'On the Extensions page': 'Trên trang Extension',
    'The [Extensions page](/extensions/) lists every package npm finds by the keyword `crossbind-extension` whose latest version takes `crossbind` as a peer dependency, as npm serves it when the site is built: its name, its description and its repository, none of its README and none of its code. Deprecating it on npm takes it off the page.':
        '[Trang Extension](/extensions/) liệt kê mọi package mà npm tìm thấy theo từ khóa `crossbind-extension` và có phiên bản mới nhất nhận `crossbind` làm peer dependency, đúng như npm trả về khi site được build: tên, mô tả và repository của nó, không có gì từ README và không có gì từ code của nó. Đánh dấu deprecated trên npm sẽ gỡ nó khỏi trang.',
    'Name the heading it goes under in its `package.json`, as `crossbind.category`: `geo`, `image`, `database`, `crypto`, `network`, `text` or `compression` for a library, `system`, `links` or `webview` for what an app does, `publishing` or `installers` for how it ships, `integrations`, `languages` or `sources` for a tool. Any other goes under Other.':
        'Ghi tiêu đề mà nó thuộc về trong `package.json` của nó, ở `crossbind.category`: `geo`, `image`, `database`, `crypto`, `network`, `text` hoặc `compression` cho một thư viện, `system`, `links` hoặc `webview` cho việc ứng dụng làm, `publishing` hoặc `installers` cho cách ứng dụng được phân phối, `integrations`, `languages` hoặc `sources` cho một công cụ. Mọi giá trị khác nằm dưới Khác.',
    '**Community** marks every package crossbind did not publish, which crossbind does not review.':
        '**Cộng đồng** đánh dấu mọi package không do crossbind phát hành, mà crossbind không xét duyệt.',
    '**Provenance** marks one npm holds a provenance attestation for: a CI workflow built it from its public repository. Publishing from CI with `npm publish --provenance`, or through a trusted publisher, gives it one.':
        '**Nguồn gốc** đánh dấu package mà npm giữ chứng thực nguồn gốc (provenance): một workflow CI đã build nó từ repository công khai của nó. Phát hành từ CI bằng `npm publish --provenance`, hoặc qua một trusted publisher, sẽ cho nó chứng thực này.',
    "**Outdated** marks one whose `crossbind` range takes neither the site's version nor the stable release it leads to.":
        '**Lỗi thời** đánh dấu package có khoảng `crossbind` không nhận phiên bản của site lẫn bản phát hành ổn định mà phiên bản đó hướng tới.',
    'What it reaches': 'Những gì nó chạm tới được',
    'An extension reaches what the defaults do, through the same calls. The [Extension API](/reference/extension-api/descriptor/) describes each in full.':
        'Một extension chạm tới được những gì các extension mặc định chạm tới, qua cùng các lời gọi. [API của extension](/reference/extension-api/descriptor/) mô tả đầy đủ từng lời gọi.',
    '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, each with what it declares, as `app:part.urlSchemes`':
        '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, mỗi cái với những gì nó khai báo, như `app:part.urlSchemes`',
    '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, each with `roles` under `app:part`':
        '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, mỗi cái với `roles` trong `app:part`',
    "`packager`, `publisher`, `commands`, each with an `api` in place of crossbind's own modules":
        '`packager`, `publisher`, `commands`, mỗi cái với một `api` thay cho các module riêng của crossbind',
    'The contract': 'Hợp đồng',
    "An extension names the contract version it is written for, `contract: 13`, and a build stops on one it does not take: [Versions](/reference/extension-api/descriptor/#versions) lists what each one added. The contract is the [Extension API](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` and Android's `dev.crossbind.app.Extension` and `ExtensionHost`; nothing else of crossbind's is part of it.":
        'Một extension nêu phiên bản hợp đồng mà nó được viết cho, `contract: 13`, và bản build dừng lại nếu gặp phiên bản mà nó không nhận: [Phiên bản](/reference/extension-api/descriptor/#versions) liệt kê những gì mỗi phiên bản thêm vào. Hợp đồng gồm [API của extension](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` và `dev.crossbind.app.Extension` cùng `ExtensionHost` của Android; không có gì khác của crossbind thuộc về nó.',
    'Additions raise the newest version, and extensions written for older ones keep building. A breaking change raises the oldest version too: until crossbind 2.0.0 it may come in any release, marked as breaking in the notes; from 2.0.0 only in a major version.':
        'Các bổ sung nâng phiên bản mới nhất, và các extension viết cho phiên bản cũ hơn vẫn tiếp tục build được. Một thay đổi không tương thích cũng nâng phiên bản cũ nhất: cho đến crossbind 2.0.0, nó có thể xuất hiện trong bất kỳ bản phát hành nào, được đánh dấu là không tương thích trong ghi chú; từ 2.0.0 chỉ trong một phiên bản major.',
    'Good to know': 'Điều nên biết',
    '**Some enter only where asked.** Those that open the app, as `links` and `files`, stay out of a build unless the config asks for them, and the updater, the stores, quick actions and Handoff only once you add them.':
        '**Một số chỉ vào khi được yêu cầu.** Những extension mở ứng dụng, như `links` và `files`, nằm ngoài bản build trừ khi cấu hình yêu cầu, còn trình cập nhật, các cửa hàng, thao tác nhanh và Handoff chỉ vào khi bạn thêm chúng.',
    "**What stays in the host.** The windows, the app's folders, quitting, events, calls by name and handing links and files to their owners: a page imports these from `@crossbind/extension-app/page`. Extensions can use the underlying functions from `@crossbind/core-app-page`.":
        '**Những gì ở lại trong host.** Cửa sổ, các thư mục của ứng dụng, việc thoát ứng dụng, sự kiện, lời gọi theo tên và việc chuyển liên kết và file cho chủ của chúng: trang import những thứ này từ `@crossbind/extension-app/page`. Extension có thể dùng các hàm nền tảng từ `@crossbind/core-app-page`.',
    '**Compiled in, not loaded.** Adding or removing one takes a rebuild, and nothing loads at run time, so what an app ships is what its config listed.':
        '**Biên dịch vào, không tải lúc chạy.** Thêm hoặc bỏ một extension cần build lại, và không có gì được tải lúc chạy, nên những gì một ứng dụng phát hành chính là những gì cấu hình của nó khai báo.',
    "**Yours to vet.** An extension's native code runs in your app's process with your app's rights. crossbind has not reviewed the ones others publish under [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): read one as you would any native dependency.":
        '**Bạn tự thẩm định.** Code native của một extension chạy trong process của ứng dụng với quyền của ứng dụng. crossbind chưa xét duyệt các extension do người khác phát hành dưới [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): hãy đọc một extension như cách bạn đọc mọi dependency native.',
    '**Leave one out for what an app exposes, not for size:** the defaults add little ([measured](/guide/performance/#size)).':
        '**Hãy bỏ extension vì những gì ứng dụng để lộ ra, không phải vì kích thước:** các extension mặc định thêm rất ít ([đã đo](/guide/performance/#size)).',
    '**A TypeScript page** reads the defaults\' types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s, because a bundler plugin puts `@crossbind/extension-app/page` together.':
        '**Một trang TypeScript** đọc kiểu của các extension mặc định bằng `/// <reference types="@crossbind/extension-app/app" />`, như cách nó đọc kiểu của `vite/client`, vì một plugin bundler ghép `@crossbind/extension-app/page` lại.',
    Extensions: 'Extension',
};
