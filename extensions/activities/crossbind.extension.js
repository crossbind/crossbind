// The activities extension as an app's crossbind.config.js lists it, with the types of the user activities the app sets
// and continues: extensions: [activities({ types: ['com.example.notes.edit'] })].
export default function activities({ types = [] } = {}) {
    return {
        name: 'activities',
        contract: 11,
        root: import.meta.dirname,
        // Its types, whose activities it hands the page, on the systems that continue them.
        fromApp: (api) => (['macos', 'ios'].includes(api.platform) && types.length > 0 ? { types: [...types] } : null),
        app: {
            activityTypes: types,
            macos: { sources: ['native/apple.mm'] },
            ios: { sources: ['native/apple.mm'] },
        },
    };
}
