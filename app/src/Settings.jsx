import { useEffect, useState } from 'react';
import { licenses } from 'crossbind/licenses';
import { LANGUAGES } from '@crossbind/learn/src/i18n/languages.js';
import { preview } from '@crossbind/extension-preview/page';
import { msg, rich, t } from './i18n/index.js';
import GodotCheck from './GodotCheck.jsx';
import { APP_NAME } from './name.js';
import { usePages } from './pages.js';
import { IN_APP } from './phone.js';
import Sheet from './Sheet.jsx';
import { cloudHostOf } from './projects.js';
import {
    ABOUT, PROTOCOLS, SITE_DEMO, protocolLine, siteUrl,
} from './parts.js';

// Settings: the account, signed in or not, with its sign-out and its deletion; the language, the system's choice or one of
// the app's; the data of the projects opened on this
// device, each kind its user answered with Revoke beside an Allow, and Clear data…; and what the app is, the crossbind it
// was built with and the preview protocol it takes, for a support question, its open-source licenses and the privacy
// page, which opens outside as a link its user clicks. Settings gives no Allow: the preview's own menu does. A build
// without Projects reads no project's data and names no protocol.

const KINDS = Object.freeze([['camera', msg('Camera')], ['microphone', msg('Microphone')], ['location', msg('Location')]]);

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
            <div class="crumb"><button type="button" onClick={onBack}>{`‹ ${t('Settings')}`}</button></div>
            <div class="head"><h1>{t('Licenses')}</h1></div>
            {listed.failure && <p class="hint">{listed.failure}</p>}
            <div class="rows">
                {(listed.components ?? []).map((component) => <LicenseRow key={`${component.name}@${component.version}`} component={component} />)}
            </div>
        </div>
    );
}

