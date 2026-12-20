import { useState } from 'preact/hooks';
import { now } from '../clock.js';
import { ago } from '../format.js';
import Icon from '../Icon.jsx';
import { inkOn } from '../publish.js';
import { makerOf } from '../people.js';
import { go, Link } from '../router.jsx';
import { pathTo } from '../routes.js';
import Share from '../Share.jsx';
import { useEditor } from '../useEditor.js';
import { PHONE, useMedia } from '../useMedia.js';
import { words } from '../words.js';
import Code from './app/Code.jsx';
import Publish from './app/Publish.jsx';
import Settings from './app/Settings.jsx';
import Versions from './app/Versions.jsx';

const { app: text, conflict } = words;
const CODE = '#code';
const clock = new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' });

// What the app's line under its name says: what is saved, or why what is on the screen is not.
function Saved({ editor, read }) {
    if (editor.failure) return <p className="saved failure" role="alert">{text.notSaved(editor.failure)}</p>;
    if (editor.isSaving) return <p className="saved" role="status">{text.saving}</p>;
    if (editor.isDirty) return <p className="saved open" role="status">{editor.isKept ? text.unsaved : text.unkept}</p>;
    const last = read.version < editor.version ? { version: editor.version, created: now(), editor: 'you' } : read;
    const when = ago(last.created);
    const isMine = last.editor === 'you' && !last.via;
    return (
        <p className="saved" role="status">
            <Icon name="check" size={14} />
            {isMine ? text.saved(last.version, when) : text.savedBy(last.version, makerOf(last), when)}
        </p>
    );
}

// On a phone the live view and the code are two tabs of the one address.
function Sections({ project, route, isPhone, part }) {
    const to = (name) => pathTo(name, { project });
    const isOpen = { code: route.name === 'project', versions: route.name.startsWith('version'), settings: route.name === 'projectSettings' };
    const tabs = [
        isPhone && { id: 'preview', href: to('project'), isCurrent: isOpen.code && part === 'preview' },
        { id: 'code', href: to('project') + (isPhone ? CODE : ''), isCurrent: isOpen.code && (!isPhone || part === 'code') },
        { id: 'versions', href: to('versions'), isCurrent: isOpen.versions },
        { id: 'settings', href: to('projectSettings'), isCurrent: isOpen.settings },
        route.name === 'publish' && { id: 'publish', href: to('publish'), isCurrent: true },
    ].filter(Boolean);
    return (
        <nav className="sections" aria-label={text.sections}>
            {tabs.map(({ id, href, isCurrent }) => <Link key={id} href={href} aria-current={isCurrent ? 'page' : undefined} keepScroll={isOpen.code && (id === 'code' || id === 'preview')}>{text[id]}</Link>)}
        </nav>
    );
}

export default function AppPage({ data, route, refresh }) {
    const { project, listing, versions, workspace, revisions } = data;
    const isPhone = useMedia(PHONE);
    const [isSharing, setIsSharing] = useState(false);
    const editor = useEditor(data, refresh);
    const part = route.hash === CODE ? 'code' : 'preview';
    const { write } = workspace.can;

    const limitHint = revisions.used >= revisions.limit ? text.noSaves(revisions.limit, clock.format(revisions.resets)) : undefined;
    const saveHint = (editor.isBehind && conflict.first) || (editor.isDirty ? limitHint : text.nothing);
    const actHint = (!write && text.readOnly) || (editor.isBehind && conflict.first) || (editor.isDirty && limitHint) || undefined;
    // Both act on what is on the screen, which is saved first.
    const share = async () => setIsSharing(Boolean(await editor.save()));
    const publish = async () => {
        if (await editor.save()) go(pathTo('publish', { project: project.id }));
    };
    const act = (run) => ({ 'aria-disabled': Boolean(actHint) || editor.isSaving, title: actHint, onClick: actHint || editor.isSaving ? undefined : run });

    return (
        <>
            <div className="app-heading">
                <span className="mark" style={{ background: listing.color, color: inkOn(listing.color) }} aria-hidden="true">{listing.mark}</span>
                <div>
                    <h1 tabIndex={-1}>{project.name}</h1>
                    <Saved editor={editor} read={versions[0]} />
                </div>
                {route.name !== 'publish' && (
                    <div className="actions">
                        <button type="button" {...act(share)}>
                            <Icon name="link" />
                            {text.share}
                        </button>
                        <button type="button" className="primary" {...act(publish)}>{text.publish}</button>
                    </div>
                )}
            </div>
            <Sections project={project.id} route={route} isPhone={isPhone} part={part} />
            {route.name === 'project' && <Code data={data} editor={editor} part={part} saveHint={saveHint || undefined} />}
            {route.name.startsWith('version') && <Versions data={data} editor={editor} wanted={route.version && Number(route.version)} saveHint={limitHint} refresh={refresh} />}
            {route.name === 'projectSettings' && <Settings data={data} editor={editor} refresh={refresh} />}
            {route.name === 'publish' && <Publish data={data} editor={editor} refresh={refresh} onShare={share} />}
            {isSharing && <Share workspace={workspace} project={project} version={editor.version} shared={data.shared} onChange={refresh} onClose={() => setIsSharing(false)} />}
        </>
    );
}
