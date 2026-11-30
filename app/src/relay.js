// The relay of Learn's device steps (device.js): what a step's code asks of the app's page through its frame's `learn`,
// each call checked against the step's own list, its user asked before a name's first call in a run, and the function
// called in the page's own role. Plain logic, so Node tests it; the page gives it the question and the calls.

// The functions a step may name: what its question and its refusal say the step would do, and the fields the page
// takes of what the frame gives, each a string of at most so many characters.
export const RELAYED = Object.freeze({
    'dialog.message': Object.freeze({ use: 'show a dialog', fields: Object.freeze({ message: 500 }) }),
    'clipboard.writeText': Object.freeze({ use: 'write to the clipboard', fields: Object.freeze({ text: 10000 }) }),
});
export const MOST_CALLS = 3;
const ENDED = 'The run has ended.';

export const askedWords = (name) => `This step asks to ${RELAYED[name].use}.`;
export const deniedWords = (name) => `This step was not allowed to ${RELAYED[name].use}.`;

// What the page passes on of a call: made from the fields it knows of that name, each checked, never the frame's
// object; or the words that refuse it.
export function madeOptions(name, options = {}) {
    const { fields } = RELAYED[name];
    const unknown = Object.keys(options).find((field) => !Object.hasOwn(fields, field));
    if (unknown !== undefined) return { refused: `${name} takes no ${unknown}.` };
    const made = {};
    for (const [field, most] of Object.entries(fields)) {
        const value = options[field];
        if (typeof value !== 'string') return { refused: `${name} takes its ${field} as a string.` };
        if (value.length > most) return { refused: `${name} takes a ${field} of ${most.toLocaleString('en-US')} characters at most.` };
        made[field] = value;
    }
    return { made };
}

// One run's relay: its user's answers, held for that run alone and kept nowhere, and its calls counted by name.
// `ask(name)` puts the question up and resolves to its answer; `perform(name, made)` calls the function. One question
// at a time: a call of another name waits for the one up, and a call of a name asked already shares its answer. Once
// the run has ended nothing is asked or called. While its own dialog is up, from its call until it closed, the app's
// going inactive does not end the run (`endsOnInactive()`): a Linux desktop's host tells the app inactive as the dialog
// takes the focus from the app's window.
export function relayRun({ names, ask, perform }) {
    const answers = new Map();
    const counts = new Map();
    let questions = Promise.resolve();
    let isEnded = false;
    let dialogsUp = 0;
    const answerOf = (name) => {
        if (!answers.has(name)) {
            const answer = questions.then(() => (isEnded ? false : ask(name)));
            questions = answer.catch(() => {});
            answers.set(name, answer);
        }
        return answers.get(name);
    };
    async function call(name, options) {
        if (isEnded) throw new Error(ENDED);
        if (!names.includes(name) || !Object.hasOwn(RELAYED, name)) throw new Error(`This step does not call ${name}.`);
        const count = (counts.get(name) ?? 0) + 1;
        counts.set(name, count);
        if (count > MOST_CALLS) throw new Error(`This step has called ${name} ${MOST_CALLS} times.`);
        const { made, refused } = madeOptions(name, options);
        if (refused) throw new Error(refused);
        if (!(await answerOf(name))) throw new Error(deniedWords(name));
        if (isEnded) throw new Error(ENDED);
        if (name !== 'dialog.message') return perform(name, made);
        dialogsUp += 1;
        try {
            return await perform(name, made);
        } finally {
            dialogsUp -= 1;
        }
    }
    return {
        call,
        endsOnInactive: () => dialogsUp === 0,
        end() {
            isEnded = true;
        },
    };
}
