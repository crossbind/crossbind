import { useEffect, useMemo, useRef, useState } from 'react';
import {
    PLAYGROUND_DRAFT_KEY, editDraft, projectOf, readDrafts, updateDrafts, without,
} from '../../../tooling/learn/src/drafts.js';
import { visuallyHidden } from '../components/ui.jsx';
import { TURBO, turboTokens } from '../components/turbo.jsx';
import ModernWorkspace from './ModernWorkspace.jsx';
import AppPreview from './AppPreview.jsx';
import { findApp, UI_SAMPLES } from './apps.js';
import PackageDialog from './PackageDialog.jsx';
import { CONFIG } from './ProjectPanel.jsx';
import TurboBar from './TurboBar.jsx';
import TurboWorkspace from './TurboWorkspace.jsx';
import { Notice, Toolbar, linkButtonStyle } from './parts.jsx';
import {
    MAIN, addFile, addPackage, removeFile, removePackage, setFile,
} from '../../../tooling/learn/src/project.js';
import { canRunPrebuilt, hasPrebuilt } from '../../../tooling/learn/src/prebuilt.js';
import { runOffReason } from '../../../tooling/learn/src/runReason.js';
import { DEFAULT_SAMPLE, SAMPLES, findSample } from '../../../tooling/learn/src/samples.js';
import { useRunner } from '../../../tooling/learn/src/useRunner.js';
import { samplePrebuilt } from '../demos.js';
import { useI18n } from '../i18n/context.jsx';
import { msg } from '../i18n/index.js';
import { useSession } from './useSession.js';
import { shortName } from './workspace.jsx';

// /playground/: a project of files and packages, the open file and the console. @crossbind/learn's useRunner.js runs
// main.js against the sample's prebuilt module, or against one the playground compiler (tooling/playground) builds from the
// edited project. All of it lives here once; the modern and the Turbo look only draw it. The first render matches the
// prerendered page: the drafts, the linked sample, the sign-in result and the session load afterwards.

// Only the Turbo look is offered; the modern one stays in the code, but nothing leads to it.
const SKIN = 'turbo';
const SAMPLE_PARAM = 'sample';
const APP_PARAM = 'app';
const APP_DRAFT_KEY = 'crossbind.playground.apps';
const RESET_QUESTION = msg('Discard your changes to this sample?');
// A sign-in started here comes back signed in; any other outcome stays on crossbind cloud's account page, which says it.
const LOGIN_NOTICES = Object.freeze({
    ok: msg('Signed in.'),
});

// ?sample=<id> opens that sample, and the address follows the picker, so every sample can be linked to.
const linkedSample = () => findSample(new URLSearchParams(location.search).get(SAMPLE_PARAM))?.id;

function setParam(name, value) {
    const url = new URL(location.href);
    url.searchParams.delete(name === APP_PARAM ? SAMPLE_PARAM : APP_PARAM);
    url.searchParams.set(name, value);
    history.replaceState(null, '', url);
}

function takeLoginResult() {
    const result = new URLSearchParams(location.hash.slice(1)).get('login');
    if (!result) return null;
    history.replaceState(null, '', location.pathname + location.search);
    return Object.hasOwn(LOGIN_NOTICES, result) ? LOGIN_NOTICES[result] : null;
}

