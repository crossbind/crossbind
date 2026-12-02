// The react-native extension's page, its README (extensions/react-native/README.md), in Chinese (China), keyed by its English.
export default {
    'react-native': 'react-native',
    'React Native and Expo apps: the native module, the builds Xcode and Gradle run, and `"plugins": ["crossbind"]` in an Expo app\'s config.':
        'React Native 和 Expo 应用：原生模块、Xcode 和 Gradle 运行的构建，以及 Expo 应用配置中的 `"plugins": ["crossbind"]`。',
    npm: 'npm',
    Source: '来源',
    Install: '安装',
    "React Native's autolinking reads the app's own dependencies, so the app installs this package, and the package of its iOS pod beside it.":
        'React Native 的自动链接（autolinking）读取的是应用自己的依赖，因此应用要安装这个包，并同时安装其 iOS pod 所在的包。',
    Use: '用法',
    "An Expo app lists the extension, and names crossbind among its config's plugins:":
        'Expo 应用要列出这个扩展，并在其配置的插件中写上 crossbind：',
    "`expo prebuild` then leaves out the x86_64 simulator architecture crossbind's libraries have no slice for, adopts the scene lifecycle iOS 27 asks for, and sets the NDK crossbind's Android libraries build with.":
        '之后 `expo prebuild` 会去掉 crossbind 的库没有对应 slice 的 x86_64 模拟器架构，采用 iOS 27 要求的场景生命周期，并设置 crossbind 的 Android 库构建时所用的 NDK。',
};
