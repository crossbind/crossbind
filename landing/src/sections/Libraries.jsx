import { useState } from 'react';
import { BrowserMock, CATALOG_COLUMNS, CatalogTable } from '../components/AppMockups.jsx';
import PromptShowcase, {
    asTemplate, CodeWindow, ManualColumns, ManualStack, ScrollingCodeWindow, TerminalWindow,
} from '../components/PromptShowcase.jsx';
import { primaryButtonStyle } from '../components/ui.jsx';
import { PLAYGROUND_URL } from '../data.js';
import { useI18n } from '../i18n/context.jsx';
import { msg, plural, translateCount } from '../i18n/index.js';
import { isLive, liveDemo, loadDemo } from '../live/runtime.js';
import {
    CATALOG_QUERY, openCatalog, queryCatalog, toTable,
} from '../live/sqlite.js';
import { catalogAsSql } from '../../../tooling/learn/src/samples/sqlite/catalog.js';

// A library from each of the three places crossbind takes one: a crossbind port, prebuilt for each platform; a crate from
// crates.io; a package from ConanCenter. Each is declared in crossbind.config.js as `crossbind add` writes it
// (the reference's crossbind.config.js, rust() and conan() pages). The code is the playground's SQLite, crate and conan samples, as a
// React component shows what they log to the playground's console: what the page says is the app's, in the reader's
// language, and the component holds the same words. The port's result runs the SQLite sample's prebuilt module in
// the visitor's browser against this site's catalog, only on a click, as it is over a megabyte.

const DEMO_ID = 'sample-sqlite';
const PLAYGROUND_SAMPLE = `${PLAYGROUND_URL}?sample=sqlite`;
// A playground sample's module runs on the page's thread, as the playground's sandbox runs it, under the names the demo
// build gives its files.
const SAMPLE_MODULE = Object.freeze({ useWorker: false, paths: { js: 'sample.js', wasm: 'sample.wasm' } });
const RESULT_HEIGHT = 400;

const PORT_CONFIG = `import sqlite3 from '@crossbind/extension-sqlite3/crossbind.extension.js';

export default {
    general: { name: 'catalog' },
    paths: { config: import.meta.url },
    extensions: [sqlite3()],
};`;

// The SQLite sample's calls, SQLite's own C API, and the query the live run prepares, in the component that shows the
// table.
const portApp = (headings) => `import { useEffect, useState } from 'react';
import {
    initNative, sqlite3_open, sqlite3_exec,
    sqlite3_prepare_v2, sqlite3_step, sqlite3_column_text,
    sqlite3_finalize, allocPointer, readPointerAt, readCString,
} from '@crossbind/extension-sqlite3/sqlite3.h';
import { catalogAsSql } from './catalog.js';

async function readCatalog() {
    await initNative();
    // sqlite3_open and sqlite3_prepare_v2 return handles through a slot.
    const slot = await allocPointer(1);
    await sqlite3_open(':memory:', slot);
    const db = await readPointerAt(slot, 0);
    await sqlite3_exec(db, catalogAsSql, null, null, null);
    await sqlite3_prepare_v2(db, \`${CATALOG_QUERY}\`, -1, slot, null);
    const query = await readPointerAt(slot, 0);
    await sqlite3_step(query);
    const json = await readCString(await sqlite3_column_text(query, 0));
    await sqlite3_finalize(query);
    return JSON.parse(json);
}

export default function App() {
    const [rows, setRows] = useState([]);
    useEffect(() => {
        readCatalog().then(setRows);
    }, []);
    return (
        <table>
            <thead>
                <tr>${headings.map((heading) => `<th>${heading}</th>`).join('')}</tr>
            </thead>
            <tbody>
                {rows.map(({ category, libraries, names }) => (
                    <tr key={category}>
                        <td>{category}</td><td>{libraries}</td><td>{names}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}`;

const CRATE_CONFIG = `import cargo from '@crossbind/extension-cargo/crossbind.extension.js';

export default {
    general: { name: 'versions' },
    paths: { config: import.meta.url },
    extensions: [
        cargo({ semver: '1' }),
    ],
};`;

const RANGE = '^1.2';
const VERSIONS = Object.freeze([['1.1.0', false], ['1.4.2', true], ['2.0.0', false]]);
const CRATE_TEXT = Object.freeze({
    heading: msg('Does it match {range}?'), yes: msg('{version}: yes'), no: msg('{version}: no'),
});

const crateApp = (heading, yes, no) => `import { useEffect, useState } from 'react';
import { initNative, Version, VersionReq } from 'cargo:semver';

const range = '${RANGE}';
const versions = [${VERSIONS.map(([version]) => `'${version}'`).join(', ')}];

async function checkVersions() {
    await initNative();
    const wanted = await VersionReq.parse(range);
    return Promise.all(versions.map(async (version) => ({
        version, matches: await wanted.matches(await Version.parse(version)),
    })));
}

export default function App() {
    const [results, setResults] = useState([]);
    useEffect(() => {
        checkVersions().then(setResults);
    }, []);
    return (
        <>
            <h1>${heading}</h1>
            <ul>
                {results.map(({ version, matches }) => (
                    <li key={version}>{matches ? \`${asTemplate(yes)}\` : \`${asTemplate(no)}\`}</li>
                ))}
            </ul>
        </>
    );
}`;

