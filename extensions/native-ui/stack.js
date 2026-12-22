import { device, invoke } from '@crossbind/core-app-page';
import { animatePage } from './motion.js';

// How long a screen waits for the picture of the one it covers, and how long that picture stays for the page to paint.
const CAPTURE_MS = 100;
const PAINT_MS = 300;

let sequence = 0;

const painted = () => new Promise((resolve) => {
    // A page behind another window draws no frame.
    setTimeout(resolve, PAINT_MS);
    requestAnimationFrame(() => requestAnimationFrame(resolve));
});

// Android's Back alone, where no picture of the page could be taken for its gesture. iOS has no way back but the swipe.
function takeBack(goBack) {
    let hold;
    const take = () => {
        if (device.platform !== 'android') return;
        hold = new AbortController();
        const { signal } = hold;
        // An app can leave the back extension out.
        invoke('back.take', {}, { signal, onMessage: (event) => event !== 'taken' && !signal.aborted && goBack(false) }).catch(() => {});
    };
    take();
    return { rest: (isResting) => (isResting ? hold?.abort() : take()), release: () => hold?.abort() };
}

// The system's ways back from the screen about to cover the one shown: iOS's swipe from the edge and Android's Back,
// which bring the one shown now back in under the finger. goBack(true) follows a swipe that already did.
async function waysBack(goBack) {
    if (!['ios', 'android'].includes(device.platform)) return { rest() {}, release() {} };
    const id = `stack-${++sequence}`;
    const gesture = new AbortController();
    const hasPicture = await new Promise((resolve) => {
        const timer = setTimeout(resolve, CAPTURE_MS, false);
        const settle = (isReady) => { clearTimeout(timer); resolve(isReady); };
        invoke('native-ui.predictive', { id, own: true }, {
            signal: gesture.signal,
            onMessage(event) {
                if (gesture.signal.aborted) return;
                if (event === 'ready') settle(true);
                else goBack(event === 'commit');
            },
        }).then(() => settle(false), () => settle(false));
    });
    if (!hasPicture) {
        gesture.abort();
        return takeBack(goBack);
    }
    return {
        rest: (resting) => { invoke('native-ui.predictive', { id, resting }).catch(globalThis.reportError); },
        release: () => gesture.abort(),
    };
}

// Screens a page shows over one another from its own state, with no entry in its history. The page's back() and the
// system's ways back run the newest screen's undo.
export function screenStack() {
    const entries = [];
    let motion;
    let isOpening = false, isResting = false, isDisposed = false;

    function move(update, direction) {
        motion?.abort();
        motion = new AbortController();
        return animatePage(update, direction, undefined, motion.signal);
    }

    async function leave(entry, isMoved) {
        if (!entry || entries.at(-1) !== entry) return;
        entries.pop();
        if (!isMoved) {
            entry.release();
            return move(entry.undo, 'back');
        }
        motion?.abort();
        await entry.undo();
        await painted();
        entry.release();
    }

    return {
        get depth() { return entries.length; },
        async push(show, undo) {
            if (isOpening || isDisposed) return;
            isOpening = true;
            const entry = { undo };
            try {
                Object.assign(entry, await waysBack((isMoved) => leave(entry, isMoved)));
            } finally {
                isOpening = false;
            }
            if (isDisposed) return entry.release();
            entries.push(entry);
            return move(show, 'forward');
        },
        back: () => leave(entries.at(-1), false),
        // While another of the page's tabs shows, the system's ways back are not this stack's.
        rest(resting) {
            if (resting === isResting) return;
            isResting = resting;
            for (const entry of entries) entry.rest(resting);
        },
        dispose() {
            isDisposed = true;
            motion?.abort();
            for (const entry of entries.splice(0)) entry.release();
        },
    };
}
