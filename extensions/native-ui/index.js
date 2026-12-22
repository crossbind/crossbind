// Match the headers in tooling/docker/webkitgtk-sysroot.txt. The linker needs
// the development symlinks and their targets together in the same sysroot.
const imagePackages = [
    'amd64 libcairo2-dev_1.16.0-5ubuntu2.1_amd64.deb 47fc5b16f6f3fb465c024fbd9b3d8c532b403aa1ba32f3c7e90a49fa771d475d',
    'amd64 libcairo2_1.16.0-5ubuntu2.1_amd64.deb 096c5309b8fb37aeb32636f13c58309005ef4aa73aaa4c4299c2e824c1fbd359',
    'amd64 libgdk-pixbuf-2.0-0_2.42.8+dfsg-1ubuntu0.5_amd64.deb dc19853a6d8981b6a4ab140f454d7ad4f4688f3de959663f30e18c6327b8a64f',
    'amd64 libgdk-pixbuf-2.0-dev_2.42.8+dfsg-1ubuntu0.5_amd64.deb cc9509e45318fb4e5f789854c35947b55939771ee1bd50af0194208a07deecf2',
    'arm64 libcairo2-dev_1.16.0-5ubuntu2.1_arm64.deb 49cd6479f427c95fe779eddd450bedb73efea17b7cd5238ec360bc3e451e0600',
    'arm64 libcairo2_1.16.0-5ubuntu2.1_arm64.deb e4e808280c412ca16324893bc14e411eee29077cdb80a78b1192d376c6bb9707',
    'arm64 libgdk-pixbuf-2.0-0_2.42.8+dfsg-1ubuntu0.5_arm64.deb 2b5052df4cd75570ae9534b6a73cd4a56c526d017b6ed1b0e03f532be7807c29',
    'arm64 libgdk-pixbuf-2.0-dev_2.42.8+dfsg-1ubuntu0.5_arm64.deb bdade2559f46f9325605bd45363c2f56e1a58220dc5a5d7bb1e3a59cc6ec557d',
];

// `historySwipe` is iOS's own swipe between the entries of the page's history, for a page that keeps its screens there.
export default function nativeUI({ historySwipe = true } = {}) {
    if (typeof historySwipe !== 'boolean') throw new Error('native-ui: historySwipe is true or false');
    return {
        name: 'native-ui',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                options: { historySwipe },
                windows: { sources: ['native/windows.cpp'], libraries: ['comctl32'] },
                linux: {
                    sources: ['native/linux.cpp'], packages: imagePackages, libraries: ['gdk_pixbuf-2.0', 'cairo'],
                    depends: ['libgdk-pixbuf-2.0-0', 'libcairo2'],
                },
                macos: { sources: ['native/macos.mm'], frameworks: ['ImageIO'] },
                ios: { sources: ['native/ios.mm'], frameworks: ['ImageIO'] },
                android: {
                    sources: ['native/android.cpp'],
                    java: 'native/android',
                    class: 'dev.crossbind.extension.nativeui.NativeUI',
                },
            },
        },
    };
}
