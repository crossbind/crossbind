// The relay of Learn's device steps (device.js): what a step's code asks of the app's page through its frame's `learn`,
// each call checked against the step's own list, its user asked before a name's first call in a run, and the function
// called in the page's own role. Plain logic, so Node tests it; the page gives it the question and the calls.

import { msg, t } from './i18n/index.js';

// What a field takes, each a check that gives the words refusing a value, or nothing: a text of at most so many
// characters, a list of such texts, and a rhythm.
const text = (most) => (name, field, value) => {
    if (typeof value !== 'string') return `${name} takes its ${field} as a string.`;
    if (value.length > most) return `${name} takes a ${field} of ${most.toLocaleString('en-US')} characters at most.`;
    return null;
};
const texts = (count, most) => (name, field, value) => {
    const isList = Array.isArray(value) && value.length > 0 && value.length <= count && new Set(value).size === value.length
        && value.every((each) => typeof each === 'string' && each.trim() !== '' && each.length <= most);
    return isList ? null : `${name} takes its ${field} as a list of 1 to ${count} different texts, each of ${most} characters at most.`;
};
const beats = (most) => (name, field, value) => text(most)(name, field, value)
    ?? (/^[.\- ]+$/.test(value) ? null : `${name} takes a ${field} of dots, dashes and spaces.`);

// The functions a step may name: what its question and its refusal say the step would do, the fields the page takes of
// what the frame gives, and whether its call puts up the system's own dialog or question, which takes the app's focus.
export const RELAYED = Object.freeze({
    'dialog.message': Object.freeze({ asks: msg('This step asks to show a dialog.'), denied: msg('This step was not allowed to show a dialog.'), fields: Object.freeze({ message: text(500) }), takesFocus: true }),
    'clipboard.writeText': Object.freeze({ asks: msg('This step asks to write to the clipboard.'), denied: msg('This step was not allowed to write to the clipboard.'), fields: Object.freeze({ text: text(10000) }) }),
    camera: Object.freeze({ asks: msg('This step asks to use the camera.'), denied: msg('This step was not allowed to use the camera.'), fields: Object.freeze({}), takesFocus: true }),
    'sheet.present': Object.freeze({ asks: msg('This step asks to show a form.'), denied: msg('This step was not allowed to show a form.'), fields: Object.freeze({ title: text(80), input: text(80) }), takesFocus: true }),
    'actions.show': Object.freeze({ asks: msg('This step asks to show a menu.'), denied: msg('This step was not allowed to show a menu.'), fields: Object.freeze({ title: text(80), items: texts(10, 60) }), takesFocus: true }),
    'haptics.impact': Object.freeze({ asks: msg('This step asks to play a rhythm you feel.'), denied: msg('This step was not allowed to play a rhythm you feel.'), fields: Object.freeze({ pattern: beats(60) }) }),
});
export const MOST_CALLS = 3;
export const ENDED = 'The run has ended.';

export const askedWords = (name) => t(RELAYED[name].asks);
export const deniedWords = (name) => t(RELAYED[name].denied);

// What the page passes on of a call: made from the fields it knows of that name, each checked, never the frame's
// object; or the words that refuse it.
export function madeOptions(name, options = {}) {
    const { fields } = RELAYED[name];
    const unknown = Object.keys(options).find((field) => !Object.hasOwn(fields, field));
    if (unknown !== undefined) return { refused: `${name} takes no ${unknown}.` };
    const made = {};
    for (const [field, wrongWith] of Object.entries(fields)) {
        const value = options[field];
        const refused = wrongWith(name, field, value);
        if (refused) return { refused };
        made[field] = Array.isArray(value) ? [...value] : value;
    }
    return { made };
}

// One run's relay: its user's answers, held for that run alone and kept nowhere, and its calls counted by name.
// `ask(name)` puts the question up and resolves to its answer; `perform(name, made, ended)` calls the function, `ended`
// a signal that aborts as the run ends. One question at a time: a call of another name waits for the one up, and a
// call of a name asked already shares its answer. Once the run has ended nothing is asked or called, and no call is
// answered. While the system's own dialog or question of a call is up, from the call until it is answered, the app's
// going inactive does not end the run (`endsOnInactive()`): a Linux desktop's host tells the app inactive as a dialog
// takes the focus from the app's window, and macOS and Android as the system asks for the camera.
export function relayRun({ names, ask, perform }) {
    const answers = new Map();
    const counts = new Map();
    const run = new AbortController();
    const isEnded = () => run.signal.aborted;
    let questions = Promise.resolve();
    let holding = 0;
    const answerOf = (name) => {
        if (!answers.has(name)) {
            const answer = questions.then(() => (isEnded() ? false : ask(name)));
            questions = answer.catch(() => {});
            answers.set(name, answer);
        }
        return answers.get(name);
    };
    async function call(name, options) {
        if (isEnded()) throw new Error(ENDED);
        if (!names.includes(name) || !Object.hasOwn(RELAYED, name)) throw new Error(`This step does not call ${name}.`);
        const count = (counts.get(name) ?? 0) + 1;
        counts.set(name, count);
        if (count > MOST_CALLS) throw new Error(`This step has called ${name} ${MOST_CALLS} times.`);
        const { made, refused } = madeOptions(name, options);
        if (refused) throw new Error(refused);
        if (!(await answerOf(name))) throw new Error(deniedWords(name));
        if (isEnded()) throw new Error(ENDED);
        const { takesFocus } = RELAYED[name];
        if (takesFocus) holding += 1;
        try {
            const value = await perform(name, made, run.signal);
            if (isEnded()) throw new Error(ENDED);
            return value;
        } finally {
            if (takesFocus) holding -= 1;
        }
    }
    return {
        call,
        endsOnInactive: () => holding === 0,
        end() {
            run.abort();
        },
    };
}
