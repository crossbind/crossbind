import { appStoreKey as keyOf } from '@crossbind/extension-app/store';
export { xcodebuild, unreasonedApis, privacyCategories } from '@crossbind/extension-app/store';

const KEY = ['APPLE_API_KEY', 'APPLE_API_KEY_ID', 'APPLE_API_ISSUER'];
export const appStoreKey = (settings) => keyOf({}, Object.fromEntries(KEY.map((name) => [name, settings[name]])));
