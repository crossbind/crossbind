// Learn's part of the app's own, after the tutorial's: steps whose code asks the app's page to call a function of the
// app's for it, the page asking its user first (relay.js). Each step names the functions its lesson uses, a closed list;
// its files are in tooling/learn/src/device/<sample>/, built ahead of time with the playground's samples
// (scripts/samples.mjs). Plain data, so Node tests it.

const tryIt = (text) => ({ type: 'callout', title: 'Try it', text });

export const DEVICE_PART = 'This device';

export const DEVICE_STEPS = Object.freeze([
    {
        sample: 'dialog',
        title: 'A dialog',
        names: ['dialog.message'],
        lede: "Your C++ writes the words, and the app shows them in a dialog of the system's.",
        blocks: [
            { type: 'p', text: "`greeting` in `native.cpp` picks the words for the hour. `learn.call('dialog.message', { message })` asks the app to show them, and waits until the dialog closes." },
            { type: 'p', text: 'In your own app the page calls `dialog.message` itself. Here the step asks you first, once a run, and the app shows the message and nothing else you pass.' },
            tryIt('Greet yourself, and add the hour to the greeting.'),
        ],
    },
    {
        sample: 'clipboard',
        title: 'The clipboard',
        names: ['clipboard.writeText'],
        lede: "Your C++ makes a text, and the app puts it on the system's clipboard, where any app can paste it.",
        blocks: [
            { type: 'p', text: "`slug` in `native.cpp` turns a title into part of an address. `learn.call('clipboard.writeText', { text })` asks the app to put it on the clipboard: paste it anywhere to see it." },
            { type: 'p', text: "The step writes the clipboard and never reads it, as what is on it may be anyone's. In your own app the clipboard extension does both." },
            tryIt('Make the slug of another title, and paste it.'),
        ],
    },
    {
        sample: 'camera',
        title: 'The camera',
        names: ['camera'],
        lede: 'A picture from the camera reaches your C++ as bytes, with no copy through text.',
        blocks: [
            { type: 'p', text: '`learn.camera()` takes one picture and gives its `width`, its `height` and its `data`, four bytes a pixel. `writeBuffer` copies the bytes into the module, as in Pointers and buffers, and `countBright` in `native.cpp` walks them.' },
            { type: 'p', text: 'In your own app the page reads the camera itself. Here the step asks you first, once a run, and hands your code one picture, 640 by 480 at most.' },
            tryIt('Count the pixels brighter than 200.'),
        ],
    },
    {
        sample: 'form',
        title: 'A form',
        names: ['sheet.present'],
        lede: "The system's own form asks for a year, and your C++ writes it in Roman numerals.",
        blocks: [
            { type: 'p', text: "`learn.call('sheet.present', { title, input })` asks the app for a form with one field, which `input` names. It gives what was typed, or `null` where the form was cancelled." },
            { type: 'p', text: '`roman` in `native.cpp` takes the year as a number. One it cannot write throws, and the exception reaches `main.js` as an error.' },
            { type: 'p', text: 'In your own app the page calls `sheet.present` itself, with the fields, switches and buttons it needs, and can check an answer while the form is still open.' },
            tryIt('Ask for the year 4000, and catch the error.'),
        ],
    },
    {
        sample: 'menu',
        title: 'A menu',
        names: ['actions.show'],
        lede: "Your C++ gives the choices, the system's menu shows them, and your C++ answers the one that was picked.",
        blocks: [
            { type: 'p', text: "`planets` returns a `std::vector`, which `toArray` makes an array of. `learn.call('actions.show', { title, items })` asks the app to show it, and gives the item that was picked, or `null`." },
            { type: 'p', text: 'In your own app the page calls `actions.show` itself, with an id and a title for each choice.' },
            tryIt('Add the moon, whose gravity is 0.166 of the Earth’s.'),
        ],
    },
    {
        sample: 'rhythm',
        title: 'A rhythm you feel',
        names: ['haptics.impact'],
        lede: 'Your C++ turns a word into Morse code, and a phone taps it into your hand.',
        blocks: [
            { type: 'p', text: "`morse` in `native.cpp` looks each letter up in a table. `learn.call('haptics.impact', { pattern })` plays a light tap for a dot and a heavy one for a dash, and waits until the last." },
            { type: 'p', text: "In your own app the page calls `haptics.impact('light')` itself, as a list snaps or a level is reached. A phone feels it, and a desktop has none." },
            tryIt('Play your own name.'),
        ],
    },
].map((step) => Object.freeze({
    ...step, part: DEVICE_PART, names: Object.freeze(step.names), blocks: Object.freeze(step.blocks),
})));

export const isDeviceStep = (sample) => DEVICE_STEPS.some((step) => step.sample === sample);
export const namesOf = (sample) => DEVICE_STEPS.find((step) => step.sample === sample)?.names ?? [];
