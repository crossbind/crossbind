import { useEffect, useState } from 'preact/hooks';
import { readLog, send } from '../../api.js';
import CommandLine from '../../CommandLine.jsx';
import { ago, lasted } from '../../format.js';
import { forAssistant } from '../../library.js';
import { firstError, plainLog } from '../../log.js';
import { Link } from '../../router.jsx';
import { pathTo } from '../../routes.js';
import { Row, Rows } from '../../Rows.jsx';
import { Result, useTask } from '../../task.jsx';
import { CodeFrame } from '../../turbo.jsx';
import { useCopy } from '../../useCopy.js';
import { words } from '../../words.js';

const { library: text } = words;
const LISTED = 50;
const PANEL = 'build-log';

export function byOf({ by }) {
    if ('person' in by) return by.person === 'you' ? text.by.you : by.person ? text.by.person(by.person) : text.by.gone;
    if (by.key === 'removed') return text.by.removed;
    return by.key === 'github' ? text.by.github(by.label) : text.by.key(by.label);
}

function useLog(workspace, project, build) {
    const [read, setRead] = useState({});
    useEffect(() => {
        if (build.state === 'running') return undefined;
        const reading = new AbortController();
        readLog(workspace, project, build.id, reading.signal).then(
            ({ log }) => setRead({ id: build.id, log }),
            (error) => !reading.signal.aborted && setRead({ id: build.id, error }),
        );
        return () => reading.abort();
    }, [build.id, build.state]);
    return read.id === build.id ? read : {};
}

function Item({ project, build, isOpen }) {
    return (
        <li>
            <Link href={pathTo('build', { project, build: build.id })} aria-current={isOpen ? 'true' : undefined} keepScroll>
                <span className={`state ${build.state}`} aria-hidden="true" />
                <span>
                    <b>{`${text.state[build.state]}, ${ago(build.at)}`}</b>
                    <small>{build.duration ? `${byOf(build)} · ${lasted(build.duration)}` : byOf(build)}</small>
                </span>
            </Link>
        </li>
    );
}

function Action({ data, build, log }) {
    const { workspace, project } = data;
    const { isCopied, copy } = useCopy(log ? forAssistant({ name: project.name, build, log }) : '');
    if (build.state === 'failed' && log) {
        return (
            <button type="button" className="turbo-action" aria-label={text.copy} onClick={copy}>
                <span className="long" aria-hidden="true">{isCopied ? text.copied : text.copy}</span>
                <span className="short" aria-hidden="true">{isCopied ? text.copied : text.copyShort}</span>
                <span className="unseen" aria-live="polite">{isCopied ? text.copied : ''}</span>
            </button>
        );
    }
    if (build.state !== 'succeeded') return null;
    return <a className="turbo-action" href={`/dashboard/api/workspaces/${workspace.id}/projects/${project.id}/builds/${build.id}/artifact`} download>{text.download}</a>;
}

// A build's log, its first error first when it failed, so that nothing has to be downloaded to see what broke.
function Opened({ data, build }) {
    const { log, error } = useLog(data.workspace.id, data.project.id, build);
    const tabs = build.state === 'failed' && log ? [text.error, text.log] : [text.log];
    const [wanted, setWanted] = useState(null);
    const open = tabs.includes(wanted) ? wanted : tabs[0];
    let body = log === undefined ? '' : open === text.error ? firstError(log) : plainLog(log);
    if (build.state === 'running') body = text.building;
    else if (error) body = error.status === 404 ? text.noLog : error.message;
    return (
        <CodeFrame title={text.build(build.id)} files={tabs} active={open} onSelect={setWanted} label={text.build(build.id)} panelId={PANEL} action={<Action data={data} build={build} log={log} />}>
            <pre className={open === text.error ? 'log first-error' : 'log'} tabIndex={0}>{body}</pre>
        </CodeFrame>
    );
}

function FromFile({ data, refresh }) {
    const task = useTask();
    const { workspace, project } = data;
    const build = (event) => {
        const [file] = event.target.files;
        event.target.value = '';
        if (!file) return;
        task.run(async () => {
            let source;
            try {
                source = JSON.parse(await file.text());
            } catch {
                throw new Error(text.notJson);
            }
            await send(workspace.id, `projects/${project.id}/builds`, source, 'POST', { 'idempotency-key': crypto.randomUUID() });
            await refresh();
            return '';
        });
    };
    return (
        <div className="from-file">
            <label className="button" title={text.fromFileHint}>
                {text.fromFile}
                <input type="file" accept=".json,application/json" className="unseen" disabled={task.isBusy} onChange={build} />
            </label>
            <Result task={task} />
        </div>
    );
}

function First({ data, refresh }) {
    const { workspace, project } = data;
    return (
        <Rows>
            <Row title={text.first.title} hint={text.first.hint}>
                <CommandLine label={text.first.label} text={`npx crossbind login\nnpx crossbind cloud compile project.json -w ${workspace.id} -p ${project.id}`} />
                {workspace.can.write && <FromFile data={data} refresh={refresh} />}
            </Row>
            <Row title={text.first.ci} hint={text.first.ciHint}>
                <Link className="button" href={pathTo('ci', { project: project.id })}>{text.first.open}</Link>
            </Row>
        </Rows>
    );
}

export default function Builds({ data, wanted, refresh }) {
    const { project, library, workspace } = data;
    const { builds } = library;
    if (!builds.length) return <First data={data} refresh={refresh} />;
    const build = builds.find(({ id }) => id === wanted) ?? builds[0];
    return (
        <div className="history builds" data-opened={wanted ? '' : undefined}>
            <div className="history-list">
                {workspace.can.write && <FromFile data={data} refresh={refresh} />}
                <ol aria-label={text.list}>{builds.map((one) => <Item key={one.id} project={project.id} build={one} isOpen={one.id === build.id} />)}</ol>
                {builds.length === LISTED && <small>{text.more}</small>}
            </div>
            <div className="build-view"><Opened key={build.id} data={data} build={build} /></div>
        </div>
    );
}
