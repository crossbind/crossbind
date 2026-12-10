import {
    APP_HEIGHT, APP_TEXT, CatalogTable, ConfirmDialog, DesktopSlice, PhoneMock, ResultRow,
} from '../components/AppMockups.jsx';
import PromptShowcase, {
    CodeFrame, CodeWindow, ManualColumns, ManualStack, TerminalWindow,
} from '../components/PromptShowcase.jsx';
import { systemWordsOf } from '../components/systemWords.js';
import { useI18n } from '../i18n/context.jsx';
import { msg } from '../i18n/index.js';

// Publishing the Apps section's app, as the guide's Distribute pages have it. An App Store upload takes app({ team }),
// app({ encryption }) and the reasons of app({ privacy }): the SQLite port calls stat, a required reason API. GitHub
// stays out of app({ stores }), as a release to it takes no --rollout below 100 and stops every store's; the Microsoft
// Store needs the msix extension and Partner Center's identity, so the lede names it alone.
const APP_NAME = 'Catalog';
const VERSION = '1.1.0';

const STORE_CONFIG = `import app from '@crossbind/extension-app/crossbind.extension.js';

export default {
    general: { name: 'catalog' },
    paths: { config: import.meta.url },
    extensions: [
        app({
            name: '${APP_NAME}',
            id: 'com.example.catalog',
            team: 'A1B2C3D4E5',
            category: 'developer-tools',
            encryption: false,
            privacy: { fileTimestamp: ['C617.1'] },
            stores: ['app-store', 'google-play'],
        }),
    ],
};`;

const STORE_STEPS = Object.freeze([
    { comment: 'What each store takes, and what to fix first', commands: ['npx crossbind app store'] },
    { comment: 'Builds each app and hands it to the testers', commands: ['npx crossbind app upload'] },
    { comment: 'Then to everyone, a tenth of the users first', commands: ['npx crossbind app release --rollout 10'] },
]);

// Each store's listing in the reader's language, in the folder its locale takes.
const storeTree = (words) => `store/
├── app-store/${words.appStoreLocale}/
│   ├── listing.json
│   ├── description.txt
│   ├── release_notes.txt
│   └── screenshots/APP_IPHONE_67/
└── google-play/${words.googlePlayLocale}/
    ├── listing.json
    ├── full_description.txt
    ├── changelogs/default.txt
    └── images/phoneScreenshots/`;

const UPDATE_CONFIG = `import updater from '@crossbind/extension-updater/crossbind.extension.js';

const releases = 'https://github.com/you/catalog/releases/latest/download';

export default {
    general: { name: 'catalog' },
    paths: { config: import.meta.url },
    extensions: [
        updater({
            url: releases + '/catalog-{platform}-{arch}.update.json',
            // what crossbind app key updater prints
            publicKey: '…',
        }),
    ],
};`;

// The app's hook, which asks once it starts: the question is the app's, in the reader's language, as the dialog shows it.
const INSTALL_QUESTION = msg('Install {version}?');
const updatesHook = (question) => `import { useEffect } from 'react';
import { updater } from '@crossbind/extension-updater/page';

async function installUpdate() {
    const update = await updater.check();
    if (update && confirm(\`${question.replace('{version}', '${update.version}')}\`)) {
        await updater.install();
    }
}

export default function useUpdates() {
    useEffect(() => {
        installUpdate();
    }, []);
}`;

const UPDATE_STEPS = Object.freeze([
    { commands: ['npx crossbind add @crossbind/extension-updater'] },
    { comment: 'The key pair: the private one signs the updates', commands: ['npx crossbind app key updater'] },
    { comment: `Each desktop app and its signed update, into v${VERSION}`, commands: ['npx crossbind app upload github -p macos', 'npx crossbind app upload github -p windows'] },
    { comment: 'Out to everyone: their apps update from it', commands: ['npx crossbind app release github'] },
]);

// The app on each store's page, drawn without the stores' logos, which their terms keep from an unlicensed page: what
// its listing shows comes from the store/ files the way by hand lists, in the reader's language and the store's own
// words for it, and beside it what crossbind did to put it there.
const RELEASE_NOTE = msg('Open a SQLite database from the File menu.');
const DESCRIPTION = msg('Every library crossbind ships, by category, in a SQLite database.');
const LISTINGS = Object.freeze([
    {
        id: 'app-store',
        store: 'App Store',
        platforms: msg('iOS and macOS'),
        wordsOf: (words) => ({
            button: words.appStoreGet, whatsNew: words.appStoreWhatsNew, version: words.appStoreVersion, folder: `store/app-store/${words.appStoreLocale}/`,
        }),
        steps: [
            ['app upload', msg('To your testers, through TestFlight')],
            ['app release', msg('To everyone after App Review, in phases over 7 days')],
            ['folder', msg('This page: its name, description, screenshots and release notes')],
        ],
    },
    {
        id: 'google-play',
        store: 'Google Play',
        platforms: msg('Android'),
        isWideButton: true,
        wordsOf: (words) => ({
            button: words.googlePlayInstall, whatsNew: words.googlePlayWhatsNew, version: words.googlePlayVersion, folder: `store/google-play/${words.googlePlayLocale}/`,
        }),
        steps: [
            ['app upload', msg('To your testers, on the internal testing track')],
            ['app release', msg('To everyone, a tenth of the users first')],
            ['folder', msg('This page: its title, description, screenshots and changelog')],
        ],
    },
]);

