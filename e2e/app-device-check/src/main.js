import { initNative, Native } from './native/native.h';
import { say, selectLog } from './log.js';
import { readNotes, saveNote } from './storage.js';
import {
    cameraOff, cameraOn, rearCameraOn, pickVideo, readPart, readWhole, seekToMiddle, watchVideos,
} from './media.js';
import {
    alertUp, closeCover, confirmUp, coverScreen, exitFullScreen, fullScreen, messageUp, picked, pickerClosed, promptUp, whereAmI,
} from './page.js';
import './style.css';

// What each button does, by the block it is in and its data-do.
const ACTIONS = {
    storage: { save: saveNote, read: readNotes },
    camera: { on: cameraOn, rear: rearCameraOn, off: cameraOff },
    location: { where: whereAmI },
    over: { cover: coverScreen, full: fullScreen },
    cover: { close: closeCover },
    full: { exit: exitFullScreen },
    video: { middle: seekToMiddle },
    ranges: { part: readPart, whole: readWhole },
    dialogs: {
        alert: alertUp, confirm: confirmUp, prompt: promptUp, message: messageUp,
    },
    log: { select: selectLog },
};

document.querySelector('#project').textContent = __PROJECT_NAME__;
document.querySelector('#origin').textContent = location.origin;

document.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-do]');
    if (!button) return;
    const block = button.closest('section, #cover, #full').id;
    Promise.resolve().then(() => ACTIONS[block][button.dataset.do]()).catch((error) => say(block, `${error.name}: ${error.message}`));
});
document.addEventListener('change', (event) => {
    const input = event.target.closest('input[data-pick]');
    if (input) (input.dataset.pick === 'video' ? pickVideo : picked)(input);
});
document.addEventListener('cancel', (event) => {
    if (event.target.matches?.('input[data-pick="file"]')) pickerClosed();
}, true);
addEventListener('error', (event) => say('page', `error: ${event.message}`));
addEventListener('unhandledrejection', (event) => say('page', `unhandled: ${event.reason?.message ?? event.reason}`));

const native = document.querySelector('#native');
initNative()
    .then(() => Native.answer())
    .then((answer) => {
        native.textContent = answer;
        say('native', answer);
    })
    .catch((error) => {
        native.textContent = `The project's C++ did not answer: ${error.message}`;
        say('native', `did not answer: ${error.message}`);
    });

say('page', `loaded at ${location.origin}`);
watchVideos();
