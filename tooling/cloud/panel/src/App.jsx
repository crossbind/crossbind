import { keptWorkspace, keepWorkspace } from './storage.js';
import { useEffect, useRef, useState } from 'preact/hooks';
import { whenConfirmNeeded } from './api.js';
import Confirm from './Confirm.jsx';
import Header from './Header.jsx';
import Notice from './Notice.jsx';
import AppPage from './pages/AppPage.jsx';
import Join from './pages/Join.jsx';
import LibraryPage from './pages/LibraryPage.jsx';
import Members from './pages/Members.jsx';
import New from './pages/New.jsx';
import Operations from './pages/Operations.jsx';
import Projects from './pages/Projects.jsx';
import Settings from './pages/Settings.jsx';
import Usage from './pages/Usage.jsx';
import { go, Link, useRoute } from './router.jsx';
import { usagePath, pathTo } from './routes.js';
import { usePage } from './usePage.js';
import { words } from './words.js';

// An app's sections and a library's: an address of the other kind opens the project's own page.
const OF_APP = ['versions', 'version', 'publish'];
const OF_LIBRARY = ['builds', 'build', 'previews', 'ci'];

function ProjectPage(props) {
    const { data, route } = props;
    const isApp = data.project.kind === 'app';
    const isElsewhere = (isApp ? OF_LIBRARY : OF_APP).includes(route.name);
    useEffect(() => {
        if (isElsewhere) go(pathTo('project', { project: data.project.id }), { replace: true });
    }, [isElsewhere]);
    if (isElsewhere) return null;
    return isApp ? <AppPage {...props} /> : <LibraryPage {...props} />;
}
const PROJECT = { data: 'project', View: ProjectPage };
const PAGES = {
    projects: { data: 'projects', title: words.projects.title, View: Projects },
    new: { data: 'new', title: words.start.title, View: New },
    project: PROJECT,
    versions: PROJECT,
    version: PROJECT,
    projectSettings: PROJECT,
    publish: PROJECT,
    builds: PROJECT,
    build: PROJECT,
    previews: PROJECT,
    ci: PROJECT,
    usage: { data: 'usage', title: words.usage.title, View: Usage, ofWorkspace: true },
    members: { data: 'members', title: words.members.title, View: Members, ofWorkspace: true },
    settings: { data: 'settings', title: words.settings.title, View: Settings, ofWorkspace: true },
    join: { data: 'shell', title: words.join.title, View: Join, ofWorkspace: true },
    operations: { data: 'operations', title: words.operations.title, View: Operations, ofWorkspace: true },
};

function Loading({ page }) {
    const tiles = page.data === 'projects';
    return (
        <div className={tiles ? 'tiles loading' : 'loading'} role="status">
            <span className="unseen">{words.loading}</span>
            {tiles ? [0, 1, 2, 3].map((n) => <span key={n} className="cover" />) : (
                <>
                    <span className="loading-title" />
                    <span className="loading-row" />
                    <span className="loading-row" />
                </>
            )}
        </div>
    );
}

function Failed({ error, retry }) {
    if (error.status === 404) return <Missing />;
    return (
        <Notice role="alert" title={words.failed.title} hint={error.message || words.failed.hint}>
            <button type="button" className="primary" onClick={retry}>{words.failed.retry}</button>
            {error.requestId && <small>{words.failed.request(error.requestId)}</small>}
        </Notice>
    );
}

function Missing() {
    return <Notice title={words.missing.title} hint={words.missing.hint}><Link className="button primary" href="/">{words.missing.open}</Link></Notice>;
}

function Page({ page, data, error, retry, ...rest }) {
    if (!page) return <Missing />;
    if (error) return <Failed error={error} retry={retry} />;
    if (!data) return <Loading page={page} />;
    const { workspace } = data;
    if (page.ofWorkspace) return <page.View key={workspace.id} data={data} {...rest} />;
    return <page.View key={data.project?.id} data={data} {...rest} />;
}

export default function App() {
    const route = useRoute();
    const [workspace, setWorkspace] = useState(keptWorkspace);
    const main = useRef(null);
    const place = route.project ?? route.pathname;
    const first = useRef(place);
    const page = PAGES[route.name];
    const isOfProject = Boolean(route.project);
    const { data, error, shell, retry, refresh } = usePage(isOfProject ? 'project' : page?.data ?? 'shell', isOfProject ? { project: route.project } : { workspace: route.account ?? workspace });
    const isReady = Boolean(data || error);
    const [confirming, setConfirming] = useState(null);
    useEffect(() => {
        whenConfirmNeeded(() => new Promise((resolve) => setConfirming(() => resolve)));
    }, []);
    const confirmed = (isConfirmed) => {
        confirming(isConfirmed);
        setConfirming(null);
    };
    const choose = (id) => {
        keepWorkspace(id);
        setWorkspace(id);
    };

    // A usage or project link selects the account only after the server checks membership.
    const selected = isOfProject || route.account ? data?.workspace.id : undefined;
    useEffect(() => {
        if (selected) choose(selected);
    }, [selected]);
    useEffect(() => {
        const title = page && error?.status !== 404 ? page.title ?? data?.project?.name : words.missing.title;
        document.title = title ? `${title} · ${words.product}` : words.product;
    }, [page, data?.project?.name, error?.status]);
    // A page that replaces another takes the focus to its title, as a page the browser loads would.
    useEffect(() => {
        if (!isReady || first.current === place) return;
        first.current = null;
        main.current.querySelector('h1')?.focus({ preventScroll: true });
    }, [isReady, place]);

    const change = (id) => {
        // A project is of one workspace, so another's opens at its projects.
        if (route.name === 'usage') {
            if (go(usagePath(id))) choose(id);
        } else if (!isOfProject || go('/')) choose(id);
    };
    const made = (id) => {
        if (route.name === 'members' || go(pathTo('members'))) choose(id);
    };
    return (
        <>
            <Header shell={shell} route={route} onWorkspace={change} onOrganization={made} />
            <main ref={main} className="page" aria-busy={!isReady}><Page page={page} data={data} error={error} retry={retry} route={route} refresh={refresh} onWorkspace={choose} /></main>
            {confirming && <Confirm onDone={confirmed} />}
        </>
    );
}