const ZLIB_VERSION = '1.3.2';
const SIZE = 1000;
const BOUND = 1013;
const CONAN_TEXT = Object.freeze({ bound: msg('{size} bytes compress to at most {bound} bytes.') });

const CONAN_CONFIG = `import conan from '@crossbind/extension-conan/crossbind.extension.js';

export default {
    general: { name: 'packing' },
    paths: { config: import.meta.url },
    extensions: [
        conan({ zlib: '${ZLIB_VERSION}' }),
    ],
};`;

const conanApp = (sentence) => `import { useEffect, useState } from 'react';
import { initNative, zlibVersion, compressBound } from 'conan:zlib/zlib.h';

const size = ${SIZE};

async function measureZlib() {
    await initNative();
    return { version: await zlibVersion(), bound: await compressBound(size) };
}

export default function App() {
    const [zlib, setZlib] = useState();
    useEffect(() => {
        measureZlib().then(setZlib);
    }, []);
    if (!zlib) return null;
    const { version, bound } = zlib;
    return (
        <>
            <h1>zlib {version}</h1>
            <p>${sentence}</p>
        </>
    );
}`;

const DEV = { comment: 'Your dev server, as before', commands: ['npm run dev'] };
const STEPS = Object.freeze({
    port: [{ comment: 'The library and its package for each platform, prebuilt', commands: ['npx crossbind add @crossbind/extension-sqlite3'] }, DEV],
    crate: [{ comment: "crates.io's crates, built with crossbind's toolchains", commands: ['npx crossbind add @crossbind/extension-cargo'] }, DEV],
    conan: [{ comment: "ConanCenter's packages, built with crossbind's toolchains", commands: ['npx crossbind add @crossbind/extension-conan'] }, DEV],
});

// Numbers in the page's language: 1.2 MB in English, 1,2 MB in Turkish.
const decimal = (value, lang, digits) => new Intl.NumberFormat(lang, { maximumFractionDigits: digits, useGrouping: false }).format(value);

function statusText(state, bytes, t, lang) {
    if (!state.db) return t('The first run downloads {size} of WebAssembly.', { size: `${decimal(bytes / 1024 / 1024, lang, 1)} MB` });
    if (!state.table) return `SQLite ${state.version}`;
    const values = { version: state.version, count: state.table.rows.length, ms: decimal(state.ms, lang, 2) };
    return translateCount(lang, values.count, plural('SQLite {version} · {count} row in {ms} ms', 'SQLite {version} · {count} rows in {ms} ms'), values);
}

