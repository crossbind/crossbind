import { send } from '../../api.js';
import CommandLine from '../../CommandLine.jsx';
import Notice from '../../Notice.jsx';
import { Row, Rows } from '../../Rows.jsx';
import { Result, useTask } from '../../task.jsx';
import { words } from '../../words.js';

const { library: text } = words;
const when = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

function Shared({ data, refresh }) {
    const task = useTask();
    const { workspace, project, library } = data;
    const path = `/dashboard/api/workspaces/${workspace.id}/projects/${project.id}/snapshots`;
    const stop = (id) => task.run(async () => {
        await send(workspace.id, `projects/${project.id}/snapshots/${id}`, undefined, 'DELETE');
        await refresh();
        return text.shared.stopped;
    });
    const { shared } = library.previews;
    return (
        <Row title={text.shared.title} hint={text.shared.hint(workspace.name)}>
            {shared.length ? (
                <ul className="items">
                    {shared.map((one) => (
                        <li key={one.id}>
                            <span>
                                <b>{text.shared.version(one.project_name, one.version)}</b>
                                <small>{text.shared.ends(when.format(Date.parse(one.expires_at)))}</small>
                            </span>
                            <a className="button" href={`${path}/${one.id}`} download>{text.shared.download}</a>
                            {workspace.can.write && <button type="button" disabled={task.isBusy} onClick={() => stop(one.id)}>{text.shared.stop}</button>}
                        </li>
                    ))}
                </ul>
            ) : <p>{text.shared.none}</p>}
            <Result task={task} />
        </Row>
    );
}

function Mine({ data, refresh }) {
    const task = useTask();
    const { workspace, project, library } = data;
    const share = ({ id, version }) => task.run(async () => {
        await send(workspace.id, `projects/${project.id}/snapshots`, { id, version });
        await refresh();
        return text.mine.done;
    });
    const { mine } = library.previews;
    return (
        <Row title={text.mine.title} hint={text.mine.hint}>
            {mine.length ? (
                <ul className="items">
                    {mine.map((one) => (
                        <li key={one.id}>
                            <span>
                                <b>{text.shared.version(one.project_name, one.version)}</b>
                                <small>{text.shared.ends(when.format(Date.parse(one.expires_at)))}</small>
                            </span>
                            <button type="button" disabled={task.isBusy} onClick={() => share(one)}>{text.mine.share}</button>
                        </li>
                    ))}
                </ul>
            ) : <p>{text.mine.none}</p>}
            <Result task={task} />
        </Row>
    );
}

export default function Previews({ data, refresh }) {
    const { workspace, project, library } = data;
    if (!library.previews) return <Notice title={text.previews} hint={text.paused} />;
    return (
        <Rows>
            <Shared data={data} refresh={refresh} />
            {workspace.can.write && <Mine data={data} refresh={refresh} />}
            {workspace.can.write && (
                <Row title={text.upload.title} hint={text.upload.hint}>
                    <CommandLine label={text.upload.label} text={`npx crossbind cloud upload dist -w ${workspace.id} -p ${project.id}`} />
                </Row>
            )}
        </Rows>
    );
}