function SamplePicker({
    tokens, sampleId, edited, disabled, onSelect, onReset,
}) {
    const { t } = useI18n();
    return (
        <span style={{ display: 'inline-flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, fontSize: 13, color: tokens.textDim }}>
            <label htmlFor="playground-sample">{t('Sample')}</label>
            <select
                id="playground-sample"
                value={sampleId}
                disabled={disabled}
                onChange={(event) => onSelect(event.target.value)}
                className="tap-target"
                style={{
                    padding: '7px 10px',
                    fontSize: 13.5,
                    fontFamily: 'inherit',
                    color: tokens.text,
                    background: tokens.panel,
                    border: `1px solid ${tokens.borderStrong}`,
                    borderRadius: 8,
                    cursor: disabled ? 'default' : 'pointer',
                }}
            >
                {SAMPLES.map((sample) => (
                    <option key={sample.id} value={sample.id}>{t(sample.title)}</option>
                ))}
            </select>
            {edited && (
                <button type="button" onClick={onReset} disabled={disabled} className="tap-target" style={linkButtonStyle(tokens)}>
                    {t('Reset')}
                </button>
            )}
        </span>
    );
}

export default function PlaygroundPage({ tokens, page }) {
    const i18n = useI18n();
    const { t } = i18n;
    const [sampleId, setSampleId] = useState(DEFAULT_SAMPLE.id);
    const [drafts, setDrafts] = useState({});
    const [restored, setRestored] = useState(false);
    const [active, setActive] = useState(MAIN);
    const [view, setView] = useState('code');
    // A phone can show the editor or console without tearing down the running device.
    const [preview, setPreview] = useState(false);
    const [appLines, setAppLines] = useState([]);
    const [runId, setRunId] = useState(0);
    // 0 while closed; each request for a new file counts up, so the form takes focus again when asked again.
    const [creating, setCreating] = useState(0);
    const [adding, setAdding] = useState(false);
    const creatingRequests = useRef(0);
    const returnFocus = useRef(null);
    const service = useSession({ lazy: true });
    const runner = useRunner({
        compile: service.compile, canCompile: service.canCompile, prebuilt: samplePrebuilt, i18n,
    });
    const app = findApp(sampleId);
    const sample = app ?? findSample(sampleId);
    const save = (edit) => updateDrafts(app ? APP_DRAFT_KEY : PLAYGROUND_DRAFT_KEY, app ? UI_SAMPLES : SAMPLES, edit);
    const project = useMemo(() => projectOf(sample, drafts[sampleId]), [sample, drafts]);
    const prebuilt = !app && canRunPrebuilt(samplePrebuilt(sampleId), project, sample.project);
    const shown = active === CONFIG || active in project.files ? active : MAIN;
    const busy = runner.phase !== 'idle';
    const edited = Boolean(drafts[sampleId]);
    const ready = restored && !busy && (Boolean(app) || prebuilt || service.canCompile);
    // Only an idle Run that cannot run has a reason; a busy one says what it is doing on its face.
    const runOff = restored && !busy && !ready
        ? runOffReason({
            prebuilt, session: service.session, canReset: edited && hasPrebuilt(samplePrebuilt(sampleId)), i18n,
        })
        : null;

    useEffect(() => {
        const stored = readDrafts(PLAYGROUND_DRAFT_KEY, SAMPLES);
        const apps = readDrafts(APP_DRAFT_KEY, UI_SAMPLES);
        const linkedApp = findApp(new URLSearchParams(location.search).get(APP_PARAM));
        const linked = linkedSample();
        const id = linkedApp?.id ?? linked ?? stored.sample ?? DEFAULT_SAMPLE.id;
        setDrafts({ ...stored.drafts, ...apps.drafts });
        setSampleId(id);
        // An edited draft runs only once its owner opens the preview or presses Run.
        if (linkedApp && !apps.drafts[id]) {
            setPreview(true);
            setView('preview');
        }
        setRestored(true);
        // A sample restored from an earlier visit goes into the address too, so a copied link keeps it.
        if (!linked && !linkedApp && id !== DEFAULT_SAMPLE.id) setParam(SAMPLE_PARAM, id);
        const loginNotice = takeLoginResult();
        if (loginNotice) runner.setNotice({ text: t(loginNotice) });
    }, []);

    useEffect(() => {
        if (restored && !app) service.connect();
    }, [restored, app]);

    // Applied to the project as each copy holds it, so a second tab's edits to the same sample survive.
    const change = (edit) => {
        setDrafts((current) => editDraft(current, sample, edit));
        save((store) => ({ ...store, drafts: editDraft(store.drafts, sample, edit) }));
    };

    const run = () => {
        if (app) {
            setPreview(true);
            setView('preview');
            setRunId((current) => current + 1);
            return;
        }
        setView('console');
        runner.run({ sampleId, project, original: sample.project });
    };

    function selectSample(id) {
        if (sampleId === id) return;
        const selectedApp = findApp(id);
        const showPreview = Boolean(selectedApp && !drafts[id]);
        setSampleId(id);
        setActive(MAIN);
        setCreating(0);
        setView(showPreview ? 'preview' : 'code');
        setPreview(showPreview);
        setAppLines([]);
        setParam(selectedApp ? APP_PARAM : SAMPLE_PARAM, id);
        if (!selectedApp) updateDrafts(PLAYGROUND_DRAFT_KEY, SAMPLES, (store) => ({ ...store, sample: id }));
        runner.clear();
    }

    // The Reset link goes with the draft, so focus moves to the picker beside it; Turbo's File menu keeps its own.
    function resetSample() {
        if (!window.confirm(t(RESET_QUESTION))) return;
        setDrafts((current) => without(current, sampleId));
        save((store) => ({ ...store, drafts: without(store.drafts, sampleId) }));
        setAppLines([]);
        setActive(MAIN);
        if (SKIN === 'modern') document.getElementById('playground-sample')?.focus();
    }

    function open(name) {
        setActive(name);
        setView('code');
    }

    const onKeyDown = (event) => {
        if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
            event.preventDefault();
            if (ready) run();
        }
    };

    const workspace = {
        tokens,
        project,
        sampleId,
        shown,
        view,
        preview: app && preview && <AppPreview id={app.id} files={project.files} runId={runId} setLines={setAppLines} />,
        busy,
        creating,
        lines: app ? appLines : runner.lines,
        buildLog: runner.buildLog,
        lastRun: runner.lastRun,
        intro: app ? null : page.intro,
        onView: (next) => {
            if (next === 'preview') setPreview(true);
            setView(next);
        },
        onOpen: open,
        onSelectFile: setActive,
        // Focus goes back to whatever asked for the form once it closes.
        onCreating: (on) => {
            if (on) {
                returnFocus.current = document.activeElement;
                creatingRequests.current += 1;
                setCreating(creatingRequests.current);
                setView('files');
                return;
            }
            setCreating(0);
            requestAnimationFrame(() => {
                if (returnFocus.current?.isConnected) returnFocus.current.focus();
            });
        },
        onCreateFile: (name) => {
            change((current) => addFile(current, name));
            open(app ? name : `native/${name}`);
        },
        onRemoveFile: (name) => {
            if (window.confirm(t('Delete {name}?', { name: shortName(name) }))) change((current) => removeFile(current, name));
        },
        onAddPackage: () => setAdding(true),
        onRemovePackage: (id) => change((current) => removePackage(current, id)),
        onEdit: (text) => change((current) => setFile(current, shown, text)),
    };

    return (
        <main id="content">
            <section className="playground-app" aria-label={t('Playground')} onKeyDown={onKeyDown} style={{ borderBottom: `1px solid ${tokens.border}` }}>
                {SKIN === 'turbo' ? (
                    <TurboBar
                        tokens={tokens}
                        phase={runner.phase}
                        session={service.session}
                        ready={ready}
                        runOff={runOff}
                        prebuilt={prebuilt}
                        samples={SAMPLES}
                        apps={UI_SAMPLES}
                        app={app}
                        sample={sample}
                        edited={edited}
                        preview={preview}
                        onPreview={() => {
                            setPreview(!preview);
                            setView(preview ? 'code' : 'preview');
                        }}
                        onRun={run}
                        onStop={runner.stop}
                        onSelectSample={selectSample}
                        onNewFile={() => workspace.onCreating(true)}
                        onReset={resetSample}
                        onAddPackage={() => setAdding(true)}
                        onSignOut={service.leave}
                    />
                ) : (
                    <Toolbar
                        tokens={tokens}
                        phase={runner.phase}
                        session={service.session}
                        ready={ready}
                        runOff={runOff}
                        prebuilt={prebuilt}
                        onRun={run}
                        onStop={runner.stop}
                        onSignOut={service.leave}
                        // On the files pane's surface, so the toolbar reads as the editor's and not as a second navbar.
                        style={{ margin: 0, padding: '10px var(--playground-x)', background: tokens.panelAlt, borderBottom: `1px solid ${tokens.border}` }}
                    >
                        <h1 style={visuallyHidden}>{page.title}</h1>
                        <SamplePicker tokens={tokens} sampleId={sampleId} edited={edited} disabled={busy} onSelect={selectSample} onReset={resetSample} />
                    </Toolbar>
                )}
                <div ref={service.check} />
                {runner.notice && (
                    <Notice
                        tokens={SKIN === 'turbo' ? turboTokens(tokens) : tokens}
                        notice={runner.notice}
                        canSignIn={Boolean(service.session?.canSignIn)}
                        style={SKIN === 'turbo' ? {
                            margin: 0, padding: '6px 12px', border: 0, borderRadius: 0, background: TURBO.blue, fontFamily: tokens.mono, fontSize: 13,
                        } : { margin: '10px var(--playground-x)' }}
                    />
                )}
                {SKIN === 'turbo' ? <TurboWorkspace {...workspace} /> : <ModernWorkspace {...workspace} />}
            </section>

            <PackageDialog
                tokens={tokens}
                turbo={SKIN === 'turbo'}
                open={adding}
                project={project}
                onAdd={(id) => change((current) => addPackage(current, id))}
                onClose={() => setAdding(false)}
            />
        </main>
    );
}
