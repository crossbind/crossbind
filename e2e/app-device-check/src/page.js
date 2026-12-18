import { dialog } from '@crossbind/extension-app/page';
import { say } from './log.js';

// A position asked once, what covers the page, the page's own dialogs and the app's message dialog, files picked, and
// a field's focus.
const POSITION_ERRORS = { 1: 'PERMISSION_DENIED', 2: 'POSITION_UNAVAILABLE', 3: 'TIMEOUT' };
const POSITION_MS = 30000;
const WORDS = 'A dialog of the device-check project';

export function whereAmI() {
    if (!navigator.geolocation) {
        say('location', 'this page has no navigator.geolocation');
        return;
    }
    say('location', 'asked for a position');
    navigator.geolocation.getCurrentPosition(
        (position) => say('location', `a position came, accurate to ${Math.round(position.coords.accuracy)} m`),
        (error) => say('location', `no position: ${POSITION_ERRORS[error.code] ?? error.message}`),
        { timeout: POSITION_MS },
    );
}

const cover = document.querySelector('#cover');
const full = document.querySelector('#full');

export function coverScreen() {
    cover.hidden = false;
    say('over', 'the page is covered');
}

export function closeCover() {
    cover.hidden = true;
    say('over', 'the cover is gone');
}

export async function fullScreen() {
    const request = full.requestFullscreen ?? full.webkitRequestFullscreen;
    if (!request) {
        say('over', 'this web view has no full screen for an element');
        return;
    }
    full.hidden = false;
    try {
        await request.call(full);
        say('over', 'the element is full screen');
    } catch (error) {
        full.hidden = true;
        say('over', `no full screen: ${error.name}`);
    }
}

export function exitFullScreen() {
    (document.exitFullscreen ?? document.webkitExitFullscreen)?.call(document);
}

for (const event of ['fullscreenchange', 'webkitfullscreenchange']) {
    document.addEventListener(event, () => {
        if (document.fullscreenElement ?? document.webkitFullscreenElement) return;
        full.hidden = true;
        say('over', 'full screen ended');
    });
}

export function alertUp() {
    say('dialogs', 'alert() up');
    alert(`${WORDS}: alert()`);
    say('dialogs', 'alert() closed');
}

export function confirmUp() {
    say('dialogs', 'confirm() up');
    say('dialogs', `confirm() answered ${confirm(`${WORDS}: confirm()`)}`);
}

export function promptUp() {
    say('dialogs', 'prompt() up');
    const text = prompt(`${WORDS}: prompt()`);
    say('dialogs', text === null ? 'prompt() answered null' : `prompt() answered a text of ${text.length} characters`);
}

// The app's own message dialog, which a project's page reaches as dialog.message (the reference's @crossbind/extension-app/page).
export async function messageUp() {
    say('dialogs', 'a message dialog up');
    try {
        say('dialogs', `the message dialog answered ${await dialog.message({ message: `${WORDS}: a message dialog` })}`);
    } catch (error) {
        say('dialogs', `the message dialog: ${error?.message ?? error}`);
    }
}

export function picked(input) {
    const [file] = input.files;
    say('files', file ? `chose ${file.name}, ${file.size} bytes` : 'chose no file');
}

export function pickerClosed() {
    say('files', 'the picker closed with no file');
}

for (const field of document.querySelectorAll('#field input, #field textarea')) {
    const which = field.tagName === 'TEXTAREA' ? 'the text area' : 'the text field';
    field.addEventListener('focus', () => say('field', `${which} has the focus`));
    field.addEventListener('blur', () => say('field', `${which} lost the focus`));
}
