import { local } from '../../storage.js';
import { useEffect, useRef, useState } from 'preact/hooks';
import { isAppId, MAX_APP_ID } from '../../../../worker/app-id.js';
import { send, studio } from '../../api.js';
import { leaving } from '../../leaving.js';
import Icon from '../../Icon.jsx';
import {
    inkOn, listingToSave, openStep, pinOf, rebased, shownListing, signedHere, stepsOf,
} from '../../publish.js';
import { Result, useTask } from '../../task.jsx';
import { words } from '../../words.js';

const { publish: text, app: appWords, conflict } = words;
const CONSOLE = 'https://play.google.com/console/';
// The store page's texts and Google Play's lengths of them (signing-kit/shared/listing.js).
const TEXTS = [['title', 30], ['short', 80], ['description', 4000], ['notes', 500]];
const LONG = { description: 6, notes: 3 };
const MARK = '[A-Za-z0-9]{1,3}';

function Step({ id, number, title, summary, isDone, isOpen, onOpen, children }) {
    return (
        <li className={['step', isOpen && 'open', isDone && 'done'].filter(Boolean).join(' ')}>
            <h3>
                <button type="button" className="step-head" aria-expanded={isOpen} aria-controls={isOpen ? `step-${id}` : undefined} onClick={onOpen}>
                    <span className="step-mark" aria-hidden="true">{isDone ? <Icon name="check" size={16} /> : number}</span>
                    <span className="step-text">
                        {title}
                        {isDone && <span className="unseen">, {text.done}</span>}
                        {!isOpen && summary && <small>{summary}</small>}
                    </span>
                </button>
            </h3>
            {isOpen && <div id={`step-${id}`} className="step-body">{children}</div>}
        </li>
    );
}

function StoreStep({ fields, onChange, canWrite, task, onSave, onShare, onDiscard }) {
    const input = (name, extra) => ({
        name, value: fields[name], readOnly: !canWrite || task.isBusy, onInput: (event) => onChange(name, event.currentTarget.value), ...extra,
    });
    return (
        <form className="store-form" onSubmit={(event) => { event.preventDefault(); if (canWrite && !task.isBusy) onSave(); }}>
            <p>{text.store.hint}</p>
            {TEXTS.map(([name, max]) => (
                <label key={name}>
                    <span>{text.store.fields[name]} <small>{text.store.limit(max)}</small></span>
                    {LONG[name] ? <textarea rows={LONG[name]} {...input(name, { maxLength: max })} /> : <input {...input(name, { maxLength: max, autocomplete: 'off' })} />}
                </label>
            ))}
            <div className="line">
                <label className="swatch">{text.store.fields.color}<input type="color" {...input('color')} disabled={!canWrite || task.isBusy} /></label>
                <label className="letters">{text.store.fields.mark}<input {...input('mark', { maxLength: 3, pattern: MARK, autocomplete: 'off', required: true })} /></label>
            </div>
            <p className="line">
                <span>{text.store.screenshots}</span>
                <button type="button" disabled={!canWrite || task.isBusy} onClick={onShare}><Icon name="link" />{appWords.share}</button>
            </p>
            <div className="line">
                {onDiscard && <button type="button" disabled={task.isBusy} onClick={onDiscard}>{text.store.discard}</button>}
                <button type="submit" className="primary" aria-disabled={!canWrite || task.isBusy} title={canWrite ? undefined : appWords.readOnly}>{text.store.save}</button>
            </div>
            <Result task={task} />
        </form>
    );
}

function AppIdStep({ workspace, project, publish, refresh, onDone }) {
    const task = useTask();
    const [value, setValue] = useState(publish.appId ?? publish.suggested);
    if (publish.isFixed) return <p><code>{publish.appId}</code> · {text.appId.fixed}</p>;
    if (!workspace.can.own) return <p>{publish.appId ? <code>{publish.appId}</code> : text.appId.owner}</p>;
    const isValid = isAppId(value);
    const choose = (event) => {
        event.preventDefault();
        if (!isValid || task.isBusy || value === publish.appId) return;
        task.run(async () => {
            await send(workspace.id, `projects/${project.id}/app-id`, { appId: value });
            await refresh();
            onDone();
            return text.appId.chosen;
        });
    };
    return (
        <form onSubmit={choose}>
            <p id="app-id-hint">{text.appId.hint}</p>
            <div className="line">
                <input
                    className="mono" aria-label={text.appId.label} aria-describedby="app-id-hint" aria-invalid={!isValid} value={value} readOnly={task.isBusy} maxLength={MAX_APP_ID}
                    autocomplete="off" autocapitalize="off" spellcheck={false} onInput={(event) => setValue(event.currentTarget.value.trim())}
                />
                <button type="submit" className="primary" aria-disabled={!isValid || task.isBusy || value === publish.appId}>{publish.appId ? text.appId.change : text.appId.choose}</button>
            </div>
            {!isValid && <p className="failure" role="alert">{text.appId.rule}</p>}
            <Result task={task} />
        </form>
    );
}

function KeyStep({ name, pin, publish, onNext }) {
    const said = (pin && text.key.mine) || (publish.signed.length > 0 && text.key.before) || text.key.none;
    return (
        <>
            <p>{said(name)}</p>
            <div className="line"><button type="button" className="primary" onClick={onNext}>{text.key.next}</button></div>
        </>
    );
}

