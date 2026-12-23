import { useEffect, useState } from 'react';
import { licenses } from 'crossbind/licenses';
import { preview } from '@crossbind/extension-preview/page';
import { APP_NAME } from './name.js';
import { usePages } from './pages.js';
import Sheet from './Sheet.jsx';
import { cloudHostOf } from './projects.js';
import {
    ABOUT, PRIVACY_URL, PROTOCOLS, protocolLine,
} from './parts.js';

// Settings: the account, signed in or not, with its sign-out and its deletion; the data of the projects opened on this
// device, each kind its user answered with Revoke beside an Allow, and Clear data…; and what the app is, the crossbind it
// was built with and the preview protocol it takes, for a support question, its open-source licenses and the privacy
// page, which opens outside as a link its user clicks. Settings gives no Allow: the preview's own menu does. A build
// without Projects reads no project's data and names no protocol.

const KINDS = Object.freeze([['camera', 'Camera'], ['microphone', 'Microphone'], ['location', 'Location']]);
const DELETE = 'delete';

// A component, its row closed until its user opens it: its text, which for Rust's own library is 1.4 MB, is on the page
// only while it is open.
function LicenseRow({ component }) {
    const [isOpen, setOpen] = useState(false);
    return (
        <details class="license" onToggle={(event) => setOpen(event.currentTarget.open)}>
            <summary class="row">
                <span class="main">{component.name}<span class="sub">{[component.version, component.license].filter(Boolean).join(' · ')}</span></span>
            </summary>
            {isOpen && component.text && <pre>{component.text}</pre>}
        </details>
    );
}

function Licenses({ root, onBack }) {
    const [listed, setListed] = useState({ components: null, failure: null });
    useEffect(() => {
        licenses().then((components) => setListed({ components, failure: null }), (error) => setListed({ components: null, failure: error.message }));
    }, []);
    return (
        <div ref={root} class="page">
            <div class="crumb"><button type="button" onClick={onBack}>‹ Settings</button></div>
            <div class="head"><h1>Licenses</h1></div>
            {listed.failure && <p class="hint">{listed.failure}</p>}
            <div class="rows">
                {(listed.components ?? []).map((component) => <LicenseRow key={`${component.name}@${component.version}`} component={component} />)}
            </div>
        </div>
    );
}

// The account's deletion, behind a sheet that names the account and asks its user to type delete: its button is the
// one place on the page that deletes it. Words the call rejects with while the device stays signed in show in the
// sheet; a deletion the cloud answered as signed out closes it, the device signed out.
function DeleteAccount({
    isOpen, isShown, account, onClose, onDeleted,
}) {
    const [typed, setTyped] = useState('');
    const [refused, setRefused] = useState(null);
    const [isAsking, setAsking] = useState(false);
    useEffect(() => {
        setTyped('');
        setRefused(null);
        setAsking(false);
    }, [isOpen]);
    async function remove() {
        if (typed !== DELETE || isAsking) return;
        setAsking(true);
        try {
            const { message } = await preview.deleteAccount();
            onDeleted(message);
        } catch (error) {
            setAsking(false);
            const now = await preview.account().catch(() => null);
            if (now && now.account?.id !== account.id) onDeleted(error.message);
            else setRefused(error.message);
        }
    }
    return (
        <Sheet isOpen={isOpen} isShown={isShown} label="Delete account" onCancel={onClose}>
            {account && (
                <>
                    <h2>{`Delete ${account.name}?`}</h2>
                    <p class="say">This deletes the account on crossbind cloud, with its tokens, sessions and snapshots.</p>
                    <p class="say dim">Type <span class="mono">{DELETE}</span> to confirm.</p>
                    <input
                        class="field mono"
                        aria-label="Type delete to confirm"
                        value={typed}
                        autoCapitalize="off"
                        autoComplete="off"
                        spellcheck={false}
                        onInput={(event) => setTyped(event.currentTarget.value)}
                    />
                    {refused && <p class="say warn">{refused}</p>}
                    <div class="actions">
                        <button type="button" class="btn" onClick={onClose}>Cancel</button>
                        <button type="button" class="btn danger-go" disabled={typed !== DELETE} onClick={remove}>Delete account</button>
                    </div>
                </>
            )}
        </Sheet>
    );
}

// A project opened on this device: the account it was opened with where that is not the one signed in; each kind its
// user answered, Allowed with Revoke or Not allowed; and Clear data…, which asks in the block.
function ProjectData({
    project, signedInAs, words, onRevoke, onClear,
}) {
    const [isAsking, setAsking] = useState(false);
    const asked = KINDS.filter(([kind]) => typeof project.consents[kind] === 'boolean');
    const clear = () => {
        setAsking(false);
        onClear();
    };
    return (
        <section class="row block" aria-label={project.name}>
            <div class="title">
                {project.name}
                {project.account === '' && <span class="of words">account deleted</span>}
                {project.account !== '' && project.account !== signedInAs && <span class="of">{project.account}</span>}
            </div>
            <div class="kinds">
                {asked.length === 0 ? <span class="none">Nothing asked</span> : asked.map(([kind, label]) => (
                    <div key={kind} class="kind">
                        <span>{label}</span>
                        <span>{project.consents[kind] ? 'Allowed' : 'Not allowed'}</span>
                        {project.consents[kind] ? <button type="button" onClick={() => onRevoke(kind)}>Revoke</button> : <span />}
                    </div>
                ))}
            </div>
            {words && <p class="msg">{words}</p>}
            {isAsking ? (
                <div class="confirm">
                    <span class="ask">{`Clear ${project.name}’s data on this device?`}</span>
                    <button type="button" class="quiet" onClick={() => setAsking(false)}>Keep</button>
                    <button type="button" class="quiet danger" onClick={clear}>Clear</button>
                </div>
            ) : <button type="button" class="clear" onClick={() => setAsking(true)}>Clear data…</button>}
        </section>
    );
}

