import secureStorage from '@crossbind/extension-secure-storage';

export default function supabase() {
    return {
        name: 'supabase', root: import.meta.dirname, contract: 13,
        extensions: [secureStorage()],
        gives: { 'app:part': { ios: {}, android: {} } },
    };
}
