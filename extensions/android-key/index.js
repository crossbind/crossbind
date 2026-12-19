// The key that signs an Android app for a store: crossbind's own app and React Native's both bring it.
import { KEY, SETTINGS, createKey, importKey } from './signing.js';

export default function androidKey() {
    return {
        name: 'android-key', contract: 13, options: {},
        root: import.meta.dirname,
        settings: SETTINGS,
        keys: {
            android: {
                help: 'the upload key, which signs what goes to Google Play. Google keeps its certificate alone: a lost key takes a reset in Play Console, 72 hours long',
                settings: KEY,
                create: createKey,
                import: importKey,
            },
        },
    };
}
