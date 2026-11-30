import { askedWords, deniedWords } from '../src/relay.js';
import { WRITTEN } from './clipboard.mjs';

// What the flow's part of Learn's device steps reported (e2e/device.js), each held to its rule: the question in the
// tools' row with its two answers alone, each refusal in the relay's own words, nothing called after Don't Allow, after a
// refusal or after a run's end, a dropped message asking nothing, and the clock stopped while a question is up.
// `canReadClipboard` and `canPressDialog` say what this leg's run reads and presses past the page; the clipboard is told
// as which of the run's own texts it holds, else a digest (e2e/clipboard.mjs).

const ANSWERS = ['Don’t Allow', 'Allow'];
const shown = (value) => JSON.stringify(value);
const errorOf = (words) => `Error: ${words}`;

export function deviceProblems({
    one, isPhone, canReadClipboard, canPressDialog,
}) {
    const problems = [];
    const check = (isHeld, problem) => {
        if (!isHeld) problems.push(problem);
    };
    const clipboardKept = (clipboard) => !canReadClipboard || shown(clipboard?.before) === shown(clipboard?.after);

    const denied = one('DENIED');
    for (const [step, name] of [['dialog', 'dialog.message'], ['clipboard', 'clipboard.writeText']]) {
        const { once, twice } = denied?.[step] ?? {};
        check(once?.words === askedWords(name) && shown(once.tools) === shown(ANSWERS), `${step}'s question read ${shown(once?.words)} with ${shown(once?.tools)}`);
        check(once?.lines.includes(errorOf(deniedWords(name))), `${step}'s Don't Allow printed ${shown(once?.lines)}`);
        check(clipboardKept(once?.clipboard), `${step}'s Don't Allow wrote the clipboard: ${shown(once?.clipboard)}`);
        if (canPressDialog) check(once?.dialog === null, `${step}'s Don't Allow showed a dialog: ${shown(once?.dialog)}`);
        check(twice?.questions === 1 && twice.lines.filter((line) => line === `refused: ${deniedWords(name)}`).length === 2,
            `${step}'s second call after Don't Allow was asked again or not refused: ${shown(twice)}`);
    }

    const allowed = one('ALLOWED');
    check(allowed?.written.lines.includes(`On the clipboard: ${WRITTEN}`), `the clipboard's Allow printed ${shown(allowed?.written.lines)}`);
    if (canReadClipboard) check(allowed?.written.clipboard?.own === WRITTEN, `the clipboard holds ${shown(allowed?.written.clipboard)} after its Allow`);
    const dialog = allowed?.shown;
    if (canPressDialog) {
        check(dialog?.dialog?.texts?.some((text) => /^Good (morning|afternoon|evening), crossbind!$/.test(text)), `the dialog's Allow showed ${shown(dialog?.dialog)}`);
        check(dialog?.lines.some((line) => /^The dialog closed: Good (morning|afternoon|evening), crossbind!$/.test(line)), `the dialog's call was not answered once it closed: ${shown(dialog?.lines)}`);
    }

    const refused = one('RELAYREFUSED');
    const words = [
        'refused: This step does not call clipboard.readText.',
        'refused: This step does not call dialog.message.',
        'refused: clipboard.writeText takes no type.',
        'refused: clipboard.writeText takes a text of 10,000 characters at most.',
    ];
    check(refused?.words.wasAsked === false && shown(refused.words.lines) === shown(words), `the relay's refusals read ${shown(refused?.words)}`);
    const fourth = refused?.fourth;
    check(fourth?.questions === 1 && fourth.lines.filter((line) => line === 'called clipboard.writeText').length === 3
        && fourth.lines.includes('refused: This step has called clipboard.writeText 3 times.'), `a fourth call read ${shown(fourth)}`);
    if (canReadClipboard) check(fourth?.clipboard?.own === 'three', `the fourth call's run left the clipboard ${shown(fourth?.clipboard)}`);

    const dropped = one('DROPPED');
    check(dropped?.wasAsked === false && dropped.otherPosted === true && dropped.lines.includes('waited') && clipboardKept(dropped.clipboard), `a message the relay drops asked or wrote: ${shown(dropped)}`);

    const ends = one('RUNENDS');
    for (const way of ['left', 'hidden', ...(isPhone ? ['away'] : [])]) {
        const end = ends?.[way];
        check(end && shown(end.tools) === shown(ANSWERS) && end.asked === null && !end.running && end.run && clipboardKept(end.clipboard),
            `a run ended with its question up as ${way} left ${shown(end)}`);
    }

    const clock = one('CLOCK');
    check(clock?.hidden === false, `the app's page stopped showing while the clock's question was up, which ends a device step's run: ${shown(clock)}`);
    check(clock?.stillAsked === askedWords('clipboard.writeText') && clock.lines.includes(`On the clipboard: ${WRITTEN}`) && !clock.lines.some((line) => line.startsWith('Stopped after')),
        `a question left up past the run's 20 s ended it: ${shown(clock)}`);

    const noLearn = one('NOLEARN');
    check(shown(noLearn?.step) === shown(['learn is undefined']) && shown(noLearn?.playground) === shown(['learn is undefined']), `learn reached a run that is no device step's: ${shown(noLearn)}`);
    return problems;
}
