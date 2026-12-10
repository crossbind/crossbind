# Japanese glossary

How the site speaks Japanese (ja). Every Japanese string follows it, and a new term is added here before a page uses
it. Microsoft's Japanese Localization Style Guide (Microsoft Learn, Localization Style Guides: jpn-jpn-StyleGuide.pdf)
sets the long vowels, the address and the spacing between Japanese and Latin text; Microsoft's terminology and the
Japanese framework docs (ja.react.dev, ja.vuejs.org, ja.vite.dev) are the base for terms where they overlap.

## Voice

- Prose is です・ます. The reader is never あなた: the subject is left out, as Japanese docs leave it out, and where
  one is needed it is a role or お使いの: 「アプリをビルドします」, 「お使いのエージェント」. A button or link that invites the
  reader is a verb phrase in its plain form, as an app's are: 始める, ガイドを読む, 試してみる.
- A control that acts in a tool is short, a noun where the app's own buttons use one: 実行, コピー, リセット, 閉じる,
  サインイン. Prose names a control in 「」 as it reads: もう一度「実行」を押してください。
- Code is never translated, its comments and strings included. Commands, file names, package names, API names and
  config keys stay as they are, and so does the hero's terminal.
- A half-width space stands between Japanese and a Latin word, a number, inline code or a placeholder, as Microsoft's
  guide and the React, Vue and Vite Japanese docs write: crossbind で構築, 3 件, `crossbind.config.js` に追加,
  {name} の. None stands beside full-width punctuation or brackets: 「crossbind」, バンドラー（bundler）, 、Android. A link
  follows the same rule by its visible text: [Runtime API](/reference/js/init-native/) を参照, [スレッドとワーカー](/guide/threads/)
  を参照, never a space inside the brackets.
- Katakana compounds are written solid, as the React and Vue Japanese docs write them: ヘッダーファイル, 開発サーバー,
  ユーザーインターフェイス (Microsoft's guide spaces them; the site does not).
- Long vowels follow Microsoft's guide: a word from an English -er, -or or -ar keeps its ー (ユーザー, サーバー,
  コンパイラー, エディター, コンストラクター), and any other word keeps it only below four characters (キュー, メニュー) and
  drops it from four up (ライブラリ, メモリ, ディレクトリ, プロパティ, エントリ). A word whose established form keeps it stays so:
  プライバシー, エントロピー, and Google Play's フィーチャーグラフィック.
- Japanese attaches no inflection to a name or a placeholder: a particle follows it after the space, so a sentence
  reads the same whatever the value: {name} を開きます, {count} 件の結果.
- Japanese has one plural form: a counted noun's English singular and plural ({count} day, {count} days) both read
  {count} 日. ja's plural rule has no `one`, so the site shows the plural entry, and the singular mirrors it.
- A counted noun takes a counter after its number, chosen by the noun: 件 for results, records, entries, issues and
  errors; 行 for lines and rows; 日, 時間, 分, 秒 for time; 回 for times something happens; 文字 for characters;
  バイト for bytes; 枚 for images and tiles; 個 for files, packages, libraries and other things. A number that names a
  unit keeps the unit after a space: 1.2 MB, 32 B, 4 スレッド.
- A sentence with release data in it (a version, a count, the npm tag, a row only a published package brings) is a
  template in the page's source, `fill('…', values)`, and the catalog keys the template: translate the template, keep
  every placeholder, and translate the sentence a stable release shows as well as the beta one.
- Numbers keep half-width digits and the ja-JP grouping, as Intl writes them: 1,234, 12,345.6, 65%, 1.2 MB. Dates read
  2026年11月30日, as Intl writes them, with no space, and 10月27日 without a year. Punctuation is full-width:
  、。：？！（）. Quotation marks are 「」 with 『』 inside. A list's items are separated by 、 (Web、Android、iOS). An
  English semicolon becomes 。, as the guide keeps the semicolon for English text alone. A dash becomes 、 or （）, or
  ： between a name and what it says of it: [クイックスタート](/guide/quick-start/)：同じセットアップを手作業で行う方法。
  An ellipsis is ….
