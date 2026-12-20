import { useState } from 'preact/hooks';
import { send } from '../api.js';
import Choice from '../Choice.jsx';
import CommandLine from '../CommandLine.jsx';
import Dialog, { Ask } from '../Dialog.jsx';
import NewOrganization from '../NewOrganization.jsx';
import { go } from '../router.jsx';
import { Row, Rows } from '../Rows.jsx';
import { Result, useTask } from '../task.jsx';
import { words } from '../words.js';

const { members: text, roles } = words;
const ROLES = ['developer', 'viewer', 'admin'];
const when = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

function Roles({ name, role, choices, onChange }) {
    return (
        <fieldset className="choices">
            <legend>{text.invite.role}</legend>
            {choices.map((id) => <Choice key={id} name={name} value={id} checked={role === id} title={roles[id].title} hint={roles[id].hint} onChange={() => onChange(id)} />)}
        </fieldset>
    );
}

function ChangeRole({ workspace, person, onClose, refresh }) {
    const [role, setRole] = useState(person.role);
    const task = useTask();
    const submit = (event) => {
        event.preventDefault();
        task.run(async () => {
            await send(workspace.id, `members/${person.id}`, { role });
            await refresh();
            onClose();
            return text.role.saved;
        });
    };
    return (
        <Dialog title={text.role.title(person.login)} onClose={onClose}>
            <form className="key-form" onSubmit={submit}>
                <Roles name="member-role" role={role} choices={ROLES} onChange={setRole} />
                <Result task={task} />
                <div className="answers"><button type="submit" className="primary" disabled={task.isBusy || role === person.role}>{text.role.save}</button></div>
            </form>
        </Dialog>
    );
}

const ownerFirst = (a, b) => (b.role === 'owner') - (a.role === 'owner') || a.login.localeCompare(b.login);

function People({ data, refresh }) {
    const { workspace, self, members } = data;
    const [changing, setChanging] = useState(null);
    const [removing, setRemoving] = useState(null);
    const task = useTask();
    const remove = () => task.run(async () => {
        await send(workspace.id, `members/${removing.id}`, undefined, 'DELETE');
        await refresh();
        setRemoving(null);
        return '';
    });
    return (
        <Row title={text.list.title} hint={text.list.hint}>
            <ul className="items people">
                {members.toSorted(ownerFirst).map((one) => (
                    <li key={one.id}>
                        <span>
                            <b>{one.login}{one.id === self.id && <small className="you">{text.list.you}</small>}</b>
                            <small>{[roles[one.role].title, one.invitedAs && text.list.joinedBy(one.invitedAs)].filter(Boolean).join(' · ')}</small>
                        </span>
                        {workspace.can.own && one.role !== 'owner' && (
                            <>
                                <button type="button" onClick={() => setChanging(one)}>{text.list.change}</button>
                                <button type="button" className="danger" onClick={() => setRemoving(one)}>{text.list.remove}</button>
                            </>
                        )}
                    </li>
                ))}
            </ul>
            {changing && <ChangeRole workspace={workspace} person={changing} refresh={refresh} onClose={() => setChanging(null)} />}
            {removing && (
                <Ask title={text.remove.title(removing.login)} hint={text.remove.hint(workspace.name)} yes={text.remove.yes} no={text.remove.no}
                    failure={task.failure} isBusy={task.isBusy} onYes={remove} onClose={() => setRemoving(null)} />
            )}
        </Row>
    );
}

function Invite({ workspace, refresh, onLink }) {
    const [role, setRole] = useState('developer');
    const task = useTask();
    const choices = ROLES.filter((id) => id !== 'admin' || workspace.can.own);
    const invite = (email, onSent) => task.run(async () => {
        const answer = await send(workspace.id, 'invitations', { role, ...(email && { email }) });
        onSent?.();
        await refresh();
        if (answer.token) onLink(answer.token);
        return answer.sentTo ? text.invite.sent(answer.sentTo) : '';
    });
    const submit = (event) => {
        event.preventDefault();
        const input = event.currentTarget.elements.email;
        invite(input.value.trim(), () => { input.value = ''; });
    };
    return (
        <Row title={text.invite.title} hint={text.invite.hint}>
            <form className="key-form" onSubmit={submit}>
                <Roles name="invite-role" role={role} choices={choices} onChange={setRole} />
                <label>{text.invite.email}<input name="email" type="email" maxLength={254} required autocomplete="off" aria-describedby="invite-email-hint" /></label>
                <small id="invite-email-hint">{text.invite.emailHint}</small>
                <div className="line">
                    <button type="submit" className="primary" disabled={task.isBusy}>{text.invite.send}</button>
                    <button type="button" disabled={task.isBusy} onClick={() => invite(null)}>{text.invite.link}</button>
                </div>
                <Result task={task} />
            </form>
        </Row>
    );
}

