/** What the event shortcut-item carries: the type of the quick action of shortcuts({ items }) its user tapped on an iOS or Android app's icon. */
export interface ShortcutItem {
    type: string;
}

declare module 'crossbind/runtime/app.js' {
    interface AppEvents {
        /** Calls listener with each tap of a quick action of shortcuts({ items }) on an iOS or Android app's icon once the page has called events.held('shortcut-item'), until the function it returns is called. */
        'shortcut-item': ShortcutItem;
    }
    interface HeldEvents {
        /** The taps of the quick actions of shortcuts({ items }) that the host held for the page, which came before it asked since it loaded, the launch's own among them. */
        'shortcut-item': ShortcutItem;
    }
}