// The app's languages, each by its own name, under the system's choice: a press changes the page at once.
const nameOf = (code) => LANGUAGES.find((language) => language.code === code).name;
function Languages({ root, language, onChoose, onBack }) {
    const [refused, setRefused] = useState(null);
    const choose = (code) => {
        setRefused(null);
        onChoose(code).catch((error) => setRefused(error.message));
    };
    return (
        <div ref={root} class="page">
            <div class="crumb"><button type="button" onClick={onBack}>{`‹ ${t('Settings')}`}</button></div>
            <div class="head"><h1>{t('Language')}</h1></div>
            {refused && <p class="hint">{refused}</p>}
            <div class="rows">
                {[null, ...language.languages].map((code) => (
                    <button key={code} type="button" class="row" lang={code ?? undefined} aria-current={code === language.chosen ? 'true' : undefined} onClick={() => choose(code)}>
                        <span class="main">{code ? nameOf(code) : t('System language')}</span>
                        <span class="mark" aria-hidden="true">{code === language.chosen && '✓'}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}

// The account's deletion, behind a sheet that names the account and asks its user to type the word delete: its button is the
// one place on the page that deletes it. Words the call rejects with while the device stays signed in show in the
// sheet; a deletion the cloud answered as signed out closes it, the device signed out.
function DeleteAccount({
    isOpen, isShown, account, onClose, onDeleted,
}) {
    const [typed, setTyped] = useState('');
    const [refused, setRefused] = useState(null);
    const [isAsking, setAsking] = useState(false);
    const word = t('delete');
    useEffect(() => {
        setTyped('');
        setRefused(null);
        setAsking(false);
    }, [isOpen]);
    async function remove() {
        if (typed !== word || isAsking) return;
        setAsking(true);
        try {
            const { message } = await preview.deleteAccount();
            onDeleted(message);
        } catch (error) {
            setAsking(false);
            const now = await preview.account().catch(() => null);
            if (now && now.account?.id !== account.id) onDeleted(t(error.message));
            else setRefused(t(error.message));
        }
    }
    return (
        <Sheet isOpen={isOpen} isShown={isShown} label={t('Delete account')} onCancel={onClose}>
            {account && (
                <>
                    <h2>{t('Delete {name}?', { name: account.name })}</h2>
                    <p class="say">{t('This deletes the account on crossbind cloud, with its tokens, sessions and snapshots.')}</p>
                    <p class="say dim">{rich('Type {word} to confirm.', { word: <span class="mono">{word}</span> })}</p>
                    <input
                        class="field mono"
                        aria-label={t('Type {word} to confirm.', { word })}
                        value={typed}
                        autoCapitalize="off"
                        autoComplete="off"
                        spellcheck={false}
                        onInput={(event) => setTyped(event.currentTarget.value)}
                    />
                    {refused && <p class="say warn">{refused}</p>}
                    <div class="actions">
                        <button type="button" class="btn" onClick={onClose}>{t('Cancel')}</button>
                        <button type="button" class="btn danger-go" disabled={typed !== word} onClick={remove}>{t('Delete account')}</button>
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
                {project.account === '' && <span class="of words">{t('account deleted')}</span>}
                {project.account !== '' && project.account !== signedInAs && <span class="of">{project.account}</span>}
            </div>
            <div class="kinds">
                {asked.length === 0 ? <span class="none">{t('Nothing asked')}</span> : asked.map(([kind, label]) => (
                    <div key={kind} class="kind">
                        <span>{t(label)}</span>
                        <span>{project.consents[kind] ? t('Allowed') : t('Not allowed')}</span>
                        {project.consents[kind] ? <button type="button" onClick={() => onRevoke(kind)}>{t('Revoke')}</button> : <span />}
                    </div>
                ))}
            </div>
            {words && <p class="msg">{words}</p>}
            {isAsking ? (
                <div class="confirm">
                    <span class="ask">{t('Clear {name}’s data on this device?', { name: project.name })}</span>
                    <button type="button" class="quiet" onClick={() => setAsking(false)}>{t('Keep')}</button>
                    <button type="button" class="quiet danger" onClick={clear}>{t('Clear')}</button>
                </div>
            ) : <button type="button" class="clear" onClick={() => setAsking(true)}>{t('Clear data…')}</button>}
        </section>
    );
}

// The accounts signed in, in the order of their names: the one in use with its sign-out, and each other a press from use.
function Accounts({
    accounts, used, host, onUse, onSignOut,
}) {
    const isOne = accounts.length < 2;
    const named = (account) => <span class="main mono name">{account.name}{host && <span class="sub">{host}</span>}</span>;
    return [...accounts].sort((a, b) => a.name.localeCompare(b.name)).map((account) => (account.id === used.id ? (
        <div key={account.id} class="row" aria-current={isOne ? undefined : 'true'}>
            {!isOne && <span class="mark" aria-hidden="true">✓</span>}
            {named(account)}
            <button type="button" class="act" onClick={onSignOut}>{t('Sign out')}</button>
        </div>
    ) : (
        <button key={account.id} type="button" class="row" aria-label={t('Use {name}', { name: account.name })} onClick={() => onUse(account.id)}>
            <span class="mark" />
            {named(account)}
        </button>
    )));
}

export default function Settings({
    isShown, again, state, said, cleared, language, onLanguage, onSignIn, onSignedOut, onUse,
}) {
    const [page, setPage] = useState(null);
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
        onSignedOut(answer.revoked ? null : t(answer.message));
    };
    const revoke = async (id, kind) => {
        await preview.takeBack(id, kind).catch((error) => setWords((now) => ({ ...now, [id]: t(error.message) })));
        readProjects();
    };
    const clear = (id) => preview.clearData(id).catch((error) => setWords((now) => ({ ...now, [id]: t(error.message) })));

    const open = (name) => pages.open(() => setPage(name), () => setPage(null));
    if (page === 'licenses') return <Licenses root={pages.root} onBack={pages.back} />;
    if (page === 'language') return <Languages root={pages.root} language={language} onChoose={onLanguage} onBack={pages.back} />;
    const host = cloudHostOf(state?.cloud);
    return (
        <div ref={pages.root} class="page">
            <div class="head"><h1>{t('Settings')}</h1></div>
            {IN_APP && !SITE_DEMO && <div class="label">{t('Account')}</div>}
            {IN_APP && !SITE_DEMO && <div class="rows">
                {state && !account && (
                    <>
                        <div class="row">
                            <span class="main dim">{t('Not signed in')}</span>
                            <button type="button" class="act" onClick={onSignIn}>{t('Sign in')}</button>
                        </div>
                    </>
                )}
                {account && (
                    <>
                        <Accounts accounts={state.accounts} used={account} host={host} onUse={onUse} onSignOut={signOut} />
                        <button type="button" class="row" onClick={onSignIn}><span class="main add">{t('Add account')}</span></button>
                        {!state.keyring && <p class="note line">{t('This system has no keyring: you sign in at each start.')}</p>}
                        <button type="button" class="row danger" onClick={() => setDeleting(true)}>{t('Delete account…')}</button>
                    </>
                )}
                {said && <p class="note line">{said}</p>}
            </div>}
            {language && (
                <>
                    <div class="label">{t('Language')}</div>
                    <div class="rows">
                        <button type="button" class="row" onClick={() => open('language')}><span class="main">{language.chosen ? nameOf(language.chosen) : t('System language')}</span></button>
                    </div>
                </>
            )}
            {projects.length > 0 && (
                <>
                    <div class="label">{t('Project data')}</div>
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
            {__APP_GODOT__ && <GodotCheck />}
            <div class="label">{t('About')}</div>
            <div class="rows">
                <div class="about">
                    {`${APP_NAME} ${__APP_VERSION__}`}
                    <p class="line">{t(ABOUT)}</p>
                    <div class="sub">{t('Built with crossbind {version}', { version: __CROSSBIND_VERSION__ })}{IN_APP && __APP_PROJECTS__ && <><br />{protocolLine(PROTOCOLS)}</>}</div>
                </div>
                {!SITE_DEMO && <button type="button" class="row" onClick={() => open('licenses')}><span class="main">{t('Licenses')}</span></button>}
                <a class="row" href={siteUrl('/privacy/')} target="_blank" rel="noreferrer"><span class="main">{t('Privacy')}</span></a>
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
