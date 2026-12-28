import { msg } from '../i18n/index.js';
import style from './apps/style.css?raw';
import counter from './apps/counter.js?raw';
import todo from './apps/todo.js?raw';
import form from './apps/native-form.js?raw';
import settings from './apps/settings.js?raw';
import tabs from './apps/tabs.js?raw';
import catalog from './apps/catalog.js?raw';
import database from './apps/database.js?raw';
import data from '../../../tooling/learn/src/samples/sqlite/catalog.js?raw';
import notesHTML from '../../../examples/native-ui/index.html?raw';
import notesStyle from '../../../examples/native-ui/style.css?raw';
import notes from '../../../examples/native-ui/main.js?raw';
import browser from '../../../examples/native-ui/browser.js?raw';

// The guest deliberately has no allow-forms permission. Keep dialog choices
// local even in engines that block a method="dialog" submission in a sandbox.
const localDialogs = `
document.addEventListener('click', (event) => {
    const button = event.target.closest('dialog form[method="dialog"] button:not([type="button"])');
    if (!button) return;
    event.preventDefault();
    const form = button.closest('form');
    if (form.reportValidity()) form.closest('dialog').close(button.value);
});
`;

// Every file is ordinary editable source. Only bundled examples may start
// without the editor, for instance when a guide embeds its own demo.
function app(id, title, main, html, extra = {}, css = '') {
    const files = {
        'main.js': main,
        'index.html': '<main>\n' + html.trimEnd() + '\n</main>\n',
        'style.css': style + css,
        ...extra,
    };
    return { id, title, project: { files, packages: [] } };
}

export const UI_SAMPLES = [
    app('counter', msg('Counter'), counter, `    <p>Studio sessions</p>
    <h1>Daily counter</h1>
    <output aria-live="polite">0</output>
    <div>
        <button id="minus" aria-label="Subtract one">−</button>
        <button id="plus" aria-label="Add one">+</button>
    </div>
    <button class="secondary" id="reset">Reset</button>`, {}, `
output { display: block; font-size: 6rem; line-height: 1.4; font-variant-numeric: tabular-nums; }
#minus, #plus { font-size: 1.75rem; }
`),
    app('todo', msg('To-do list'), todo, `    <p id="count" role="status"></p>
    <h1>Today</h1>
    <div>
        <input aria-label="New task" placeholder="Add a task">
        <button>Add</button>
    </div>
    <ul></ul>`, {}, `
label:has(:checked) { text-decoration: line-through; opacity: .65; }
`),
    app('native-form', msg('Native form'), form, `    <p>Notebook</p>
    <h1>Observations</h1>
    <button>New note</button>
    <dialog>
        <h2>New note</h2>
        <input aria-label="Observation" placeholder="Observation" required>
        <div><button>Cancel</button><button>Save</button></div>
    </dialog>
    <output aria-live="polite"></output>`),
    app('field-notes', msg('Field notes'), notes, '', {
        // The Playground supplies the page shell, stylesheet and module entry.
        'index.html': notesHTML.slice(notesHTML.indexOf('<main>'), notesHTML.indexOf('<script')).trim() + '\n',
        'style.css': notesStyle,
        'browser.js': browser + localDialogs,
    }),
    app('catalog', msg('Catalog'), catalog, `    <p role="status">Opening library catalog…</p>
    <h1>Libraries</h1>
    <input type="search" aria-label="Search libraries" placeholder="Library or category">
    <ul></ul>`, { 'database.js': database, 'catalog.js': data }),
    app('settings', msg('Settings'), settings, `    <p>Appearance</p>
    <h1>Reading</h1>
    <label><input type="checkbox"> Sepia background</label>
    <label>Text size <input type="range" min="14" max="32" value="19"></label>
    <article>The tide was low, exposing a path across the rocks to the old lighthouse.</article>
    <button>Restore defaults</button>`, {}, `
article { padding: 1.5rem; border-radius: .75rem; font: 19px/1.6 Georgia, serif; }
.sepia { background: #f4e6cb; color: #473223; }
`),
    app('tabs', msg('Tabs'), tabs, `    <nav hidden><button>Home</button><button>Settings</button></nav>
    <section id="home">
        <p>Home</p>
        <h1>Welcome back</h1>
        <button>Edit your name</button>
    </section>
    <section id="settings" hidden>
        <p>Settings</p>
        <h1>Profile</h1>
        <input aria-label="Your name" placeholder="Your name">
        <button>Save</button>
    </section>`),
];

export const findApp = (id) => UI_SAMPLES.find((sample) => sample.id === id);
