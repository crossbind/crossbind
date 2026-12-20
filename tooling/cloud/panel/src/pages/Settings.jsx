import { useState } from 'preact/hooks';
import { sentenceOf } from '../activity.js';
import { send } from '../api.js';
import CommandLine from '../CommandLine.jsx';
import Dialog from '../Dialog.jsx';
import { ago } from '../format.js';
import { go } from '../router.jsx';
import { Row, Rows } from '../Rows.jsx';
import { Result, useTask } from '../task.jsx';
import { words } from '../words.js';

const { settings: text } = words;

function Assistants({ workspace, connections, refresh }) {
    const task = useTask();
    const disconnect = (id) => task.run(async () => {
        await send(workspace.id, `connections/${id}`, undefined, 'DELETE');
        await refresh();
        return text.assistants.gone;
    });
    const { assistants } = text;
    return (
        <Row title={assistants.title} hint={<>{assistants.hint} <a href="/connect">{assistants.all}</a></>}>
            {connections.length ? (
                <ul className="items">
                    {connections.map((one) => (
                        <li key={one.id}>
                            <span><b>{assistants.clients[one.client] ?? one.client}</b><small>{one.scopes.map((scope) => assistants.scopes[scope] ?? scope).join(' · ')}</small></span>
                            <button type="button" disabled={task.isBusy} onClick={() => disconnect(one.id)}>{assistants.disconnect}</button>
                        </li>
                    ))}
                </ul>
            ) : <p>{assistants.none}</p>}
            <Result task={task} />
        </Row>
    );
}

function Activity({ events }) {
    const { activity } = text;
    return (
        <Row title={activity.title} hint={activity.hint}>
            {events.length ? (
                <ul className="items activity">
                    {events.map((one, n) => <li key={n}><span><b>{sentenceOf(one)}</b><small>{ago(one.at)}</small></span></li>)}
                </ul>
            ) : <p>{activity.none}</p>}
        </Row>
    );
}

function Remove({ workspace, onRemoved }) {
    const [isAsking, setAsking] = useState(false);
    const [typed, setTyped] = useState('');
    const task = useTask();
    const { remove } = text;
    const removeOrganization = (event) => {
        event.preventDefault();
        task.run(async () => {
            await send(workspace.id, '', undefined, 'DELETE');
            onRemoved();
            return '';
        });
    };
    return (
        <Row title={remove.title} hint={remove.hint}>
            <div className="line"><button type="button" className="danger" onClick={() => setAsking(true)}>{remove.button}</button></div>
            {isAsking && (
                <Dialog title={remove.ask(workspace.name)} onClose={() => setAsking(false)}>
                    <form className="key-form" onSubmit={removeOrganization}>
                        <p>{remove.hint}</p>
                        <label>{remove.type(workspace.name)}<input name="name" value={typed} onInput={(event) => setTyped(event.currentTarget.value)} autoFocus autocomplete="off" spellcheck={false} /></label>
                        <Result task={task} />
                        <div className="answers">
                            <button type="button" onClick={() => setAsking(false)}>{remove.no}</button>
                            <button type="submit" className="danger" disabled={task.isBusy || typed.trim() !== workspace.name}>{remove.yes}</button>
                        </div>
                    </form>
                </Dialog>
            )}
        </Row>
    );
}

export default function Settings({ data, refresh, onWorkspace }) {
    const { workspace, workspaces, connections, events, deletable } = data;
    const removed = () => {
        onWorkspace(workspaces.find(({ kind }) => kind === 'personal').id);
        go('/');
    };
    return (
        <>
            <div className="heading">
                <div>
                    <h1 tabIndex={-1}>{workspace.kind === 'team' ? text.organization : text.title}</h1>
                    <p className="saved">{workspace.name} · {words.roles[workspace.role].title}</p>
                </div>
            </div>
            <Rows>
                <Row title={text.id.title} hint={text.id.hint}><CommandLine label={text.id.title} text={workspace.id} /></Row>
                <Assistants workspace={workspace} connections={connections} refresh={refresh} />
                {events && <Activity events={events} />}
                {deletable && <Remove workspace={workspace} onRemoved={removed} />}
            </Rows>
        </>
    );
}
