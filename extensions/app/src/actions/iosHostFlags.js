// Only the iOS host needs the bundled Xcode toolchain. Libraries use the platform's own CMake settings.
export function iosHostFlags({ arch, name, root, version, team = '' }) {
    const sdk = arch === 'iphoneos' ? 'iPhoneOS' : 'iPhoneSimulator';
    const sysroot = `/Applications/Xcode.app/Contents/Developer/Platforms/${sdk}.platform/Developer/SDKs/${sdk}.sdk`;
    return [
        `-DCMAKE_TOOLCHAIN_FILE='${root}/cpp/ios.toolchain.cmake'`,
        `-DPLATFORM=${arch === 'iphoneos' ? 'OS64' : 'SIMULATORARM64'}`,
        `-DDEPLOYMENT_TARGET=${version}`,
        '-DARCHS=arm64',
        '-DENABLE_BITCODE=TRUE',
        '-DBUILD_SHARED_LIBS=OFF',
        '-DFRAMEWORK=TRUE',
        `-DCMAKE_OSX_DEPLOYMENT_TARGET=${version}`,
        '-DCMAKE_SYSTEM_NAME=iOS',
        `-DMACOSX_FRAMEWORK_IDENTIFIER=dev.crossbind.${name}`,
        `-DCMAKE_XCODE_ATTRIBUTE_PRODUCT_BUNDLE_IDENTIFIER=dev.crossbind.${name}`,
        `-DCMAKE_OSX_SYSROOT='${sysroot}'`,
        '-DCMAKE_OSX_ARCHITECTURES=arm64',
        '-DCMAKE_SYSTEM_PROCESSOR=arm64',
        `-DCMAKE_C_FLAGS=${arch === 'iphoneos' ? '-fembed-bitcode' : '-fembed-bitcode-marker'}`,
        `-DCMAKE_CXX_FLAGS=${arch === 'iphoneos' ? '-fembed-bitcode' : '-fembed-bitcode-marker'}`,
        "-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGN_IDENTITY='iPhone Developer'",
        `-DCMAKE_XCODE_ATTRIBUTE_DEVELOPMENT_TEAM=${team}`,
    ];
}
