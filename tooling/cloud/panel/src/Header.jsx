import { local } from './storage.js';
import Logo from '../../../../landing/src/components/Logo.jsx';
import { Chevron, useMenu } from '../../../../landing/src/components/menu.jsx';
import { useMemo, useState } from 'preact/hooks';
import { readHead, readSource } from './api.js';
import { Ask } from './Dialog.jsx';
import { drafts, liveDrafts } from './drafts.js';
import Icon from './Icon.jsx';
import NewOrganization from './NewOrganization.jsx';
import { Link } from './router.jsx';
import { usagePath, pathTo } from './routes.js';
import { words } from './words.js';

const INK = { blue: 'var(--blue)', violet: 'var(--violet)', accent: 'var(--accent)' };
const PAGES = ['projects', 'usage', 'members', 'settings'];
// The pages that live inside a project keep Projects lit; an invitation is of no section.
const sectionOf = (name) => (PAGES.includes(name) || ['join', 'operations', 'account', 'assistants', 'consent'].includes(name) ? name : 'projects');

function Menu({ label, className = '', children, items }) {
    const root = useMenu();
    const close = () => { root.current.open = false; };
    return (
        <details ref={root} className={`menu ${className}`}>
            <summary aria-label={label}>{children}</summary>
            <div className="menu-panel" onClick={close}>{items}</div>
        </details>
    );
}

function WorkspaceMenu({ workspaces, workspace, onWorkspace, onOrganization, personalName }) {
    const [isMaking, setMaking] = useState(false);
    return (
        <>
            <Menu
                label={`${words.workspace.switch}: ${workspace.name}`}
                className="workspace"
                items={(
                    <>
                        {workspaces.map(({ id, name, kind, role, plan }) => (
                            <button key={id} type="button" aria-current={id === workspace.id ? 'true' : undefined} onClick={() => onWorkspace(id)}>
                                <span>
                                    {kind === 'team' ? name : personalName}
                                    <small>{kind === 'team' ? `${words.workspace.organization} · ${words.roles[role].title}` : words.workspace.personal}{plan && ` · ${words.usage.plans[plan]}`}</small>
                                </span>
                                {id === workspace.id && <Icon name="check" size={15} />}
                            </button>
                        ))}
                        <button type="button" className="make" onClick={() => setMaking(true)}>
                            <span>{words.workspace.make}</span>
                            <Icon name="plus" size={15} />
                        </button>
                    </>
                )}
            >
                <span title={workspace.name}>{workspace.name}</span>
                <Chevron />
            </Menu>
            {isMaking && <NewOrganization onMade={onOrganization} onClose={() => setMaking(false)} />}
        </>
    );
}

function ThemeButton() {
    // /ui/theme.js, which every page of the Cloud loads, answers the click and keeps the choice.
    const isDark = document.documentElement.dataset.theme === 'dark';
    return (
        <button type="button" className="square" data-theme-toggle aria-label={words.theme} aria-pressed={isDark} title={words.themeHint}>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path className="moon" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                <g className="sun">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" />
                </g>
            </svg>
        </button>
    );
}

// Signing out takes the drafts this browser keeps, so a person with any that still holds edits is asked first.
function AccountMenu({ self, operator, section, PageLink }) {
    const kept = useMemo(() => drafts(local(), self.id), [self.id]);
    const [form, setForm] = useState(null);
    const submit = (event) => {
        if (kept.projects().length === 0) return;
        event.preventDefault();
        const sent = event.currentTarget;
        liveDrafts(kept, { readHead, readSource }).then((live) => (live.length === 0 ? sent.submit() : setForm(sent)));
    };
    const leave = () => {
        kept.clear();
        form.submit();
    };
    return (
        <>
            <Menu
                label={`${words.account.open}: ${self.name}`}
                className={['account', 'assistants', 'operations'].includes(section) ? 'account active' : 'account'}
                items={(
                    <>
                        <p>{self.name}</p>
                        <a href="/account" aria-current={section === 'account' ? 'page' : undefined}>{words.account.security}</a>
                        <a href="/connect" aria-current={section === 'assistants' ? 'page' : undefined}>{words.account.assistants}</a>
                        {operator && <PageLink href="/operations" aria-current={section === 'operations' ? 'page' : undefined}>{words.account.operations}</PageLink>}
                        <form method="post" action="/account/logout" onSubmit={submit}><button type="submit">{words.account.signOut}</button></form>
                    </>
                )}
            >
                <span className="avatar" aria-hidden="true">{[...self.name][0]?.toLocaleUpperCase('en')}</span>
                <bdi className="account-name" title={self.name}>{self.name}</bdi>
                <Chevron />
            </Menu>
            {form && <Ask title={words.signOut.title} hint={words.signOut.hint(kept.projects().length)} yes={words.signOut.yes} no={words.signOut.no} onYes={leave} onClose={() => setForm(null)} />}
        </>
    );
}

export default function Header({ shell, route, onWorkspace, onOrganization }) {
    const section = sectionOf(route.name);
    const PageLink = ['account', 'assistants', 'consent'].includes(section) ? 'a' : Link;
    return (
        <header className={route.project ? 'top in-project' : 'top'}>
            <PageLink className="to-projects" href="/">
                <Icon name="back" />
                {words.nav.back}
            </PageLink>
            <PageLink className="brand" href="/">
                <Logo tokens={INK} size={26} />
                <span>crossbind Cloud</span>
            </PageLink>
            {shell && <WorkspaceMenu personalName={shell.self.name} workspaces={shell.workspaces} workspace={shell.workspace} onWorkspace={onWorkspace} onOrganization={onOrganization} />}
            {shell && (
                <nav aria-label={words.nav.label}>
                    {PAGES.map((name) => <PageLink key={name} href={name === 'usage' ? usagePath(shell.workspace.id) : pathTo(name)} aria-current={name === section ? 'page' : undefined}>{words.nav[name]}</PageLink>)}
                </nav>
            )}
            <span className="grow" />
            <ThemeButton />
            {shell && <AccountMenu section={section} PageLink={PageLink} self={shell.self} operator={shell.operator} />}
        </header>
    );
}