// The query's rows as the page shows them: the columns' headings and each category in the reader's language.
function Results({ tokens, state }) {
    const { t } = useI18n();
    if (state.status === 'failed') {
        return <div style={{ marginTop: 16, fontFamily: tokens.mono, fontSize: 12.5, color: tokens.warn, lineHeight: 1.6 }}>{state.message}</div>;
    }
    if (!state.table?.columns.length) return null;
    const cell = {
        textAlign: 'start', paddingBlock: 6, paddingInline: '0 14px', borderBottom: `1px solid ${tokens.border}`, verticalAlign: 'top', lineHeight: 1.5,
    };
    return (
        <table style={{
            width: '100%', marginTop: 16, borderCollapse: 'collapse', fontSize: 12.5,
        }}
        >
            <thead>
                <tr>
                    {state.table.columns.map((column) => (
                        <th key={column} style={{ ...cell, fontWeight: 500, color: tokens.textMuted, borderBottom: `1px solid ${tokens.borderStrong}`, whiteSpace: 'nowrap' }}>{CATALOG_COLUMNS[column] ? t(CATALOG_COLUMNS[column]) : column}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {state.table.rows.map((row) => (
                    <tr key={row.join('|')}>
                        {row.map((value, index) => (
                            <td key={`${index}-${value}`} style={{ ...cell, color: tokens.textDim }}>{state.table.columns[index] === 'category' ? t(value) : value}</td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

// The port's page, live: Run boots SQLite in the visitor's browser and queries the catalog. Where the demo is not built,
// the page shows the rows that query returns.
function LiveCatalog({ tokens }) {
    const { lang, t, href } = useI18n();
    const [state, setState] = useState({ status: 'idle' });

    if (!isLive(DEMO_ID)) {
        return (
            <BrowserMock tokens={tokens} address="localhost:5173" height={RESULT_HEIGHT}>
                <CatalogTable tokens={tokens} />
            </BrowserMock>
        );
    }

    const run = async () => {
        setState((current) => ({ ...current, status: 'running' }));
        let { native, db, version } = state;
        try {
            if (!db) {
                native = await loadDemo(DEMO_ID, SAMPLE_MODULE);
                db = await openCatalog(native, catalogAsSql);
                ({ version } = db);
            }
            const started = performance.now();
            const table = toTable(await queryCatalog(native, db));
            setState({ status: 'ready', native, db, version, table, ms: Math.round((performance.now() - started) * 100) / 100 });
        } catch (error) {
            setState({ status: 'failed', native, db, version, table: null, message: error?.message ?? String(error) });
        }
    };
    const busy = state.status === 'running';

    return (
        <BrowserMock tokens={tokens} address="localhost:5173" height={RESULT_HEIGHT} isDecorative={false}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14 }}>
                <button
                    type="button"
                    className="tap-target"
                    onClick={run}
                    disabled={busy}
                    style={{ ...primaryButtonStyle(tokens), padding: '8px 18px', fontSize: 14, cursor: busy ? 'progress' : 'pointer' }}
                >
                    {busy ? t('Running…') : t('Run')}
                </button>
                <span aria-live="polite" style={{ fontSize: 13, color: tokens.textDim }}>
                    {statusText(state, liveDemo(DEMO_ID).bytes ?? 0, t, lang)}
                </span>
                <a href={href(PLAYGROUND_SAMPLE)} className="tap-target demo-try" style={{ marginInlineStart: 'auto', color: tokens.accentText, fontSize: 14 }}>
                    {t('Try in Playground →')}
                </a>
            </div>
            {state.table || state.status === 'failed' ? (
                <Results tokens={tokens} state={state} />
            ) : (
                <div aria-hidden="true" style={{ marginTop: 16, opacity: 0.4 }}>
                    <CatalogTable tokens={tokens} />
                </div>
            )}
        </BrowserMock>
    );
}

function Page({ tokens, heading, rows }) {
    return (
        <>
            <div style={{
                fontSize: 22, fontWeight: 600, marginBottom: 12, color: tokens.text,
            }}
            >
                {heading}
            </div>
            {rows.map((row) => <div key={row} style={{ fontSize: 15, lineHeight: 1.7, color: tokens.textDim }}>{row}</div>)}
        </>
    );
}

function Manual({ tokens, config, steps, main }) {
    return (
        <ManualColumns columns="minmax(0, 1fr) minmax(0, 1fr)">
            <ManualStack>
                <CodeWindow tokens={tokens} title="crossbind.config.js" code={config} />
                <TerminalWindow tokens={tokens} steps={steps} />
            </ManualStack>
            <ScrollingCodeWindow tokens={tokens} title="src/App.jsx" code={main} />
        </ManualColumns>
    );
}

export default function Libraries({ tokens }) {
    const { t } = useI18n();
    return (
        <PromptShowcase
            tokens={tokens}
            id="libraries"
            title={msg('C, C++ and Rust libraries, as modules')}
            lede={msg('Import a crossbind library, a crate from crates.io or a package from ConanCenter like any module. crossbind\'s libraries come prebuilt; crates and packages build with crossbind\'s toolchains on your first build.')}
            prompts={[
                {
                    id: 'port',
                    prompt: msg('Add SQLite to my app, so it works offline.'),
                    result: <LiveCatalog tokens={tokens} />,
                    manual: <Manual tokens={tokens} config={PORT_CONFIG} steps={STEPS.port} main={portApp(Object.values(CATALOG_COLUMNS).map((column) => t(column)))} />,
                },
                {
                    id: 'crate',
                    prompt: msg('Add the semver crate from crates.io to my app.'),
                    result: (
                        <BrowserMock tokens={tokens} address="localhost:5173" height={RESULT_HEIGHT}>
                            <Page
                                tokens={tokens}
                                heading={t(CRATE_TEXT.heading, { range: RANGE })}
                                rows={VERSIONS.map(([version, matches]) => t(matches ? CRATE_TEXT.yes : CRATE_TEXT.no, { version }))}
                            />
                        </BrowserMock>
                    ),
                    manual: <Manual tokens={tokens} config={CRATE_CONFIG} steps={STEPS.crate} main={crateApp(t(CRATE_TEXT.heading), t(CRATE_TEXT.yes), t(CRATE_TEXT.no))} />,
                },
                {
                    id: 'conan',
                    prompt: msg('Add zlib from ConanCenter to my app.'),
                    result: (
                        <BrowserMock tokens={tokens} address="localhost:5173" height={RESULT_HEIGHT}>
                            <Page tokens={tokens} heading={`zlib ${ZLIB_VERSION}`} rows={[t(CONAN_TEXT.bound, { size: SIZE, bound: BOUND })]} />
                        </BrowserMock>
                    ),
                    manual: <Manual tokens={tokens} config={CONAN_CONFIG} steps={STEPS.conan} main={conanApp(t(CONAN_TEXT.bound))} />,
                },
            ]}
        />
    );
}
