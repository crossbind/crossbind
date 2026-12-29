import { useEffect, useRef, useState } from 'react';
import { events } from '@crossbind/extension-app/page';
import { preview } from '@crossbind/extension-preview/page';
import { rich, t } from './i18n/index.js';
import Sheet from './Sheet.jsx';
import { IS_PHONE } from './phone.js';
import { supportsImmersive } from './immersive.js';
import { usePull, useSystemSheet } from './systemSheet.js';
import {
    canRemove, checkingWords, openLines, projectsState, rememberWorkspace, roleName, rowLine, workspaceFor,
} from './projects.js';

// The Open sheet's From line, a dev server's address on this network or a snapshot's version.
function From({ from }) {
    const mono = (value) => <span class="mono">{value}</span>;
    if (from.organization) return <dd>{from.organization}</dd>;
    if (from.on) return <dd>{rich('{address}, this network', { address: mono(from.on) })}</dd>;
    const version = mono(`v${from.snapshot}`);
    return (
        <dd>
            {from.since === null
                ? rich('snapshot {version}', { version })
                : rich('snapshot {version}, changed since {since}', { version, since: mono(`v${from.since}`) })}
        </dd>
    );
}

// One sheet from the tap to the open: the check, with why it waits where a phone has yet to let the app on the local
// network; then the Open sheet, its lines from what the check answered alone, and for a snapshot its removal, asked in
// the sheet; or the words of a check, an open or a removal refused, with OK. Its Cancel ends a check under way.
function Opening({
    opening, onCancel, onOpen, onAskRemove, onKeep, onRemove,
}) {
    const { stage, session } = opening;
    const name = session.project?.name;
    if (stage === 'failed') {
        return (
            <>
                {name && <h2>{name}</h2>}
                <p class="say">{opening.words}</p>
                <div class="actions"><button type="button" class="btn go" onClick={onCancel}>{t('OK')}</button></div>
            </>
        );
    }
    if (stage === 'checking') {
        return (
            <>
                {name && <h2>{name}</h2>}
                <p class="say">{session.source ? checkingWords(session) : t('Checking…')}</p>
                {opening.waiting && <p class="say dim">{opening.waiting}</p>}
                <div class="actions"><button type="button" class="btn" onClick={onCancel}>{t('Cancel')}</button></div>
            </>
        );
    }
    const lines = openLines(opening.checked);
    return (
        <>
            <h2>{lines.title}</h2>
            <dl class="kv">
                <dt>{t('Runs as')}</dt>
                <dd class="mono">{lines.runsAs}</dd>
                <dt>{t('From')}</dt>
                <From from={lines.from} />
            </dl>
            {stage === 'removing' ? (
                <div class="confirm">
                    <span class="ask">{t('Remove {name}’s snapshot from crossbind cloud?', { name: opening.checked.project.name })}</span>
                    <button type="button" class="quiet" onClick={onKeep}>{t('Keep')}</button>
                    <button type="button" class="quiet danger" onClick={onRemove}>{t('Remove')}</button>
                </div>
            ) : (
                <>
                    {canRemove(opening.checked) && <button type="button" class="textact" onClick={onAskRemove}>{t('Remove snapshot…')}</button>}
                    <div class="actions">
                        <button type="button" class="btn" onClick={onCancel}>{t('Cancel')}</button>
                        <button type="button" class="btn go" onClick={onOpen}>{t('Open')}</button>
                    </div>
                </>
            )}
        </>
    );
}

// A session being checked, in the list on a phone: why it waits, and a tap ends the check.
function Checking({ opening, onCancel }) {
    const { session, waiting } = opening;
    return (
        <button type="button" class="row checking" onClick={onCancel}>
            <span class="main">
                {session.project?.name ?? t('Open a preview')}
                <span class="sub">{session.source ? checkingWords(session) : t('Checking…')}</span>
                {waiting && <span class="words">{waiting}</span>}
            </span>
            <span class="act">{t('Cancel')}</span>
        </button>
    );
}

