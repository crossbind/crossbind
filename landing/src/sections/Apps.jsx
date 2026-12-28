import {
    APP_TEXT, CatalogTable, DesktopSlice, PhoneMock, ResultRow,
} from '../components/AppMockups.jsx';
import PromptShowcase, {
    CodeWindow, ManualColumns, quoted, TerminalWindow,
} from '../components/PromptShowcase.jsx';
import { useI18n } from '../i18n/context.jsx';
import { msg } from '../i18n/index.js';
import { systemWordsOf } from '../components/systemWords.js';
import LivePreview from '../components/LivePreview.jsx';

// The SQLite demo's page as an app, two ways: what to ask an agent, and what it writes. Every key, command and file
// name is as the reference's App settings give it: app({ name }) titles the window and the menu bar, name names what a build writes.
const APP_NAME = 'Catalog';
const DEMO = { name: APP_NAME, href: '/preview/catalog/' };

const CONFIG = `import app from '@crossbind/extension-app';

export default {
    name: 'catalog',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [
        app({
            name: '${APP_NAME}',
            icon: 'icon.png',
            category: 'developer-tools',
            window: { width: 1024, height: 768 },
        }),
    ],
};`;

const STEPS = Object.freeze([
    { commands: ['npm install -D @crossbind/extension-app@beta'] },
    { comment: 'Open it on this machine', commands: ['npx crossbind app dev'] },
    { comment: 'Open it in the iOS Simulator', commands: ['npx crossbind app dev -p ios'] },
    { comment: 'Open it on an Android phone or emulator', commands: ['npx crossbind app dev -p android'] },
    { comment: 'Build it for this Mac, with its installer', commands: ['npx crossbind build'], output: ['dist/catalog.app', 'dist/catalog.dmg'] },
    { comment: 'Build the Windows app, on a Mac as well', commands: ['npx crossbind build -p windows'], output: ['dist/catalog-win32-x64/', 'dist/catalog-win32-arm64/'] },
    { comment: 'Build the Android app', commands: ['npx crossbind build -p android'], output: ['dist/catalog-android.apk'] },
]);

// menu.set rejects on iOS and Android, and CROSSBIND_PLATFORM is undefined in the web build, where @crossbind/extension-app/page's
// calls reject too: the menu goes on the desktop alone, and a phone takes the page's own button. events.on returns what
// stops it (the reference's @crossbind/extension-app/page), the effect's cleanup. The labels are the app's, in the reader's language, as its screens
// show them: the File menu by the Mac's own name for it.
const appJsx = ({ heading, file, open }) => `import { useEffect, useState } from 'react';
import { dialog, events, menu } from '@crossbind/extension-app/page';
// The page's own modules: the file opened with the SQLite port, and its table.
import { readDatabase } from './database.js';
import CatalogTable from './CatalogTable.jsx';

const platform = process.env.CROSSBIND_PLATFORM;
const isPhone = platform === 'ios' || platform === 'android';

async function openDatabase() {
    const paths = await dialog.open({
        filters: [{ name: 'SQLite', extensions: ['sqlite', 'db'] }],
    });
    return paths ? readDatabase(paths[0]) : null;
}

export default function App() {
    const [rows, setRows] = useState([]);
    const open = () => openDatabase().then((read) => read && setRows(read));
    useEffect(() => {
        if (!platform || isPhone) return undefined;
        menu.set([{ label: '${quoted(file)}', items: [
            { label: '${quoted(open)}', id: 'open', accelerator: 'CmdOrCtrl+O' },
        ] }]);
        return events.on('menu', ({ id }) => id === 'open' && open());
    }, []);
    return (
        <>
            <h1>${heading}</h1>
            {isPhone && <button onClick={open}>${open}</button>}
            <CatalogTable rows={rows} />
        </>
    );
}`;

export default function Apps({ tokens }) {
    const { lang, t } = useI18n();
    const heading = t(APP_TEXT.heading);
    const result = (opened) => (
        <ResultRow
            shouldHideWideOnPhone
            wide={(
                <LivePreview demo={DEMO} platform="macos" menu={opened}>
                    <DesktopSlice tokens={tokens} appName={APP_NAME} menu={opened} heading={heading}>
                        <CatalogTable tokens={tokens} />
                    </DesktopSlice>
                </LivePreview>
            )}
            narrow={(
                <LivePreview demo={DEMO} menu={opened}>
                    <PhoneMock tokens={tokens} heading={heading} button={opened} />
                </LivePreview>
            )}
        />
    );

    return (
        <PromptShowcase
            tokens={tokens}
            id="apps"
            title={msg('Your web app, as a desktop and mobile app')}
            lede={msg('The page runs in the system webview, with no Node.js or browser engine of its own; your C++ and Rust run natively inside the app.')}
            prompts={[
                {
                    id: 'app',
                    prompt: msg('Turn this web app into a desktop and mobile app.'),
                    result: result(false),
                    manual: (
                        <ManualColumns columns="minmax(0, 0.85fr) minmax(0, 1fr)">
                            <CodeWindow tokens={tokens} title="crossbind.config.js" code={CONFIG} />
                            <TerminalWindow tokens={tokens} steps={STEPS} />
                        </ManualColumns>
                    ),
                },
                {
                    id: 'menu',
                    prompt: msg('Add a File menu that opens a SQLite database.'),
                    result: result(true),
                    manual: <CodeWindow tokens={tokens} title="src/App.jsx" code={appJsx({ heading, file: systemWordsOf(lang).fileMenu, open: t(APP_TEXT.open) })} />,
                },
            ]}
        />
    );
}