// The accounts signed in, in the order of their names: the one in use with its sign-out, and each other a press from use.
function Accounts({
    accounts, used, host, onUse, onSignOut,
}) {
    const isOne = accounts.length < 2;
    const nameOf = (account) => <span class="main mono name">{account.name}{host && <span class="sub">{host}</span>}</span>;
    return [...accounts].sort((a, b) => a.name.localeCompare(b.name)).map((account) => (account.id === used.id ? (
        <div key={account.id} class="row" aria-current={isOne ? undefined : 'true'}>
            {!isOne && <span class="mark" aria-hidden="true">✓</span>}
            {nameOf(account)}
            <button type="button" class="act" onClick={onSignOut}>Sign out</button>
        </div>
    ) : (
        <button key={account.id} type="button" class="row" aria-label={`Use ${account.name}`} onClick={() => onUse(account.id)}>
            <span class="mark" />
            {nameOf(account)}
        </button>
    )));
}

export default function Settings({
    isShown, again, state, said, cleared, onSignIn, onSignedOut, onUse,
}) {
    const [isListing, setListing] = useState(false);
    const [isDeleting, setDeleting] = useState(false);
    const [projects, setProjects] = useState([]);
    const [words, setWords] = useState({});
    const pages = usePages({ isShown, again });
    const account = state?.account;

    const readProjects = () => preview.projects().then(({ projects: noted }) => setProjects(noted), () => setProjects([]));
    useEffect(() => {
        if (isShown && state && __APP_PROJECTS__) readProjects();
    }, [isShown, state]);
    useEffect(() => {
        setWords(Object.fromEntries(cleared.filter((result) => result.message).map((result) => [result.id, result.message])));
    }, [cleared]);

    const signOut = async () => {
        const answer = await preview.signOut();
        onSignedOut(answer.revoked ? null : answer.message);
    };
    const revoke = async (id, kind) => {
        await preview.takeBack(id, kind).catch((error) => setWords((now) => ({ ...now, [id]: error.message })));
        readProjects();
    };
    const clear = (id) => preview.clearData(id).catch((error) => setWords((now) => ({ ...now, [id]: error.message })));

    if (isListing) return <Licenses root={pages.root} onBack={pages.back} />;
    const host = cloudHostOf(state?.cloud);
    return (
        <div ref={pages.root} class="page">
            <div class="head"><h1>Settings</h1></div>
            <div class="label">Account</div>
            <div class="rows">
                {state && !account && (
                    <>
                        <div class="row">
                            <span class="main dim">Not signed in</span>
                            <button type="button" class="act" onClick={onSignIn}>Sign in</button>
                        </div>
                    </>
                )}
                {account && (
                    <>
                        <Accounts accounts={state.accounts} used={account} host={host} onUse={onUse} onSignOut={signOut} />
                        <button type="button" class="row" onClick={onSignIn}><span class="main add">Add account</span></button>
                        {!state.keyring && <p class="note line">This system has no keyring: you sign in at each start.</p>}
                        <button type="button" class="row danger" onClick={() => setDeleting(true)}>Delete account…</button>
                    </>
                )}
                {said && <p class="note line">{said}</p>}
            </div>
            {projects.length > 0 && (
                <>
                    <div class="label">Project data</div>
                    <div class="rows">
                        {projects.map((project) => (
                            <ProjectData
                                key={project.id}
                                project={project}
                                signedInAs={account?.name}
                                words={words[project.id]}
                                onRevoke={(kind) => revoke(project.id, kind)}
                                onClear={() => clear(project.id)}
                            />
                        ))}
                    </div>
                </>
            )}
            <div class="label">About</div>
            <div class="rows">
                <div class="about">
                    {`${APP_NAME} ${__APP_VERSION__}`}
                    <p class="line">{ABOUT}</p>
                    <div class="sub">{`Built with crossbind ${__CROSSBIND_VERSION__}`}{__APP_PROJECTS__ && <><br />{protocolLine(PROTOCOLS)}</>}</div>
                </div>
                <button type="button" class="row" onClick={() => pages.open(() => setListing(true), () => setListing(false))}><span class="main">Licenses</span></button>
                <a class="row" href={PRIVACY_URL} target="_blank" rel="noreferrer"><span class="main">Privacy</span></a>
            </div>
            <DeleteAccount
                isOpen={isDeleting}
                isShown={isShown}
                account={account}
                onClose={() => setDeleting(false)}
                onDeleted={(message) => {
                    setDeleting(false);
                    onSignedOut(message);
                }}
            />
        </div>
    );
}