// Projects: the previews of the account signed in, newest first, read as Projects comes to show, as the app comes back
// to the front with it showing, after a sign-in, after a preview ended or a snapshot was removed, and at Refresh, a phone's
// pull, never on a timer. A tap opens its sheet; one at a time. A note above the list says what ended or could not open, until the
// list is read again. What the list gives is written as text.
export default function Projects({
    isShown, account, note, linked, onSignIn, onSignedOut, onLinkTaken,
}) {
    const [listed, setListed] = useState(null);
    const [organizations, setOrganizations] = useState([]);
    const [workspace, setWorkspace] = useState(() => workspaceFor(account));
    const selected = useRef(workspace);
    const [noteShown, setNoteShown] = useState(null);
    const [opening, setOpening] = useState(null);
    const reads = useRef(0);
    const checking = useRef(null);
    const root = useRef(null);
    const shown = useRef({ isShown, account });
    shown.current = { isShown, account };

    // The list read, the last asked standing; it answers the sessions read, or none.
    async function read({ keepsNote = false, id = selected.current } = {}) {
        if (!keepsNote) setNoteShown(null);
        if (id !== selected.current) {
            close();
            selected.current = id;
            setWorkspace(id);
            setListed(null);
        }
        reads.current += 1;
        const asked = reads.current;
        try {
            const answer = await preview.sessions(id);
            if (asked !== reads.current) return null;
            if (answer.account?.id !== account.id) {
                onSignedOut();
                return null;
            }
            // The server falls back to personal previews if the membership ended or it predates the picker.
            const current = answer.workspace ?? '';
            if (current !== selected.current) close();
            selected.current = current;
            setWorkspace(current);
            setOrganizations(answer.organizations ?? []);
            rememberWorkspace(account, current);
            setListed({ sessions: answer.sessions, failure: null });
            return answer.sessions;
        } catch (error) {
            if (asked === reads.current) setListed({ sessions: [], failure: t(error.message) });
            return null;
        }
    }

    const letGo = () => {
        checking.current?.abort();
        checking.current = null;
    };
    const close = () => {
        letGo();
        setOpening(null);
    };
    function check(session) {
        letGo();
        const signal = new AbortController();
        checking.current = signal;
        const isMine = () => checking.current === signal;
        setOpening({ stage: 'checking', session, waiting: null });
        supportsImmersive().then(async (supported) => {
            if (!isMine()) return;
            const checked = await preview.check(session.id, {
                workspace: session.workspace,
                includePresentation: supported,
                signal: signal.signal,
                onMessage: ({ waiting }) => isMine() && setOpening((now) => ({ ...now, waiting })),
            });
            if (isMine()) setOpening({ stage: 'open', session, checked, canUseVR: supported && checked.presentation !== 'window' });
        }).catch((error) => {
            if (isMine()) setOpening({ stage: 'failed', session, words: t(error.message) });
        });
    }
    // The page that opened the preview goes to its origin at once: the one address the page sends itself to.
    async function open(immersive = false) {
        const { session, checked } = opening;
        try {
            const { url } = await preview.open(checked.session, { immersive: immersive && opening.canUseVR === true });
            location.assign(url);
        } catch (error) {
            setOpening({ stage: 'failed', session, words: t(error.message) });
        }
    }
    async function remove() {
        const { session } = opening;
        try {
            await preview.removeSnapshot(session.id);
            setOpening(null);
            read();
        } catch (error) {
            setOpening({ stage: 'failed', session, words: t(error.message) });
        }
    }

    // Projects is keyed by the account. Ignore late answers when another takes its place.
    useEffect(() => () => {
        reads.current += 1;
        letGo();
    }, []);
    useEffect(() => {
        if (isShown && account && !linked) read({ keepsNote: true });
    }, [isShown, account]);
    // A phone hands a link before it tells the app is in front, so the read as it comes to the front keeps a link's words.
    useEffect(() => events.on('active', () => {
        if (shown.current.isShown && shown.current.account) read({ keepsNote: true });
    }), [account]);
    useEffect(() => {
        if (note) setNoteShown(note.words);
    }, [note]);
    // A link's session opens once the account is known, from the list read again, a later link in place of one waiting
    // or being checked.
    useEffect(() => {
        if (!linked || !account) return;
        let cancelled = false;
        read({ keepsNote: true, id: '' }).then((sessions) => {
            if (cancelled || selected.current) return;
            onLinkTaken(linked);
            check(sessions?.find((session) => session.id === linked.session) ?? { id: linked.session });
        });
        return () => { cancelled = true; };
    }, [linked, account]);

    const state = projectsState({ account, listed });
    const organization = organizations.find(({ id }) => id === workspace);
    const canRead = ['empty', 'failed', 'list'].includes(state);
    const answers = {
        onCancel: close,
        onOpen: () => open(),
        onOpenVR: () => open(true),
        onAskRemove: () => setOpening((now) => ({ ...now, stage: 'removing' })),
        onKeep: () => setOpening((now) => ({ ...now, stage: 'open' })),
        onRemove: remove,
    };
    useSystemSheet({ opening, isShown, ...answers });
    usePull({ isOn: isShown && canRead, view: () => root.current.closest('.view'), read });
    const checked = IS_PHONE && opening?.stage === 'checking' ? opening : null;
    const isListed = state === 'list' && listed.sessions.some(({ id }) => id === checked?.session.id);
    return (
        <div class="page" ref={root}>
            <div class="head">
                <h1>{t('Projects')}</h1>
                {account && <span class="side">{account.name}</span>}
            </div>
            {account && (organizations.length > 0 || (workspace && state === 'failed')) && (
                <div class="workspace">
                    <label class="pick">
                        <select aria-label={t('Workspace')} value={workspace} disabled={!!opening || !!linked}
                            onChange={(event) => read({ id: event.target.value })}>
                            <option value="">{t('Personal')}</option>
                            {organizations.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
                            {workspace && !organization && <option value={workspace} disabled>{t('Workspace')}</option>}
                        </select>
                        <i aria-hidden="true">▾</i>
                    </label>
                    {organization && <span>{roleName(organization.role)}</span>}
                </div>
            )}
            {noteShown && <p class="note">{noteShown}</p>}
            {state === 'out' && (
                <>
                    <p class="hint">{t('Sign in to open your projects on this device.')}</p>
                    <button type="button" class="wide" onClick={onSignIn}>{t('Sign in')}</button>
                </>
            )}
            {state === 'empty' && <p class="hint">{workspace ? t('No apps or shared previews in this organization.') : rich('No preview is running. Run {command} in your project.', { command: <code>crossbind app preview</code> })}</p>}
            {state === 'failed' && <p class="hint">{listed.failure}</p>}
            {checked && !isListed && <div class="rows"><Checking opening={checked} onCancel={close} /></div>}
            {state === 'list' && (
                <div class="rows">
                    {listed.sessions.map((session) => {
                        if (session.id === checked?.session.id) return <Checking key={session.id} opening={checked} onCancel={close} />;
                        const { where, changed } = rowLine(session);
                        return (
                            <button key={session.id} type="button" class="row" onClick={() => !checking.current && check(session)}>
                                <span class="main">
                                    {session.project.name}
                                    <span class="sub">{where}{changed && <> · <em>{changed}</em></>}</span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            )}
            {!IS_PHONE && canRead && <button type="button" class="textlink" onClick={() => read()}>{t('Refresh')}</button>}
            {!IS_PHONE && <Sheet isOpen={opening !== null} isShown={isShown} label={t('Open a preview')} onCancel={close}>
                {opening && <Opening opening={opening} {...answers} />}
            </Sheet>}
        </div>
    );
}
