// The packages the measurements pin, each at its latest release when they were set up. A crossbind release carries only
// the packages that changed, so its extensions differ in version.
export const VERSIONS = {
    crossbind: '2.0.0-beta.92',
    'create-crossbind': '2.0.0-beta.92',
    '@crossbind/extension-app': '2.0.0-beta.92',
    '@crossbind/extension-cpp': '2.0.0-beta.92',
    '@crossbind/extension-rust': '2.0.0-beta.89',
    '@crossbind/extension-react-native': '2.0.0-beta.89',
    '@crossbind/core-embind-napi': '2.0.0-beta.92',
    vite: '8.4.6',
    typescript: '7.1.2',
    'create-electron-app': '8.1.2',
    '@electron-forge/maker-dmg': '8.1.2',
    electron: '45.8.2',
    'node-addon-api': '8.9.2',
    'node-gyp': '13.2.0',
    binaryen: '134.0.0',
    'create-tauri-app': '4.7.5',
    '@tauri-apps/cli': '2.13.1',
    '@tauri-apps/api': '2.13.0',
    '@napi-rs/cli': '3.13.0',
    '@react-native-community/cli': '21.1.2',
    'react-native': '0.89.1',
    'react-native-nitro-modules': '0.37.2',
    nitrogen: '0.37.2',
    'create-react-native-library': '0.65.0',
    'uniffi-bindgen-react-native': '0.31.0-8',
    '@ubjs/core': '0.31.0-8',
};
export const CRATES = { tauri: '2.13.1', uniffi: '0.31', 'wasm-bindgen': '0.2.126' };
export const pinned = (name) => `${name}@${VERSIONS[name]}`;
