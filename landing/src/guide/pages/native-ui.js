export default {
    slug: 'native-ui',
    title: "Native forms",
    description: "Add a native form to a crossbind app.",
    lede: "Run [Field notes](https://github.com/crossbind/crossbind/tree/main/examples/native-ui) from the repository root. Choose New note, enter an observation and save it. Notes last until you close the app.",
    blocks: [
        { type: 'code', file: "shell", code: `pnpm --dir examples/native-ui dev` },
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
        { type: 'code', file: 'main.js', code: `import '/crossbind.js';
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
    ],
};
