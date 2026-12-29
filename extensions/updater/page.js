import { checkedOptions, invoke } from '@crossbind/core-app-page';

const NO_UPDATES = 'crossbind: this app does not update itself: a desktop app does with updater({ url, publicKey }) in crossbind.config.js, and an app from a store updates its page with updater({ pageUrl, publicKey })';

const isWithout = (error, name) => error?.message === `crossbind: an app has no function ${name}`;

// A function of the updater's, which an app without one hears of by what it needs.
async function ofUpdater(name, options) {
    try {
        return await invoke(name, options);
    } catch (error) {
        throw isWithout(error, name) ? new Error(NO_UPDATES) : error;
    }
}

// One check or install runs at a time, and another rejects meanwhile.
export const updater = {
    // Says that this page works, which an update of the page has 10 seconds in front to do: without it, the page before
    // comes back. It does nothing in the page the app came with and in an app without updates.
    async ready() {
        try {
            await invoke('updater.ready');
        } catch (error) {
            if (!isWithout(error, 'updater.ready')) throw error;
        }
    },
    // The version updater's url or pageUrl in crossbind.config.js offers when it is newer than the app's, as { version },
    // or null.
    check: async () => ofUpdater('updater.check'),
    // Downloads that version, checks that the key of updater's publicKey signed it and installs it: in place of the app,
    // which then quits and opens the new version, or of its page, which every window then shows, or with restart: false
    // the app's next start. It rejects when that fails.
    install: async (options = {}) => ofUpdater('updater.install', checkedOptions('updater.install', options, { restart: 'boolean' })),
};