function AppIcon({ tokens }) {
    return (
        <div style={{
            width: 42, height: 42, flex: 'none', borderRadius: 10, background: tokens.text, display: 'grid', alignContent: 'center', gap: 4, padding: '0 10px', boxSizing: 'border-box',
        }}
        >
            {[1, 0.7, 0.85].map((width) => <div key={width} style={{ height: 3, width: `${width * 100}%`, borderRadius: 2, background: tokens.bg }} />)}
        </div>
    );
}

// A screenshot of the app, as small as a listing shows it: its catalog's rows.
function Screenshot({ tokens }) {
    return (
        <div style={{
            flex: 1, height: 84, border: `1px solid ${tokens.border}`, borderRadius: 6, background: tokens.panelAlt, padding: '10px 6px', boxSizing: 'border-box', display: 'grid', alignContent: 'start', gap: 5,
        }}
        >
            <div style={{ height: 4, width: '60%', borderRadius: 2, background: tokens.textMuted }} />
            {[0.9, 0.75, 0.85, 0.6, 0.8].map((width) => <div key={width} style={{ height: 3, width: `${width * 100}%`, borderRadius: 2, background: tokens.borderStrong }} />)}
        </div>
    );
}

function Listing({ tokens, listing, words }) {
    const { t } = useI18n();
    const button = (
        <div style={{
            padding: '4px 14px', borderRadius: 14, background: tokens.text, color: tokens.bg, fontSize: 12, fontWeight: 600, textAlign: 'center',
        }}
        >
            {words.button}
        </div>
    );
    const muted = { fontSize: 11.5, lineHeight: 1.45, color: tokens.textMuted };

    return (
        <PhoneMock tokens={tokens}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <AppIcon tokens={tokens} />
                <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: tokens.text }}>{APP_NAME}</div>
                    <div style={{ ...muted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t(APP_TEXT.heading)}</div>
                    {!listing.isWideButton && <div style={{ display: 'flex', marginTop: 4 }}>{button}</div>}
                </div>
            </div>
            {listing.isWideButton && <div style={{ marginTop: 10 }}>{button}</div>}
            <div style={{ display: 'flex', gap: 6, margin: '14px 0 12px' }}>
                <Screenshot tokens={tokens} />
                <Screenshot tokens={tokens} />
                <Screenshot tokens={tokens} />
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: tokens.text }}>{words.whatsNew}</div>
            <div style={muted}>{words.version.replace('{version}', VERSION)}</div>
            <div style={{ fontSize: 12, lineHeight: 1.45, color: tokens.text, margin: '4px 0 10px' }}>{t(RELEASE_NOTE)}</div>
            <div style={muted}>{t(DESCRIPTION)}</div>
        </PhoneMock>
    );
}

