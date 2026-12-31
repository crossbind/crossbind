// The guide's "React Native" page (src/guide/pages/react-native.js) in Vietnamese, keyed by its English.
export default {
    'React Native': 'React Native',
    'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.':
        'Gọi C++ từ ứng dụng React Native và Expo qua JSI: cài đặt, Metro, iOS, Android và Expo.',
    "On Android and iOS your C++ compiles to native libraries inside the app's Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.":
        'Trên Android và iOS, code C++ của bạn được biên dịch thành thư viện native bên trong các bản build Gradle và Xcode của ứng dụng, và JavaScript gọi chúng qua JSI, không có WebAssembly. Bạn import một file header từ một component, như trên web, và gọi nó sau `initNative()`.',
    'Run `crossbind build -o react-native -p ios` for the Xcode archive or `crossbind build -o react-native -p android` for the Android application. Gradle and the crossbind pod request `react-native-module` for the selected machine. The pod writes one link list for that SDK, so libraries need no individual podspecs. Keep `dist/` and `.crossbind/` out of version control.':
        'Chạy `crossbind build -o react-native -p ios` để có archive cho Xcode hoặc `crossbind build -o react-native -p android` để có ứng dụng Android. Gradle và pod crossbind yêu cầu `react-native-module` cho máy đã chọn. Pod ghi một danh sách link cho SDK đó, nên các thư viện không cần podspec riêng. Không đưa `dist/` và `.crossbind/` vào hệ thống quản lý phiên bản.',
    'Set up': 'Thiết lập',
    'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.':
        'Cài các package runtime dưới dạng dependency, để React Native tự động link chúng, và `crossbind` dưới dạng dev dependency.',
    'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/extension-zlib` installs a library with its `-android` and `-ios` packages and lists it:':
        'Bản build Android cần Docker hoặc một [runner từ xa](/guide/remote-builds/); bản build iOS chạy trên máy Mac. Cả hai đều cần công cụ di động trong [Yêu cầu](/guide/quick-start/#prerequisites). Thêm một `crossbind.config.mjs` ở thư mục gốc của dự án; `crossbind add @crossbind/extension-zlib` cài một thư viện cùng các package `-android` và `-ios` của nó và khai báo nó:',
    'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):':
        'Code C++ của bạn nằm trong `src/native`. Import file header của nó từ một component và gọi nó khi `initNative()` đã resolve (`Native` là một class trong `src/native/native.h`):',
    'To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.':
        'Để bắt đầu từ một template: `{create} -- my-app Mobile "React Native" "Native CLI"`, hoặc `Expo` làm đối số cuối.',
    Metro: 'Metro',
    "`crossbind()` wraps Metro's config, as the outermost wrapper; [Metro](/guide/metro/) has a config of your own, other wrappers and workspaces:":
        '`crossbind()` bao quanh cấu hình của Metro, là wrapper ngoài cùng; [Metro](/guide/metro/) nói về cấu hình của riêng bạn, các wrapper khác và workspace:',
    iOS: 'iOS',
    'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:':
        'Thư viện iOS được build ngay trên máy Mac, với Xcode tại `/Applications/Xcode.app`, cho iOS 15.1 trở lên. Cài các pod, rồi chạy ứng dụng:',
    'Run `pod install` to add the crossbind build phases. When Xcode builds the app, they build the native module for the selected SDK and copy its data files into the app.':
        'Chạy `pod install` để thêm các build phase của crossbind. Khi Xcode build ứng dụng, các phase này build module native cho SDK đã chọn và sao chép các file dữ liệu của nó vào ứng dụng.',
    'An app on Swift Package Manager': 'Ứng dụng dùng Swift Package Manager',
    "crossbind's iOS side installs with CocoaPods. On a Mac, `npx @react-native-community/cli init` sets a new React Native 0.87 or newer app up with Swift Package Manager instead: create the app with `--skip-spm`, or bring one created that way back to CocoaPods with `npx react-native spm deinit`, then `pod install`.":
        'Phần iOS của crossbind được cài bằng CocoaPods. Trên Mac, `npx @react-native-community/cli init` thiết lập ứng dụng mới dùng React Native 0.87 trở lên bằng Swift Package Manager thay vì CocoaPods: hãy tạo ứng dụng với `--skip-spm`, hoặc đưa ứng dụng đã tạo như vậy về lại CocoaPods bằng `npx react-native spm deinit`, rồi chạy `pod install`.',
    'A hosted macOS runner in CI needs no Docker either: on a Mac, crossbind makes the iOS bridges with `@crossbind/bridge-tools`, which npm installs with crossbind there.':
        'Một runner macOS được host trong CI cũng không cần Docker: trên máy Mac, crossbind tạo cầu nối iOS bằng `@crossbind/bridge-tools`, thứ npm cài cùng crossbind ở đó.',
    'Xcode cannot find Node.js': 'Xcode không tìm thấy Node.js',
    "The `crossbind` build phase runs `node` by name, from Xcode's environment rather than your shell's. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.":
        'Build phase `crossbind` chạy `node` theo tên, từ môi trường của Xcode chứ không phải của shell. Nếu không tìm thấy nó ở đó, hãy link nó một lần: `ln -s $(which node) /usr/local/bin/node`.',
    Android: 'Android',
    'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.':
        'Không có bước riêng: `npm run android` build các cầu nối và code C++ của bạn bên trong Gradle.',
    "ABIs: `arm64-v8a` and `x86_64`, narrowed to the app's `reactNativeArchitectures`. An app for TVs, on `react-native-tvos`, builds the 32-bit `armeabi-v7a` too, which many a TV runs alone.":
        'ABI: `arm64-v8a` và `x86_64`, được thu hẹp theo `reactNativeArchitectures` của ứng dụng. Một ứng dụng cho TV, dùng `react-native-tvos`, cũng được build cho `armeabi-v7a` 32 bit, loại duy nhất mà nhiều TV chạy được.',
    "CMake 3.28 or newer, which the extension's CMake script requires.":
        'CMake 3.28 trở lên, mà script CMake của extension yêu cầu.',
    "The app's `ndkVersion` is the NDK crossbind's images build with, or a newer one: crossbind's Android libraries link that NDK's `libc++_shared.so`. On an older one, or with none set, the build stops and names the version to set in `android/build.gradle`; an Expo app's prebuild sets it.":
        '`ndkVersion` của ứng dụng là NDK mà các image của crossbind dùng để build, hoặc một bản mới hơn: các thư viện Android của crossbind link `libc++_shared.so` của NDK đó. Với một bản cũ hơn, hoặc khi chưa đặt, bản build dừng lại và nêu phiên bản cần đặt trong `android/build.gradle`; bước prebuild của ứng dụng Expo tự đặt nó.',
    "Your C++ compiles with the app's NDK at its `minSdkVersion`, 24 when the app sets none. The prebuilt libraries come from crossbind's Android image, built against API level 33.":
        'Code C++ của bạn được biên dịch bằng NDK của ứng dụng theo `minSdkVersion` của nó, 24 khi ứng dụng không đặt. Các thư viện build sẵn đến từ image Android của crossbind, build cho API level 33.',
    Expo: 'Expo',
    "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.":
        'Expo Go không tải được code C++ của bạn, nên ứng dụng cần các dự án native riêng, thứ mà `expo prebuild` tạo ra. Cài cùng các package như trên, thêm `crossbind` vào danh sách plugin của `app.json` và khai báo extension React Native trong `crossbind.config.mjs` trước khi prebuild; `crossbind add @crossbind/extension-react-native` cài và khai báo nó trong một bước.',
    "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:":
        'Trong lúc prebuild, extension thiết lập dự án iOS cho crossbind: chỉ simulator arm64, tối thiểu iOS 15.1, và vòng đời UIScene mà iOS 27 yêu cầu. Hãy bao cấu hình Metro riêng của Expo theo cùng cách:',
    "Expo's web build compiles the same imports to WebAssembly with Expo's own commands, once `react-native-web` is installed: [Expo's web build](/guide/metro/#web) has what each does.":
        'Bản build web của Expo biên dịch cùng các import sang WebAssembly bằng các lệnh của chính Expo, sau khi `react-native-web` được cài: [Bản build web của Expo](/guide/metro/#web) cho biết mỗi lệnh làm gì.',
    'Threads and files': 'Thread và file',
    "Android and iOS builds are always multithreaded with the device's own threads: no headers are needed, and `useWorker` does not apply. `threading` changes only the Expo web build.":
        'Bản build Android và iOS luôn đa luồng với các thread riêng của thiết bị: không cần header nào, và `useWorker` không áp dụng. `threading` chỉ thay đổi bản build web của Expo.',
    "C++ opens real files in the app's sandbox; there are no `/opfs` or `/memfs` mounts.":
        'C++ mở file thật trong sandbox của ứng dụng; không có mount `/opfs` hay `/memfs`.',
    'Release builds': 'Bản build release',
    "The C++ compiles inside the app's own build, so a release build needs no extra step:":
        'Code C++ được biên dịch bên trong chính bản build của ứng dụng, nên bản build release không cần bước bổ sung nào:',
    'A React Native CLI project from create-crossbind has no Android release key, and a device installs no unsigned app. Until you [add your key](https://reactnative.dev/docs/signed-apk-android), try the build with `npx react-native run-android --mode deviceTest`.':
        'Dự án React Native CLI tạo bằng create-crossbind không có khóa phát hành Android, và thiết bị không cài ứng dụng chưa ký. Trước khi bạn [thêm khóa của mình](https://reactnative.dev/docs/signed-apk-android), hãy thử bản build bằng `npx react-native run-android --mode deviceTest`.',
    Limits: 'Giới hạn',
    'React Native 0.81 or newer: on an older one the generated bridges stop compiling, with errors about `facebook::jsi::UUID` or `getRuntimeData`.':
        'React Native 0.81 trở lên: trên bản cũ hơn, các cầu nối được tạo sẽ không biên dịch được, với lỗi về `facebook::jsi::UUID` hoặc `getRuntimeData`.',
    'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.':
        'Bản build cho iOS simulator chỉ có arm64, nên cần máy Mac dùng chip Apple.',
    "A function newly imported from a library's header works only after the next native build; until then the call fails with `... is not bound in the native module`.":
        'Một hàm mới được import từ file header của một thư viện chỉ hoạt động sau lần build native tiếp theo; trước đó lời gọi lỗi với `... is not bound in the native module`.',
    '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) are complete apps.':
        '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) và [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) là các ứng dụng hoàn chỉnh.',
};
