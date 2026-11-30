import { createHmac, randomBytes } from 'node:crypto';

// What the run tells the flow of the system's clipboard it read past the page (e2e/device.js), on an endpoint of the
// device's loopback that answers any origin: which of the run's own texts the clipboard holds, else a digest of the text
// under a key of this run's alone, which no answer carries. A read before and one after still compare, and the text,
// on a developer's machine whatever they copied, stays in the run.
export const WRITTEN = 'steps-that-use-the-device';
export const RUN_TEXTS = Object.freeze([WRITTEN, 'one', 'two', 'three', 'four']);
const KEY = randomBytes(32);
const DIGEST_LENGTH = 16;

export function clipboardAnswer(text) {
    if (text === null) return {};
    if (RUN_TEXTS.includes(text)) return { own: text };
    return { digest: createHmac('sha256', KEY).update(text).digest('hex').slice(0, DIGEST_LENGTH) };
}

// Whether a leg's run reads the system's clipboard past the page: where it has a way to that tells the app's write
// alone, macOS's pbpaste and Windows PowerShell's. A Linux job has no tool of its own that reads X's clipboard,
// Android's shell reads no app's, and the iOS Simulator's pasteboard is the Mac's as well: its automatic sync with the
// Mac's brings the Mac's text in at moments of its own, so that a read there can tell it where the app wrote its own.
export const readsClipboard = (platform, host) => platform !== 'ios' && platform !== 'android' && host !== 'linux';
