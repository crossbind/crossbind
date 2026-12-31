// The guide's "React Native" page (src/guide/pages/react-native.js) in Japanese, keyed by its English.
export default {
    'React Native': 'React Native',
    'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.':
        'React Native と Expo のアプリから JSI 経由で C++ を呼び出します：インストール、Metro、iOS、Android、Expo。',
    "On Android and iOS your C++ compiles to native libraries inside the app's Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.":
        'Android と iOS では、C++ はアプリの Gradle と Xcode のビルドの中でネイティブライブラリにコンパイルされ、JavaScript は WebAssembly を使わずに JSI 経由でそれを呼び出します。Web と同じようにコンポーネントからヘッダーファイルをインポートし、`initNative()` の後で呼び出します。',
    'Run `crossbind build -o react-native -p ios` for the Xcode archive or `crossbind build -o react-native -p android` for the Android application. Gradle and the crossbind pod request `react-native-module` for the selected machine. The pod writes one link list for that SDK, so libraries need no individual podspecs. Keep `dist/` and `.crossbind/` out of version control.':
        'Xcode 用のアーカイブには `crossbind build -o react-native -p ios`、Android アプリには `crossbind build -o react-native -p android` を実行します。Gradle と crossbind の pod は、選択したマシン向けの `react-native-module` を要求します。pod はその SDK 用のリンクリストを 1 つ書き出すので、ライブラリごとの podspec は不要です。`dist/` と `.crossbind/` はバージョン管理に含めないでください。',
    'Set up': 'セットアップ',
    'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.':
        'React Native が自動リンクできるよう、ランタイムのパッケージは dependencies として、`crossbind` は開発依存関係としてインストールします。',
    'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/extension-zlib` installs a library with its `-android` and `-ios` packages and lists it:':
        'Android のビルドには Docker か[リモートランナー](/guide/remote-builds/)が必要で、iOS のビルドは Mac 上で動きます。どちらにも[前提条件](/guide/quick-start/#prerequisites)にあるモバイル向けツールが必要です。プロジェクトのルートに `crossbind.config.mjs` を追加します。`crossbind add @crossbind/extension-zlib` は、ライブラリを `-android` と `-ios` のパッケージとともにインストールして登録します：',
    'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):':
        'C++ は `src/native` に置きます。コンポーネントからそのヘッダーファイルをインポートし、`initNative()` が解決したら呼び出します（`Native` は `src/native/native.h` のクラスです）：',
    'To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.':
        'テンプレートから始めるには：`{create} -- my-app Mobile "React Native" "Native CLI"`、または最後の引数を `Expo` にします。',
    Metro: 'Metro',
    "`crossbind()` wraps Metro's config, as the outermost wrapper; [Metro](/guide/metro/) has a config of your own, other wrappers and workspaces:":
        '`crossbind()` は、最も外側のラッパーとして Metro の設定を包みます。独自の設定、ほかのラッパー、ワークスペースは [Metro](/guide/metro/) で説明しています：',
    iOS: 'iOS',
    'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:':
        'iOS のライブラリは、`/Applications/Xcode.app` の Xcode を使って Mac 自身の上で、iOS 15.1 以降向けにビルドされます。pod をインストールしてから、アプリを実行します：',
    'Run `pod install` to add the crossbind build phases. When Xcode builds the app, they build the native module for the selected SDK and copy its data files into the app.':
        '`pod install` を実行して crossbind のビルドフェーズを追加します。Xcode がアプリをビルドするとき、これらのフェーズが選択した SDK 向けにネイティブモジュールをビルドし、そのデータファイルをアプリにコピーします。',
    'An app on Swift Package Manager': 'Swift Package Manager を使うアプリ',
    "crossbind's iOS side installs with CocoaPods. On a Mac, `npx @react-native-community/cli init` sets a new React Native 0.87 or newer app up with Swift Package Manager instead: create the app with `--skip-spm`, or bring one created that way back to CocoaPods with `npx react-native spm deinit`, then `pod install`.":
        'crossbind の iOS 側は CocoaPods でインストールします。Mac では `npx @react-native-community/cli init` が、React Native 0.87 以降の新しいアプリを CocoaPods ではなく Swift Package Manager で構成します。アプリを `--skip-spm` 付きで作成するか、そうして作成したアプリを `npx react-native spm deinit` で CocoaPods に戻してから `pod install` を実行します。',
    'A hosted macOS runner in CI needs no Docker either: on a Mac, crossbind makes the iOS bridges with `@crossbind/bridge-tools`, which npm installs with crossbind there.':
        'CI のホスト型 macOS ランナーでも Docker は不要です：Mac では、crossbind は `@crossbind/bridge-tools` で iOS のブリッジを作り、npm はそこで crossbind と一緒にそれをインストールします。',
    'Xcode cannot find Node.js': 'Xcode が Node.js を見つけられない',
    "The `crossbind` build phase runs `node` by name, from Xcode's environment rather than your shell's. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.":
        '`crossbind` のビルドフェーズは、シェルではなく Xcode の環境から、名前で `node` を実行します。そこで見つからない場合は、一度だけリンクを作成してください：`ln -s $(which node) /usr/local/bin/node`。',
    Android: 'Android',
    'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.':
        '別の手順はありません。`npm run android` が Gradle の中でブリッジと C++ をビルドします。',
    "ABIs: `arm64-v8a` and `x86_64`, narrowed to the app's `reactNativeArchitectures`. An app for TVs, on `react-native-tvos`, builds the 32-bit `armeabi-v7a` too, which many a TV runs alone.":
        'ABI：`arm64-v8a` と `x86_64`。アプリの `reactNativeArchitectures` に絞り込まれます。`react-native-tvos` を使うテレビ向けアプリは、32 ビットの `armeabi-v7a` 向けにもビルドされます。多くのテレビはこれしか実行できません。',
    "CMake 3.28 or newer, which the extension's CMake script requires.": 'CMake 3.28 以降。拡張機能の CMake スクリプトが必要とします。',
    "The app's `ndkVersion` is the NDK crossbind's images build with, or a newer one: crossbind's Android libraries link that NDK's `libc++_shared.so`. On an older one, or with none set, the build stops and names the version to set in `android/build.gradle`; an Expo app's prebuild sets it.":
        'アプリの `ndkVersion` は、crossbind のイメージがビルドに使う NDK か、それより新しいものにします：crossbind の Android ライブラリは、その NDK の `libc++_shared.so` をリンクします。古いものや未設定の場合、ビルドは停止して、`android/build.gradle` に設定すべきバージョンを示します。Expo のアプリでは prebuild が設定します。',
    "Your C++ compiles with the app's NDK at its `minSdkVersion`, 24 when the app sets none. The prebuilt libraries come from crossbind's Android image, built against API level 31.":
        'C++ は、アプリの NDK でその `minSdkVersion`（アプリが設定しない場合は 24）向けにコンパイルされます。ビルド済みのライブラリは crossbind の Android イメージから届き、API レベル 31 に対してビルドされています。',
    Expo: 'Expo',
    "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.":
        'Expo Go は C++ を読み込めないので、アプリには独自のネイティブプロジェクトが必要で、それは `expo prebuild` が生成します。上と同じパッケージをインストールし、`app.json` のプラグインに `crossbind` を追加して、prebuild の前に `crossbind.config.mjs` に React Native の拡張機能を登録します。`crossbind add @crossbind/extension-react-native` は、インストールと登録を 1 回で行います。',
    "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:":
        'prebuild の間に、拡張機能は iOS のプロジェクトを crossbind 向けに設定します：arm64 のシミュレーターのみ、iOS 15.1 以上、そして iOS 27 が必要とする UIScene のライフサイクル。Expo 自身の Metro の設定も同じように包みます：',
    "Expo's web build compiles the same imports to WebAssembly with Expo's own commands, once `react-native-web` is installed: [Expo's web build](/guide/metro/#web) has what each does.":
        '`react-native-web` をインストールすれば、Expo の Web ビルドは Expo 自身のコマンドで同じインポートを WebAssembly にコンパイルします：各コマンドの動作は [Expo の Web ビルド](/guide/metro/#web)にあります。',
    'Threads and files': 'スレッドとファイル',
    "Android and iOS builds are always multithreaded with the device's own threads: no headers are needed, and `useWorker` does not apply. `threading` changes only the Expo web build.":
        'Android と iOS のビルドは、常にデバイス自身のスレッドを使うマルチスレッドです。ヘッダーは不要で、`useWorker` は適用されません。`threading` が変えるのは Expo の Web ビルドだけです。',
    "C++ opens real files in the app's sandbox; there are no `/opfs` or `/memfs` mounts.":
        'C++ はアプリのサンドボックス内の実際のファイルを開きます。`/opfs` や `/memfs` のマウントはありません。',
    'Release builds': 'リリースビルド',
    "The C++ compiles inside the app's own build, so a release build needs no extra step:":
        'C++ はアプリ自身のビルドの中でコンパイルされるので、リリースビルドに追加の手順は必要ありません：',
    'A React Native CLI project from create-crossbind has no Android release key, and a device installs no unsigned app. Until you [add your key](https://reactnative.dev/docs/signed-apk-android), try the build with `npx react-native run-android --mode deviceTest`.':
        'create-crossbind で作成した React Native CLI プロジェクトには Android のリリース鍵がなく、デバイスは署名のないアプリをインストールしません。[自分の鍵を追加する](https://reactnative.dev/docs/signed-apk-android)までは、`npx react-native run-android --mode deviceTest` でビルドを試してください。',
    Limits: '制限',
    'React Native 0.81 or newer: on an older one the generated bridges stop compiling, with errors about `facebook::jsi::UUID` or `getRuntimeData`.':
        'React Native 0.81 以降：それより古いと、生成されたブリッジが `facebook::jsi::UUID` や `getRuntimeData` に関するエラーでコンパイルできなくなります。',
    'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.':
        'iOS シミュレーターのビルドは arm64 のみなので、Apple シリコンの Mac が必要です。',
    "A function newly imported from a library's header works only after the next native build; until then the call fails with `... is not bound in the native module`.":
        'ライブラリのヘッダーファイルから新しくインポートした関数は、次のネイティブビルドの後でしか動きません。それまでは、呼び出しは `... is not bound in the native module` で失敗します。',
    '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) are complete apps.':
        '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) と [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) は完全なアプリです。',
};