// A store's listing beside what crossbind did to put it there; the folder step names the listing's locale folder.
function StoreListing({ tokens, listing, words }) {
    const { t } = useI18n();
    return (
        <div className="store-listing">
            <Listing tokens={tokens} listing={listing} words={words} />
            <div>
                <div style={{ fontSize: 18, fontWeight: 600, color: tokens.text }}>{listing.store}</div>
                <div style={{ fontSize: 14, color: tokens.textMuted }}>{t(listing.platforms)}</div>
                <ol style={{
                    listStyle: 'none', margin: '18px 0 0', padding: 0, display: 'grid', gap: 14,
                }}
                >
                    {listing.steps.map(([tag, text]) => (
                        <li key={tag} style={{ borderInlineStart: `2px solid ${tokens.borderStrong}`, paddingInlineStart: 14 }}>
                            <div className="ltr" style={{ fontFamily: tokens.mono, fontSize: 12.5, color: tokens.textDim }}>{tag === 'folder' ? words.folder : tag}</div>
                            <div style={{ fontSize: 14.5, lineHeight: 1.45, color: tokens.text }}>{t(text)}</div>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
}

function StoreListings({ tokens }) {
    const { lang } = useI18n();
    const system = systemWordsOf(lang);
    return (
        <div className="store-listings">
            {LISTINGS.map((listing) => <StoreListing key={listing.id} tokens={tokens} listing={listing} words={listing.wordsOf(system)} />)}
        </div>
    );
}

// A desktop app's GitHub release: each installer, and with updater() each update and its signed manifest.
const RELEASE_FILES = Object.freeze([
    'catalog-darwin-arm64.dmg', 'catalog-darwin-arm64.app.zip', 'catalog-darwin-arm64.update.json',
    'catalog-darwin-x64.dmg', 'catalog-darwin-x64.app.zip', 'catalog-darwin-x64.update.json',
    'catalog-win32-x64-setup.exe', 'catalog-win32-x64.update.json',
    'catalog-win32-arm64-setup.exe', 'catalog-win32-arm64.update.json',
]);

function ReleaseCard({ tokens }) {
    const { t } = useI18n();
    return (
        <div
            aria-hidden="true"
            className="phone-mock"
            style={{
                width: 280, height: APP_HEIGHT, boxSizing: 'border-box', flex: 'none', border: `1px solid ${tokens.borderStrong}`, borderRadius: 10, background: tokens.panel, padding: 18, overflow: 'hidden',
            }}
        >
            <div className="ltr" style={{ fontSize: 16, fontWeight: 600, color: tokens.text }}>{`v${VERSION}`}</div>
            <div style={{ fontSize: 12.5, color: tokens.textMuted, margin: '2px 0 12px' }}>{t('GitHub release')}</div>
            {RELEASE_FILES.map((file) => (
                <div
                    key={file}
                    className="ltr"
                    style={{
                        fontFamily: tokens.mono, fontSize: 11.5, color: tokens.text, padding: '5px 0', borderBottom: `1px solid ${tokens.border}`, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                    }}
                >
                    {file}
                </div>
            ))}
            <div style={{ fontFamily: tokens.mono, fontSize: 11.5, color: tokens.textMuted, paddingTop: 6 }}>…</div>
        </div>
    );
}

function TreeWindow({ tokens }) {
    const { lang } = useI18n();
    return (
        <CodeFrame tokens={tokens} title="store/">
            <div
                className="ltr"
                style={{
                    flex: 1, padding: '14px 16px', fontFamily: tokens.mono, fontSize: 12.5, lineHeight: 1.65, color: tokens.codeText, whiteSpace: 'pre', overflowX: 'auto',
                }}
            >
                {storeTree(systemWordsOf(lang))}
            </div>
        </CodeFrame>
    );
}

export default function Stores({ tokens }) {
    const { t } = useI18n();
    return (
        <PromptShowcase
            tokens={tokens}
            id="stores"
            title={msg('Upload to testers, release to everyone')}
            lede={msg('crossbind builds each app and hands it to App Store Connect, Google Play, the Microsoft Store or GitHub Releases, along with the store page you keep in your project. Desktop apps update themselves, with updates you sign.')}
            prompts={[
                {
                    id: 'stores',
                    prompt: msg('Put my web app on the App Store and Google Play.'),
                    result: <StoreListings tokens={tokens} />,
                    manual: (
                        <ManualColumns columns="minmax(0, 1fr) minmax(0, 1fr)">
                            <CodeWindow tokens={tokens} title="crossbind.config.js" code={STORE_CONFIG} />
                            <ManualStack>
                                <TerminalWindow tokens={tokens} steps={STORE_STEPS} />
                                <TreeWindow tokens={tokens} />
                            </ManualStack>
                        </ManualColumns>
                    ),
                },
                {
                    id: 'updates',
                    prompt: msg('Make my desktop app update itself.'),
                    result: (
                        <ResultRow
                            wide={(
                                <DesktopSlice
                                    tokens={tokens}
                                    appName={APP_NAME}
                                    heading={t(APP_TEXT.heading)}
                                    overlay={<ConfirmDialog tokens={tokens} appName={APP_NAME} message={t(INSTALL_QUESTION, { version: VERSION })} />}
                                >
                                    <CatalogTable tokens={tokens} />
                                </DesktopSlice>
                            )}
                            narrow={<ReleaseCard tokens={tokens} />}
                        />
                    ),
                    manual: (
                        <ManualColumns columns="minmax(0, 1.26fr) minmax(0, 1fr)">
                            <CodeWindow tokens={tokens} title="crossbind.config.js" code={UPDATE_CONFIG} />
                            <ManualStack>
                                <CodeWindow tokens={tokens} title="src/useUpdates.js" code={updatesHook(t(INSTALL_QUESTION))} />
                                <TerminalWindow tokens={tokens} steps={UPDATE_STEPS} />
                            </ManualStack>
                        </ManualColumns>
                    ),
                },
            ]}
        />
    );
}
