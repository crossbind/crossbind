// The languages of an app's page, app({ languages }), its default first.
const CODE = /^[a-z]{2,3}(-[A-Z][a-z]{3})?(-([A-Z]{2}|\d{3}))?$/;
// Apple names Chinese by its script.
const APPLE_NAMES = { zh: 'zh-Hans', 'zh-CN': 'zh-Hans', 'zh-TW': 'zh-Hant' };

export function appLanguages(config) {
    const { languages } = config.app;
    if (languages === undefined) return [];
    if (!Array.isArray(languages) || languages.length === 0) {
        throw new Error(`crossbind: app({ languages }) ${JSON.stringify(languages)} is no list of language codes, the app's default first, as ['en', 'tr'] is.`);
    }
    languages.forEach((code, index) => {
        if (typeof code !== 'string' || !CODE.test(code)) {
            throw new Error(`crossbind: app({ languages }) ${JSON.stringify(code)} is no language code, as en, pt-BR and zh-Hant are.`);
        }
        if (languages.indexOf(code) !== index) throw new Error(`crossbind: app({ languages }) lists ${code} twice.`);
    });
    return [...languages];
}

export const appleLanguage = (code) => APPLE_NAMES[code] ?? code;

// The Info.plist keys by which macOS and iOS know the app's languages.
export function appleLanguageKeys(config) {
    const names = appLanguages(config).map(appleLanguage);
    return names.length === 0 ? {} : { CFBundleDevelopmentRegion: names[0], CFBundleLocalizations: names };
}
