import { device, invoke } from '@crossbind/core-app-page';

// Android's Back, which a page takes while it shows what Back closes: each Back calls the newest taker's listener alone,
// and does nothing else, until that taker lets go. A platform with no Back takes nothing, and the host is not asked.
export const back = {
    // The function that lets go, once the host has taken Back for the page.
    take: async (listener) => {
        if (typeof listener !== 'function') throw new TypeError('crossbind: back.take takes a function to call at each Back.');
        if (device.platform !== 'android') return () => {};
        const letGo = new AbortController();
        return new Promise((resolve, reject) => {
            invoke('back.take', {}, {
                signal: letGo.signal,
                onMessage: (message) => (message === 'taken' ? resolve(() => { letGo.abort(); }) : listener()),
            }).catch(reject);
        });
    },
};
