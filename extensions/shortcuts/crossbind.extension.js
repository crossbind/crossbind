// The shortcuts extension as an app's crossbind.config.js lists it, with the quick actions of the app's icon:
// extensions: [shortcuts({ items: [{ type: 'new-note', title: 'New note' }] })].
export default function shortcuts({ items = [] } = {}) {
    return {
        name: 'shortcuts',
        contract: 11,
        root: import.meta.dirname,
        // A phone with quick actions of its own.
        fromApp: (api) => (['ios', 'android'].includes(api.platform) && items.length > 0 ? {} : null),
        app: {
            shortcutItems: items,
            ios: { sources: ['native/shortcuts.cpp'] },
            android: { sources: ['native/shortcuts.cpp'] },
        },
    };
}
