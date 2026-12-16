// The activities extension as an app's crossbind.config.js lists it, with the types of the user activities the app sets
// and continues: extensions: [activities({ types: ['com.example.notes.edit'] })].
export default function activities({ types = [] } = {}) {
    return {
        name: 'activities',
        contract: 13,
        root: import.meta.dirname,
        ...(types.length > 0 ? { gives: {
            'app:part': {
                options: { types },
                activityTypes: types,
                macos: { sources: ['native/apple.mm'] },
                ios: { sources: ['native/apple.mm'] },
            },
        } } : {}),
    };
}
