import { keptWorkspace, keepWorkspace, session } from './storage.js';
import { render } from 'preact';
import { pathTo } from './routes.js';
import Header from './Header.jsx';
import App from './App.jsx';
import './panel.css';
import './app.css';
import { keepInvitation } from './invitation.js';
import { takeAddress } from './return-address.js';

// The Worker keeps account forms and redirects. Only the shared navigation mounts on those pages.
const mount = document.getElementById('account-navigation');
if (mount) {
    const shell = JSON.parse(mount.dataset.shell);
    const selected = keptWorkspace();
    shell.workspace = shell.workspaces.find(({ id }) => id === selected) ?? shell.workspaces[0];
    const open = (id, path) => {
        keepWorkspace(id);
        window.location.assign(path);
    };
    mount.replaceChildren();
    render(<Header shell={shell} route={{ name: mount.dataset.page }} onWorkspace={(id) => open(id, '/')} onOrganization={(id) => open(id, pathTo('members'))} />, mount);
} else {
    keepInvitation(session(), window.location, (pathname) => window.history.replaceState(null, '', pathname));
    const wanted = window.location.pathname === '/' && takeAddress(session());
    if (wanted) window.history.replaceState(null, '', wanted);
    render(<App />, document.body);
}