- The headline is "バインディングなしの C++ と Rust で \nJavaScript アプリを作る": one sentence in two parts, as the English's, the line
  break where the accent starts. The hero keeps each part whole, so a line breaks between them first. At the eight
  widths `check-overflow.mjs` measures (320, 375, 768, 1024, 1280, 1366, 1440 and 1920 px) it takes 4 4 2 2 3 3 2 2
  lines, the English 4 4 2 2 3 2 2 2, and the hero's platform band stays on the first screen at 1280 × 800 and 1366 ×
  768. It keeps Japanese word order, the verb last, so the accent falls on the app, not on C++ and Rust as in the
  English. Japanese puts no space between words, so its two parts meet with the space the first ends with, beside the
  Latin JavaScript (Hero.jsx), and a part breaks only at a space: its longest run, バインディングなしの, is ten full-width
  characters, 343 px at the hero's 36 px, so its size stays capped at 9.6vw (Hero.jsx): 31 px at 320 px. The page title
  and the share image's text read it as written: "crossbind · バインディングなしの C++ と Rust で JavaScript アプリを作る",
  "crossbind：バインディングなしの C++ と Rust で JavaScript アプリを作る".
- The three claims under it, for Any framework, Every platform and Every app store, are "全フレームワーク", "全プラットフォーム" and
  "全アプリストア": one line with a dot between each two where they fit, and a claim that does not fit starts the next line
  whole. The share image draws them on one line. "あらゆるフレームワーク" and its pair, the more natural, took two lines at 1366 px
  and pushed the platform band 7 px below 768.
- An extension's or a package's one-line summary stays a noun phrase, as its English is:
  「戻るボタンで閉じるものを表示している間、ページが確保する Android の戻るボタン」.
- Upper case goes through the page's language (`toLocaleUpperCase(lang)`). Kana and kanji have no case: a Latin word
  inside an upper-case label is upper-cased with it.
