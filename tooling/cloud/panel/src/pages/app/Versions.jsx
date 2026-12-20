import { useEffect, useState } from 'preact/hooks';
import { names } from '../../../../../signing-kit/shared/app-source.js';
import { readSource, studio } from '../../api.js';
import Changes from '../../Changes.jsx';
import { ago } from '../../format.js';
import Phone from '../../Phone.jsx';
import { makerOf } from '../../people.js';
import { go, Link } from '../../router.jsx';
import { pathTo } from '../../routes.js';
import { CodeFrame } from '../../turbo.jsx';
import { words } from '../../words.js';

const { versions: text, app } = words;
const PANEL = 'changes';
const LISTED = 30;
const EMPTY = Object.fromEntries(names.map((name) => [name, '']));

// A version and the one before it, which the changes are from. A saved version never changes, so the browser keeps both.
// The oldest version kept may have lost the one before it: its code shows as new, and says so.
function useVersion(project, version) {
    const [read, setRead] = useState({});
    useEffect(() => {
        const reading = new AbortController();
        const earlier = version > 1
            ? readSource(project, version - 1, reading.signal).catch((error) => (error.status === 404 ? { files: EMPTY, isGone: true } : Promise.reject(error)))
            : { files: EMPTY };
        Promise.all([readSource(project, version, reading.signal), earlier])
            .then(([{ files, listing }, before]) => setRead({
                version, files, before: before.files, isBeforeGone: Boolean(before.isGone), isStoreChanged: JSON.stringify(listing) !== JSON.stringify(before.listing),
            }))
            .catch((error) => !reading.signal.aborted && setRead({ version, error }));
        return () => reading.abort();
    }, [project, version]);
    return read.version === version ? read : {};
}

function Row({ project, row, isOpen }) {
    const note = row.note ?? (row.version === 1 ? text.first : null);
    const when = ago(row.created);
    return (
        <li>
            <Link href={pathTo('version', { project, version: row.version })} aria-current={isOpen ? 'true' : undefined} keepScroll>
                <span className="version">{`r${row.version}`}</span>
                <span>
                    <b>{note ?? when}</b>
                    <small>{note ? `${makerOf(row)}, ${when}` : makerOf(row)}</small>
                </span>
            </Link>
        </li>
    );
}

function Opened({ data, version, files, before, isBeforeGone, isStoreChanged, action }) {
    const changed = names.filter((name) => files[name] !== before[name]);
    const tabs = changed.length ? changed : names;
    const [wanted, setWanted] = useState(null);
    const open = tabs.includes(wanted) ? wanted : tabs[0];
    return (
        <>
            <CodeFrame title={text.changes(version)} files={tabs} active={open} onSelect={setWanted} label={app.files} panelId={PANEL} action={action}>
                {changed.length === 0 && isStoreChanged ? <div className="changes"><p>{text.store}</p></div> : <Changes before={before[open]} after={files[open]} note={isBeforeGone ? text.oldest : undefined} />}
            </CodeFrame>
            <Phone key={version} project={data.project.id} frame={data.frame} files={files} name={`${data.project.name} r${version}`} />
        </>
    );
}

export default function Versions({ data, editor, wanted, saveHint, refresh }) {
    const { project, versions, version: last, workspace } = data;
    const version = wanted ?? last;
    const { files, before, isBeforeGone, isStoreChanged, error } = useVersion(project.id, version);
    const [isBusy, setIsBusy] = useState(false);
    const [failure, setFailure] = useState('');

    // Edits on the Code page are saved first, so that what is restored takes the place of no one's work.
    const restore = async () => {
        setIsBusy(true);
        setFailure('');
        try {
            const base = await editor.saveFirst();
            await studio(workspace.id, 'restore_version', { app: project.id, base, version });
            await refresh();
            go(pathTo('project', { project: project.id }));
        } catch (reason) {
            setFailure(reason.message);
            setIsBusy(false);
        }
    };
    const isLimited = data.revisions.used >= data.revisions.limit;
    const hint = isLimited ? saveHint : undefined;
    const action = version === last
        ? <span className="turbo-note">{text.current}</span>
        : workspace.can.write && (
            <button type="button" className="turbo-action" aria-disabled={Boolean(hint) || isBusy} title={hint} onClick={hint || isBusy ? undefined : restore}>{text.restore(version)}</button>
        );
    return (
        <div className="history" data-opened={wanted ? '' : undefined}>
            <div className="history-list">
                <ol aria-label={text.list}>{versions.map((row) => <Row key={row.version} project={project.id} row={row} isOpen={row.version === version} />)}</ol>
                {versions.length === LISTED && <small>{text.more}</small>}
            </div>
            <div className="work">
                {(failure || error) && <p className="failure" role="alert">{failure || error.message || words.failed.title}</p>}
                {files && <Opened data={data} version={version} files={files} before={before} isBeforeGone={isBeforeGone} isStoreChanged={isStoreChanged} action={action} />}
            </div>
        </div>
    );
}
