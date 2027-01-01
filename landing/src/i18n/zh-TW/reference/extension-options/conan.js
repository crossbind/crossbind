// The reference's "conan()" page (src/reference/pages/extension-options/conan.js) in Chinese (Taiwan), keyed by its English.
export default {
    'conan()': 'conan()',
    'The options of conan(), what a recipe can reach, conan.lock, types, licenses and limits.':
        'conan() 的選項、配方能觸及的範圍、conan.lock、型別、授權與限制。',
    '`conan()` gives a project the C and C++ packages of ConanCenter. This page lists what it needs, what a recipe can reach, its lock file, the types it binds, the licenses it reports and its limits.':
        '`conan()` 為專案提供 ConanCenter 的 C 和 C++ 套件。本頁列出它的需求、配方能觸及的範圍、它的鎖定檔、它綁定的型別、它回報的授權以及它的限制。',
    Options: '選項',
    '`conan({ … })` takes the packages `conan:` imports, each by its Conan package name:':
        '`conan({ … })` 接受 `conan:` 匯入的套件，每個套件都使用其 Conan 套件名稱：',
    'A value is a version, a Conan version range, or `{ version, options, cmake }`. `options` holds options the recipe defines. `cmake` holds CMake variables for what the recipe has no option for, as in `cmake: { HDF5_ENABLE_THREADS: false }`.':
        '值可以是版本、Conan 版本範圍，或 `{ version, options, cmake }`。`options` 填寫配方所定義的選項；配方沒有對應選項時，用 `cmake` 填寫 CMake 變數，例如 `cmake: { HDF5_ENABLE_THREADS: false }`。',
    "Where the project links the zlib port, as `gdal()` and `tiff()` do, packages that require zlib are built against it, at the port's version.":
        '如果專案連結了 zlib 的移植版，例如使用 `gdal()` 或 `tiff()`，需要 zlib 的套件就會以該移植版及其版本建置。',
    "A library or an extension the project uses may declare packages of its own the same way, as gdal's `jpeg2000` feature declares openjpeg. Each package is installed once: the project's own declaration wins, else the highest version where their options agree, which a line says; options that differ stop the build until the project declares the package.":
        '專案使用的函式庫或擴充功能也可以用同樣的方式宣告它自己的套件，例如 gdal 的 `jpeg2000` 功能會宣告 openjpeg。每個套件只會安裝一次：以專案自己的宣告為準；否則在各方選項一致時使用最高的版本，並以一行訊息說明；選項不同時，建置會停止，直到專案宣告該套件為止。',
    'An option the recipe does not have stops the build after `conan install`. A default option the recipe drops for a target, as zlib drops `fPIC` on Windows, is skipped there.':
        '配方沒有的選項會在 `conan install` 之後讓建置停止。配方針對某個目標移除的預設選項（例如 zlib 在 Windows 上移除 `fPIC`），在那裡會被略過。',
    "`conan:<package>/<header>` names a header under the package's include directory, subdirectories included: `conan:libxml2/libxml/parser.h`.":
        '`conan:<package>/<header>` 指名套件 include 目錄下的某個標頭檔，包括子目錄中的標頭檔：`conan:libxml2/libxml/parser.h`。',
    'Importing a package that `conan({ … })` does not declare fails the build. A package that another one requires, as zlib under libpng, is built and linked either way, and importable once it is declared.':
        '匯入 `conan({ … })` 沒有宣告的套件會讓建置失敗。另一個套件所需要的套件（例如 libpng 底下的 zlib），無論如何都會被建置和連結，宣告之後即可匯入。',
    'A `conan:` import in a project that does not list conan stops the build, naming `crossbind add @crossbind/extension-conan`.':
        '在沒有列出 conan 的專案中，`conan:` 匯入會讓建置停止，並指出 `crossbind add @crossbind/extension-conan`。',
    '`shared` is not an option you can set: every package links statically into the module.':
        '`shared` 不是你可以設定的選項：每個套件都會靜態連結到模組中。',
    Requirement: '需求',
    'With the default Docker runner, web, Android, Linux addon and Windows addon builds need nothing installed: the toolchain images carry Conan (2.33, from image family 1.0.11). iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH` (`brew install conan`, or `pipx install conan`); a Conan release older than your Xcode still takes its clang. `crossbind doctor` says whether the `conan` on the `PATH` does. The first build of a package needs the network, for ConanCenter and the sources its recipe downloads.':
        '使用預設的 Docker 執行器時，網頁、Android、Linux 附加元件和 Windows 附加元件的建置不需要安裝任何東西：工具鏈映像檔中已經有 Conan（2.33，自映像檔系列 1.0.11 起）。不論使用哪種執行器，iOS 和 macOS 的套件都會在你的 Mac 上用 Xcode 建置，因此需要 `PATH` 中有 Conan 2.19 或更新版本以及 CMake（`brew install conan` 或 `pipx install conan`）；比你的 Xcode 更舊的 Conan 版本仍然接受它的 clang。`crossbind doctor` 會說明 `PATH` 中的 `conan` 是否接受。第一次建置某個套件時需要網路連線，以存取 ConanCenter 和其配方下載的原始碼。',
    "Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`. Android, Linux and Windows packages are refused there: they need the images' NDK, sysroots and llvm-mingw.":
        '在 `RUNNER=local` 下，網頁建置需要 `PATH` 中有 Conan 2.19 或更新版本、Emscripten 和 CMake。Android、Linux 和 Windows 的套件在這種模式下會被拒絕：它們需要映像檔中的 NDK、sysroot 和 llvm-mingw。',
    'What a recipe can reach': '配方能存取什麼',
    "A recipe is Python, and it runs the package's own build system. crossbind keeps that away from everything else:":
        '配方是 Python 程式碼，它會執行套件自身的建置系統。crossbind 會把它與其他一切隔離開來：',
    "Every `conan install` gets a work directory and a Conan home of its own, both deleted when it ends. Plugins, hooks, remotes or settings a recipe writes there never reach the next install, and no remote login carries over: packages come from ConanCenter, Conan's default remote.":
        '每次 `conan install` 都有自己的工作目錄和 Conan 主目錄，兩者在結束時都會被刪除。配方寫入那裡的外掛、hook、遠端儲存庫或設定都不會影響下一次安裝，也不會沿用任何遠端儲存庫的登入：套件來自 ConanCenter，也就是 Conan 的預設遠端儲存庫。',
    "With the default `RUNNER=docker`, the container sees the package store and that work directory, not your project. What it reports back is checked before anything is copied: names and library names must be plain names, and every path, links followed, must stay inside the package's own folder in the store.":
        '在預設的 `RUNNER=docker` 下，容器只看得到套件存放區和這個工作目錄，看不到你的專案。它回報的內容會在複製任何東西之前接受檢查：名稱和函式庫名稱必須是單純的名稱，每個路徑（跟隨連結之後）都必須位於存放區中該套件自己的資料夾之內。',
    'A define a recipe declares for the code that uses it reaches your compile as one argument, and only as a plain name with a plain value (letters, digits and `_`, and `. + - / , :` in the value); any other is left out, with a notice.':
        '配方為使用它的程式碼宣告的巨集定義，會以一個引數的形式傳給你的編譯，而且只能是帶有單純值的單純名稱（字母、數字和 `_`，值中還可以有 `. + - / , :`）；其他任何巨集定義都會被略過，並給出提示。',
    "The store itself is shared and writable: a recipe built for one project can change what another project later takes from it, as a crate's build script can change cargo's registry cache. Delete `~/.crossbind/cache/conan/store` to build every package again.":
        '存放區本身是共用且可寫入的：為某個專案建置的配方，可能會改變另一個專案之後從中取用的內容，就像 crate 的建置指令碼可以改變 cargo 的 registry 快取一樣。刪除 `~/.crossbind/cache/conan/store` 即可重新建置所有套件。',
    'With `CROSSBIND_RUNNER=docker-exec`, conan runs in the long-lived container the runner starts for the workspace.':
        '使用 `CROSSBIND_RUNNER=docker-exec` 時，conan 在該執行器為工作區啟動的長期執行容器中執行。',
    "With `RUNNER=remote`, conan runs on the runner of the package's image: the work directory travels, sources and build folders stay on the runner, and the built packages come back into the local store ([Remote builds](/guide/remote-builds/)).":
        '在 `RUNNER=remote` 下，conan 會在該套件映像檔的執行器上執行：工作目錄會被傳送過去，原始碼和建置資料夾留在執行器上，建置好的套件則會傳回本機的存放區（[遠端建置](/guide/remote-builds/)）。',
    'With `RUNNER=local`, and for iOS and macOS whatever the runner, recipes run on your machine with your permissions, like any other host build.':
        '在 `RUNNER=local` 下，以及不論使用哪種執行器為 iOS 和 macOS 建置時，配方都會以你的權限在你的機器上執行，與其他任何主機建置一樣。',
    'conan.lock': 'conan.lock',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it and add requirements it does not list yet; delete it to resolve every version again.':
        '第一次安裝會在 `crossbind.config.js` 旁寫入 `conan.lock`。它固定了每個套件的版本和配方修訂版本：請提交它。之後的安裝都會依照它，並加入其中尚未列出的需求；刪除它就能重新解析所有版本。',
    Types: '型別',
    "Each `conan:` import is typed by an ambient module, `declare module 'conan:zlib/zlib.h'`, under `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes (see [TypeScript](/reference/js/typescript/)).":
        "每個 `conan:` 匯入的型別由 `.crossbind/conan/types/` 下的環境模組宣告 `declare module 'conan:zlib/zlib.h'` 提供，`@crossbind/typescript-config` 已包含這些型別（請參閱 [TypeScript](/reference/js/typescript/)）。",
    "The declarations list every bindable function of the header, even before the app imports it; only the imported ones are compiled in. A package's `ignoredDeclarations` still apply.":
        '這些宣告會列出標頭檔中每個可綁定的函式，即使應用程式尚未匯入它；只有被匯入的函式才會編譯進去。套件的 `ignoredDeclarations` 仍然適用。',
    Licenses: '授權條款',
    "`crossbind licenses` lists every Conan package of the build with the license its recipe declares (a recipe's list as all of them, joined with `AND`), the source URL and SHA-256 the recipe downloads, and the license texts the package ships. The SBOM names it `pkg:conan/<package>@<version>`. It reads what the last build installed, so on a fresh checkout build first; until then it stops with an error instead of leaving the packages out.":
        '`crossbind licenses` 會列出建置中的每個 Conan 套件，以及其配方宣告的授權（配方給出的清單表示全部適用，以 `AND` 連接）、配方下載的原始碼 URL 和 SHA-256，以及套件附帶的授權全文。SBOM 會把它命名為 `pkg:conan/<package>@<version>`。它讀取的是上一次建置所安裝的內容，所以在全新簽出的程式碼上請先建置；在那之前，它會以錯誤停止，而不是遺漏這些套件。',
    Limits: '限制',
    'No WASI builds: Conan has no WASI target at all, so `-p wasi` stops while conan is listed.':
        '不支援 WASI 建置：Conan 根本沒有 WASI 目標，因此只要 conan 在清單中，`-p wasi` 就會停止。',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails the build with Conan's own error. The recipe's options can often switch the failing part off.":
        '無法為 Emscripten、NDK、iOS、macOS、Linux sysroot 或 llvm-mingw 建置的配方，會以 Conan 自己的錯誤讓建置失敗。通常可以用配方的選項關閉失敗的部分。',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added, so a package that needs one there stops the build at its symbols.":
        '網頁和 React Native 建置只會連結套件自身的封存檔：配方要求的系統函式庫和 Apple 框架不會被加入，因此在這些建置中需要它們的套件，會在連結其符號時讓建置停止。',
    "A header binds as far as a prebuilt library's headers do ([C++ types](/reference/bindings/cpp/)): C APIs bind, and variadic functions such as `gzprintf` when imported by name; templates do not.":
        '標頭檔的綁定程度與預編譯函式庫的標頭檔相同（[C++ 型別](/reference/bindings/cpp/)）：C API 會被綁定，`gzprintf` 這類可變參數函式在依名稱匯入時也會被綁定，樣板則不會。',
    'Packages come from ConanCenter only; another remote or a login to one is not supported.':
        '套件只能來自 ConanCenter；不支援其他遠端儲存庫，也不支援登入遠端儲存庫。',
};
