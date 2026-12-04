import { say, time } from './log.js';

// A note of the time, kept in each storage a page has: localStorage, IndexedDB, and OPFS where the web view has one.
const KEY = 'device-check-note';
const DATABASE = 'device-check';
const STORE = 'notes';
const NO_OPFS = 'none in this web view';

function inDatabase(mode, act) {
    return new Promise((resolve, reject) => {
        const opened = indexedDB.open(DATABASE, 1);
        opened.onupgradeneeded = () => opened.result.createObjectStore(STORE);
        opened.onerror = () => reject(opened.error);
        opened.onsuccess = () => {
            const transaction = opened.result.transaction(STORE, mode);
            const request = act(transaction.objectStore(STORE));
            transaction.oncomplete = () => {
                opened.result.close();
                resolve(request.result);
            };
            transaction.onerror = () => reject(transaction.error);
        };
    });
}

const opfs = () => (navigator.storage?.getDirectory ? navigator.storage.getDirectory() : null);

// Each store's write answers nothing where it kept the note, and its read what it holds, or nothing.
const STORES = {
    localStorage: {
        write: (note) => { localStorage.setItem(KEY, note); },
        read: () => localStorage.getItem(KEY),
    },
    IndexedDB: {
        write: async (note) => { await inDatabase('readwrite', (store) => store.put(note, KEY)); },
        read: () => inDatabase('readonly', (store) => store.get(KEY)),
    },
    OPFS: {
        async write(note) {
            const directory = await opfs();
            if (!directory) return NO_OPFS;
            const writable = await (await directory.getFileHandle(`${KEY}.txt`, { create: true })).createWritable();
            await writable.write(note);
            await writable.close();
            return undefined;
        },
        async read() {
            const directory = await opfs();
            if (!directory) return NO_OPFS;
            try {
                return await (await (await directory.getFileHandle(`${KEY}.txt`)).getFile()).text();
            } catch (error) {
                if (error.name === 'NotFoundError') return null;
                throw error;
            }
        },
    },
};

async function eachStore(act, otherwise) {
    const parts = [];
    for (const [name, store] of Object.entries(STORES)) {
        try {
            parts.push(`${name} ${(await act(store)) ?? otherwise}`);
        } catch (error) {
            parts.push(`${name} ${error.name}`);
        }
    }
    return parts.join('; ');
}

export async function saveNote() {
    const note = `a note of ${time()}`;
    say('storage', `saved "${note}": ${await eachStore((store) => store.write(note), 'kept it')}`);
}

export async function readNotes() {
    say('storage', `read: ${await eachStore((store) => store.read(), 'holds nothing')}`);
}
