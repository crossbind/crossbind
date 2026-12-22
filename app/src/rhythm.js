import { ENDED } from './relay.js';

// The rhythm of Learn's haptics step, the page's own (relay.js names it `haptics.impact`): a light tap for a dot, a
// heavy one for a dash and a pause for a space, until the run ends. Plain logic over what it is given, so Node tests it:
// `impact(weight)` taps the phone, and is nothing on a desktop.
export const NO_HAPTICS = 'This device has no haptics.';
const BEATS = Object.freeze({ '.': { weight: 'light', ms: 150 }, '-': { weight: 'heavy', ms: 350 }, ' ': { ms: 350 } });
const wait = (ms) => new Promise((done) => { setTimeout(done, ms); });

export async function playRhythm({
    pattern, impact, ended, sleep = wait,
}) {
    if (!impact) throw new Error(NO_HAPTICS);
    for (const beat of pattern) {
        if (ended.aborted) throw new Error(ENDED);
        const { weight, ms } = BEATS[beat];
        if (weight) await impact(weight);
        await sleep(ms);
    }
}
