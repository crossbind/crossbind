import { useEffect, useRef, useState } from 'preact/hooks';
import { ago } from '../format.js';
import { Link } from '../router.jsx';
import { pathTo } from '../routes.js';
import { Rows } from '../Rows.jsx';
import { words } from '../words.js';
import { Name, Remove } from './app/Settings.jsx';
import Access from './library/Access.jsx';
import Builds from './library/Builds.jsx';
import Previews from './library/Previews.jsx';

const { library: text } = words;
const AGAIN = 5000;
// Each section of a library's page and the address it opens at; the project's own address is its builds.
const SECTIONS = { builds: 'builds', previews: 'previews', access: 'ci', settings: 'projectSettings' };
const PART = { project: 'builds', builds: 'builds', build: 'builds', previews: 'previews', ci: 'access', projectSettings: 'settings' };

function Line({ build }) {
    if (!build) return <p className="saved">{text.line.none}</p>;
    if (build.state === 'running') return <p className="saved open" role="status">{text.line.running}</p>;
    return <p className={build.state === 'succeeded' ? 'saved' : 'saved failure'}>{text.line[build.state](ago(build.at))}</p>;
}

// A build that runs ends on its own: the page reads again until none does.
function useWhileRunning(isRunning, data, refresh) {
    const [misses, setMisses] = useState(0);
    useEffect(() => {
        if (!isRunning) return undefined;
        const timer = setTimeout(() => refresh().catch(() => setMisses(misses + 1)), AGAIN);
        return () => clearTimeout(timer);
    }, [isRunning, data, misses]);
}

// Builds come from terminals and CI as well: they are read again when the builds are opened from another section, or
// when the browser shows the page again. A reading that fails leaves what is drawn.
function useFreshBuilds(part, refresh) {
    const last = useRef(part);
    useEffect(() => {
        if (part === 'builds' && last.current !== part) refresh().catch(() => {});
        last.current = part;
    }, [part]);
    useEffect(() => {
        const shown = () => document.visibilityState === 'visible' && refresh().catch(() => {});
        document.addEventListener('visibilitychange', shown);
        return () => document.removeEventListener('visibilitychange', shown);
    }, [refresh]);
}

export default function LibraryPage({ data, route, refresh }) {
    const { project, library, workspace } = data;
    const part = PART[route.name];
    useWhileRunning(library.builds.some(({ state }) => state === 'running'), data, refresh);
    useFreshBuilds(part, refresh);
    return (
        <>
            <div className="app-heading">
                <span className="mark letter" aria-hidden="true">{[...project.name][0].toLocaleUpperCase('en')}</span>
                <div>
                    <h1 tabIndex={-1}>{project.name}</h1>
                    <Line build={library.builds[0]} />
                </div>
            </div>
            <nav className="sections" aria-label={text.sections}>
                {Object.entries(SECTIONS).map(([id, name]) => (
                    <Link key={id} href={pathTo(name, { project: project.id })} aria-current={part === id ? 'page' : undefined}>{text[id]}</Link>
                ))}
            </nav>
            {part === 'builds' && <Builds data={data} wanted={route.build} refresh={refresh} />}
            {part === 'previews' && <Previews data={data} refresh={refresh} />}
            {part === 'access' && <Access data={data} refresh={refresh} />}
            {part === 'settings' && (
                <Rows>
                    <Name key={project.id} workspace={workspace} project={project} refresh={refresh} />
                    <Remove workspace={workspace} project={project} />
                </Rows>
            )}
        </>
    );
}
