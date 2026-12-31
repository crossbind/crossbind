export default {
    slug: 'app-languages',
    title: 'App languages',
    description: "Show a crossbind app in its user's language, and let them choose another in the app.",
    lede: "List the languages your page has. The app opens in the one its user's system prefers, and your page can offer the others.",
    blocks: [
        { type: 'h2', id: 'list', text: 'List the languages' },
        { type: 'p', text: "Add `languages` to `app()`, the default first. Give each device's reason in every one of them." },
        { type: 'code', file: 'crossbind.config.js', code: `import app from '@crossbind/extension-app';

export default {
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    extensions: [app({
        languages: ['en', 'tr', 'pt-BR'],
        permissions: {
            camera: {
                en: 'To scan barcodes',
                tr: 'Barkod taramak için',
                'pt-BR': 'Para ler códigos de barras',
            },
        },
    })],
};` },
        { type: 'p', text: "The system now lists these languages for your app, and shows its own dialogs and a macOS app's menus in the one in use." },
        { type: 'h2', id: 'show', text: 'Show the page in it' },
        { type: 'p', text: "`language.read()` answers the language to show. Your page's words are your own: load them with any i18n library, or from a file for each language." },
        { type: 'code', file: 'main.js', code: `import '/crossbind.js';
import { events, language } from '@crossbind/extension-app/page';

async function show({ current }) {
    const { default: words } = await import(\`./words/\${current}.js\`);
    document.documentElement.lang = current;
    document.querySelector('h1').textContent = words.title;
}

await globalThis.Crossbind.initNative();
await show(await language.read());
events.on('active', async () => show(await language.read()));` },
        { type: 'p', text: "The event `active` comes as the app returns to the front, where its user may have changed the language in the system's settings meanwhile." },
        { type: 'h2', id: 'choose', text: 'Let the user choose' },
        { type: 'p', text: '`language.choose()` keeps a language for this app, and `null` follows the system again. It answers as `read()` does, so the page changes at once.' },
        { type: 'code', file: 'main.js', code: `const select = document.querySelector('select');
select.onchange = async () => show(await language.choose(select.value || null));` },
        { type: 'p', text: "On iOS, macOS and Android 13 or later the choice is the system's own setting for the app, so the app and the system's settings always agree. Android 12, Windows and Linux have no such setting, and the app keeps the choice itself." },
        { type: 'p', text: "What the system draws, such as a macOS app's menus, takes the new language when the app next starts. See [the functions](/reference/js/app/#language) and [the settings](/reference/app/window/#settings)." },
        { type: 'h2', id: 'right-to-left', text: 'Right-to-left languages' },
        { type: 'p', text: "Set `dir=\"rtl\"` on the page for Arabic, Hebrew or Persian, and write your styles with logical properties, such as `margin-inline-start`." },
    ],
};
