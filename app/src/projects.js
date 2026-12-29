import { plural } from '@crossbind/learn/src/i18n/languages.js';
import { MAX_PACKAGES } from '../../tooling/playground/compiler/validate.js';
import { counted, t } from './i18n/index.js';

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

// Keep only the selection. Names and membership always come from the signed-in account's next list.
export function workspaceFor(account) {
    if (!account) return '';
    try { return localStorage.getItem('projects.workspace.' + account.id) ?? ''; } catch { return ''; }
}

export function rememberWorkspace(account, workspace) {
    const key = 'projects.workspace.' + account.id;
    try {
        if (workspace) localStorage.setItem(key, workspace);
        else localStorage.removeItem(key);
    } catch { /* A device without storage can still switch workspaces. */ }
}

export const roleName = (role) => ({
    owner: t('Owner'), admin: t('Admin'), developer: t('Developer'), viewer: t('Viewer'),
})[role];

// A snapshot's version, and the version this device opened last where it opened another, as the list and the check give
// them.
const changedSince = ({ version, opened }) => (typeof opened === 'number' && opened !== version ? opened : null);

// The line under a session's name: a dev server's address, or a snapshot's version and the one opened before it.
export function rowLine(session) {
    if (session.workspace) {
        const version = 'v' + session.version;
        return { where: session.shared ? t('Shared preview {version}', { version }) : t('App {version}', { version }), changed: null };
    }
    if (session.source !== 'snapshot') return { where: session.on, changed: null };
    const since = changedSince(session);
    return { where: t('snapshot {version}', { version: `v${session.version}` }), changed: since === null ? null : t('changed since {version}', { version: `v${since}` }) };
}

// What the check's sheet says while it checks: a dev server's address, which a phone may wait for, or nothing more.
export const checkingWords = (session) => (session.source === 'snapshot' ? t('Checking…') : t('Checking {address}…', { address: session.on }));

// The Open sheet's lines, from what check() answered and nothing else.
export function openLines(checked) {
    if (checked.organization) {
        return { title: t('Open {name}?', { name: checked.project.name }), runsAs: checked.account.name, from: { organization: checked.organization + ' · v' + checked.version } };
    }
    const from = checked.source === 'snapshot'
        ? { snapshot: checked.version, since: changedSince(checked) }
        : { on: checked.on };
    return { title: t('Open {name}?', { name: checked.project.name }), runsAs: checked.account.name, from };
}

// The same lines as a phone's own sheet shows them (systemSheet.js).
export function openRows(checked, supported = false) {
    const canUseVR = supported && checked.presentation !== 'window';
    const { title, runsAs, from } = openLines(checked);
    const snapshot = from.since == null
        ? t('snapshot {version}', { version: `v${from.snapshot}` })
        : t('snapshot {version}, changed since {since}', { version: `v${from.snapshot}`, since: `v${from.since}` });
    const row = (name, value) => ({ type: 'row', children: [{ type: 'column', children: [{ type: 'text', text: name, bold: true }, { type: 'text', text: value }] }] });
    const content = [
        row(t('Runs as'), runsAs),
        row(t('From'), from.organization ?? (from.on ? t('{address}, this network', { address: from.on }) : snapshot)),
        ...(!canUseVR || checked.presentation !== 'vr' ? [{ type: 'button', id: 'open', label: canUseVR ? t('Open in window') : t('Open') }] : []),
        ...(canUseVR ? [
            { type: 'text', text: t('Allows this project to use headset, controller and hand tracking while in VR.') },
            { type: 'button', id: 'open-vr', label: t('Open with VR') },
        ] : []),
        ...(canRemove(checked) ? [{ type: 'button', id: 'remove', label: t('Remove snapshot…') }] : []),
    ];
    return { title, content };
}

export const canRemove = (checked) => checked.source === 'snapshot' && !checked.organization;

// How a bench compiles its project: with the account signed in, through the extension, which keeps the token; else not
// at all, its Run off with the words to sign in.
export const compilingOf = (account, compile) => (account ? { canCompile: true, compile } : { canCompile: false, compile: null });

export const leftWords = (remaining) => counted(remaining, plural('{count} compile left today', '{count} compiles left today'));

export const fullWords = () => t('A project uses {count} packages at most.', { count: MAX_PACKAGES });

// The cloud's host, where a build asks another than production's.
const PRODUCTION = 'https://api.crossbind.dev';
export const cloudHostOf = (cloud) => (cloud && cloud !== PRODUCTION ? new URL(cloud).host : null);
