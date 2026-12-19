import * as secure from '@crossbind/extension-secure-storage/page';

const storage = {
    getItem: (key) => secure.getItem({ key }),
    setItem: (key, value) => secure.setItem({ key, value }),
    removeItem: (key) => secure.removeItem({ key }),
};

export async function createClient({ url, publishableKey } = {}) {
    if (typeof url !== 'string' || !/^https:\/\/[a-z0-9.-]+(?::\d+)?\/?$/i.test(url)) {
        throw new TypeError('Supabase requires an HTTPS project URL.');
    }
    if (typeof publishableKey !== 'string' || !/^sb_publishable_.+/.test(publishableKey)) {
        throw new TypeError('Supabase requires a publishable key.');
    }
    const sdk = await import('@supabase/supabase-js');
    return sdk.createClient(url, publishableKey, { auth: { storage, detectSessionInUrl: false } });
}
