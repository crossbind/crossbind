// What the scripted flow of the app's own run (e2e/flow.js, e2e/account.js) does with the page, in a test build alone:
// it finds the page's own controls by their role and their words, presses and types as its user does, a phone's tabs as
// the system tells the page of a press, reads what the page shows, and says what it found on the console, which the
// app's output carries to the run, each line `APP E2E <what> <json>`. What the run's stand-in for crossbind cloud
// answers next it asks of the run itself, on the device's loopback. It calls nothing past the page.
import { IS_PHONE, pressTab } from '../src/phone.js';
import { RUN_PORT, WAYS } from './test-build.mjs';
import { waitFor } from './wait.js';

export * from './wait.js';
// What a phone's screenshot scrolls a bench below, past the status bar.
export const STATUS_BAR = 44;
export const CONTROL_MS = 10000;
export const RUN_MS = 60000;
const RUN = `http://127.0.0.1:${RUN_PORT}`;
const LISTENER = `http://127.0.0.1:${WAYS.http}`;
// Android's log cuts a line past about 4 KB, so a longer report goes as parts the run joins.
const PART = 1500;
let reports = 0;
export function say(what, value) {
    const json = value === undefined ? '' : JSON.stringify(value);
    if (json.length <= PART) {
        console.log(`APP E2E ${what}${json ? ` ${json}` : ''}`);
        return;
    }
    reports += 1;
    const count = Math.ceil(json.length / PART);
    for (let at = 0; at < count; at += 1) {
        console.log(`APP E2E PART ${JSON.stringify({ report: reports, what, at, count, text: json.slice(at * PART, (at + 1) * PART) })}`);
    }
}

// What the run does for the flow, its answer once done: the stand-in's next answers, a link handed, a call counted.
export async function toRun(what, options = {}) {
    const answer = await fetch(`${RUN}/${what}`, { method: 'POST', body: JSON.stringify(options), cache: 'no-store' });
    if (!answer.ok) throw new Error(`the run answered ${what} with ${answer.status}: ${await answer.text()}`);
    return answer.json();
}

// The resources the page asked for that are not the app's own: none, as the page runs from the app's files alone and
// the extension makes every call to the cloud. The flow's own asks of the run and of its listener are its, not the page's.
export const offTheApp = () => performance.getEntriesByType('resource').map((entry) => entry.name)
    .filter((url) => !url.startsWith('blob:') && !url.startsWith('data:') && !url.startsWith(`${RUN}/`) && !url.startsWith(`${LISTENER}/`) && new URL(url).origin !== location.origin);

// What a control says, as its user reads it: its label, else its words.
export const nameOf = (node) => (node.getAttribute('aria-label') ?? node.innerText ?? '').replace(/\s+/g, ' ').trim();
export const shown = (node) => !node.closest('[hidden]') && node.getClientRects().length > 0;
export const area = () => document.querySelector('main.view:not([hidden])');
// The sheet up, by its label: the page's own modal <dialog>.
export const sheet = (label) => document.querySelector(`dialog[open][aria-label="${label}"]`);
const ROLES = {
    button: 'button', tab: '[role="tab"]', textbox: 'textarea, input', combobox: 'select', group: '[role="group"]', region: 'section[aria-label]',
};
export const find = (role, name, within = document) => [...within.querySelectorAll(ROLES[role])].find((node) => shown(node) && nameOf(node) === name);
export const control = (role, name, within) => waitFor(() => find(role, name, within ?? area()), CONTROL_MS, `the ${role} "${name}"`);
export const press = async (role, name, within) => (await control(role, name, within)).click();
// An area chosen, in a desktop's sidebar or by a phone's tab, and showing. The one that shows goes back to its root.
export async function go(name) {
    if (IS_PHONE) pressTab(name);
    else await press('button', name, document.querySelector('nav.areas'));
    await waitFor(() => area()?.getAttribute('aria-label') === name, CONTROL_MS, name);
}
// A page moving in or out takes no press yet, and WebKit may still report an older scroll over the page's own.
const atRest = (what) => waitFor(() => !document.documentElement.dataset.cbMotion, CONTROL_MS, `${what} at rest`);
// A page under an area closed by its own button, once the area's root is back.
export async function closePage(name) {
    await press('button', `‹ ${name}`);
    await waitFor(() => !find('button', `‹ ${name}`, area()), CONTROL_MS, `${name}'s root`);
    await atRest(`${name}'s root`);
}

export async function type(name, text, within) {
    const box = await control('textbox', name, within);
    box.value = text;
    box.dispatchEvent(new Event('input', { bubbles: true }));
}
export async function pick(name, value) {
    const box = await control('combobox', name);
    box.value = value;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}

// The sandboxed frames the runs make, as each is added: how it is framed and how much of the page it takes.
export const frames = [];
new MutationObserver((changes) => changes.forEach((change) => change.addedNodes.forEach((node) => {
    if (node.nodeName !== 'IFRAME') return;
    const box = node.getBoundingClientRect();
    frames.push({
        hidden: node.hidden, sandbox: node.getAttribute('sandbox'), src: node.getAttribute('src'), width: box.width, height: box.height,
    });
}))).observe(document.body, { childList: true });

export function outputOf(bench) {
    const lines = [...bench.querySelectorAll('.out .lines > div > div')].map((line) => ({ text: line.textContent, isError: line.style.color.includes('--warn') }));
    return { lines, notice: bench.querySelector('.out .warn')?.textContent ?? null };
}

// Whether a press of the button does anything.
export const isOn = (button) => Boolean(button) && !button.disabled && button.ariaDisabled !== 'true';

// Run pressed and its end awaited: the frame the run made gone, or a notice or a build's log in its place, and Run back
// with the focus, which a keyboard and a TV's remote go on from.
export async function runOnce() {
    const bench = area().querySelector('.bench');
    const before = frames.length;
    const run = await control('button', 'Run', bench);
    if (run.disabled) throw new Error(`Run is off: ${bench.querySelector('.why')?.textContent ?? 'no reason shown'}`);
    run.focus();
    run.click();
    await waitFor(() => frames.length > before || bench.querySelector('.out .warn') || bench.querySelector('.out .lines > div > div'), RUN_MS, 'the run');
    await waitFor(() => !document.querySelector('iframe') && isOn(find('button', 'Run', bench)) && !bench.querySelector('.dimline'), RUN_MS, "the run's end");
    if (document.activeElement !== find('button', 'Run', bench)) throw new Error('Run lost the focus as it ran');
    return { ...outputOf(bench), frame: frames[before] ?? null };
}
// A run the bench stopped at its 20 s runs again, once: CI's Simulator has stood still for that long, where the longest
// run here takes a few seconds.
export async function runShown() {
    const run = await runOnce();
    const stopped = run.lines.find(({ text }) => text.startsWith('Stopped after'));
    if (!stopped) return run;
    say('STOPPED', stopped.text);
    return runOnce();
}

export async function learnList() {
    if (area()?.getAttribute('aria-label') !== 'Learn') await go('Learn');
    if (find('button', '‹ Learn', area())) await closePage('Learn');
}
export async function openStep(row) {
    await learnList();
    await press('button', row);
    await control('button', '‹ Learn');
    await atRest("the step's page");
}

// A step's or a sample's edits discarded as its user discards them, Reset and then Discard; none where none were made.
export async function discardEdits() {
    const bench = area().querySelector('.bench');
    if (!find('button', 'Reset', bench)) return;
    await press('button', 'Reset', bench);
    await press('button', 'Discard', bench);
    await waitFor(() => !find('button', 'Reset', bench), CONTROL_MS, "Reset's going after Discard");
}
