// What a block says, on its own line under the block and in the log, each line with its time, and in the terminal of
// crossbind app preview where the page comes from a dev server. Nothing of a person is said: no position, no file's
// content, no picture.
const lines = document.querySelector('#log .lines');

export const time = () => new Date().toISOString().slice(11, 23);

export function say(block, text) {
    const said = document.querySelector(`#${block} .said`);
    if (said) said.textContent = text;
    lines.value += `${time()} ${block}: ${text}\n`;
    lines.scrollTop = lines.scrollHeight;
    console.log(`device-check ${block}: ${text}`);
}

export function selectLog() {
    lines.focus();
    lines.setSelectionRange(0, lines.value.length);
}
