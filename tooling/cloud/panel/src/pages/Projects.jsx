import { local } from '../storage.js';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import Cover from '../Cover.jsx';
import { coverReader } from '../covers.js';
import { drafts } from '../drafts.js';
import Icon from '../Icon.jsx';
import { go, Link } from '../router.jsx';
import { pathTo } from '../routes.js';
import { statusOf } from '../status.js';
import { words } from '../words.js';

const { projects: text } = words;
const SEARCH_FROM = 8;

function NewProject({ canWrite }) {
    if (!canWrite) return <button type="button" className="primary" aria-disabled="true" title={text.readOnly}>{text.add}</button>;
    return (
        <Link className="button primary" href={pathTo('new')}>
            <Icon name="plus" />
            {text.add}
        </Link>
    );
}

// `/` reaches it from anywhere on the page, as on the landing.
function Search({ value, onChange }) {
    const input = useRef(null);
    useEffect(() => {
        const press = (event) => {
            if (event.key !== '/' || event.target.closest('input, textarea, dialog')) return;
            event.preventDefault();
            input.current.focus();
        };
        window.addEventListener('keydown', press);
        return () => window.removeEventListener('keydown', press);
    }, []);
    return <input ref={input} type="search" className="search" aria-label={text.search} placeholder={`${text.search} (/)`} value={value} onInput={(event) => onChange(event.target.value)} />;
}

function Tile({ project, workspace, frame, readCover, hasDraft }) {
    const { tone, text: line } = hasDraft ? { tone: 'open', text: text.draft } : statusOf(project);
    return (
        <li>
            <Link className="tile" href={pathTo('project', { project: project.id })}>
                <Cover project={project} workspace={workspace} frame={frame} readCover={readCover} />
                <b>
                    {project.name}
                    {project.version && <span className="version" aria-label={text.version(project.version)}>{`r${project.version}`}</span>}
                </b>
                <span className={`status ${tone}`}>{line}</span>
            </Link>
        </li>
    );
}

export default function Projects({ data }) {
    const { projects, workspace, frame, self } = data;
    const { write } = workspace.can;
    const [wanted, setWanted] = useState('');
    const readCover = useMemo(() => coverReader(workspace.id), [workspace.id]);
    const kept = useMemo(() => drafts(local(), self.id), [self.id]);
    const [unsaved, setUnsaved] = useState(() => new Set(kept.projects()));
    // Read local badges here. Opening the editor and signing out reconcile drafts with the saved files.
    useEffect(() => {
        const changed = () => setUnsaved(new Set(kept.projects()));
        changed();
        window.addEventListener('storage', changed);
        return () => window.removeEventListener('storage', changed);
    }, [kept]);
    const isEmpty = projects.length === 0;
    const found = projects.filter(({ name }) => name.toLocaleLowerCase('en').includes(wanted.trim().toLocaleLowerCase('en')));
    // A workspace with nothing in it opens at what makes its first project.
    useEffect(() => {
        if (isEmpty && write) go(pathTo('new'), { replace: true });
    }, [isEmpty, write]);

    if (isEmpty) return write ? null : <div className="empty"><h1 tabIndex={-1}>{text.none}</h1><p>{text.noneHint}</p></div>;
    return (
        <>
            <div className="heading">
                <h1 tabIndex={-1}>{text.title}</h1>
                {projects.length >= SEARCH_FROM && <Search value={wanted} onChange={setWanted} />}
                <NewProject canWrite={write} />
            </div>
            {found.length === 0 && <p role="status">{text.noMatch(wanted.trim())}</p>}
            <ul className="tiles">{found.map((project) => <Tile key={`${project.id}.${project.version}`} readCover={readCover} project={project} workspace={workspace} frame={frame} hasDraft={unsaved.has(project.id)} />)}</ul>
        </>
    );
}
