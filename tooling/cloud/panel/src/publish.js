// Publish's five steps, and which is open: the first one not done. Upload is never done, as Google Play tells crossbind
// nothing.
const STEPS = ['store', 'appId', 'key', 'sign', 'upload'];
// What the signing page keeps in this browser once it signed: the key's certificate, by app ID (signing-kit/scripts/android/client.js).
const PIN = 'crossbind.upload.';

export function pinOf(storage, appId) {
    if (!appId) return null;
    try {
        return storage.getItem(PIN + appId);
    } catch {
        return null;
    }
}

// Approval happens before signing. The kit makes a download link only after it has signed this exact revision.
export function signedHere(storage, project, version) {
    try {
        return storage.getItem('crossbind.cloud.signed.' + project) === String(version);
    } catch {
        return false;
    }
}

export function stepsOf({ stored, publish, version, pin, isSigned }) {
    const done = {
        store: Boolean(stored),
        appId: Boolean(publish.appId),
        key: Boolean(pin) || publish.signed.length > 0,
        sign: Boolean(pin && isSigned) && publish.signed.includes(version),
        upload: false,
    };
    return STEPS.map((id) => ({ id, isDone: done[id] }));
}

export const openStep = (steps) => steps.find((step) => !step.isDone).id;

// The ink of the icon's letters on its colour, as the signing page draws the icon (signing-kit/scripts/android/branding.js).
const LIGHT = 146000;
export function inkOn(color) {
    const [r, g, b] = color.slice(1).match(/../g).map((part) => parseInt(part, 16));
    return r * 299 + g * 587 + b * 114 > LIGHT ? '#142019' : '#ffffff';
}

// The store form as its person sees it: the saved page, defaults filled in, under the fields they changed, each kept with
// the value it had when they began.
const valuesOf = (edits) => Object.fromEntries(Object.entries(edits).map(([name, { value }]) => [name, value]));
export const shownListing = (listing, edits) => ({ ...listing, ...valuesOf(edits) });

// What Save store page sends: what the form shows, but the notes the page derives from the revision number, unless they
// were written, and an emptied field. Null where a teammate saved a field they changed since, which is not lost unseen.
export function listingToSave({ listing, stored }, edits) {
    if (Object.entries(edits).some(([name, { from }]) => listing[name] !== from)) return null;
    const { notes, ...rest } = shownListing(listing, edits);
    const isNotesWritten = Object.hasOwn(edits, 'notes') || Boolean(stored?.notes);
    const kept = { ...rest, ...(isNotesWritten ? { notes } : {}) };
    return Object.fromEntries(Object.entries(kept).map(([name, value]) => [name, value.trim()]).filter(([, value]) => value));
}

// The edits over the page saved since, for a second save that puts them over it knowingly.
export const rebased = (listing, edits) => Object.fromEntries(Object.entries(edits).map(([name, { value }]) => [name, { from: listing[name], value }]));
