import { matchRoute } from './routes.js';

// The address a signed-out visitor asked for, kept in the tab while they sign in: no page of the server takes an address
// to go to from a request. What comes back is an address of the panel or nothing.
const KEY = 'crossbind.cloud.return';

export function keepAddress(storage, pathname) {
    try {
        storage.setItem(KEY, pathname);
    } catch {
        // A browser that refuses storage signs in to Projects.
    }
}

export function takeAddress(storage) {
    try {
        const pathname = storage.getItem(KEY);
        storage.removeItem(KEY);
        return pathname && pathname !== '/' && matchRoute(pathname) ? pathname : null;
    } catch {
        return null;
    }
}
