import { session } from '../storage.js';
import { useEffect, useState } from 'preact/hooks';
import { post } from '../api.js';
import { dropInvitation, invitationOf, keepInvitation } from '../invitation.js';
import Notice from '../Notice.jsx';
import { go, Link } from '../router.jsx';
import { Result, useTask } from '../task.jsx';
import { words } from '../words.js';

const { join: text } = words;
const when = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

// An invitation link's page: what it joins, and who sent it, before the visitor joins.
export default function Join({ route, onWorkspace }) {
    const [token, setToken] = useState(() => invitationOf(session(), window.location.hash));
    const [seen, setSeen] = useState(null);
    const task = useTask();
    // Another link opened over this page changes its hash alone.
    useEffect(() => {
        keepInvitation(session(), window.location, (pathname) => window.history.replaceState(null, '', pathname));
        setToken(invitationOf(session(), window.location.hash));
    }, [route.hash]);
    useEffect(() => {
        setSeen(null);
        if (!token) return undefined;
        let isCurrent = true;
        post('invitations/look', { token }).then((answer) => {
            if (!isCurrent) return;
            // One already in the team leaves the link to the one it was made for, and keeps nothing of it.
            if (answer.isMember) dropInvitation(session());
            setSeen(answer);
        }, (error) => {
            if (!isCurrent) return;
            if (error.status === 404) dropInvitation(session());
            setSeen({ error });
        });
        return () => { isCurrent = false; };
    }, [token]);
    const later = () => {
        dropInvitation(session());
        go('/');
    };
    const join = () => task.run(async () => {
        const { id } = await post('invitations/accept', { token });
        dropInvitation(session());
        onWorkspace(id);
        go('/');
        return '';
    });
    const projects = <Link className="button primary" href="/">{text.open}</Link>;
    if (!token) return <Notice title={text.broken.title} hint={text.broken.hint}>{projects}</Notice>;
    if (!seen) return <section className="blank" aria-busy="true" />;
    if (seen.error?.status === 404) return <Notice title={text.gone.title} hint={text.gone.hint}>{projects}</Notice>;
    if (seen.error) return <Notice role="alert" title={words.failed.title} hint={seen.error.message || words.failed.hint}>{projects}</Notice>;
    if (seen.isMember) {
        const open = () => {
            onWorkspace(seen.id);
            go('/');
        };
        return <Notice title={text.member.title(seen.workspace)} hint={text.member.hint}><button type="button" className="primary" onClick={open}>{text.member.open(seen.workspace)}</button></Notice>;
    }
    return (
        <Notice title={text.organization(seen.workspace)} hint={[text.invited(seen.by, text.as[seen.role]), seen.sentTo && text.sentTo(seen.sentTo), text.ends(when.format(seen.expires))].filter(Boolean).join(' ')}>
            <Result task={task} />
            <div className="answers">
                <button type="button" onClick={later}>{text.no}</button>
                <button type="button" className="primary" disabled={task.isBusy} onClick={join}>{text.yes}</button>
            </div>
        </Notice>
    );
}
