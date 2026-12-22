import { CAMERA_OFF, MOST, NO_CAMERA } from '../src/camera.js';
import { APP_NAME } from '../src/name.js';
import { askedWords, deniedWords } from '../src/relay.js';
import { NO_HAPTICS } from '../src/rhythm.js';
import { WRITTEN } from './clipboard.mjs';

// What the flow's part of Learn's device steps reported (e2e/device.js), each held to its rule: the question in the
// tools' row with its two answers alone, each refusal in the relay's own words, nothing called after Don't Allow, after a
// refusal or after a run's end, a dropped message asking nothing, and the clock stopped while a question is up.
// `canReadClipboard` and `canPressDialog` say what this leg's run reads and presses past the page; the clipboard is told
// as which of the run's own texts it holds, else a digest (e2e/clipboard.mjs). `camera` says whether the run lets the
// camera's step take a picture, whether the leg has a camera, and whether the run answers the system's own question.

const ANSWERS = ['Don’t Allow', 'Allow'];
// What refuses a frame's own request for the camera, by its policy or its origin: never a want of a device.
const FRAME_REFUSALS = ['NotAllowedError', 'SecurityError'];
const AT_ONCE_MS = 2000;
const shown = (value) => JSON.stringify(value);
const errorOf = (words) => `Error: ${words}`;

export function deviceProblems({
    one, isPhone, canReadClipboard, canPressDialog, camera,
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
        'refused: This step does not call camera.',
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

    const cameraDenied = one('CAMERADENIED');
    const { once: cameraOnce, words: cameraWords, fourth: cameraFourth } = cameraDenied ?? {};
    check(cameraOnce?.words === askedWords('camera') && shown(cameraOnce.tools) === shown(ANSWERS), `the camera's question read ${shown(cameraOnce?.words)} with ${shown(cameraOnce?.tools)}`);
    check(cameraOnce?.lines.includes(errorOf(deniedWords('camera'))), `the camera's Don't Allow printed ${shown(cameraOnce?.lines)}`);
    check(shown(cameraDenied?.cameras) === shown([]), `the camera's step asked the system for the camera without its user's Allow: ${shown(cameraDenied?.cameras)}`);
    check(cameraWords?.wasAsked === false && shown(cameraWords.lines) === shown(['refused: camera takes no facingMode.', 'refused: This step does not call clipboard.writeText.']),
        `the camera's step's refusals read ${shown(cameraWords)}`);
    check(cameraFourth?.questions === 1 && cameraFourth.lines.filter((line) => line === `refused: ${deniedWords('camera')}`).length === 3
        && cameraFourth.lines.includes('refused: This step has called camera 3 times.'), `a fourth call of the camera read ${shown(cameraFourth)}`);

    const cameraAllowed = one('CAMERAALLOWED');
    if (camera.canAllow) {
        const { lines: allowedLines = [], cameras = [] } = cameraAllowed?.allowed ?? {};
        if (camera.hasCamera) {
            const [width, height, length, isBytes] = (allowedLines.find((line) => line.startsWith('picture ')) ?? '').split(' ').slice(1);
            const isSized = Number(width) > 0 && Number(height) > 0 && Number(width) <= MOST.width && Number(height) <= MOST.height;
            check(isSized && Number(length) === width * height * 4 && isBytes === 'true', `the camera's picture read ${shown(allowedLines)}`);
            check(allowedLines.some((line) => /^\d+ bright pixels$/.test(line)), `the camera's picture was not counted: ${shown(allowedLines)}`);
            check(cameras.length === 1 && cameras[0].tracks?.length > 0 && cameras[0].tracks.every((state) => state === 'ended'), `the camera ran on after its picture: ${shown(cameras)}`);
        } else {
            check(allowedLines.includes(errorOf(NO_CAMERA)), `a leg with no camera printed ${shown(allowedLines)}`);
        }
        if (camera.answersSystem) {
            const { systemDenied, systemAllowed } = cameraAllowed ?? {};
            const isAsked = (system) => system?.words?.includes(`Allow ${APP_NAME} to take pictures and record video?`);
            check(isAsked(systemDenied) && systemDenied.lines.includes(errorOf(CAMERA_OFF)), `the system's Don't Allow for the camera read ${shown(systemDenied)}`);
            check(isAsked(systemAllowed), `the system's question for the camera read ${shown(systemAllowed)}`);
            const { frameAfter } = cameraAllowed ?? {};
            const [refused, ms] = (frameAfter?.lines.length === 1 ? frameAfter.lines[0] : '').split('the frame was refused: ')[1]?.split(' ') ?? [];
            check(frameAfter?.wasAsked === false && FRAME_REFUSALS.includes(refused) && Number(ms) < AT_ONCE_MS && shown(frameAfter.cameras) === shown([]),
                `the frame's own request for the camera, the app allowed it, read ${shown(frameAfter)}`);
        }
    }

    const cameraEnds = one('CAMERAENDS');
    check(cameraEnds && shown(cameraEnds.tools) === shown(ANSWERS) && cameraEnds.asked === null && !cameraEnds.running && cameraEnds.run && shown(cameraEnds.cameras) === shown([]),
        `a run of the camera's step ended with its question up left ${shown(cameraEnds)}`);

    const native = one('FORMANDMENU');
    for (const [step, name, answer] of [['form', 'sheet.present', '2026 is MMXXVI'], ['menu', 'actions.show', '70 kg on Mars reads 26.4']]) {
        const { denied: refusal, isUp, answered } = native?.[step] ?? {};
        check(refusal?.words === askedWords(name) && shown(refusal.tools) === shown(ANSWERS), `the ${step}'s question read ${shown(refusal?.words)} with ${shown(refusal?.tools)}`);
        check(refusal?.lines.includes(errorOf(deniedWords(name))), `the ${step}'s Don't Allow printed ${shown(refusal?.lines)}`);
        check(isUp === true, `the ${step}'s run did not wait for the system's ${step} its user allowed: ${shown(isUp)}`);
        if (native?.canAnswer) check(shown(answered) === shown([answer]), `the ${step}, answered by the run, printed ${shown(answered)}`);
    }
    check(shown(native?.refused) === shown(['refused: actions.show takes its items as a list of 1 to 10 different texts, each of 60 characters at most.']), `a menu of no list read ${shown(native?.refused)}`);
    const rhythm = one('RHYTHM');
    check(rhythm?.words === askedWords('haptics.impact') && shown(rhythm.lines) === shown(['... --- ...', rhythm.phone ? 'Played' : errorOf(NO_HAPTICS)]), `the rhythm's step read ${shown(rhythm)}`);

    const noLearn = one('NOLEARN');
    check(shown(noLearn?.step) === shown(['learn is undefined']) && shown(noLearn?.playground) === shown(['learn is undefined']), `learn reached a run that is no device step's: ${shown(noLearn)}`);
    return problems;
}
