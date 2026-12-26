export default function language() {
    return {
        name: 'language',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                options: ({ app }) => ({ languages: app.languages }),
                sources: ['native/language.cpp'],
                macos: { sources: ['native/apple.mm'] },
                ios: { sources: ['native/apple.mm'], privacy: { userDefaults: ['CA92.1'] } },
                android: { sources: ['native/android.cpp'], java: 'native/android', class: 'dev.crossbind.extension.language.LanguageExtension' },
            },
        },
    };
}
