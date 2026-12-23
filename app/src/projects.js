import { MAX_PACKAGES } from '../../tooling/playground/compiler/validate.js';

// What the account's parts of the page show, from the account the page knows and what the extension answered: Projects'
// state, a session's line under its name, the Open sheet's lines, and how a bench compiles. Plain data, so Node tests it.

// The state of Projects: unknown until the page has heard of the account, signed out, the list being read, or what it
// read: a list, an empty one, or one that could not be read.
export function projectsState({ account, listed }) {
    if (account === undefined) return 'unknown';
    if (account === null) return 'out';
    if (!listed) return 'reading';
    if (listed.failure) return 'failed';
    return listed.sessions.length === 0 ? 'empty' : 'list';
}

// A snapshot's version, and the version this device opened last where it opened another, as the list and the check give
// them.
const changedSince = ({ version, opened }) => (typeof opened === 'number' && opened !== version ? opened : null);

// The line under a session's name: a dev server's address, or a snapshot's version and the one opened before it.
export function rowLine(session) {
    if (session.source !== 'snapshot') return { where: session.on, changed: null };
    const since = changedSince(session);
    return { where: `snapshot v${session.version}`, changed: since === null ? null : `changed since v${since}` };
}

// What the check's sheet says while it checks: a dev server's address, which a phone may wait for, or nothing more.
export const checkingWords = (session) => (session.source === 'snapshot' ? 'Checking…' : `Checking ${session.on}…`);

// The Open sheet's lines, from what check() answered and nothing else.
export function openLines(checked) {
    const from = checked.source === 'snapshot'
        ? { snapshot: checked.version, since: changedSince(checked) }
        : { on: checked.on };
    return { title: `Open ${checked.project.name}?`, runsAs: checked.account.name, from };
}

// The same lines as a phone's own sheet shows them (systemSheet.js).
export function openRows(checked) {
    const { title, runsAs, from } = openLines(checked);
    const since = from.since == null ? '' : `, changed since v${from.since}`;
    const row = (name, value) => ({ type: 'row', children: [{ type: 'column', children: [{ type: 'text', text: name, bold: true }, { type: 'text', text: value }] }] });
    const content = [
        row('Runs as', runsAs),
        row('From', from.on ? `${from.on}, this network` : `snapshot v${from.snapshot}${since}`),
        { type: 'button', id: 'open', label: 'Open' },
        ...(checked.source === 'snapshot' ? [{ type: 'button', id: 'remove', label: 'Remove snapshot…' }] : []),
    ];
    return { title, content };
}

// How a bench compiles its project: with the account signed in, through the extension, which keeps the token; else not
// at all, its Run off with the words to sign in.
export const compilingOf = (account, compile) => (account ? { canCompile: true, compile } : { canCompile: false, compile: null });

export const leftWords = (remaining) => `${remaining} ${remaining === 1 ? 'compile' : 'compiles'} left today`;

export const FULL_WORDS = `A project uses ${MAX_PACKAGES} packages at most.`;

// The cloud's host, where a build asks another than production's.
const PRODUCTION = 'https://api.crossbind.dev';
export const cloudHostOf = (cloud) => (cloud && cloud !== PRODUCTION ? new URL(cloud).host : null);
