const example = (name, sample) => ({ name, sample, href: '/preview/playground/' });

export default {
    slug: 'native-ui',
    title: "Native forms",
    description: "Add a native form to a crossbind app.",
    lede: "Run [Field notes](https://github.com/crossbind/crossbind/tree/main/examples/native-ui) from the repository root. Choose New note, enter an observation and save it. Notes last until you close the app.",
    blocks: [
        { type: 'code', file: "shell", code: `pnpm --dir examples/native-ui dev` },
        { type: 'p', text: "Open the local link in a browser and choose Compare to try the form on all five [simulated platforms](/reference/cli/app/#options). Choose Web to test the browser form at a custom size." },
        { type: 'code', file: "shell", code: `pnpm --dir examples/native-ui exec crossbind app preview --web` },
        { type: 'h2', id: 'form', text: "Open a form" },
        { type: 'p', text: "Add `nativeUI()` alongside `app()` and rebuild the app. After `initNative()` resolves, call the form from a button." },
        { type: 'code', file: "crossbind.config.js", code: `import app from '@crossbind/extension-app';
import nativeUI from '@crossbind/extension-native-ui';

export default {
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    extensions: [app(), nativeUI()],
};` },
        { type: 'code', file: 'index.html', code: `<button disabled>New note</button>
<output></output>
<script type="module" src="./main.js"></script>` },
        { type: 'code', file: 'main.js', demo: example('sheet.present', 'native-form'), code: `import '/crossbind.js';
import { sheet } from '@crossbind/extension-native-ui/page';

const button = document.querySelector('button');
await globalThis.Crossbind.initNative();
button.disabled = false;
button.onclick = async () => {
    const result = await sheet.present({
        title: 'New note',
        content: [
            { type: 'input', id: 'title', label: 'Observation', required: true },
            { type: 'button', id: 'save', label: 'Save' },
        ],
    });
    if (result) document.querySelector('output').textContent = result.values.title;
};` },
        { type: 'p', text: "Save only when the result is not `null`. See the [Native UI API](/reference/js/native-ui/) for lists and validation." },
        { type: 'h2', id: 'sort', text: "Sort notes" },
        { type: 'p', text: "Choose Sort by in Field notes. If you cancel, keep the previous order." },
        { type: 'code', file: 'sort.js', demo: example('actions.show', 'field-notes'), code: `import { actions } from '@crossbind/extension-native-ui/page';

export async function sortNotes(order) {
    const options = {
        title: 'Sort notes',
        items: [{ id: 'recent', title: 'Newest first' }, { id: 'title', title: 'Alphabetical' }],
    };
    return (await actions.show(options)) ?? order;
}` },
        { type: 'h2', id: 'tabs', text: "Mobile tabs" },
        { type: 'p', text: "On iOS and Android, select a tab to show its page. Call the returned function to remove the tab bar." },
        { type: 'code', file: 'tabs.js', demo: example('controls.mount', 'tabs'), code: `import { controls } from '@crossbind/extension-native-ui/page';

export async function mountTabs(show) {
    return controls.mount({
        tabs: [
            { id: 'home', title: 'Home', symbol: 'house' },
            { id: 'settings', title: 'Settings', symbol: 'gearshape' },
        ],
        accentColor: { light: '#166534', dark: '#7afa96' },
        keyboardResize: true,
    }, ({ id }) => show(id));
}` },
    ],
};