function SignStep({ data, editor, publish, hasEdits }) {
    const task = useTask();
    const { workspace, project } = data;
    const { version } = editor;
    const why = (hasEdits && text.store.first) || (!publish.configured && text.sign.off) || (!workspace.can.own && text.sign.owner) || (!publish.appId && text.sign.noId)
        || (editor.isBehind && conflict.first) || undefined;
    const sign = () => task.run(async () => {
        const saved = await editor.saveFirst();
        const { approvalUrl } = await studio(workspace.id, 'prepare_handoff', { app: project.id, platform: 'android', version: saved });
        window.location.assign(approvalUrl);
        return text.sign.opening;
    });
    return (
        <>
            <p>{publish.signed.includes(version) ? text.sign.again(version) : text.sign.hint}</p>
            <div className="line">
                <button type="button" className="primary" aria-disabled={Boolean(why) || task.isBusy} title={why} onClick={why || task.isBusy ? undefined : sign}>{text.sign.open(version)}</button>
            </div>
            {why && <p>{why}</p>}
            <Result task={task} />
        </>
    );
}

function UploadStep() {
    return (
        <>
            <p>{text.upload.first}</p>
            <p>{text.upload.update}</p>
            <div className="line">
                <a className="button" href={CONSOLE} target="_blank" rel="noopener noreferrer">{text.upload.open} <span aria-hidden="true">↗</span></a>
            </div>
        </>
    );
}

function StoreCard({ fields }) {
    return (
        <aside className="store-card" aria-label={text.card}>
            <span className="mark" style={{ background: fields.color, color: inkOn(fields.color) }} aria-hidden="true">{fields.mark}</span>
            <div>
                <b>{fields.title}</b>
                <p>{fields.short}</p>
            </div>
        </aside>
    );
}

const fieldsOf = (listing) => Object.fromEntries([...TEXTS.map(([name]) => name), 'color', 'mark'].map((name) => [name, listing[name] ?? '']));

// Publish's five steps beside the store's view of the app. The key and the signing stay on the signing page.
export default function Publish({ data, editor, refresh, onShare }) {
    const { workspace, project, listing, stored, publish } = data;
    // The fields its person changed, each with the value it had then; the rest follow the page as it is saved.
    const [edits, setEdits] = useState({});
    const savedFields = fieldsOf(listing);
    const fields = shownListing(savedFields, edits);
    const edit = (name, value) => setEdits((before) => {
        const next = { ...before };
        if (value === savedFields[name]) delete next[name];
        else next[name] = { from: before[name]?.from ?? savedFields[name], value };
        return next;
    });
    const hasEdits = Object.entries(edits).some(([name, { value }]) => value !== savedFields[name]);
    useEffect(() => {
        if (!hasEdits) return undefined;
        const ask = (event) => event.preventDefault();
        window.addEventListener('beforeunload', ask);
        const release = leaving.hold(text.store.leave, (path) => path === `/p/${project.id}/publish`);
        return () => {
            window.removeEventListener('beforeunload', ask);
            release();
        };
    }, [hasEdits, project.id]);
    const [opened, setOpened] = useState(null);
    const store = useTask();
    const list = useRef(null);
    const isFirst = useRef(true);
    const pin = pinOf(local(), publish.appId);
    const isSigned = signedHere(local(), project.id, editor.version);
    const steps = stepsOf({ stored, publish, version: editor.version, pin, isSigned });
    const open = opened ?? openStep(steps);

    // A step that opens takes the focus, as it is where the page goes on.
    useEffect(() => {
        if (isFirst.current) {
            isFirst.current = false;
            return;
        }
        list.current?.querySelector('.step.open .step-head')?.focus();
    }, [open]);

    const saveStore = () => store.run(async () => {
        const kept = listingToSave({ listing: fieldsOf(listing), stored }, edits);
        if (!kept) {
            setEdits(rebased(fieldsOf(listing), edits));
            throw new Error(text.store.changed);
        }
        const base = await editor.saveFirst();
        const saved = await studio(workspace.id, 'apply_changes', { app: project.id, base, files: {}, listing: kept, listingMode: 'replace' });
        await refresh();
        setEdits({});
        setOpened(null);
        return text.store.saved(saved.version);
    });
    const summaries = {
        store: hasEdits ? text.store.unsaved : stored && `${listing.title} · ${listing.short}`,
        appId: publish.appId && <span className="mono">{publish.appId}</span>,
        key: (pin && text.key.summaryMine) || (publish.signed.length > 0 && text.key.summaryBefore),
        sign: publish.signed.includes(editor.version) && (isSigned ? text.sign.ready : text.sign.summary)(editor.version),
    };
    const bodies = {
        store: <StoreStep fields={fields} onChange={edit} canWrite={workspace.can.write} task={store} onSave={saveStore} onShare={onShare} onDiscard={hasEdits ? () => setEdits({}) : null} />,
        appId: <AppIdStep workspace={workspace} project={project} publish={publish} refresh={refresh} onDone={() => setOpened(null)} />,
        key: <KeyStep name={project.name} pin={pin} publish={publish} onNext={() => setOpened('sign')} />,
        sign: <SignStep data={data} editor={editor} publish={publish} hasEdits={hasEdits || store.isBusy} />,
        upload: <UploadStep />,
    };
    const titles = { store: text.store.title, appId: text.appId.title, key: text.key.title, sign: text.sign.title(editor.version), upload: text.upload.title };

    return (
        <div className="publish">
            <div className="publish-flow">
                <h2 className="publish-title">{text.steps}</h2>
                <ol className="steps" ref={list} aria-label={text.steps}>
                    {steps.map(({ id, isDone }, i) => (
                        <Step key={id} id={id} number={i + 1} title={titles[id]} summary={summaries[id]} isDone={isDone && !(id === 'store' && hasEdits)} isOpen={open === id} onOpen={() => setOpened(id)}>
                            {bodies[id]}
                        </Step>
                    ))}
                </ol>
            </div>
            <StoreCard fields={fields} />
        </div>
    );
}