- A link to a guide page names the page as its Japanese title does: [スレッドとワーカー](/guide/threads/).
- Product UI labels stay as the product shows them in English: Settings › Accounts, "Release apps to testing tracks".
- Privacy, Terms and License are translated for information: each says この翻訳は参考情報です。効力を持つのは英語の原文です。
  (DocumentPage, from the page's `bindingInEnglish`), and its dates and periods are translated as written. The MIT
  License has no official Japanese translation; its copyright line keeps the notice and the names as written and says
  the rest as the footer does: Copyright (c) 2026 Buğra Sarı および crossbind のコントリビューター.
- Geist has no kana or kanji, and a Japanese web font is several megabytes: a ja page names system fonts for them
  (`SCRIPT_FACES` in theme.js: Hiragino Sans, Noto Sans JP, Noto Sans CJK JP, Meiryo), and its `lang` picks the
  Japanese forms of the kanji Chinese shares. No Chinese font is in the stack, which would draw them in its forms, and
  no Yu Gothic, which Windows draws in its thin Regular face at weight 400.

## Terms

On first use the English stays in full-width parentheses when a reader may know only it: 予測子（predictor）. The
parentheses go in the first body sentence of a page that uses the term, never in a heading, a table cell or the
page's description. A term React's or Vue's Japanese docs keep in English stays English: Promise, props.

| English | Japanese |
|---|---|
| accelerator (a menu item's) | キーボードショートカット |
| addon (Node-API) | アドオン：Node-API アドオン |
| agent (coding) | コーディングエージェント；エージェント |
| amplification (XML entities) | 増幅：増幅の上限 |
| app | アプリ；app platform: アプリ基盤 |
| App Review, Data safety, required reason API (the stores' own names) | as written: 「Data safety」の CSV |
| Apple silicon | Apple シリコン：「Apple シリコンの Mac」 |
| area of use (a CRS's) | 適用範囲 |
| as is (a license's) | 「現状のまま」：「本ソフトウェアは『現状のまま』で提供され」 |
| attack names (billion laughs, quadratic blowup) | as written: 「billion laughs 攻撃」 |
| attribute (Rust; a GIS feature's; XML) | 属性；属性（attribute） on first use for Rust |
| Back (Android's) | 戻るボタン：「Android の戻るボタン」；a page takes it: 確保する, and lets it go: 手放す |
| band (a raster's) | バンド |
| bind, bound (a C++ or Rust name) | JavaScript にバインドする：「public メンバーは JavaScript にバインドされます」 |
| binding | バインディング：「生成されたバインディング」 |
| blob | blob |
| bridge (generated) | ブリッジ：生成されたブリッジ |
| budget (an error budget) | 許容誤差 |
| buffer (memory) | バッファー；in a title, メモリ：「ポインターとメモリ」 |
| build (verb) | ビルドする |
| build (noun) | ビルド；what it writes: ビルド成果物 |
| build number | ビルド番号 |
| bundle (a bundler's output), bundle id (Apple) | バンドル、Bundle ID：「バンドルの手順」 |
| bundler | バンドラー |
| cache | キャッシュ |
| callback | コールバック |
| camelCase | キャメルケース |
| caret (a version range's) | キャレット |
| Changelog | 変更履歴 |
| certificate, certificate signing request (CSR) | 証明書、証明書署名要求（CSR） |
| check (one `crossbind doctor` runs); it passes | チェック；成功：「成功すれば」（VS Code、GitHub Docs） |
| checksum | チェックサム |
| chroma subsampling | クロマサブサンプリング |
| client component (React) | クライアントコンポーネント |
| comma | コンマ：「コンマ区切り」 |
| compile (noun), compiler | コンパイル、コンパイラー |
| config (a tool's) | 設定：「ツールの設定」 |
| conformal, equal-area (projections) | 正角、正積 |
| conformance (the repository's kit, its app, its runs) | 適合性テスト：適合性テストキット、適合性テスト用アプリ |
| console | コンソール |
| constructor | コンストラクター |
| container | コンテナー |
| contour lines | 等高線 |
| contract (an extension's) | 契約：「拡張機能の契約は 7 です」 |
| convey (the LGPL's) | 伝達；（convey） on first use |
| copyright notice, permission notice | 著作権表示、許諾表示 |
| coverage (GEOS, polygons that share borders) | カバレッジ；（coverage） on first use |
| crate | クレート |
| cross-origin isolation | クロスオリジン分離；the headers that isolate a page: ページを分離するヘッダー |
| data files (assets) | データファイル |
| debug build, release build, dev build | デバッグビルド、リリースビルド、開発ビルド |
| decompress | 展開する：「圧縮して展開する」 |
| descriptor (an extension's) | 記述子 |
| designated requirement (code signing) | 指定要件；（designated requirement） on first use |
| destructor | デストラクター |
| dev server | 開発サーバー |
| Developer Mode (iOS) | デベロッパモード, as Apple writes it |
| device (a connected one), phone | デバイス；a phone as a class of device: スマートフォン |
| device page (crossbind cloud's) | デバイスページ |
| digest (a hash function's output) | ダイジェスト；the function by its name: ダイジェストアルゴリズム |
| dictionary (compression) | 辞書 |
| direct runtime, direct mode | 直接実行のランタイム、直接実行モード |
| Dock (macOS) | Dock |
| Docs | ドキュメント |
| effect (React) | エフェクト |
| element (XML) | 要素 |
| emit (an event) | 発行する；a build's files or code: 出力する |
| encoding (text), code page | エンコーディング、コードページ |
| entity (XML) | エンティティ：外部エンティティ、パラメーターエンティティ |
| enum | 列挙型：「`GEOSBufCapStyles` 列挙型」 |
| escape hatch | 避難ハッチ：「SWIG の避難ハッチのページ」 |
| exception | 例外 |
| executable | 実行可能ファイル |
| execution alias (a Windows app's) | 実行エイリアス |
| exit code | 終了コード（VS Code） |
| export compliance (App Store Connect) | 輸出コンプライアンス |
| extension | 拡張機能 |
| Extension API (the reference's part) | 拡張機能 API |
| fail closed | 安全側に倒れて失敗する |
| feature (a GIS vector record) | 地物 |
| feature (Cargo's; a library's build option) | feature：「feature を有効にする」 |
| feature graphic (Google Play) | フィーチャーグラフィック, as Google Play names it |
| flag (compiler) | フラグ：コンパイラーフラグ |
| fluent (a method that returns `*this`) | メソッドチェーン：「メソッドチェーンの `*this`」 |
| frame (zstd) | フレーム |
| framework | フレームワーク |
| free (a license's: "free under the MIT license") | 無償かつ自由, both, as the MIT license grants both: 「MIT ライセンスのもとで無償かつ自由に使えます」; beside "open source", 無料 alone: 「無料のオープンソース」 |
| free (a price: a Free plan, a free Personal Team) | 無料 |
| free (memory) | 解放する |
| full trust (a Windows app's) | 完全信頼：「完全信頼のアプリ」 |
| garbage collector | ガベージコレクター |
| geodesic, rhumb line | 測地線、航程線 |
| glue code | グルーコード |
| graticule | 経緯線 |
| Guide | ガイド |
| handle (a native object's) | ハンドル |
| handler (a parser's callback) | ハンドラー：開始ハンドラー |
| handshake (TLS) | ハンドシェイク |
| hash | ハッシュ |
| header (a file format's: JPEG, gzip, a blob's) | ヘッダー：「JPEG のヘッダー」 |
| header (C, C++) | ヘッダーファイル |
| header (HTTP) | ヘッダー：COOP/COEP ヘッダー |
| heap (memory) | ヒープ；the stack is スタック |
| held event | 保留されたイベント |
| hillshade | 陰影起伏 |
| hold (a role), holder | 担う：「その役割を担う拡張機能」 |
| hook | フック；a React Hook too, as React's Japanese docs write |
| idempotent | 冪等 |
| image (a container's) | イメージ：ツールチェーンイメージ |
| host (the app's native side) | ホスト |
| host (a server that serves the site) | サーバー |
| host (a URL's part) | ホスト |
| hot reload | ホットリロード |
| import (verb) | インポートする |
| installer; setup program (Windows) | インストーラー；セットアッププログラム |
| isolate (V8) | isolate |
| issue (GitHub) | Issue：「Issue を作成する」 |
| JSON merge patch | JSON Merge Patch |
| keychain | キーチェーン |
| layer (GIS) | レイヤー |
| legacy provider (OpenSSL) | legacy プロバイダー, as OpenSSL names it |
| lesson, step (the tutorial's) | レッスン、ステップ |
| liability, liable | 責任、責任を負う |
| library | ライブラリ |
| link (native code), linker | リンク、リンカー |
| listener | リスナー；the parameter `listener` as written |
| listing (a store's) | ストアの掲載情報 |
| loader (JavaScript) | ローダー：JavaScript ローダー |
| log (what a program writes) | ログ；a log callback: ログコールバック |
| macro | マクロ |
| menu bar, tray, notification area, status tray | メニューバー、トレイ、通知領域、システムトレイ |
| metadata | メタデータ |
| mount | マウント |
| multithreaded, single-threaded | マルチスレッド、シングルスレッド |
| namespace (XML) | 名前空間 |
| native | ネイティブ |
| notarize (Apple) | 公証 |
| notices (the license texts an app carries) | ライセンス表示 |
| optional (`std::optional`) | optional：「エラーと optional」 |
| optional peer (dependency) | 省略可能なピア依存関係 |
| out-parameter | 出力引数 |
| output (a run's) | 出力 |
| overlay (GEOS: intersection, union, difference) | オーバーレイ |
| overload | オーバーロード |
| override point | 上書きポイント |
| overview (a raster's) | オーバービュー |
| owner (an account's, a repository's) | 所有者 |
| package | パッケージ |
| package source | パッケージソース |
| page thread | ページスレッド |
| parse, parser | 解析する、パーサー |
| peer dependency | ピア依存関係 |
| placement (a store image's) | 表示位置 |
| plain Rust | 通常の Rust |
| playground | プレイグラウンド, the page's name too; its address stays /ja/playground/ |
| playbook (docs/playbooks) | playbook |
| plugin | プラグイン |
| pointer | ポインター；a Git LFS pointer file: Git LFS のポインターファイル |
| port (a crossbind port) | Not used since ADR-0021 (8 Dec 2026): ライブラリ, 「crossbind のライブラリ」 where it must be told from another's. The guide page "Prebuilt libraries" is ビルド済みライブラリ. |
| post-quantum | 耐量子 |
| prebuilt | ビルド済み |
| predictor (compression) | 予測子；（predictor） on first use |
| prerelease | プレリリース |
| private key, public key | 秘密鍵、公開鍵 |
| procedural macro | 手続き型マクロ |
| production | 本番環境 |
| progressive, baseline (JPEG) | プログレッシブ、ベースライン |
| projection, projected CRS | 投影、投影座標系 |
| promise | Promise |
| prompt (the line a reader pastes into their agent) | the reader's own words to the agent, a polite request with no pronoun: 「{url} の手順を読んで、このプロジェクトに crossbind を追加してください。」; the word itself: プロンプト |
| provenance (npm) | 来歴 |
| publish (to an app store) | 公開する：「アプリストアで公開する」；npm too |
| public (a package's headers or API) | 公開：「公開ヘッダー」；public and private stay as C++ keywords for members |
| publisher (a Windows app's identity) | 発行元；npm's trusted publisher: 信頼できる公開元（trusted publisher） |
| publisher (an extension that sends an app out) | パブリッシャー |
| recipe | レシピ |
| registry (npm, crates.io, container images) | レジストリ；a container image registry: コンテナーレジストリ |
| release (a version) | バージョン |
| release (putting one out), GitHub release | リリース；GitHub Release |
| release train | リリーストレイン |
| relief, shaded relief | 起伏、陰影起伏 |
| relink kit (the LGPL's) | 再リンクキット |
| repository | リポジトリ |
| reproject, reprojection | 再投影 |
| roaming folder (Windows) | ローミングのフォルダー |
| role (an extension's) | 役割；a cloud account's (IAM): ロール |
| rollout, staged rollout | ロールアウト、段階的公開 |
| round trip (to the worker) | 往復 |
| runner | ランナー |
| runtime (where code runs: a browser, Node.js) | 実行環境 |
| runtime (the layer, run time) | ランタイム |
| Runtime API (the page) | Runtime API |
| sample (the playground's) | サンプル; the Samples menu reads サンプル |
| sandbox | サンドボックス；App Sandbox as Apple names it |
| SBOM | SBOM |
| secret (CI) | シークレット |
| second (a run's time) | 秒：「1.2 秒」 |
| secure context | セキュアコンテキスト |
| self-signed | 自己署名 |
| serve (a page, an origin) | 配信する |
| service account | サービスアカウント |
| ship | an app or a package to its users: 配布する；files a package carries: 同梱する；a version: リリースする |
| sign in, sign out | サインイン、サインアウト |
| sign-in (a way to sign in: GitHub, Apple) | サインイン方法 |
| Simulator (iOS) | シミュレーター；iOS シミュレーター where the platform is not said |
| skill | スキル |
| slice (Rust) | スライス |
| sliver (a thin gap or overlap) | スリバー；（細長い隙間や重なり） on first use |
| slot (a pointer's, a module's) | スロット：ポインタースロット |
| snapshot (a preview's web build) | スナップショット |
| spatial index, spatial filter | 空間インデックス、空間フィルター |
| specifier (an import's) | モジュール指定子 (MDN) |
| stack (memory) | スタック |
| static export (Next.js) | 静的エクスポート |
| stream (data) | ストリーム：「ストリームとして」 |
| streaming compile (wasm) | ストリーミングコンパイル |
| string | 文字列 |
| strip (a binary's symbols) | ストリップする |
| struct (C, C++) | 構造体：「C の構造体」；a class is クラス |
| sublicense | サブライセンス |
| submission (a store's), submit | 申請：「パートナーセンターの申請 API」；to submit: 提出する：「審査に提出」「App Review に提出」、Microsoft Store's: 「認定に提出」 |
| tarball | tarball |
| target | ターゲット |
| template (C++) | テンプレート |
| template (create-crossbind) | テンプレート：「テンプレートから始める」 |
| tester | テスター |
| third-party | サードパーティ |
| thread, main thread | スレッド、メインスレッド |
| throw (an exception) | 例外を投げる |
| tiepoint (GeoTIFF) | タイポイント |
| tile (an image's, a map's) | タイル |
| token | トークン |
| tool (a project's: Vite, Rsbuild, webpack…) | ツール：「プロジェクトのツール」 |
| toolchain | ツールチェーン |
| tooltip | ツールチップ |
| top frame | 最上位フレーム |
| track (Google Play) | トラック：テストトラック、内部テスト、製品版トラック |
| track (GPS, GPX) | トラック；a route is ルート, a waypoint ウェイポイント |
| transliterate | 翻字する |
| Try it (the tutorial's) | 試してみる |
| Tutorial | チュートリアル |
| umbrella package | アンブレラパッケージ |
| union (C) | 共用体：「`PJ_COORD` 共用体」 |
| upload, upload key | アップロード、アップロード鍵 |
| updater | アップデーター |
| upstream | アップストリーム |
| variadic | 可変長引数 |
| variant (a library's) | バリアント |
| viewshed | 可視領域 |
| warning; problem (what a check finds) | 警告；問題（VS Code） |
| warranty | 保証 |
| watch (files, a dev server's) | 監視する |
| webview (the system's) | WebView：「システムの WebView」 |
| well-formed (XML) | 整形式 |
| worker, worker mode | ワーカー、ワーカーモード; `useWorker` and Web Worker as written |
| workflow, job (GitHub Actions) | ワークフロー、ジョブ |
| workspace (npm, pnpm) | ワークスペース |

## Release notes

A translated note, releases/crossbind/ja/<version>.md, keeps its English block for block: the same headings,
paragraphs, list items and code blocks, and each inline code span and link target as written (test/changelog.test.mjs
checks). A bold lead-in is translated with its sentence. The headings read:

| English | Japanese |
|---|---|
| Highlights | ハイライト |
| Breaking changes | 破壊的変更 |
| Migration notes | 移行メモ |
| Fixes | 修正 |
| Known limitations | 既知の制限 |
| None. / None known. | なし。/ 既知の制限はありません。 |
| What is in it, Upgrading (entries before the notes) | 内容、アップグレード |
| Patch changes | パッチの変更 |
| Note on versions | バージョンについての注記 |
| For extension authors | 拡張機能の作者向け |
| Reference: (a lead-in) | リファレンス： |

A subheading reads as its term does: ポート, イメージ, アプリ, バインディング. A sentence several notes carry, as a known
limitation does from release to release, reads the same in each.
