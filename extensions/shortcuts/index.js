// The shortcuts extension as an app's crossbind.config.js lists it, with the quick actions of the app's icon:
// extensions: [shortcuts({ items: [{ type: 'new-note', title: 'New note' }] })].
export default function shortcuts({ items = [] } = {}) {
    return {
        name: 'shortcuts',
        contract: 13,
        root: import.meta.dirname,
        ...(items.length > 0 ? { gives: {
            'app:part': {
                shortcutItems: items,
                ios: { sources: ['native/shortcuts.cpp'] },
                android: { sources: ['native/shortcuts.cpp'] },
            },
        } } : {}),
    };
}
