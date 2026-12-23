// Projects' Open sheet as the scripted flow reads and presses it: the page's own <dialog> on a desktop, and on a phone
// the system's, which no script of the page reaches, so the flow reads what the page asked of it and answers as its user
// would (src/systemSheet.js). The real one is up meanwhile, as the screenshots show it.
import { IS_PHONE } from '../src/phone.js';
import { pull, systemUp } from '../src/systemSheet.js';
import {
    area, control, find, press, sheet, sleep, waitFor,
} from './page.js';

const SHEET_MS = 30000;
// The system's sheet moving in or out.
const MOVE_MS = 800;
const OPEN = 'Open a preview';
const dialog = () => sheet(OPEN);
const parts = (type) => systemUp()?.options.content?.filter((part) => part.type === type) ?? [];
const buttons = () => parts('button');
const textIn = (selector) => dialog()?.querySelector(selector)?.textContent ?? null;
const textsIn = (selector) => [...(dialog()?.querySelectorAll(selector) ?? [])].map((each) => each.textContent);

export const isOpenSheetUp = () => Boolean(IS_PHONE ? systemUp() : dialog());
export const openSheetGone = () => waitFor(() => !isOpenSheetUp(), SHEET_MS, 'the Open sheet gone');
export async function openSheetUp(what) {
    await waitFor(() => (IS_PHONE ? buttons().some(({ id }) => id === 'open') : dialog()?.querySelector('dl.kv')), SHEET_MS, what);
    if (IS_PHONE) await sleep(MOVE_MS);
}
export function readOpenSheet() {
    if (!IS_PHONE) {
        return {
            title: textIn('h2'), terms: textsIn('dl.kv dt'), lines: textsIn('dl.kv dd'), remove: Boolean(find('button', 'Remove snapshot…', dialog())),
        };
    }
    const texts = parts('row').map(({ children: [{ children }] }) => children.map(({ text }) => text));
    return {
        title: systemUp().options.title, terms: texts.map(([term]) => term), lines: texts.map(([, line]) => line), remove: buttons().some(({ id }) => id === 'remove'),
    };
}
// A press of the sheet by its words, the question of a removal's included.
export async function pressOpenSheet(name) {
    if (!IS_PHONE) {
        await press('button', name, dialog());
        return;
    }
    const now = systemUp();
    const button = buttons().find(({ label }) => label === name);
    const item = now.options.items?.find(({ title }) => title === name);
    if (!button && !item && !['Cancel', 'Keep'].includes(name)) throw new Error(`the system's sheet has no "${name}"`);
    // The system answers once its sheet has gone.
    now.close();
    await sleep(MOVE_MS);
    now.answer(button ? { action: button.id } : item?.id ?? null);
    await sleep(MOVE_MS);
}
export async function removalAsked() {
    if (!IS_PHONE) return textIn('.confirm .ask');
    await waitFor(() => systemUp()?.options.items, SHEET_MS, "the removal's question");
    await sleep(MOVE_MS);
    return systemUp().options.title;
}
// What was refused, its words with OK.
export async function refusalUp() {
    if (!IS_PHONE) {
        await control('button', 'OK', await waitFor(dialog, SHEET_MS, 'the Open sheet'));
        return { title: textIn('h2'), words: textIn('.say') };
    }
    await waitFor(() => buttons().some(({ id }) => id === 'ok'), SHEET_MS, 'the words of a refusal');
    await sleep(MOVE_MS);
    const { title } = systemUp().options;
    return { title: title === OPEN ? null : title, words: parts('text')[0].text };
}

// The list read again, by Refresh, or by a pull as the system tells the page of one. A phone's list takes pulls once read.
export const canRefresh = () => Boolean(IS_PHONE ? area().querySelector('.rows, .hint') : find('button', 'Refresh'));
export async function refreshList() {
    if (IS_PHONE) await pull();
    else await press('button', 'Refresh');
}
