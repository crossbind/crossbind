// The react-native extension's page, its README (extensions/react-native/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    'react-native': 'react-native',
    'React Native and Expo apps: the native module, the builds Xcode and Gradle run, and `"plugins": ["crossbind"]` in an Expo app\'s config.':
        'React Native 和 Expo 應用程式：原生模組、Xcode 和 Gradle 執行的建置，以及 Expo 應用程式設定中的 `"plugins": ["crossbind"]`。',
    npm: 'npm',
    Source: '來源',
    Install: '安裝',
    "React Native's autolinking reads the app's own dependencies, so the app installs this package, and the package of its iOS pod beside it.":
        'React Native 的自動連結（autolinking）只會讀取應用程式自己的依賴套件，所以應用程式要安裝這個套件，並在旁邊一起安裝它的 iOS pod 套件。',
    Use: '用法',
    "An Expo app lists the extension, and names crossbind among its config's plugins:":
        'Expo 應用程式要列出這個擴充功能，並在設定的 plugins 中加入 crossbind：',
    "`expo prebuild` then leaves out the x86_64 simulator architecture crossbind's libraries have no slice for, adopts the scene lifecycle iOS 27 asks for, and sets the NDK crossbind's Android libraries build with.":
        '接著，`expo prebuild` 會略過 crossbind 函式庫沒有對應 slice 的 x86_64 模擬器架構、採用 iOS 27 要求的 scene 生命週期，並設定 crossbind 的 Android 函式庫建置時所用的 NDK。',
};
