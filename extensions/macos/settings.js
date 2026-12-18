// What signs an app for Apple's systems, which an app, its stores and React Native's all read: one place says what each is.
export const APPLE_KEY = {
    APPLE_API_KEY: { help: 'the App Store Connect API key, a .p8 file', isFile: true },
    APPLE_API_KEY_ID: { help: 'its ID, where its file is not named AuthKey_<key id>.p8' },
    APPLE_API_ISSUER: { help: 'its issuer\'s ID' },
};
export const APPLE_TEAM = { XCODE_DEVELOPMENT_TEAM: { help: 'the Apple team that signs an app whose config names none' } };
export const APPLE_IDENTITY = { APPLE_SIGNING_IDENTITY: { help: 'the Developer ID a macOS app is signed with outside the App Store' } };