function Pending({ workspace, invitations, refresh }) {
    const task = useTask();
    const revoke = (id) => task.run(async () => {
        await send(workspace.id, `invitations/${id}`, undefined, 'DELETE');
        await refresh();
        return text.pending.revoked;
    });
    return (
        <Row title={text.pending.title} hint={text.pending.hint}>
            <ul className="items">
                {invitations.map((one) => (
                    <li key={one.id}>
                        <span><b>{one.sentTo ?? text.pending.link}</b><small>{`${roles[one.role].title} · ${text.pending.ends(when.format(one.expires))}`}</small></span>
                        <button type="button" disabled={task.isBusy} onClick={() => revoke(one.id)}>{text.pending.revoke}</button>
                    </li>
                ))}
            </ul>
            <Result task={task} />
        </Row>
    );
}

function Leave({ workspace, self, onLeft }) {
    const [isAsking, setAsking] = useState(false);
    const task = useTask();
    const leave = () => task.run(async () => {
        await send(workspace.id, `members/${self.id}`, undefined, 'DELETE');
        onLeft();
        return '';
    });
    return (
        <Row title={text.leave.title} hint={text.leave.hint}>
            <div className="line"><button type="button" className="danger" onClick={() => setAsking(true)}>{text.leave.button}</button></div>
            {isAsking && (
                <Ask title={text.leave.ask(workspace.name)} hint={text.leave.askHint} yes={text.leave.yes} no={text.leave.no}
                    failure={task.failure} isBusy={task.isBusy} onYes={leave} onClose={() => setAsking(false)} />
            )}
        </Row>
    );
}

function Personal({ onWorkspace }) {
    const [isMaking, setMaking] = useState(false);
    return (
        <Rows>
            <Row title={text.personal.title} hint={text.personal.hint}>
                <div className="line"><button type="button" className="primary" onClick={() => setMaking(true)}>{text.personal.make}</button></div>
            </Row>
            {isMaking && <NewOrganization onMade={onWorkspace} onClose={() => setMaking(false)} />}
        </Rows>
    );
}

export default function Members({ data, refresh, onWorkspace }) {
    const [link, setLink] = useState(null);
    const { workspace, workspaces, self, members, invitations } = data;
    const isOrganization = workspace.kind === 'team';
    const left = () => {
        onWorkspace(workspaces.find(({ kind }) => kind === 'personal').id);
        go('/');
    };
    return (
        <>
            <div className="heading">
                <div>
                    <h1 tabIndex={-1}>{text.title}</h1>
                    <p className="saved">{isOrganization ? text.lead(members.length, workspace.name) : text.personal.lead}</p>
                </div>
            </div>
            {!isOrganization ? <Personal onWorkspace={onWorkspace} /> : (
                <Rows>
                    <People data={data} refresh={refresh} />
                    {link && (
                        <Row title={text.link.title} hint={text.link.hint}>
                            <CommandLine label={text.link.title} text={`${window.location.origin}/join#${link}`} />
                            <div className="line"><button type="button" className="primary" onClick={() => setLink(null)}>{text.link.done}</button></div>
                        </Row>
                    )}
                    {invitations && !link && <Invite workspace={workspace} refresh={refresh} onLink={setLink} />}
                    {invitations?.length > 0 && <Pending workspace={workspace} invitations={invitations} refresh={refresh} />}
                    {!workspace.can.own && <Leave workspace={workspace} self={self} onLeft={left} />}
                </Rows>
            )}
        </>
    );
}
