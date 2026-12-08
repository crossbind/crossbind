// The guide's "ConanCenter" page (src/guide/pages/conan.js) in Chinese (Taiwan), keyed by its English.
export default {
    ConanCenter: 'ConanCenter',
    'Import a C or C++ library from ConanCenter with the conan: scheme, built from source by crossbind.':
        '用 conan: 前綴匯入 ConanCenter 上的 C 或 C++ 函式庫，由 crossbind 從原始碼建置。',
    "Declare a ConanCenter package in `conan({ … })` in `crossbind.config.js` and import its headers with the `conan:` prefix. crossbind builds the package from source, links it statically and binds the header like a prebuilt library's.":
        '在 `crossbind.config.js` 的 `conan({ … })` 中宣告一個 ConanCenter 套件，並以 `conan:` 前綴匯入它的標頭檔。crossbind 會從原始碼建置該套件、靜態連結它，並像綁定預編譯函式庫的標頭檔一樣綁定該標頭檔。',
    'What you need': '需要準備的環境',
    'With the default Docker runner, web, Android, Linux and Windows builds need nothing installed: the images carry Conan. iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH`. The first build of a package needs the network.':
        '使用預設的 Docker 執行器時，Web、Android、Linux 和 Windows 建置不需要安裝任何東西：映像檔中已經有 Conan。不論使用哪種執行器，iOS 和 macOS 的套件都會在你的 Mac 上用 Xcode 建置，因此需要 `PATH` 中有 Conan 2.19 或更新版本以及 CMake。第一次建置某個套件時需要網路連線。',
    'Under `RUNNER=LOCAL`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`; Android, Linux and Windows packages cannot build there.':
        '在 `RUNNER=LOCAL` 下，Web 建置需要 `PATH` 中有 Conan 2.19 或更新版本、Emscripten 和 CMake；Android、Linux 和 Windows 的套件無法在這種模式下建置。',
    'Declare the package': '宣告套件',
    "`crossbind add @crossbind/extension-conan` installs conan and lists it; its call holds what `conan:` imports. The key is the Conan package name; the value is a version, a Conan version range, or `{ version, options }` with the recipe's options as strings, numbers or booleans.":
        '`crossbind add @crossbind/extension-conan` 會安裝 conan 並把它列出；它的呼叫中寫的是 `conan:` 匯入的內容。鍵是 Conan 套件名稱；值是一個版本、一個 Conan 版本範圍，或 `{ version, options }`，其中配方的選項為字串、數字或布林值。',
    '`shared` cannot be set: every package links statically.': '不能設定 `shared`：每個套件都以靜態方式連結。',
    'Import a header': '匯入標頭檔',
    "`conan:<package>/<header>` names a header in the package's include folder, subfolders included: `conan:libxml2/libxml/parser.h`. Importing a package that `conan({ … })` does not declare fails the build. A package another one requires (zlib under libpng) is built and linked either way; declare it to import it too. A library your project lists may declare packages to conan as well: each builds once, as your project declares it, or else at the highest version where the options agree.":
        '`conan:<package>/<header>` 指向套件 include 資料夾（包含子資料夾）中的標頭檔：`conan:libxml2/libxml/parser.h`。匯入 `conan({ … })` 未宣告的套件會導致建置失敗。被其他套件需要的套件（libpng 底下的 zlib）無論如何都會被建置和連結；如果也要匯入它，請宣告它。你的專案列出的函式庫也可以向 conan 宣告套件：每個套件只建置一次，依你的專案的宣告，否則取選項一致的最高版本。',
    'The header binds like any [library header](/guide/bindings/#imports). Without a bundler, Node.js resolves `conan:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        '這個標頭檔的綁定方式和任何[函式庫的標頭檔](/guide/bindings/#imports)相同。不使用打包工具時，Node.js 會透過 `crossbind build -e node` 寫出的 hook 解析 `conan:` 匯入（[Node.js](/guide/node/)）。',
    'Through your own header': '透過你自己的標頭檔',
    "Every package's headers are on your native include path, so your own header can use them. That is also how to reach what cannot bind directly, such as templates and header-only libraries:":
        '每個套件的標頭檔都在你的原生 include 路徑中，所以你自己的標頭檔可以使用它們。這也是使用無法直接綁定之內容（例如樣板和只有標頭檔的函式庫）的方法：',
    "An exception thrown inside a package, such as libfmt's `fmt::format_error`, reaches your `catch`. Your sources compile with the defines a recipe declares for its users, such as libcurl's `CURL_STATICLIB` on Windows.":
        '套件內部拋出的例外（例如 libfmt 的 `fmt::format_error`）會送到你的 `catch`。你的原始碼在編譯時會帶上配方為其使用者宣告的巨集定義，例如 Windows 上 libcurl 的 `CURL_STATICLIB`。',
    'React Native and Node.js': 'React Native 和 Node.js',
    'The same imports work in a React Native app on Android and iOS. Android packages build for API level 33: in an app with a lower `minSdkVersion`, a package that calls a newer libc function fails to link. iOS packages build for iOS 15.1, device and simulator; run `pod install` again after you change `conan({ … })`.':
        '同樣的匯入也適用於 Android 和 iOS 上的 React Native 應用程式。Android 的套件以 API 級別 33 為目標建置：在 `minSdkVersion` 較低的應用程式中，呼叫較新 libc 函式的套件會連結失敗。iOS 的套件以 iOS 15.1 為目標建置，包括實機和模擬器；變更 `conan({ … })` 後請再執行一次 `pod install`。',
    'A [Node.js addon](/guide/node/#addon) for macOS, Linux or Windows links the packages for its target, with the system libraries their recipes ask for. Their symbols stay inside the addon, so they never clash with the zlib and OpenSSL that Node.js exports.':
        '適用於 macOS、Linux 或 Windows 的 [Node.js 附加元件](/guide/node/#addon)會連結對應目標的套件，以及它們的配方所要求的系統函式庫。這些套件的符號只留在附加元件內部，因此永遠不會和 Node.js 匯出的 zlib 和 OpenSSL 衝突。',
    'What a build does': '建置時會發生什麼',
    'ConanCenter publishes no binaries for these toolchains, so the first build of a package compiles it from source. Built packages stay in `~/.crossbind/cache/conan/store`, shared by every project (`~/.crossbind/cache/conan-local/store` for iOS, macOS and `RUNNER=LOCAL`). A target installs again only when the packages declared to conan, the toolchain or `conan.lock` change. A debug build links the release archives.':
        'ConanCenter 不為這些工具鏈發布二進位檔，因此一個套件的首次建置會從原始碼編譯它。建置好的套件會留在 `~/.crossbind/cache/conan/store` 中，由所有專案共用（iOS、macOS 和 `RUNNER=LOCAL` 使用 `~/.crossbind/cache/conan-local/store`）。只有當向 conan 宣告的套件、工具鏈或 `conan.lock` 有變更時，目標才會重新安裝。偵錯建置會連結 release 封存檔。',
    "Each install writes Conan's whole log to `.crossbind/conan/logs/<target>.log`; a failed one also prints its end.":
        '每次安裝都會把 Conan 的完整日誌寫入 `.crossbind/conan/logs/<target>.log`；安裝失敗時還會印出日誌的結尾部分。',
    'What a recipe can reach': '配方能存取什麼',
    "A recipe is Python that runs the package's own build system, so crossbind fences it in as far as the runner allows:":
        '配方是執行套件自身建置系統的 Python 程式碼，所以 crossbind 會在執行器允許的範圍內把它隔離起來：',
    'Each `conan install` gets a work directory and a Conan home of its own, deleted when it ends: plugins, hooks, remotes or settings a recipe writes never reach the next install.':
        '每次 `conan install` 都有自己的工作目錄和 Conan 主目錄，結束時就會刪除：配方寫入的外掛、hook、遠端儲存庫或設定都不會影響下一次安裝。',
    'In the default Docker runner the container sees the package store and that work directory, not your project, and every path it reports back is checked before anything is copied. A [remote runner](/guide/remote-builds/) sends back only the built packages.':
        '在預設的 Docker 執行器中，容器只看得到套件存放區和這個工作目錄，看不到你的專案；它回報的每個路徑都會在複製任何內容之前接受檢查。[遠端執行器](/guide/remote-builds/)只會傳回建置好的套件。',
    'The store is shared and writable, so a recipe built for one project can change what another later takes from it. Delete `~/.crossbind/cache/conan/store` to build every package again.':
        '套件存放區是共用且可寫入的，所以為某個專案建置的配方，可能會改變另一個專案之後從中取用的內容。刪除 `~/.crossbind/cache/conan/store` 即可重新建置所有套件。',
    'Under `RUNNER=LOCAL`, and for iOS and macOS on any runner, recipes run on your machine with your permissions.':
        '在 `RUNNER=LOCAL` 下，以及在任何執行器上為 iOS 和 macOS 建置時，配方都會以你的權限在你的電腦上執行。',
    'The lockfile': '鎖定檔',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it; delete it to resolve every version again.':
        '第一次安裝會在 `crossbind.config.js` 旁寫入 `conan.lock`。它固定了每個套件的版本和配方修訂版本：請提交它。之後的安裝都會依照它；刪除它就能重新解析所有版本。',
    TypeScript: 'TypeScript',
    'Each `conan:` import is typed by a declaration in `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes; a tsconfig with its own `include` needs `.crossbind/conan/types/**/*.d.ts` in it. The types list every function of the header, but only the ones you import are compiled in.':
        '每個 `conan:` 匯入的型別由 `.crossbind/conan/types/` 中的宣告提供，`@crossbind/typescript-config` 已包含這個目錄；自行定義 `include` 的 tsconfig 需要在其中加入 `.crossbind/conan/types/**/*.d.ts`。型別中列出了標頭檔的所有函式，但只有你匯入的函式才會被編譯進來。',
    Licenses: '授權條款',
    '`crossbind licenses` lists every Conan package of the build with its license, source and license texts. It reads what the last build installed, so on a fresh checkout build first ([CLI](/guide/cli/#licenses)).':
        '`crossbind licenses` 會列出建置中的每個 Conan 套件及其授權條款、來源和授權條款全文。它讀取的是上一次建置所安裝的內容，所以在全新簽出的程式碼上請先建置（[CLI](/guide/cli/#licenses)）。',
    Limits: '限制',
    'No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        '不支援 WASI：Conan 沒有 WASI 目標，因此只要 conan 在清單中，`crossbind build -p wasi` 就會停止。',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails with Conan's own error; its options can often switch the failing part off.":
        '無法為 Emscripten、NDK、iOS、macOS、Linux sysroot 或 llvm-mingw 建置的配方，會以 Conan 自己的錯誤失敗；通常可以用它的選項關閉失敗的部分。',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added.":
        'Web 和 React Native 建置只會連結套件自身的封存檔：配方要求的系統函式庫和 Apple 框架不會被加入。',
    "A header binds as far as a prebuilt library's does: C APIs bind, variadic functions when imported by name, templates do not.":
        '標頭檔的綁定程度和預編譯函式庫的標頭檔相同：C API 會被綁定，可變參數函式在依名稱匯入時會被綁定，樣板則不會。',
    'Packages come from ConanCenter only; another remote, or a login to one, is not supported.':
        '套件只能來自 ConanCenter；不支援其他遠端儲存庫，也不支援登入遠端儲存庫。',
};
